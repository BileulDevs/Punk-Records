# Punk-Records

L'archive des cartes du **ONE PIECE Card Game** : chaque carte, chaque effet, chaque set, consultables sur un site et par une API publique en JSON.

> Projet de fans, non affilié à Bandai, Shueisha, Toei Animation ni Eiichiro Oda. ONE PIECE Card Game est une marque de Bandai ; les données et les images viennent de la [liste officielle des cartes](https://en.onepiece-cardgame.com/cardlist/).

## Ce que fait le projet

**Le site**

- **Catalogue** : toutes les impressions (base, illustrations alternatives, réimpressions, DON!!), avec recherche par nom et filtres par set, couleur, type, rareté, attribut, effet, mot-clé, trait, illustrateur, coût et puissance.
- **Fiche carte** : visionneuse 3D, caractéristiques, effets structurés, traits, produits d'origine et toutes les versions de la carte.
- **Sets** : boosters, extra boosters, premium boosters, starter decks et promos, avec leurs cartes et les produits qui les contiennent (double packs, illustration boxes, tins).
- **Banlist** : cartes bannies, restreintes, paires interdites et historique.
- **Sleeves** : simulateur qui glisse n'importe quelle carte dans une sleeve officielle, à faire tourner en 3D.
- **Langues** : interface en anglais et en français. La première visite suit la langue du navigateur (anglais par défaut), le choix est ensuite gardé dans un cookie. Les données des cartes restent en anglais, comme imprimées.

**L'API**

REST, lecture seule, sans clé ni inscription, CORS ouvert, 120 requêtes par minute et par IP. Décrite en OpenAPI 3.1 (`/api/openapi.json`), documentée sur `/api-docs` et testable dans Swagger UI (`/api-docs/swagger`).

```sh
curl "http://localhost:3000/api/cards?q=luffy&color=Red&limit=5"
```

Routes, paramètres et erreurs : [docs/api.md](docs/api.md).

## Stack

- [Nuxt 4](https://nuxt.com) (Vue 3, Nitro) avec [Tailwind CSS 4](https://tailwindcss.com) et [`@nuxtjs/i18n`](https://i18n.nuxtjs.org)
- [PostgreSQL 17](https://www.postgresql.org) et [Prisma 7](https://www.prisma.io)
- [Zod](https://zod.dev) : un seul schéma valide les cartes, des scripts d'import jusqu'à l'API
- [Vitest](https://vitest.dev) et `@nuxt/test-utils` pour les tests, ESLint et Prettier pour le style

## Prérequis

- Node.js 24
- Docker (pour PostgreSQL), ou un PostgreSQL 17 accessible
- ffmpeg dans le `PATH`, seulement pour `npm run scrape-sleeves`

## Démarrage

```sh
npm install
cp .env.example .env          # les valeurs par défaut correspondent à docker-compose.yml
docker compose up -d          # PostgreSQL sur le port 5432
npx prisma migrate deploy     # crée les tables
```

Le dossier `data/` n'est pas versionné (sauf les fichiers tenus à la main : corrections, banlist, produits, sleeves…). Pour remplir une base vide, on récupère les cartes depuis la liste officielle puis on les importe :

```sh
npm run scrape -- --all       # pages HTML de la liste officielle  → data/raw/scraped/
npm run parse                 # un JSON par set                    → data/parsed/
npm run normalize             # validation et corrections          → data/normalized/
npm run import                # sets et cartes en base (idempotent)
npm run images                # images des cartes                  → data/images/cards/
```

Puis, selon les pages dont on a besoin :

```sh
npm run set-images            # visuel de chaque set
npm run banlist               # data/banlist.json → base
npm run products              # data/products.json → base, avec les visuels
npm run scrape-sleeves        # sleeves officielles et leur illustration (ffmpeg)
npm run sleeves               # data/sleeves.json → base
```

Enfin :

```sh
npm run dev                   # http://localhost:3000
```

Le détail de chaque étape et du format des données est dans [docs/card-data.md](docs/card-data.md).

> Après un `npm run import` sur un serveur déjà lancé, les réponses de l'API restent en cache jusqu'à une heure : videz-le avec `DELETE /api/admin/cache` (voir [Administration](docs/api.md#administration)). En développement, supprimez `.nuxt/cache/nitro/routes`.

## Scripts

| Commande                                                 | Rôle                                                                        |
| -------------------------------------------------------- | --------------------------------------------------------------------------- |
| `npm run dev`                                            | Serveur de développement                                                    |
| `npm run build`, `npm run preview`                       | Build de production et aperçu local                                         |
| `npm run lint`, `npm run format`                         | ESLint, puis Prettier sur tout le projet                                    |
| `npm run typecheck`                                      | Vérification des types (`vue-tsc`)                                          |
| `npm run test`                                           | Tests unitaires, base de données puis serveur                               |
| `npm run scrape -- --all` / `-- OP-01 ST-01`             | Pages de la liste officielle, toutes ou par set                             |
| `npm run parse`, `npm run normalize`                     | Pages HTML → JSON par set → JSON validé                                     |
| `npm run import`                                         | Import en base ; une carte saisie à la main (`MANUAL`) n'est jamais écrasée |
| `npm run images` / `-- OP-01`                            | Images des cartes, toutes ou par set                                        |
| `npm run set-images`                                     | Visuel de chaque set                                                        |
| `npm run banlist`, `npm run products`, `npm run sleeves` | Chargement des fichiers tenus à la main dans `data/`                        |
| `npm run scrape-sleeves`                                 | Sleeves officielles et leur illustration                                    |
| `npm run convert-don -- <dossier>`                       | Conversion d'une extraction de cartes DON!! vers `data/don-cards.json`      |

## Configuration

Tout se règle par variables d'environnement (voir [.env.example](.env.example)).

| Variable                                                                                                             | Rôle                                                                                               |
| -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `DATABASE_URL`                                                                                                       | Base PostgreSQL du site                                                                            |
| `TEST_DATABASE_URL`                                                                                                  | Base dédiée aux tests, vidée et rechargée à chaque lancement                                       |
| `NUXT_PUBLIC_SITE_URL`                                                                                               | Adresse publique (URL canoniques, aperçus de liens, sitemap) ; vide en local                       |
| `NUXT_ADMIN_TOKEN`                                                                                                   | Jeton de l'API d'administration (`/api/admin/*`) ; vide, elle reste fermée                         |
| `NUXT_RATE_LIMIT_MAX`, `NUXT_RATE_LIMIT_ADMIN_MAX`, `NUXT_RATE_LIMIT_WINDOW_SECONDS`                                 | Limitation du débit (120 et 20 requêtes par 60 s par défaut)                                       |
| `NUXT_RATE_LIMIT_TRUST_PROXY`                                                                                        | `true` derrière un proxy ou un CDN qui renseigne `X-Forwarded-For`                                 |
| `NUXT_IMAGES_DIR`, `NUXT_DON_IMAGES_DIR`, `NUXT_SET_IMAGES_DIR`, `NUXT_PRODUCT_IMAGES_DIR`, `NUXT_SLEEVE_IMAGES_DIR` | Dossiers des images servies (par défaut sous `data/images/`) ; en production, un volume persistant |

## Langues de l'interface

Les textes de l'interface sont dans [`i18n/locales/`](i18n/locales/), un fichier JSON par langue. Pour en ajouter une : créer `i18n/locales/<code>.json` avec les mêmes clés que `en.json`, puis l'ajouter à la liste `i18n.locales` de [`nuxt.config.ts`](nuxt.config.ts). Un test vérifie que chaque langue a toutes les clés et les mêmes variables.

## Tests

```sh
docker compose up -d
npm run test
```

Trois projets Vitest tournent l'un après l'autre : `unit` (fonctions pures), `db` (import de bout en bout) et `server` (le vrai serveur Nuxt appelé en HTTP), sur une base de test distincte. Détails : [docs/testing.md](docs/testing.md). La CI GitHub Actions lance lint, Prettier, typecheck, tests et build à chaque push.

## Organisation

```text
app/          le site (pages, composants, composables)
server/       l'API et les routes d'images (Nitro)
shared/       schémas Zod et listes de valeurs communes au site, à l'API et aux scripts
prisma/       schéma et migrations
scripts/      récupération, normalisation et import des données
i18n/         traductions de l'interface
data/         données récupérées et fichiers tenus à la main (en partie hors git)
docs/         documentation détaillée
test/         tests unitaires, base de données et serveur, avec leurs fixtures
```

## Documentation

- [docs/api.md](docs/api.md) : l'API publique et l'API d'administration
- [docs/card-data.md](docs/card-data.md) : format des cartes, chaîne de traitement, corrections manuelles
- [docs/sources.md](docs/sources.md) : sources de données et choix de collecte
- [docs/site.md](docs/site.md) : le site et son accessibilité
- [docs/testing.md](docs/testing.md) : organisation des tests

## Contribuer

Le travail se fait sur `dev`, une branche par évolution, mergée dans `dev` ; `dev` part ensuite dans `main` par pull request. Les messages de commit suivent [Conventional Commits](https://www.conventionalcommits.org) (`feat:`, `fix:`, `chore:`…).

Une erreur dans une carte, un détenteur de droits qui souhaite le retrait d'un contenu, une suggestion : [ouvrez une issue](https://github.com/BileulDevs/Punk-Records/issues).
