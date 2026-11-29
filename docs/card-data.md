# Données des cartes

Format figé le 2026-11-28 à partir des données réelles : 5 118 impressions, 62 pages de la liste officielle anglaise (voir [sources.md](sources.md)). Le schéma de référence est `CardInputSchema` dans [`shared/schemas/card.ts`](../shared/schemas/card.ts) ; ce document en explique les choix.

## Chaîne de traitement

```text
npm run scrape -- --all   pages HTML brutes        data/raw/scraped/
npm run parse             JSON par set              data/parsed/
npm run normalize         JSON validé par set       data/normalized/  (rejets : data/rejects/)
npm run import            sets et cartes en base    PostgreSQL (idempotent)
npm run images            images des cartes         data/images/cards/ (NUXT_IMAGES_DIR)
```

`data/` est ignoré par git, sauf [`data/corrections.json`](../data/corrections.json).

## Une entrée = une impression

Une carte est identifiée par `code` + `artVariant`. Le même code (par exemple `OP01-001`) existe en plusieurs impressions :

| `artVariant` | Sens                                             | Nombre |
| ------------ | ------------------------------------------------ | -----: |
| `null`       | Impression de base                               |  2 969 |
| `p1` … `p10` | Illustration alternative (parallèle)             |  1 737 |
| `r1`, `r2`…  | Réimpression dans un autre produit (même numéro) |    412 |

Le suffixe officiel est gardé tel quel : il est lisible, identique au nom des images du site, et sépare les deux familles. Toute variante a son impression de base.

Une impression peut varier de sa base :

- **rareté** : 159 variantes sont `SP CARD` ou `TR` ;
- **block icon** : 107 réimpressions récentes ont un autre bloc, dont `X` ;
- **mise en forme du texte** : retours à la ligne différents (les `effects` structurés restent identiques).

Le texte et les stats d'une variante restent donc stockés par impression, sans être recopiés depuis la base.

## En base

Le modèle Prisma ([`prisma/schema.prisma`](../prisma/schema.prisma)) a deux tables :

- **`CardSet`** : un set par code (`OP-01`, `P`…), avec son nom de produit.
- **`Card`** : une ligne par impression, rattachée à son set. Les champs reprennent ceux du schéma Zod ci-dessous ; `type`, `colors` et `source` sont des enums PostgreSQL, `effects` est en JSON.

La clé primaire d'une carte est son **identifiant officiel** (`id` = `OP01-001`, `OP01-001_p1`), à côté de `code` et `artVariant` : une contrainte unique sur `(code, artVariant)` laisserait passer deux impressions de base, puisque PostgreSQL considère deux `null` comme différents. La colonne `searchName` sert à la recherche `q` : le nom en minuscules, sans accents ni ponctuation (`searchKey` dans [`shared/search.ts`](../shared/search.ts)). L'import la calcule ; elle n'est pas renvoyée par l'API. Il n'y a pas de champ `verified` : il servait à relire les cartes issues de l'OCR, abandonné en v1.

## Champs

