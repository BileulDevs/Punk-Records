# Sources de données

Vérifié le 2026-11-28. À revoir avant chaque import complet : un site peut changer sa structure, son `robots.txt` ou ses conditions.

Les noms, textes et illustrations des cartes appartiennent à leurs détenteurs de droits (Eiichiro Oda / Shueisha / Toei Animation / Bandai). Punk-Records n'est pas affilié à eux. Ce document n'est pas un avis juridique.

## Sources étudiées

| Source                      | URL                                        | Licence / conditions                                                                                                                                          | `robots.txt`                         | Rôle                  |
| --------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ | --------------------- |
| Liste officielle (anglais)  | https://en.onepiece-cardgame.com/cardlist/ | Site de Bandai, contenu sous droits. Aucune page de conditions d'utilisation propre au site trouvée ; seule une politique de confidentialité Bandai est liée. | Absent (404) : aucune règle déclarée | **Source principale** |
| Liste officielle (français) | https://fr.onepiece-cardgame.com/cardlist/ | Comme la version anglaise                                                                                                                                     | Absent (404)                         | Non utilisée en v1    |
| OPTCG API                   | https://optcgapi.com/                      | « Free for anyone to use », données de la version anglaise, droits attribués à Oda, Bandai, Shonen Jump et Viz Media                                          | Absent (404)                         | Recoupement           |
| Limitless TCG               | https://onepiece.limitlesstcg.com/cards    | Page légale générale (https://limitlesstcg.com/legal), sans clause sur la collecte automatisée                                                                | `Disallow:` vide : tout est autorisé | Recoupement ponctuel  |
| API TCG                     | https://www.apitcg.com/                    | Non étudié plus loin                                                                                                                                          | `Disallow: /api/`                    | Écartée               |

### Liste officielle anglaise

- Un formulaire liste environ 112 séries (paramètre `series`) : boosters OP-01 à OP-18, starters ST-01 à ST-36, extra boosters EB, premium boosters PRB, promos et autres.
- Chaque carte est rendue en HTML texte dans un bloc `<dl class="modalCol" id="<code>">`. Les variantes d'illustration ont un suffixe (`OP17-119_p2`).
- Champs visibles : code, rareté, type, nom, coût ou vie, attribut, puissance, counter, couleur(s), block icon, types (traits), effet, trigger, set d'origine (« Information Obtained »), image (`../images/cardlist/card/<code>.png`).

### Liste officielle française

Elle ne couvre qu'environ 39 séries (de l'OP-09 et des starters récents à aujourd'hui) : les premiers sets manquent. Elle pourra servir pour des données multilingues après la v1.

## Règles de collecte

- `User-Agent` explicite qui nomme le projet et un moyen de contact.
- Au plus une requête toutes les 2 secondes vers un même site.
- Pages brutes mises en cache dans `data/raw/scraped/` : un set déjà en cache n'est jamais retéléchargé.
- On ne stocke que des liens vers les images, jamais les fichiers eux-mêmes.

## Décisions

### Langue

**Anglais.** Le site officiel anglais couvre tous les sets depuis OP-01 et c'est la langue des sources de recoupement. L'interface du site peut rester en français.

### Sets de la v1

**Tous les sets** listés par le site officiel anglais : OP, ST, EB, PRB, promos et autres.

### Origine de chaque champ

Tous les champs sont lisibles en texte sur la liste officielle : le **scraping est la source par défaut** (`source = SCRAPED`).

| Champ        | Méthode  | Origine sur la liste officielle                  |
| ------------ | -------- | ------------------------------------------------ |
| `code`       | Scraping | `id` du bloc et en-tête de la carte              |
| `artVariant` | Scraping | Suffixe `_pN` ou `_rN` de l'`id` (absent = null) |
| `name`       | Scraping | Nom de la carte                                  |
| `type`       | Scraping | En-tête (LEADER, CHARACTER, EVENT, STAGE, DON!!) |
| `colors`     | Scraping | Ligne « Color », séparée par `/`                 |
| `cost`       | Scraping | Ligne « Cost » (absente pour les Leaders)        |
| `life`       | Scraping | Ligne « Life » (Leaders)                         |
| `power`      | Scraping | Ligne « Power »                                  |
| `counter`    | Scraping | Ligne « Counter » (`-` = aucun)                  |
| `attribute`  | Scraping | Ligne « Attribute »                              |
| `traits`     | Scraping | Ligne « Type », séparée par `/`                  |
| `rarity`     | Scraping | En-tête (C, UC, R, SR, SEC, L, SP…)              |
| `effect`     | Scraping | Ligne « Effect »                                 |
| `trigger`    | Scraping | Ligne « Trigger » si présente                    |
| `imageUrl`   | Scraping | `src` de l'image de la carte                     |
| set          | Scraping | Ligne « Information Obtained »                   |

### OCR : non utilisé en v1

Décidé le 2026-11-28, après le scraping complet (62 pages, promos et « Other Product Card » comprises) : aucune carte ne manque à la liste officielle et chaque champ y est déjà en texte. L'OCR n'apporterait que des erreurs de lecture. Les US d'OCR (US-09, US-10, US-42) sont fermées comme non planifiées.

- Le recoupement des champs critiques (code, coût, puissance) se fait avec une autre source texte, OPTCG API, et les écarts sont listés dans le rapport d'import.
- Une carte absente de la liste officielle serait saisie à la main (`source = MANUAL`). Ordre de priorité : MANUAL, puis SCRAPED.
- L'OCR ne redeviendrait utile que si la liste officielle cessait de publier les données des cartes.
