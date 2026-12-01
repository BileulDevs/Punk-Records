<script setup lang="ts">
/** The API shown the way a developer meets it: a request and its answer. */
defineProps<{ cardCount: number | null }>()

const origin = useSiteUrl()
</script>

<template>
  <section aria-labelledby="api-title" class="shell">
    <div
      class="grid overflow-hidden rounded-2xl border border-line bg-raised lg:grid-cols-2"
    >
      <div class="flex flex-col justify-between gap-10 p-8 sm:p-12">
        <div>
          <p class="eyebrow">API publique</p>
          <h2 id="api-title" class="display mt-4 text-3xl sm:text-4xl">
            Toute l'archive, en JSON.
          </h2>
          <p class="mt-4 max-w-md leading-relaxed text-muted">
            Les mêmes données que le site, sans clé ni inscription. Pour vos
            deck builders, bots et outils de collection.
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-x-6 gap-y-4">
          <NuxtLink to="/api-docs" class="btn btn-primary">
            Lire la documentation
          </NuxtLink>
          <ul
            class="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[0.6875rem] text-muted uppercase"
          >
            <li>REST</li>
            <li>Sans clé</li>
            <li>CORS ouvert</li>
            <li>120 req/min</li>
          </ul>
        </div>
      </div>
      <div
        class="border-t border-line bg-page/60 p-6 font-mono text-[0.8125rem] leading-relaxed sm:p-8 lg:border-t-0 lg:border-l"
      >
        <p class="text-muted">
          <span class="text-yolk">$</span> curl {{ origin }}/api/cards?q=luffy
        </p>
        <pre class="mt-5 overflow-x-auto text-shell/85"><code>{
  <span class="text-op-blue">"data"</span>: [{
    <span class="text-op-blue">"id"</span>: <span class="text-op-green">"OP05-119"</span>,
    <span class="text-op-blue">"name"</span>: <span class="text-op-green">"Monkey.D.Luffy"</span>,
    <span class="text-op-blue">"type"</span>: <span class="text-op-green">"Character"</span>,
    <span class="text-op-blue">"cost"</span>: <span class="text-yolk">10</span>,
    <span class="text-op-blue">"power"</span>: <span class="text-yolk">12000</span>,
    <span class="text-op-blue">"rarity"</span>: <span class="text-op-green">"SEC"</span>
  }, …],
  <span class="text-op-blue">"meta"</span>: { <span class="text-op-blue">"page"</span>: <span class="text-yolk">1</span>, <span class="text-op-blue">"total"</span>: <span class="text-yolk">{{ cardCount ?? '…' }}</span> }
}</code></pre>
      </div>
    </div>
  </section>
</template>