| Champ              | Format                                                                         | Cas particuliers                                                                                                                                                                                                                                     |
| ------------------ | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `code`             | `OP01-001`, `P-001`                                                            | Les promos ont un numéro sans set (`P-001`).                                                                                                                                                                                                         |
| `set`              | `OP-01`, `ST-15`, `PRB-01`, `P`                                                | Tiré du numéro de carte. Une carte d'OP-01 réimprimée dans un PRB reste dans `OP-01`.                                                                                                                                                                |
| `type`             | `Leader`, `Character`, `Event`, `Stage`                                        | Aucune carte DON!! dans la liste officielle.                                                                                                                                                                                                         |
| `rarity`           | `L C UC R SR SEC P SP CARD TR`                                                 | `SP CARD` et `TR` n'existent que sur des variantes.                                                                                                                                                                                                  |
| `colors`           | Liste, au moins une                                                            | 170 cartes bicolores, toutes des Leaders.                                                                                                                                                                                                            |
| `cost`             | Entier ≥ 0                                                                     | Absent (`null`) pour les Leaders, obligatoire sinon. Le site affiche « - » pour 43 Events à coût 0 : la normalisation les met à **0**.                                                                                                               |
| `life`             | Entier                                                                         | Leaders seulement (le site le met dans la case « Cost »).                                                                                                                                                                                            |
| `power`, `counter` | Entier ou `null`                                                               | Pas de puissance pour les Events et les Stages ; 1 071 Characters n'ont pas de counter.                                                                                                                                                              |
| `attribute`        | Liste                                                                          | `?` est imprimé sur Imu (OP13-079) et Saint Gunko (OP18-065). Quelques cartes ont deux attributs.                                                                                                                                                    |
| `traits`           | Liste                                                                          | Casse d'origine conservée (noms propres : `SMILE`, `FILM`).                                                                                                                                                                                          |
| `block`            | `"1"` à `"9"` ou `"X"`                                                         | Texte, car certaines cartes affichent `X`. Une impression d'OP-15 n'en a pas.                                                                                                                                                                        |
| `keywords`         | `Blocker`, `Rush`, `Rush: Character`, `Double Attack`, `Banish`, `Unblockable` | Mots-clés permanents seulement, sans leur texte de rappel. Un mot-clé accordé par un effet (« gains [Rush] ») reste dans le texte de l'effet.                                                                                                        |
| `effects`          | Une entrée par capacité                                                        | Voir ci-dessous.                                                                                                                                                                                                                                     |
| `trigger`          | Texte ou `null`                                                                | Sans le préfixe `[Trigger]`. 384 Characters ont un trigger.                                                                                                                                                                                          |
| `effectText`       | Texte officiel ou `null`                                                       | 438 cartes sans texte (vanilla).                                                                                                                                                                                                                     |
| `imageUrl`         | URL https absolue                                                              | Sans le paramètre anti-cache `?261124` du site, commun à toutes les images.                                                                                                                                                                          |
| `obtainedFrom`     | Liste de produits                                                              | Une impression peut venir de plusieurs produits ; une seule n'en indique aucun (ST14-010_r1).                                                                                                                                                        |
| `sourceUrl`        | URL https ou `null`                                                            | Lien vers la carte sur la liste officielle. Le site n'a pas de page par carte : c'est une recherche par numéro (`/cardlist/?freewords=OP01-001`), qui affiche l'impression et ses variantes. `null` pour une carte saisie à la main absente du site. |
| `source`           | `SCRAPED` ou `MANUAL`                                                          | `MANUAL` pour une carte saisie ou corrigée à la main ; une carte corrigée garde son `sourceUrl`. Pas d'OCR en v1, donc pas de champ `verified`.                                                                                                      |

## Effets structurés

```json
{
  "timing": "whenAttacking",
  "don": 1,
  "turn": "yours",
  "oncePerTurn": true,
  "text": "K.O. up to 1 of your opponent's Characters with a cost of 3 or less."
}
```

- `timing` : `passive` (aucun tag de déclenchement : effet continu ou déclencheur écrit en toutes lettres), `onPlay`, `whenAttacking`, `activateMain`, `main`, `counter`, `onKO`, `endOfYourTurn`, `onYourOpponentsAttack`, `onBlock`, `trigger`.
- `don`, `turn` (`yours` / `opponents`) et `oncePerTurn` n'apparaissent que s'ils s'appliquent.
- Le site colle parfois deux capacités sur une ligne (`…your Leader.[On Your Opponent's Attack] …`) : elles sont séparées.
- Les options `•` d'un « Choose one: » et le texte de rappel d'un mot-clé accordé restent dans la capacité qui les précède.
- Un nom de carte entre crochets dans le texte (`[Monkey.D.Luffy]`) n'est pas un tag. Un tag inconnu en début de capacité est signalé dans `data/parsed/parse-log.json`.

## Corrections manuelles

La liste officielle contient quelques erreurs. Elles sont corrigées dans [`data/corrections.json`](../data/corrections.json), versionné, et appliquées par `npm run normalize` :

```json
{
  "code": "ST11-005",
  "artVariant": null,
  "fields": { "traits": ["Music", "FILM"] },
  "reason": "Untranslated Japanese trait on the official English list."
}
```

- Une correction vise une seule impression ; la carte corrigée passe en `source: "MANUAL"` et reste validée par le schéma.
- Une correction qui ne correspond à aucune carte, ou qui nomme un champ inconnu, fait échouer la normalisation.

Corrections actuelles :

| Impression    | Erreur sur le site                                                   | Correction                     |
| ------------- | -------------------------------------------------------------------- | ------------------------------ |
| `ST11-005`    | Trait japonais `音楽` (ses variantes p1 et p2 : `Music`)             | `traits: ["Music", "FILM"]`    |
| `EB01-023_p1` | 8000 de puissance et 1000 de counter, seule de ses trois impressions | `power: 6000`, `counter: null` |

