<template>
  <article class="max-w-3xl space-y-10">
    <header class="space-y-3">
      <h1 class="text-3xl font-bold tracking-tight">À propos</h1>
      <p class="text-lg text-slate-300">
        Punk-Records est un projet de fans : une base de données des cartes du
        ONE PIECE Card Game, consultable sur ce site et par une API publique.
      </p>
    </header>

    <section aria-labelledby="rights-title" class="space-y-3">
      <h2 id="rights-title" class="text-xl font-semibold">
        Non-affiliation et droits
      </h2>
      <p class="text-slate-300">
        Punk-Records n'est ni affilié, ni approuvé, ni soutenu par Bandai,
        Bandai Namco, Shueisha, Toei Animation ou Eiichiro Oda.
      </p>
      <ul class="list-inside list-disc space-y-1 text-slate-300">
        <li>ONE PIECE © Eiichiro Oda / Shueisha, Toei Animation.</li>
        <li>ONE PIECE CARD GAME © Bandai.</li>
        <li>
          Les noms, textes, illustrations et images des cartes appartiennent à
          leurs détenteurs. Ils viennent de la
          <a
            href="https://en.onepiece-cardgame.com/cardlist/"
            target="_blank"
            rel="noopener noreferrer"
            class="text-cyan-300 underline hover:text-cyan-200"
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
            class="text-cyan-300 underline hover:text-cyan-200"
            >issue GitHub</a
          >
          ; il sera retiré au plus vite.
        </li>
      </ul>
    </section>

    <section aria-labelledby="terms-title" class="space-y-3">
      <h2 id="terms-title" class="text-xl font-semibold">
        Conditions d'utilisation de l'API
      </h2>
      <ul class="list-inside list-disc space-y-1 text-slate-300">
        <li>
          L'API est gratuite et sans clé, pour un usage raisonnable : 120
          requêtes par minute et par adresse IP au plus (voir la
          <NuxtLink
            to="/api-docs"
            class="text-cyan-300 underline hover:text-cyan-200"
            >documentation</NuxtLink
          >). Gardez les réponses en cache de votre côté.
        </li>
        <li>
          Un client qui abuse du service (contournement des limites, aspiration
          répétée de toute la base) peut être bloqué.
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
    </section>

    <section aria-labelledby="privacy-title" class="space-y-3">
      <h2 id="privacy-title" class="text-xl font-semibold">
        Données personnelles
      </h2>
      <ul class="list-inside list-disc space-y-1 text-slate-300">
        <li>
          Pas de compte, pas de cookie, pas de mesure d'audience ni de traceur
          tiers.
        </li>
        <li>
          Pour limiter le débit, le serveur compte les requêtes de chaque
          adresse IP en mémoire, pendant une minute au plus ; ce compteur n'est
          jamais écrit sur disque.
        </li>
        <li>
          L'application ne tient pas de journal des accès. L'hébergeur ou le
          réseau de diffusion placé devant le site peut conserver les adresses
          IP dans ses propres journaux, pour la sécurité et le diagnostic ; leur
          durée de conservation sera indiquée ici à la mise en ligne.
        </li>
      </ul>
    </section>

    <section aria-labelledby="source-title" class="space-y-3">
      <h2 id="source-title" class="text-xl font-semibold">Code source</h2>
      <p class="text-slate-300">
        Le code de Punk-Records est public sur
        <a
          :href="repoUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="text-cyan-300 underline hover:text-cyan-200"
          >GitHub</a
        >. Une erreur dans une carte ou une suggestion ? Ouvrez une issue.
      </p>
    </section>
  </article>
</template>

<script setup lang="ts">
const repoUrl = 'https://github.com/BileulDevs/Punk-Records'
const issuesUrl = `${repoUrl}/issues`

usePageSeo({
  title: 'À propos',
  description:
    "Punk-Records, projet de fans non affilié à Bandai : propriété des droits, conditions d'utilisation de l'API et données personnelles.",
})
</script>
