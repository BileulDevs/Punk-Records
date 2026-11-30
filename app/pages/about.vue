<template>
  <article class="shell pt-12 sm:pt-16">
    <header class="border-b border-line pb-10">
      <p class="eyebrow">Projet</p>
      <h1 class="display mt-3 text-5xl sm:text-7xl">À propos</h1>
      <p class="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        Punk-Records est un projet de fans : une base de données des cartes du
        ONE PIECE Card Game, consultable sur ce site et par une API publique.
      </p>
    </header>

    <section aria-labelledby="rights-title" :class="section">
      <h2 id="rights-title" :class="heading">
        <span :class="number">01</span>
        Non-affiliation et droits
      </h2>
      <div :class="body">
        <p>
          Punk-Records n'est ni affilié, ni approuvé, ni soutenu par Bandai,
          Bandai Namco, Shueisha, Toei Animation ou Eiichiro Oda.
        </p>
        <ul :class="list">
          <li>ONE PIECE © Eiichiro Oda / Shueisha, Toei Animation.</li>
          <li>ONE PIECE CARD GAME © Bandai.</li>
          <li>
            Les noms, textes, illustrations et images des cartes appartiennent à
            leurs détenteurs. Ils viennent de la
            <a
              href="https://en.onepiece-cardgame.com/cardlist/"
              target="_blank"
              rel="noopener noreferrer"
              class="link text-shell"
              >liste officielle des cartes</a
            >
            et sont reproduits à titre informatif, sans usage commercial.
          </li>
          <li>
            Un détenteur de droits qui souhaite le retrait d'un contenu peut le
            demander par une
            <a
              :href="issuesUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="link text-shell"
              >issue GitHub</a
            >
            ; il sera retiré au plus vite.
          </li>
        </ul>
      </div>
    </section>

    <section aria-labelledby="terms-title" :class="section">
      <h2 id="terms-title" :class="heading">
        <span :class="number">02</span>
        Conditions d'utilisation de l'API
      </h2>
      <div :class="body">
        <ul :class="list">
          <li>
            L'API est gratuite et sans clé, pour un usage raisonnable : 120
            requêtes par minute et par adresse IP au plus (voir la
            <NuxtLink to="/api-docs" class="link text-shell"
              >documentation</NuxtLink
            >). Gardez les réponses en cache de votre côté.
          </li>
          <li>
            Un client qui abuse du service (contournement des limites,
            aspiration répétée de toute la base) peut être bloqué.
          </li>
          <li>
            Le service est fourni tel quel, sans garantie de disponibilité,
            d'exactitude ni de pérennité. Les données et les routes peuvent
            changer.
          </li>
          <li>
            Ne présentez pas ces données comme officielles. Un lien vers
            Punk-Records et vers la liste officielle est apprécié.
          </li>
        </ul>
      </div>
    </section>

    <section aria-labelledby="privacy-title" :class="section">
      <h2 id="privacy-title" :class="heading">
        <span :class="number">03</span>
        Données personnelles
      </h2>
      <div :class="body">
        <ul :class="list">
          <li>
            Pas de compte, pas de cookie, pas de mesure d'audience ni de traceur
            tiers.
          </li>
          <li>
            Pour limiter le débit, le serveur compte les requêtes de chaque
            adresse IP en mémoire, pendant une minute au plus ; ce compteur
            n'est jamais écrit sur disque.
          </li>
          <li>
            L'application ne tient pas de journal des accès. L'hébergeur ou le
            réseau de diffusion placé devant le site peut conserver les adresses
            IP dans ses propres journaux, pour la sécurité et le diagnostic ;
            leur durée de conservation sera indiquée ici à la mise en ligne.
          </li>
        </ul>
      </div>
    </section>

    <section aria-labelledby="source-title" :class="section">
      <h2 id="source-title" :class="heading">
        <span :class="number">04</span>
        Code source
      </h2>
      <div :class="body">
        <p>
          Le code de Punk-Records est public sur
          <a
            :href="repoUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="link text-shell"
            >GitHub</a
          >. Une erreur dans une carte ou une suggestion ? Ouvrez une issue.
        </p>
      </div>
    </section>
  </article>
</template>

<script setup lang="ts">
const repoUrl = 'https://github.com/BileulDevs/Punk-Records'
const issuesUrl = `${repoUrl}/issues`

// An editorial layout: the heading in a narrow column, the text at a reading measure.
const section = 'grid gap-6 border-b border-line py-12 lg:grid-cols-12'
const heading = 'display text-2xl lg:col-span-4'
const number =
  'mb-3 block font-mono text-xs font-normal tracking-normal text-yolk'
const body = 'max-w-2xl space-y-4 leading-relaxed text-shell/85 lg:col-span-8'
const list =
  "space-y-4 [&>li]:relative [&>li]:pl-6 [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:text-faint [&>li]:before:content-['—']"

usePageSeo({
  title: 'À propos',
  description:
    "Punk-Records, projet de fans non affilié à Bandai : propriété des droits, conditions d'utilisation de l'API et données personnelles.",
})
</script>