## Faire évoluer le format

Un nouveau set peut apporter une nouvelle rareté, un nouveau mot-clé ou un nouveau tag d'effet. Dans ce cas, la normalisation rejette les cartes concernées ou le parseur signale un tag inconnu. Il faut alors ajouter la valeur aux listes de `shared/schemas/card.ts`, et au tableau des tags de `scripts/effects.ts` pour un tag d'effet.

## Import en base

`npm run import` lit `data/normalized/`, revalide chaque carte avec le schéma, puis écrit set par set dans une transaction :

- un set est créé ou mis à jour avec son nom de produit (lu dans la page d'accueil en cache) ;
- une carte absente est créée, une carte modifiée est mise à jour, une carte identique n'est pas touchée : relancer l'import ne change rien ;
- une carte `MANUAL` en base n'est jamais écrasée par une version `SCRAPED` (une correction faite en base est conservée), mais une carte `MANUAL` venue de `data/corrections.json` la met à jour ;
- aucune carte n'est supprimée.

## Rapport d'import

Chaque `npm run import` se termine par un rapport, affiché dans la console et enregistré dans `data/reports/import-<date>.json` :

- **compteurs** : cartes créées, mises à jour, inchangées, conservées `MANUAL`, et rejetées à la dernière normalisation (`data/rejects/`) ;
- **cartes `MANUAL`** en base, avec la raison de `data/corrections.json`, ou « edited in the database » pour une carte modifiée directement en base ;
- **écarts entre impressions d'un même numéro** sur les champs de jeu (type, couleurs, coût, vie, puissance, counter), avec la valeur de chaque impression. C'est ce contrôle qui a révélé l'erreur d'EB01-023_p1 : un écart signale le plus souvent une erreur de la liste officielle, à corriger dans `data/corrections.json`.

## Jeu de données de test

[`test/fixtures/normalized/`](../test/fixtures/normalized/) contient 12 vraies impressions réparties sur 5 sets, au format de `data/normalized/`, avec leur [`corrections.json`](../test/fixtures/corrections.json). Elles couvrent les cas particuliers :

| Impression(s)             | Cas                                         |
| ------------------------- | ------------------------------------------- |
| `OP01-001`, `OP01-001_p1` | Leader et sa variante parallèle             |
| `OP01-006`, `OP01-006_r1` | Réimpression                                |
| `OP01-037`                | Character avec counter et trigger           |
| `OP02-068`                | Event à coût 0 (« - » sur le site)          |
| `OP02-024`                | Stage                                       |
| `EB01-023`, `_p1`, `_p2`  | Variante corrigée à la main (`MANUAL`)      |
| `ST11-005`                | Carte de base corrigée à la main (`MANUAL`) |
| `P-001`                   | Promo                                       |

Les tests `db` ([`test/db/`](../test/db/)) chargent ce jeu dans une base séparée, `TEST_DATABASE_URL` (voir `.env.example`), jamais dans la base de développement : `loadFixtures()` vide la base puis lance le vrai import. La base est créée et migrée au lancement des tests ; en local, seul le conteneur Docker doit tourner. La CI démarre un service PostgreSQL pour ces tests.

## Images

Le site officiel sert ses images avec `Cross-Origin-Resource-Policy: same-site` : les navigateurs refusent de les afficher sur un autre domaine. Punk-Records les télécharge donc et les sert lui-même, sans service externe.

- `npm run images` (ou `npm run images -- OP-01` pour certains sets) télécharge depuis `imageUrl` les images absentes du dossier, une toutes les 2 secondes, sous le nom de l'impression (`OP01-001.png`, `OP01-001_p1.png`). Un passage complet prend un peu moins de 3 heures ; les suivants ne récupèrent que les nouvelles cartes.
- Le dossier est `NUXT_IMAGES_DIR` (par défaut `data/images/cards`, ignoré par git), environ 1,6 Go pour toutes les impressions (320 Ko en moyenne). En production, c'est un volume persistant ; il n'a pas besoin de sauvegarde, puisque le script peut tout retélécharger.
- Le site les sert sur `/images/cards/<id>.png` ([`server/routes/images/cards/[file].get.ts`](../server/routes/images/cards/%5Bfile%5D.get.ts)), avec un cache navigateur de 30 jours. Une image absente répond 404 et la page affiche « Image indisponible ».
- Les images de la liste officielle portent un filigrane « SAMPLE ».
