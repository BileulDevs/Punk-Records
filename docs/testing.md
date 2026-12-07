# Tests

```sh
docker compose up -d   # PostgreSQL, base de test comprise
npx playwright-core install chromium   # une fois, pour les tests e2e
npm run test           # unit, puis db, puis server, puis e2e
```

`TEST_DATABASE_URL` doit être défini (voir `.env.example`). La base de test est créée et migrée au lancement, puis vidée et rechargée avec le jeu de données de [`test/fixtures/`](../test/fixtures/) (12 impressions, 5 sets ; voir [card-data.md](card-data.md#jeu-de-données-de-test)). Elle n'est jamais la base de développement : les helpers refusent de tourner si les deux URL sont identiques.

## Projets Vitest

| Projet   | Dossier        | Ce qu'il teste                                                                                                                                             |
| -------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `unit`   | `test/unit/`   | Fonctions pures : scraping, parsing, normalisation, schémas, rapport d'import, erreurs, OpenAPI                                                            |
| `db`     | `test/db/`     | Import de bout en bout dans la base de test (création, idempotence, protection `MANUAL`)                                                                   |
| `server` | `test/server/` | Le vrai serveur Nuxt (build de production) sur la base de test, appelé en HTTP                                                                             |
| `e2e`    | `test/e2e/`    | Parcours de fumée dans Chromium (accueil, filtres, fiche carte, onglet produits, 404), chaque page passée à axe (violations WCAG A/AA graves ou critiques) |

Les projets tournent l'un après l'autre et les fichiers `db`, `server` et `e2e` un par un, puisqu'ils partagent la base de test. En CI, un service PostgreSQL fournit cette base ([`.github/workflows/ci.yml`](../.github/workflows/ci.yml)).

## Routes couvertes par les tests `server`

| Route                       | Nominal | 400 | 404 | 429 |
| --------------------------- | :-----: | :-: | :-: | :-: |
| `GET /api/cards`            |    ✓    |  ✓  |     |     |
| `GET /api/cards/:code`      |    ✓    |  ✓  |  ✓  |     |
| `GET /api/sets`             |    ✓    |     |     |  ✓  |
| `GET /api/sets/:code`       |    ✓    |  ✓  |  ✓  |     |
| `GET /api/sets/:code/cards` |    ✓    |  ✓  |  ✓  |     |
| `GET /api/openapi.json`     |    ✓    |     |     |     |
| `GET /api/health`           |    ✓    |     |     |     |
| Route `/api` inconnue       |         |     |  ✓  |     |

Le 429 est testé sur une route (avec des limites abaissées à 3 et 2 requêtes) : le compteur est commun à tout `/api`, les autres routes passent par le même middleware. `/api/health` est aussi testé sans base joignable (503, sans la cause). Les tests `server` vérifient aussi le format d'erreur, le 405, les en-têtes de cache (`ETag`, 304) et CORS.
