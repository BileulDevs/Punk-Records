<script setup lang="ts">
import type { RestrictionResponse } from '#shared/schemas/banlist'

const { data: restrictions, error } =
  await useFetch<RestrictionResponse[]>('/api/banlist')

const inForce = computed(() =>
  (restrictions.value ?? []).filter((r) => !r.liftedAt),
)
const banned = computed(() => inForce.value.filter((r) => r.kind === 'BANNED'))
const restricted = computed(() =>
  inForce.value.filter((r) => r.kind === 'RESTRICTED'),
)
const pairs = computed(() => inForce.value.filter((r) => r.kind === 'PAIR'))
const lifted = computed(() =>
  (restrictions.value ?? [])
    .filter((r) => r.liftedAt)
    .toSorted((a, b) => b.liftedAt!.localeCompare(a.liftedAt!)),
)
/** Date of the latest notice in force: when the list last changed. */
const updatedAt = computed(() => inForce.value[0]?.effectiveFrom ?? null)

const DATE = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})
// "1er avril", as French writes the first of the month.
const formatDate = (iso: string) =>
  DATE.format(new Date(iso)).replace(/^1 /, '1er ')

usePageSeo({
  title: 'Banlist',
  description:
    'Les cartes bannies et les paires interdites du ONE PIECE Card Game, d’après la liste officielle, avec leur historique.',
})
</script>

<template>
  <div class="shell pt-12 sm:pt-16">
    <PageHeader eyebrow="Règles du jeu" title="Banlist">
      <template #lead>
        <p>
          Les cartes interdites en tournoi et les paires qui ne peuvent pas
          partager un deck, d’après la liste officielle. Une restriction vaut
          pour toutes les versions d’une carte.
        </p>
      </template>
      <template v-if="updatedAt" #aside>
        <p class="font-mono text-xs text-muted">
          Liste en vigueur depuis le
          <span class="text-shell">{{ formatDate(updatedAt) }}</span>
        </p>
      </template>
    </PageHeader>

    <StatePanel
      v-if="error"
      tone="error"
      title="La banlist ne peut pas être chargée pour le moment"
      class="mt-10"
    >
      <p>Réessayez dans quelques instants.</p>
    </StatePanel>

    <template v-else>
      <section aria-labelledby="banned-title" class="pt-14">
        <h2 id="banned-title" class="flex items-baseline gap-4">
          <span class="display text-2xl sm:text-3xl">Cartes bannies</span>
          <span class="font-mono text-xs text-muted">{{ banned.length }}</span>
        </h2>
        <p class="mt-2 max-w-2xl text-sm text-muted">
          Aucun exemplaire autorisé dans un deck.
        </p>
        <ul
          class="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-6"
        >
          <li v-for="entry in banned" :key="entry.cards[0]!.code">
            <BanCard :card="entry.cards[0]!" />
            <p class="mt-1 font-mono text-[0.6875rem] text-faint">
              depuis le {{ formatDate(entry.effectiveFrom) }}
            </p>
          </li>
        </ul>
      </section>

      <section
        v-if="restricted.length"
        aria-labelledby="restricted-title"
        class="pt-16"
      >
        <h2 id="restricted-title" class="flex items-baseline gap-4">
          <span class="display text-2xl sm:text-3xl">Cartes restreintes</span>
          <span class="font-mono text-xs text-muted">{{
            restricted.length
          }}</span>
        </h2>
        <ul
          class="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-6"
        >
          <li v-for="entry in restricted" :key="entry.cards[0]!.code">
            <BanCard :card="entry.cards[0]!" />
            <p class="mt-1 font-mono text-[0.6875rem] text-faint">
              {{ entry.maxCopies }} exemplaire{{
                entry.maxCopies === 1 ? '' : 's'
              }}
              max · depuis le {{ formatDate(entry.effectiveFrom) }}
            </p>
          </li>
        </ul>
      </section>

      <section aria-labelledby="pairs-title" class="pt-16">
        <h2 id="pairs-title" class="flex items-baseline gap-4">
          <span class="display text-2xl sm:text-3xl">Paires interdites</span>
          <span class="font-mono text-xs text-muted">{{ pairs.length }}</span>
        </h2>
        <p class="mt-2 max-w-2xl text-sm text-muted">
          Chaque carte reste jouable, mais les deux ne peuvent pas être dans le
          même deck.
        </p>
        <ul class="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <li
            v-for="entry in pairs"
            :key="entry.cards.map((c) => c.code).join('+')"
            class="border border-line p-5"
          >
            <div class="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
              <BanCard :card="entry.cards[0]!" />
              <span
                class="display -mt-12 self-center text-2xl text-yolk"
                aria-label="et"
                >×</span
              >
              <BanCard :card="entry.cards[1]!" />
            </div>
            <p class="mt-4 font-mono text-[0.6875rem] text-faint">
              depuis le {{ formatDate(entry.effectiveFrom) }}
            </p>
          </li>
        </ul>
      </section>

      <section
        v-if="lifted.length"
        aria-labelledby="history-title"
        class="pt-16"
      >
        <h2 id="history-title" class="flex items-baseline gap-4">
          <span class="display text-2xl sm:text-3xl">Historique</span>
          <span class="font-mono text-xs text-muted">{{ lifted.length }}</span>
        </h2>
        <p class="mt-2 max-w-2xl text-sm text-muted">
          Restrictions levées, de nouveau jouables.
        </p>
        <div class="mt-8 overflow-x-auto">
          <table class="w-full min-w-[32rem] text-left text-sm">
            <thead class="eyebrow text-faint">
              <tr class="border-b border-line">
                <th scope="col" class="py-3 pr-4 font-normal">Carte</th>
                <th scope="col" class="py-3 pr-4 font-normal">Restriction</th>
                <th scope="col" class="py-3 pr-4 font-normal">Du</th>
                <th scope="col" class="py-3 font-normal">Au</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-line">
              <tr
                v-for="entry in lifted"
                :key="entry.cards.map((c) => c.code).join('+')"
              >
                <td class="py-3 pr-4">
                  <span v-for="(card, index) in entry.cards" :key="card.code">
                    <template v-if="index"> × </template>
                    <NuxtLink :to="`/cards/${card.code}`" class="link">{{
                      card.name ?? card.code
                    }}</NuxtLink>
                    <span class="ml-2 font-mono text-[0.6875rem] text-muted">{{
                      card.code
                    }}</span>
                  </span>
                </td>
                <td class="py-3 pr-4 text-muted">
                  {{ entry.kind === 'PAIR' ? 'Paire' : 'Bannie' }}
                </td>
                <td class="py-3 pr-4 font-mono text-xs text-muted tabular-nums">
                  {{ formatDate(entry.effectiveFrom) }}
                </td>
                <td class="py-3 font-mono text-xs text-muted tabular-nums">
                  {{ formatDate(entry.liftedAt!) }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <p class="mt-14 text-sm text-muted">
        Source :
        <a
          href="https://en.onepiece-cardgame.com/rules/restriction/"
          class="link"
          target="_blank"
          rel="noopener noreferrer"
          >liste officielle des cartes bannies ↗</a
        >
      </p>
    </template>
  </div>
</template>
