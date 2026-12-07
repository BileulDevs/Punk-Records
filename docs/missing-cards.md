# Cartes manquantes

Rapport du 7 décembre 2026 : les impressions qui existent mais qui ne sont pas dans Punk-Records. La liste complète, une ligne par impression, est dans [`missing-cards.csv`](missing-cards.csv).

## Méthode

Punk-Records ne reprend que la liste officielle anglaise (`en.onepiece-cardgame.com`), plus les DON!! d’une extraction Cardmarket et 26 TR étrangères. Elle a été comparée à quatre références :

- **TCGplayer** (catalogue anglais complet, 7 574 cartes, sans les produits scellés) : promos, cartes tamponnées, decks et DON!! que la liste officielle anglaise ne contient pas.
- **Liste officielle japonaise** (`www.onepiece-cardgame.com`, 5 274 impressions) : impressions sorties seulement au Japon. Les sites Asie (anglais, 5 188 impressions) reprennent la même liste et n’ajoutent rien.
- **Liste officielle chinoise** (API du site `onepiece-cardgame.cn`, 5 264 impressions) : impressions sorties seulement en Chine.
- **Liste officielle française** : 23 impressions de plus que l’anglaise, soit les TR françaises déjà présentes (`-FR`) ; rien d’autre.

L’application mobile OP.TCG n’a pas pu être consultée (pas d’accès depuis cet environnement).

Chaque site numérote ses variantes à sa façon (`OP05-119_p6` est une SEC d’OP-09 en anglais et une SP au Japon) : les impressions ont été appariées numéro par numéro selon leur produit d’origine (booster, deck, promo), pas par identifiant. Ce qui reste sans partenaire est listé ici. Limites :

- **Appariement automatique** : quelques lignes peuvent être des faux positifs, surtout quand un numéro a beaucoup d’impressions promo. À vérifier avant import.
- **TCGplayer découpe parfois une même carte** en plusieurs fiches (Online / Offline Regional, Participant / Winner) : ce sont souvent de vraies impressions (tampon différent), mais pas toujours.
- **DON!!** : ils n’ont pas de numéro ; l’appariement se fait sur le nom, le set, le volume de Double Pack et la dorure. Les 47 restants sont à vérifier un par un.
- **Une même carte peut figurer deux fois** : un produit sorti en anglais et au Japon (Premium Card Collection Live Action vol.2…) apparaît dans la partie TCGplayer et dans la partie japonaise.

## Résumé

| Catégorie                                                                                    | Source    | Impressions |
| -------------------------------------------------------------------------------------------- | --------- | ----------- |
| Promos anglaises (tournois, judge, regionals, championnats, magazines, coffrets…)            | TCGplayer | 749         |
| Cartes « Release Event » des avant-premières (communes et peu communes ; tampon à confirmer) | TCGplayer | 1257        |
| Starter decks ST-01 à ST-04 « Super Pre-Release Edition »                                    | TCGplayer | 59          |
| Decks hors liste (Learn Together LT01, Set Sail SD01, Demo Deck, Revision Pack)              | TCGplayer | 124         |
| Impressions de boosters absentes (Dash Pack, Box Topper…)                                    | TCGplayer | 18          |
| Produits annoncés pas encore listés (EB-06, OP-19, ST-37, ST-38)                             | TCGplayer | 9           |
| DON!! à vérifier                                                                             | TCGplayer | 47          |
| Impressions sorties seulement au Japon                                                       | Liste JP  | 318         |
| Impressions sorties seulement en Chine                                                       | Liste CN  | 239         |
| **Total**                                                                                    |           | **2820**    |

## Promos anglaises

Cartes promo vendues ou distribuées en anglais (tournois, judges, regionals, championnats, coffrets, magazines…) absentes de la liste officielle anglaise, par produit.

<details><summary><strong>Offline Regional 2023</strong> (35)</summary>

| Numéro   | Carte             | Version                             | TCGplayer                                         |
| -------- | ----------------- | ----------------------------------- | ------------------------------------------------- |
| OP01-006 | Otama             | Offline Regional 2023 [Finalist]    | [fiche](https://www.tcgplayer.com/product/514165) |
| OP01-006 | Otama             | Offline Regional 2023 [Participant] | [fiche](https://www.tcgplayer.com/product/514167) |
| OP01-006 | Otama             | Offline Regional 2023 [Winner]      | [fiche](https://www.tcgplayer.com/product/514173) |
| OP02-035 | Trafalgar Law     | Offline Regional 2023 [Participant] | [fiche](https://www.tcgplayer.com/product/483174) |
| OP02-035 | Trafalgar Law     | Offline Regional 2023 [Winner]      | [fiche](https://www.tcgplayer.com/product/483177) |
| OP02-053 | Crocodile         | Offline Regional 2023 [Finalist]    | [fiche](https://www.tcgplayer.com/product/514176) |
| OP02-053 | Crocodile         | Offline Regional 2023 [Participant] | [fiche](https://www.tcgplayer.com/product/514179) |
| OP02-053 | Crocodile         | Offline Regional 2023 [Winner]      | [fiche](https://www.tcgplayer.com/product/514177) |
| OP02-098 | Koby              | Offline Regional 2023 [Finalist]    | [fiche](https://www.tcgplayer.com/product/483179) |
| OP02-098 | Koby              | Offline Regional 2023 [Participant] | [fiche](https://www.tcgplayer.com/product/483178) |
| OP02-098 | Koby              | Offline Regional 2023 [Winner]      | [fiche](https://www.tcgplayer.com/product/483180) |
| OP03-026 | Kuroobi           | Offline Regional 2023 [Finalist]    | [fiche](https://www.tcgplayer.com/product/514183) |
| OP03-026 | Kuroobi           | Offline Regional 2023 [Participant] | [fiche](https://www.tcgplayer.com/product/514185) |
| OP03-026 | Kuroobi           | Offline Regional 2023 [Winner]      | [fiche](https://www.tcgplayer.com/product/514184) |
| OP03-069 | Minorhinoceros    | Offline Regional 2023 [Finalist]    | [fiche](https://www.tcgplayer.com/product/514186) |
| OP03-069 | Minorhinoceros    | Offline Regional 2023 [Participant] | [fiche](https://www.tcgplayer.com/product/514188) |
| OP03-069 | Minorhinoceros    | Offline Regional 2023 [Winner]      | [fiche](https://www.tcgplayer.com/product/514187) |
| OP03-086 | Spandam           | Offline Regional 2023 [Finalist]    | [fiche](https://www.tcgplayer.com/product/514189) |
| OP03-086 | Spandam           | Offline Regional 2023 [Participant] | [fiche](https://www.tcgplayer.com/product/514192) |
| OP03-086 | Spandam           | Offline Regional 2023 [Winner]      | [fiche](https://www.tcgplayer.com/product/514190) |
| OP03-109 | Charlotte Chiffon | Offline Regional 2023 [Finalist]    | [fiche](https://www.tcgplayer.com/product/514195) |
| OP03-109 | Charlotte Chiffon | Offline Regional 2023 [Participant] | [fiche](https://www.tcgplayer.com/product/514198) |
| OP03-109 | Charlotte Chiffon | Offline Regional 2023 [Winner]      | [fiche](https://www.tcgplayer.com/product/514197) |
| ST01-004 | Sanji             | Offline Regional 2023 [Finalist]    | [fiche](https://www.tcgplayer.com/product/483183) |
| ST01-004 | Sanji             | Offline Regional 2023 [Participant] | [fiche](https://www.tcgplayer.com/product/483182) |
| ST01-004 | Sanji             | Offline Regional 2023 [Winner]      | [fiche](https://www.tcgplayer.com/product/483184) |
| ST03-014 | Marshall.D.Teach  | Offline Regional 2023 [Finalist]    | [fiche](https://www.tcgplayer.com/product/483186) |
| ST03-014 | Marshall.D.Teach  | Offline Regional 2023 [Participant] | [fiche](https://www.tcgplayer.com/product/483185) |
| ST03-014 | Marshall.D.Teach  | Offline Regional 2023 [Winner]      | [fiche](https://www.tcgplayer.com/product/483187) |
| ST04-008 | Jack              | Offline Regional 2023 [Finalist]    | [fiche](https://www.tcgplayer.com/product/483192) |
| ST04-008 | Jack              | Offline Regional 2023 [Participant] | [fiche](https://www.tcgplayer.com/product/483189) |
| ST04-008 | Jack              | Offline Regional 2023 [Winner]      | [fiche](https://www.tcgplayer.com/product/483193) |
| ST07-008 | Charlotte Pudding | Offline Regional 2023 [Finalist]    | [fiche](https://www.tcgplayer.com/product/483197) |
| ST07-008 | Charlotte Pudding | Offline Regional 2023 [Participant] | [fiche](https://www.tcgplayer.com/product/483195) |
| ST07-008 | Charlotte Pudding | Offline Regional 2023 [Winner]      | [fiche](https://www.tcgplayer.com/product/483198) |

</details>

<details><summary><strong>Online Regional 2023</strong> (30)</summary>

| Numéro   | Carte             | Version                            | TCGplayer                                         |
| -------- | ----------------- | ---------------------------------- | ------------------------------------------------- |
| OP01-006 | Otama             | Online Regional 2023 [Finalist]    | [fiche](https://www.tcgplayer.com/product/514033) |
| OP01-006 | Otama             | Online Regional 2023 [Participant] | [fiche](https://www.tcgplayer.com/product/514032) |
| OP01-006 | Otama             | Online Regional 2023 [Winner]      | [fiche](https://www.tcgplayer.com/product/514048) |
| OP02-035 | Trafalgar Law     | Online Regional 2023 [Participant] | [fiche](https://www.tcgplayer.com/product/482218) |
| OP02-035 | Trafalgar Law     | Online Regional 2023 [Winner]      | [fiche](https://www.tcgplayer.com/product/482220) |
| OP02-053 | Crocodile         | Online Regional 2023 [Finalist]    | [fiche](https://www.tcgplayer.com/product/514035) |
| OP02-053 | Crocodile         | Online Regional 2023 [Participant] | [fiche](https://www.tcgplayer.com/product/514034) |
| OP02-053 | Crocodile         | Online Regional 2023 [Winner]      | [fiche](https://www.tcgplayer.com/product/514049) |
| OP02-098 | Koby              | Online Regional 2023 [Participant] | [fiche](https://www.tcgplayer.com/product/482221) |
| OP02-098 | Koby              | Online Regional 2023 [Winner]      | [fiche](https://www.tcgplayer.com/product/482223) |
| OP03-026 | Kuroobi           | Online Regional 2023 [Finalist]    | [fiche](https://www.tcgplayer.com/product/514037) |
| OP03-026 | Kuroobi           | Online Regional 2023 [Participant] | [fiche](https://www.tcgplayer.com/product/514036) |
| OP03-026 | Kuroobi           | Online Regional 2023 [Winner]      | [fiche](https://www.tcgplayer.com/product/514050) |
| OP03-069 | Minorhinoceros    | Online Regional 2023 [Finalist]    | [fiche](https://www.tcgplayer.com/product/514039) |
| OP03-069 | Minorhinoceros    | Online Regional 2023 [Participant] | [fiche](https://www.tcgplayer.com/product/514038) |
| OP03-069 | Minorhinoceros    | Online Regional 2023 [Winner]      | [fiche](https://www.tcgplayer.com/product/514051) |
| OP03-086 | Spandam           | Online Regional 2023 [Finalist]    | [fiche](https://www.tcgplayer.com/product/514041) |
| OP03-086 | Spandam           | Online Regional 2023 [Participant] | [fiche](https://www.tcgplayer.com/product/514040) |
| OP03-086 | Spandam           | Online Regional 2023 [Winner]      | [fiche](https://www.tcgplayer.com/product/514052) |
| OP03-109 | Charlotte Chiffon | Online Regional 2023 [Finalist]    | [fiche](https://www.tcgplayer.com/product/514043) |
| OP03-109 | Charlotte Chiffon | Online Regional 2023 [Participant] | [fiche](https://www.tcgplayer.com/product/514042) |
| OP03-109 | Charlotte Chiffon | Online Regional 2023 [Winner]      | [fiche](https://www.tcgplayer.com/product/514053) |
| ST01-004 | Sanji             | Online Regional 2023 [Participant] | [fiche](https://www.tcgplayer.com/product/482224) |
| ST01-004 | Sanji             | Online Regional 2023 [Winner]      | [fiche](https://www.tcgplayer.com/product/482226) |
| ST03-014 | Marshall.D.Teach  | Online Regional 2023 [Participant] | [fiche](https://www.tcgplayer.com/product/482227) |
| ST03-014 | Marshall.D.Teach  | Online Regional 2023 [Winner]      | [fiche](https://www.tcgplayer.com/product/482229) |
| ST04-008 | Jack              | Online Regional 2023 [Participant] | [fiche](https://www.tcgplayer.com/product/482230) |
| ST04-008 | Jack              | Online Regional 2023 [Winner]      | [fiche](https://www.tcgplayer.com/product/482232) |
| ST07-008 | Charlotte Pudding | Online Regional 2023 [Participant] | [fiche](https://www.tcgplayer.com/product/482233) |
| ST07-008 | Charlotte Pudding | Online Regional 2023 [Winner]      | [fiche](https://www.tcgplayer.com/product/482235) |

</details>

<details><summary><strong>CS 2023 Top Players Pack</strong> (18)</summary>

| Numéro   | Carte               | Version                             | TCGplayer                                         |
| -------- | ------------------- | ----------------------------------- | ------------------------------------------------- |
| OP01-039 | Killer              | CS 2023 Top Players Pack            | [fiche](https://www.tcgplayer.com/product/525674) |
| OP01-039 | Killer              | CS 2023 Top Players Pack [Finalist] | [fiche](https://www.tcgplayer.com/product/525675) |
| OP01-039 | Killer              | CS 2023 Top Players Pack [Winner]   | [fiche](https://www.tcgplayer.com/product/525676) |
| OP01-114 | X.Drake             | CS 2023 Top Players Pack            | [fiche](https://www.tcgplayer.com/product/525677) |
| OP01-114 | X.Drake             | CS 2023 Top Players Pack [Finalist] | [fiche](https://www.tcgplayer.com/product/525678) |
| OP01-114 | X.Drake             | CS 2023 Top Players Pack [Winner]   | [fiche](https://www.tcgplayer.com/product/525679) |
| OP04-100 | Capone"Gang"Bege    | CS 2023 Top Players Pack            | [fiche](https://www.tcgplayer.com/product/525680) |
| OP04-100 | Capone"Gang"Bege    | CS 2023 Top Players Pack [Finalist] | [fiche](https://www.tcgplayer.com/product/525681) |
| OP04-100 | Capone"Gang"Bege    | CS 2023 Top Players Pack [Winner]   | [fiche](https://www.tcgplayer.com/product/525682) |
| ST02-010 | Basil Hawkins       | CS 2023 Top Players Pack            | [fiche](https://www.tcgplayer.com/product/525683) |
| ST02-010 | Basil Hawkins       | CS 2023 Top Players Pack [Finalist] | [fiche](https://www.tcgplayer.com/product/525684) |
| ST02-010 | Basil Hawkins       | CS 2023 Top Players Pack [Winner]   | [fiche](https://www.tcgplayer.com/product/525685) |
| ST03-008 | Trafalgar Law       | CS 2023 Top Players Pack            | [fiche](https://www.tcgplayer.com/product/525686) |
| ST03-008 | Trafalgar Law       | CS 2023 Top Players Pack [Finalist] | [fiche](https://www.tcgplayer.com/product/525687) |
| ST03-008 | Trafalgar Law       | CS 2023 Top Players Pack [Winner]   | [fiche](https://www.tcgplayer.com/product/525688) |
| ST10-013 | Eustass"Captain"Kid | CS 2023 Top Players Pack            | [fiche](https://www.tcgplayer.com/product/525689) |
| ST10-013 | Eustass"Captain"Kid | CS 2023 Top Players Pack [Finalist] | [fiche](https://www.tcgplayer.com/product/525690) |
| ST10-013 | Eustass"Captain"Kid | CS 2023 Top Players Pack [Winner]   | [fiche](https://www.tcgplayer.com/product/525691) |

</details>

<details><summary><strong>CS 2023 Celebration Pack</strong> (14)</summary>

| Numéro   | Carte          | Version                  | TCGplayer                                         |
| -------- | -------------- | ------------------------ | ------------------------------------------------- |
| OP01-021 | Franky         | CS 2023 Celebration Pack | [fiche](https://www.tcgplayer.com/product/525306) |
| OP01-035 | Okiku          | CS 2023 Celebration Pack | [fiche](https://www.tcgplayer.com/product/525308) |
| P-006    | Monkey.D.Luffy | CS 2023 Celebration Pack | [fiche](https://www.tcgplayer.com/product/525310) |
| P-007    | Monkey.D.Luffy | CS 2023 Celebration Pack | [fiche](https://www.tcgplayer.com/product/525315) |
| P-008    | Yamato         | CS 2023 Celebration Pack | [fiche](https://www.tcgplayer.com/product/525317) |
| P-009    | Trafalgar Law  | CS 2023 Celebration Pack | [fiche](https://www.tcgplayer.com/product/525319) |
| P-010    | Kaido          | CS 2023 Celebration Pack | [fiche](https://www.tcgplayer.com/product/525323) |
| ST01-007 | Nami           | CS 2023 Celebration Pack | [fiche](https://www.tcgplayer.com/product/525324) |
| ST01-011 | Brook          | CS 2023 Celebration Pack | [fiche](https://www.tcgplayer.com/product/525325) |
| ST02-007 | Jewelry Bonney | CS 2023 Celebration Pack | [fiche](https://www.tcgplayer.com/product/525326) |
| ST03-007 | Sentomaru      | CS 2023 Celebration Pack | [fiche](https://www.tcgplayer.com/product/525328) |
| ST04-010 | Who's.Who      | CS 2023 Celebration Pack | [fiche](https://www.tcgplayer.com/product/525332) |
| ST04-011 | Black Maria    | CS 2023 Celebration Pack | [fiche](https://www.tcgplayer.com/product/525336) |
| ST06-006 | Tashigi        | CS 2023 Celebration Pack | [fiche](https://www.tcgplayer.com/product/525339) |

</details>

<details><summary><strong>CS 26-27 Celebration Pack</strong> (13)</summary>

| Numéro   | Carte                                                     | Version                   | TCGplayer                                         |
| -------- | --------------------------------------------------------- | ------------------------- | ------------------------------------------------- |
| OP05-037 | Because the Side of Justice Will Be Whichever Side Wins!! | CS 26-27 Celebration Pack | [fiche](https://www.tcgplayer.com/product/710223) |
| OP06-051 | Tsuru                                                     | CS 26-27 Celebration Pack | [fiche](https://www.tcgplayer.com/product/710232) |
| OP09-108 | Bartholomew Kuma                                          | CS 26-27 Celebration Pack | [fiche](https://www.tcgplayer.com/product/710233) |
| OP12-028 | Kouzuki Hiyori                                            | CS 26-27 Celebration Pack | [fiche](https://www.tcgplayer.com/product/710234) |
| OP12-062 | Vinsmoke Sora                                             | CS 26-27 Celebration Pack | [fiche](https://www.tcgplayer.com/product/710235) |
| OP12-112 | Baby 5                                                    | CS 26-27 Celebration Pack | [fiche](https://www.tcgplayer.com/product/710237) |
| P-101    | Tony Tony.Chopper                                         | CS 26-27 Celebration Pack | [fiche](https://www.tcgplayer.com/product/710239) |
| P-102    | Nami                                                      | CS 26-27 Celebration Pack | [fiche](https://www.tcgplayer.com/product/710240) |
| P-103    | Portgas.D.Ace                                             | CS 26-27 Celebration Pack | [fiche](https://www.tcgplayer.com/product/710241) |
| P-104    | Shanks                                                    | CS 26-27 Celebration Pack | [fiche](https://www.tcgplayer.com/product/710242) |
| P-105    | Sabo                                                      | CS 26-27 Celebration Pack | [fiche](https://www.tcgplayer.com/product/710243) |
| P-106    | Monkey.D.Luffy                                            | CS 26-27 Celebration Pack | [fiche](https://www.tcgplayer.com/product/710244) |
| ST10-008 | Shachi & Penguin                                          | CS 26-27 Celebration Pack | [fiche](https://www.tcgplayer.com/product/710245) |

</details>

<details><summary><strong>Judge Pack Vol. 5</strong> (12)</summary>

| Numéro   | Carte                 | Version           | TCGplayer                                         |
| -------- | --------------------- | ----------------- | ------------------------------------------------- |
| EB01-049 | T-Bone                | Judge Pack Vol. 5 | [fiche](https://www.tcgplayer.com/product/619206) |
| OP05-008 | Chaka                 | Judge Pack Vol. 5 | [fiche](https://www.tcgplayer.com/product/619203) |
| OP06-061 | Vinsmoke Ichiji       | Judge Pack Vol. 5 | [fiche](https://www.tcgplayer.com/product/619205) |
| OP07-048 | Donquixote Doflamingo | Judge Pack Vol. 5 | [fiche](https://www.tcgplayer.com/product/619208) |
| OP07-101 | Shaka                 | Judge Pack Vol. 5 | [fiche](https://www.tcgplayer.com/product/619209) |
| OP09-011 | Hongo                 | Judge Pack Vol. 5 | [fiche](https://www.tcgplayer.com/product/619211) |
| OP09-034 | Perona                | Judge Pack Vol. 5 | [fiche](https://www.tcgplayer.com/product/619212) |
| OP09-088 | Shiryu                | Judge Pack Vol. 5 | [fiche](https://www.tcgplayer.com/product/619213) |
| OP10-076 | Baby 5                | Judge Pack Vol. 5 | [fiche](https://www.tcgplayer.com/product/619214) |
| OP10-106 | Killer                | Judge Pack Vol. 5 | [fiche](https://www.tcgplayer.com/product/619215) |
| ST11-003 | Backlight             | Judge Pack Vol. 5 | [fiche](https://www.tcgplayer.com/product/619204) |
| ST17-003 | Buggy                 | Judge Pack Vol. 5 | [fiche](https://www.tcgplayer.com/product/619210) |

</details>

<details><summary><strong>Judge Pack Vol. 8</strong> (12)</summary>

| Numéro   | Carte                     | Version           | TCGplayer                                         |
| -------- | ------------------------- | ----------------- | ------------------------------------------------- |
| OP10-045 | Cavendish                 | Judge Pack Vol. 8 | [fiche](https://www.tcgplayer.com/product/711494) |
| OP10-079 | God Thread                | Judge Pack Vol. 8 | [fiche](https://www.tcgplayer.com/product/711496) |
| OP11-061 | Gum-Gum Jet Culverin      | Judge Pack Vol. 8 | [fiche](https://www.tcgplayer.com/product/717404) |
| OP11-083 | Caribou                   | Judge Pack Vol. 8 | [fiche](https://www.tcgplayer.com/product/711489) |
| OP12-017 | Color of Observation Haki | Judge Pack Vol. 8 | [fiche](https://www.tcgplayer.com/product/711497) |
| OP12-027 | Koushirou                 | Judge Pack Vol. 8 | [fiche](https://www.tcgplayer.com/product/711495) |
| OP12-071 | Charlotte Pudding         | Judge Pack Vol. 8 | [fiche](https://www.tcgplayer.com/product/711488) |
| OP12-093 | Morley                    | Judge Pack Vol. 8 | [fiche](https://www.tcgplayer.com/product/711487) |
| OP12-106 | Trafalgar Law             | Judge Pack Vol. 8 | [fiche](https://www.tcgplayer.com/product/711490) |
| OP12-112 | Baby 5                    | Judge Pack Vol. 8 | [fiche](https://www.tcgplayer.com/product/711493) |
| OP13-012 | Nefeltari Vivi            | Judge Pack Vol. 8 | [fiche](https://www.tcgplayer.com/product/711492) |
| OP13-024 | Gordon                    | Judge Pack Vol. 8 | [fiche](https://www.tcgplayer.com/product/711491) |

</details>

<details><summary><strong>Online Regional 2024</strong> (12)</summary>

| Numéro   | Carte              | Version                            | TCGplayer                                         |
| -------- | ------------------ | ---------------------------------- | ------------------------------------------------- |
| OP03-089 | Brannew            | Online Regional 2024 [Finalist]    | [fiche](https://www.tcgplayer.com/product/539181) |
| OP03-089 | Brannew            | Online Regional 2024 [Participant] | [fiche](https://www.tcgplayer.com/product/539180) |
| OP03-089 | Brannew            | Online Regional 2024 [Winner]      | [fiche](https://www.tcgplayer.com/product/539182) |
| OP03-102 | Sanji              | Online Regional 2024 [Finalist]    | [fiche](https://www.tcgplayer.com/product/539187) |
| OP03-102 | Sanji              | Online Regional 2024 [Participant] | [fiche](https://www.tcgplayer.com/product/539186) |
| OP03-102 | Sanji              | Online Regional 2024 [Winner]      | [fiche](https://www.tcgplayer.com/product/539188) |
| ST01-015 | Gum-Gum Jet Pistol | Online Regional 2024 [Finalist]    | [fiche](https://www.tcgplayer.com/product/539193) |
| ST01-015 | Gum-Gum Jet Pistol | Online Regional 2024 [Participant] | [fiche](https://www.tcgplayer.com/product/539192) |
| ST01-015 | Gum-Gum Jet Pistol | Online Regional 2024 [Winner]      | [fiche](https://www.tcgplayer.com/product/539194) |
| ST02-008 | Scratchmen Apoo    | Online Regional 2024 [Finalist]    | [fiche](https://www.tcgplayer.com/product/539199) |
| ST02-008 | Scratchmen Apoo    | Online Regional 2024 [Participant] | [fiche](https://www.tcgplayer.com/product/539198) |
| ST02-008 | Scratchmen Apoo    | Online Regional 2024 [Winner]      | [fiche](https://www.tcgplayer.com/product/539200) |

</details>

<details><summary><strong>Online Regional 2024 Vol. 2</strong> (12)</summary>

| Numéro   | Carte               | Version                                   | TCGplayer                                         |
| -------- | ------------------- | ----------------------------------------- | ------------------------------------------------- |
| P-001    | Monkey.D.Luffy      | Online Regional 2024 Vol. 2 [Finalist]    | [fiche](https://www.tcgplayer.com/product/544774) |
| P-001    | Monkey.D.Luffy      | Online Regional 2024 Vol. 2 [Participant] | [fiche](https://www.tcgplayer.com/product/544773) |
| P-001    | Monkey.D.Luffy      | Online Regional 2024 Vol. 2 [Winner]      | [fiche](https://www.tcgplayer.com/product/544775) |
| P-003    | Eustass"Captain"Kid | Online Regional 2024 Vol. 2 [Finalist]    | [fiche](https://www.tcgplayer.com/product/544779) |
| P-003    | Eustass"Captain"Kid | Online Regional 2024 Vol. 2 [Participant] | [fiche](https://www.tcgplayer.com/product/544777) |
| P-003    | Eustass"Captain"Kid | Online Regional 2024 Vol. 2 [Winner]      | [fiche](https://www.tcgplayer.com/product/544781) |
| P-041    | Monkey.D.Luffy      | Online Regional 2024 Vol. 2 [Finalist]    | [fiche](https://www.tcgplayer.com/product/544785) |
| P-041    | Monkey.D.Luffy      | Online Regional 2024 Vol. 2 [Participant] | [fiche](https://www.tcgplayer.com/product/544783) |
| P-041    | Monkey.D.Luffy      | Online Regional 2024 Vol. 2 [Winner]      | [fiche](https://www.tcgplayer.com/product/544787) |
| ST03-008 | Trafalgar Law       | Online Regional 2024 Vol. 2 [Finalist]    | [fiche](https://www.tcgplayer.com/product/544791) |
| ST03-008 | Trafalgar Law       | Online Regional 2024 Vol. 2 [Participant] | [fiche](https://www.tcgplayer.com/product/544789) |
| ST03-008 | Trafalgar Law       | Online Regional 2024 Vol. 2 [Winner]      | [fiche](https://www.tcgplayer.com/product/544793) |

</details>

<details><summary><strong>CS 2023 Event Pack</strong> (11)</summary>

| Numéro   | Carte          | Version            | TCGplayer                                         |
| -------- | -------------- | ------------------ | ------------------------------------------------- |
| OP01-052 | Raizo          | CS 2023 Event Pack | [fiche](https://www.tcgplayer.com/product/525295) |
| OP01-101 | Sasaki         | CS 2023 Event Pack | [fiche](https://www.tcgplayer.com/product/525296) |
| OP02-106 | Tsuru          | CS 2023 Event Pack | [fiche](https://www.tcgplayer.com/product/525297) |
| P-027    | General Franky | CS 2023 Event Pack | [fiche](https://www.tcgplayer.com/product/525298) |
| P-028    | Portgas.D.Ace  | CS 2023 Event Pack | [fiche](https://www.tcgplayer.com/product/525299) |
| P-029    | Bartolomeo     | CS 2023 Event Pack | [fiche](https://www.tcgplayer.com/product/525300) |
| P-030    | Jinbe          | CS 2023 Event Pack | [fiche](https://www.tcgplayer.com/product/525301) |
| P-031    | Uta            | CS 2023 Event Pack | [fiche](https://www.tcgplayer.com/product/525302) |
| P-032    | Sengoku        | CS 2023 Event Pack | [fiche](https://www.tcgplayer.com/product/525303) |
| P-033    | Monkey.D.Luffy | CS 2023 Event Pack | [fiche](https://www.tcgplayer.com/product/525304) |
| P-034    | Sanji          | CS 2023 Event Pack | [fiche](https://www.tcgplayer.com/product/525305) |

</details>

<details><summary><strong>CS 2023 Event Pack Finalist Ver.</strong> (11)</summary>

| Numéro   | Carte          | Version                          | TCGplayer                                         |
| -------- | -------------- | -------------------------------- | ------------------------------------------------- |
| OP01-052 | Raizo          | CS 2023 Event Pack Finalist Ver. | [fiche](https://www.tcgplayer.com/product/539552) |
| OP01-101 | Sasaki         | CS 2023 Event Pack Finalist Ver. | [fiche](https://www.tcgplayer.com/product/525694) |
| OP02-106 | Tsuru          | CS 2023 Event Pack Finalist Ver. | [fiche](https://www.tcgplayer.com/product/539549) |
| P-027    | General Franky | CS 2023 Event Pack Finalist Ver. | [fiche](https://www.tcgplayer.com/product/539556) |
| P-028    | Portgas.D.Ace  | CS 2023 Event Pack Finalist Ver. | [fiche](https://www.tcgplayer.com/product/539553) |
| P-029    | Bartolomeo     | CS 2023 Event Pack Finalist Ver. | [fiche](https://www.tcgplayer.com/product/539557) |
| P-030    | Jinbe          | CS 2023 Event Pack Finalist Ver. | [fiche](https://www.tcgplayer.com/product/539555) |
| P-031    | Uta            | CS 2023 Event Pack Finalist Ver. | [fiche](https://www.tcgplayer.com/product/539550) |
| P-032    | Sengoku        | CS 2023 Event Pack Finalist Ver. | [fiche](https://www.tcgplayer.com/product/539548) |
| P-033    | Monkey.D.Luffy | CS 2023 Event Pack Finalist Ver. | [fiche](https://www.tcgplayer.com/product/539554) |
| P-034    | Sanji          | CS 2023 Event Pack Finalist Ver. | [fiche](https://www.tcgplayer.com/product/539551) |

</details>

<details><summary><strong>Judge Pack Vol. 6</strong> (11)</summary>

| Numéro   | Carte                | Version           | TCGplayer                                         |
| -------- | -------------------- | ----------------- | ------------------------------------------------- |
| OP04-096 | Corrida Coliseum     | Judge Pack Vol. 6 | [fiche](https://www.tcgplayer.com/product/641221) |
| OP07-040 | Crocodile            | Judge Pack Vol. 6 | [fiche](https://www.tcgplayer.com/product/641222) |
| OP07-076 | Slow-Slow Beam Sword | Judge Pack Vol. 6 | [fiche](https://www.tcgplayer.com/product/641223) |
| OP09-035 | Portgas.D.Ace        | Judge Pack Vol. 6 | [fiche](https://www.tcgplayer.com/product/641225) |
| OP10-011 | Tony Tony.Chopper    | Judge Pack Vol. 6 | [fiche](https://www.tcgplayer.com/product/641228) |
| OP10-020 | Gum-Gum UFO          | Judge Pack Vol. 6 | [fiche](https://www.tcgplayer.com/product/641232) |
| OP10-025 | Enel                 | Judge Pack Vol. 6 | [fiche](https://www.tcgplayer.com/product/641234) |
| OP10-057 | Leo                  | Judge Pack Vol. 6 | [fiche](https://www.tcgplayer.com/product/641236) |
| OP10-065 | Sugar                | Judge Pack Vol. 6 | [fiche](https://www.tcgplayer.com/product/641237) |
| OP10-109 | Basil Hawkins        | Judge Pack Vol. 6 | [fiche](https://www.tcgplayer.com/product/641239) |
| OP10-113 | Roronoa Zoro         | Judge Pack Vol. 6 | [fiche](https://www.tcgplayer.com/product/641240) |

</details>

<details><summary><strong>Treasure Cup</strong> (11)</summary>

| Numéro   | Carte             | Version      | TCGplayer                                         |
| -------- | ----------------- | ------------ | ------------------------------------------------- |
| OP01-004 | Usopp             | Treasure Cup | [fiche](https://www.tcgplayer.com/product/455814) |
| OP01-025 | Roronoa Zoro      | Treasure Cup | [fiche](https://www.tcgplayer.com/product/515356) |
| OP01-094 | Kaido             | Treasure Cup | [fiche](https://www.tcgplayer.com/product/561170) |
| OP01-121 | Yamato            | Treasure Cup | [fiche](https://www.tcgplayer.com/product/552709) |
| OP02-018 | Marco             | Treasure Cup | [fiche](https://www.tcgplayer.com/product/515352) |
| OP02-098 | Koby              | Treasure Cup | [fiche](https://www.tcgplayer.com/product/535277) |
| ST01-006 | Tony Tony.Chopper | Treasure Cup | [fiche](https://www.tcgplayer.com/product/455815) |
| ST01-013 | Roronoa Zoro      | Treasure Cup | [fiche](https://www.tcgplayer.com/product/455816) |
| ST04-005 | Queen             | Treasure Cup | [fiche](https://www.tcgplayer.com/product/515354) |
| ST06-012 | Monkey.D.Garp     | Treasure Cup | [fiche](https://www.tcgplayer.com/product/535278) |
| ST07-010 | Charlotte Linlin  | Treasure Cup | [fiche](https://www.tcgplayer.com/product/561185) |

</details>

<details><summary><strong>CS 2024 Celebration Pack</strong> (10)</summary>

| Numéro   | Carte               | Version                  | TCGplayer                                         |
| -------- | ------------------- | ------------------------ | ------------------------------------------------- |
| OP03-033 | Hatchan             | CS 2024 Celebration Pack | [fiche](https://www.tcgplayer.com/product/580043) |
| OP03-044 | Kaya                | CS 2024 Celebration Pack | [fiche](https://www.tcgplayer.com/product/580044) |
| OP03-088 | Fukurou             | CS 2024 Celebration Pack | [fiche](https://www.tcgplayer.com/product/580045) |
| OP05-106 | Shura               | CS 2024 Celebration Pack | [fiche](https://www.tcgplayer.com/product/580047) |
| P-017    | Trafalgar Law       | CS 2024 Celebration Pack | [fiche](https://www.tcgplayer.com/product/580048) |
| P-019    | Bepo                | CS 2024 Celebration Pack | [fiche](https://www.tcgplayer.com/product/580049) |
| ST01-012 | Monkey.D.Luffy      | CS 2024 Celebration Pack | [fiche](https://www.tcgplayer.com/product/580050) |
| ST02-013 | Eustass"Captain"Kid | CS 2024 Celebration Pack | [fiche](https://www.tcgplayer.com/product/580051) |
| ST03-003 | Crocodile           | CS 2024 Celebration Pack | [fiche](https://www.tcgplayer.com/product/580052) |
| ST04-003 | Kaido               | CS 2024 Celebration Pack | [fiche](https://www.tcgplayer.com/product/580053) |

</details>

<details><summary><strong>Judge</strong> (10)</summary>

| Numéro   | Carte                 | Version | TCGplayer                                         |
| -------- | --------------------- | ------- | ------------------------------------------------- |
| OP01-006 | Otama                 | Judge   | [fiche](https://www.tcgplayer.com/product/499430) |
| OP01-035 | Okiku                 | Judge   | [fiche](https://www.tcgplayer.com/product/499432) |
| OP01-073 | Donquixote Doflamingo | Judge   | [fiche](https://www.tcgplayer.com/product/499434) |
| OP01-100 | Kurozumi Higurashi    | Judge   | [fiche](https://www.tcgplayer.com/product/499428) |
| OP02-008 | Jozu                  | Judge   | [fiche](https://www.tcgplayer.com/product/502973) |
| OP02-042 | Yamato                | Judge   | [fiche](https://www.tcgplayer.com/product/499433) |
| OP02-059 | Boa Hancock           | Judge   | [fiche](https://www.tcgplayer.com/product/495984) |
| OP02-073 | Little Sadi           | Judge   | [fiche](https://www.tcgplayer.com/product/499429) |
| OP02-098 | Koby                  | Judge   | [fiche](https://www.tcgplayer.com/product/502974) |
| ST06-010 | Helmeppo              | Judge   | [fiche](https://www.tcgplayer.com/product/499431) |

</details>

<details><summary><strong>Judge Pack Vol. 3</strong> (10)</summary>

| Numéro   | Carte       | Version           | TCGplayer                                         |
| -------- | ----------- | ----------------- | ------------------------------------------------- |
| OP01-039 | Killer      | Judge Pack Vol. 3 | [fiche](https://www.tcgplayer.com/product/544613) |
| OP01-075 | Pacifista   | Judge Pack Vol. 3 | [fiche](https://www.tcgplayer.com/product/544614) |
| OP03-104 | Shirley     | Judge Pack Vol. 3 | [fiche](https://www.tcgplayer.com/product/544616) |
| OP04-035 | Spiderweb   | Judge Pack Vol. 3 | [fiche](https://www.tcgplayer.com/product/544617) |
| OP04-043 | Ulti        | Judge Pack Vol. 3 | [fiche](https://www.tcgplayer.com/product/544618) |
| OP05-014 | Pell        | Judge Pack Vol. 3 | [fiche](https://www.tcgplayer.com/product/544620) |
| OP05-015 | Belo Betty  | Judge Pack Vol. 3 | [fiche](https://www.tcgplayer.com/product/544621) |
| OP05-067 | Zoro-Juurou | Judge Pack Vol. 3 | [fiche](https://www.tcgplayer.com/product/544622) |
| OP05-102 | Gedatsu     | Judge Pack Vol. 3 | [fiche](https://www.tcgplayer.com/product/544624) |
| ST06-008 | Hina        | Judge Pack Vol. 3 | [fiche](https://www.tcgplayer.com/product/544625) |

</details>

<details><summary><strong>Judge Pack Vol. 4</strong> (10)</summary>

| Numéro   | Carte            | Version           | TCGplayer                                         |
| -------- | ---------------- | ----------------- | ------------------------------------------------- |
| EB01-023 | Edward Weevil    | Judge Pack Vol. 4 | [fiche](https://www.tcgplayer.com/product/583745) |
| OP04-021 | Viola            | Judge Pack Vol. 4 | [fiche](https://www.tcgplayer.com/product/583746) |
| OP05-010 | Nico Robin       | Judge Pack Vol. 4 | [fiche](https://www.tcgplayer.com/product/583747) |
| OP05-088 | Mansherry        | Judge Pack Vol. 4 | [fiche](https://www.tcgplayer.com/product/583748) |
| OP05-101 | Ohm              | Judge Pack Vol. 4 | [fiche](https://www.tcgplayer.com/product/583749) |
| OP06-082 | Inuppe           | Judge Pack Vol. 4 | [fiche](https://www.tcgplayer.com/product/583752) |
| OP07-010 | Baccarat         | Judge Pack Vol. 4 | [fiche](https://www.tcgplayer.com/product/583753) |
| ST03-014 | Marshall.D.Teach | Judge Pack Vol. 4 | [fiche](https://www.tcgplayer.com/product/583754) |
| ST05-002 | Ain              | Judge Pack Vol. 4 | [fiche](https://www.tcgplayer.com/product/583755) |
| ST13-012 | Makino           | Judge Pack Vol. 4 | [fiche](https://www.tcgplayer.com/product/583756) |

</details>

<details><summary><strong>Round 1 Promo</strong> (10)</summary>

| Numéro    | Carte             | Version       | TCGplayer                                         |
| --------- | ----------------- | ------------- | ------------------------------------------------- |
| EB03-054  | Nico Robin        | Round 1 Promo | [fiche](https://www.tcgplayer.com/product/707249) |
| OP09-068  | Tony Tony.Chopper | Round 1 Promo | [fiche](https://www.tcgplayer.com/product/707254) |
| OP11-003  | Usopp             | Round 1 Promo | [fiche](https://www.tcgplayer.com/product/707256) |
| OP11-056  | Brook             | Round 1 Promo | [fiche](https://www.tcgplayer.com/product/707251) |
| OP15-047  | Sanji             | Round 1 Promo | [fiche](https://www.tcgplayer.com/product/707246) |
| OP16-095  | Monkey.D.Luffy    | Round 1 Promo | [fiche](https://www.tcgplayer.com/product/707248) |
| PRB02-006 | Roronoa Zoro      | Round 1 Promo | [fiche](https://www.tcgplayer.com/product/707252) |
| ST21-011  | Franky            | Round 1 Promo | [fiche](https://www.tcgplayer.com/product/707258) |
| ST29-005  | Jinbe             | Round 1 Promo | [fiche](https://www.tcgplayer.com/product/707257) |
| ST29-008  | Nami              | Round 1 Promo | [fiche](https://www.tcgplayer.com/product/707242) |

</details>

<details><summary><strong>Judge Pack Vol. 2</strong> (9)</summary>

| Numéro   | Carte                | Version           | TCGplayer                                         |
| -------- | -------------------- | ----------------- | ------------------------------------------------- |
| OP01-077 | Perona               | Judge Pack Vol. 2 | [fiche](https://www.tcgplayer.com/product/514055) |
| OP02-108 | Donquixote Rosinante | Judge Pack Vol. 2 | [fiche](https://www.tcgplayer.com/product/514057) |
| OP03-008 | Buggy                | Judge Pack Vol. 2 | [fiche](https://www.tcgplayer.com/product/514058) |
| OP03-016 | Flame Emperor        | Judge Pack Vol. 2 | [fiche](https://www.tcgplayer.com/product/514059) |
| OP03-070 | Monkey.D.Luffy       | Judge Pack Vol. 2 | [fiche](https://www.tcgplayer.com/product/514061) |
| OP03-081 | Kalifa               | Judge Pack Vol. 2 | [fiche](https://www.tcgplayer.com/product/514062) |
| OP03-112 | Charlotte Pudding    | Judge Pack Vol. 2 | [fiche](https://www.tcgplayer.com/product/514063) |
| ST02-014 | X.Drake              | Judge Pack Vol. 2 | [fiche](https://www.tcgplayer.com/product/514065) |
| ST04-005 | Queen                | Judge Pack Vol. 2 | [fiche](https://www.tcgplayer.com/product/514066) |

</details>

<details><summary><strong>Judge Pack Vol. 7</strong> (9)</summary>

| Numéro   | Carte             | Version           | TCGplayer                                         |
| -------- | ----------------- | ----------------- | ------------------------------------------------- |
| EB02-041 | Merry Go          | Judge Pack Vol. 7 | [fiche](https://www.tcgplayer.com/product/668192) |
| OP05-097 | Mary Geoise       | Judge Pack Vol. 7 | [fiche](https://www.tcgplayer.com/product/668193) |
| OP11-013 | Prince Grus       | Judge Pack Vol. 7 | [fiche](https://www.tcgplayer.com/product/668195) |
| OP11-017 | X.Drake           | Judge Pack Vol. 7 | [fiche](https://www.tcgplayer.com/product/668196) |
| OP11-028 | Lord of the Coast | Judge Pack Vol. 7 | [fiche](https://www.tcgplayer.com/product/668197) |
| OP11-053 | Tony Tony.Chopper | Judge Pack Vol. 7 | [fiche](https://www.tcgplayer.com/product/668200) |
| OP11-089 | Black Maria       | Judge Pack Vol. 7 | [fiche](https://www.tcgplayer.com/product/668202) |
| OP11-112 | Megalo            | Judge Pack Vol. 7 | [fiche](https://www.tcgplayer.com/product/668203) |
| ST17-005 | Marshall.D.Teach  | Judge Pack Vol. 7 | [fiche](https://www.tcgplayer.com/product/668204) |

</details>

<details><summary><strong>Online Regional 2024 Vol. 3</strong> (9)</summary>

| Numéro   | Carte             | Version                                | TCGplayer                                         |
| -------- | ----------------- | -------------------------------------- | ------------------------------------------------- |
| OP01-015 | Tony Tony.Chopper | Online Regional 2024 Vol. 3            | [fiche](https://www.tcgplayer.com/product/585981) |
| OP01-015 | Tony Tony.Chopper | Online Regional 2024 Vol. 3 [Finalist] | [fiche](https://www.tcgplayer.com/product/586017) |
| OP01-015 | Tony Tony.Chopper | Online Regional 2024 Vol. 3 [Winner]   | [fiche](https://www.tcgplayer.com/product/586018) |
| OP06-110 | Nekomamushi       | Online Regional 2024 Vol. 3            | [fiche](https://www.tcgplayer.com/product/585983) |
| OP06-110 | Nekomamushi       | Online Regional 2024 Vol. 3 [Finalist] | [fiche](https://www.tcgplayer.com/product/586015) |
| OP06-110 | Nekomamushi       | Online Regional 2024 Vol. 3 [Winner]   | [fiche](https://www.tcgplayer.com/product/586021) |
| OP07-091 | Monkey.D.Luffy    | Online Regional 2024 Vol. 3            | [fiche](https://www.tcgplayer.com/product/585986) |
| OP07-091 | Monkey.D.Luffy    | Online Regional 2024 Vol. 3 [Finalist] | [fiche](https://www.tcgplayer.com/product/586014) |
| OP07-091 | Monkey.D.Luffy    | Online Regional 2024 Vol. 3 [Winner]   | [fiche](https://www.tcgplayer.com/product/586022) |

</details>

<details><summary><strong>CS 2024 Event Pack</strong> (8)</summary>

| Numéro   | Carte              | Version            | TCGplayer                                         |
| -------- | ------------------ | ------------------ | ------------------------------------------------- |
| OP05-036 | Monet              | CS 2024 Event Pack | [fiche](https://www.tcgplayer.com/product/579982) |
| OP07-109 | Monkey.D.Luffy     | CS 2024 Event Pack | [fiche](https://www.tcgplayer.com/product/579983) |
| P-038    | Trafalgar Law      | CS 2024 Event Pack | [fiche](https://www.tcgplayer.com/product/579984) |
| P-042    | Roronoa Zoro       | CS 2024 Event Pack | [fiche](https://www.tcgplayer.com/product/579985) |
| P-044    | Sabo               | CS 2024 Event Pack | [fiche](https://www.tcgplayer.com/product/579986) |
| P-046    | Yamato             | CS 2024 Event Pack | [fiche](https://www.tcgplayer.com/product/579987) |
| P-063    | Jinbe              | CS 2024 Event Pack | [fiche](https://www.tcgplayer.com/product/579988) |
| P-064    | Kouzuki Momonosuke | CS 2024 Event Pack | [fiche](https://www.tcgplayer.com/product/579989) |

</details>

<details><summary><strong>CS 2024 Event Pack Finalist</strong> (8)</summary>

| Numéro   | Carte              | Version                     | TCGplayer                                         |
| -------- | ------------------ | --------------------------- | ------------------------------------------------- |
| OP05-036 | Monet              | CS 2024 Event Pack Finalist | [fiche](https://www.tcgplayer.com/product/580033) |
| P-038    | Trafalgar Law      | CS 2024 Event Pack Finalist | [fiche](https://www.tcgplayer.com/product/580034) |
| P-042    | Roronoa Zoro       | CS 2024 Event Pack Finalist | [fiche](https://www.tcgplayer.com/product/580035) |
| P-044    | Sabo               | CS 2024 Event Pack Finalist | [fiche](https://www.tcgplayer.com/product/580036) |
| P-046    | Yamato             | CS 2024 Event Pack Finalist | [fiche](https://www.tcgplayer.com/product/580037) |
| P-063    | Jinbe              | CS 2024 Event Pack Finalist | [fiche](https://www.tcgplayer.com/product/580038) |
| P-064    | Kouzuki Momonosuke | CS 2024 Event Pack Finalist | [fiche](https://www.tcgplayer.com/product/580039) |
| ST03-008 | Trafalgar Law      | CS 2024 Event Pack Finalist | [fiche](https://www.tcgplayer.com/product/580040) |

</details>

<details><summary><strong>CS 26-27 Event Pack</strong> (8)</summary>

| Numéro | Carte              | Version             | TCGplayer                                         |
| ------ | ------------------ | ------------------- | ------------------------------------------------- |
| P-088  | Trafalgar Law      | CS 26-27 Event Pack | [fiche](https://www.tcgplayer.com/product/710262) |
| P-090  | Charlotte Smoothie | CS 26-27 Event Pack | [fiche](https://www.tcgplayer.com/product/710255) |
| P-091  | Shirahoshi         | CS 26-27 Event Pack | [fiche](https://www.tcgplayer.com/product/710261) |
| P-092  | Koby               | CS 26-27 Event Pack | [fiche](https://www.tcgplayer.com/product/710257) |
| P-097  | Shanks             | CS 26-27 Event Pack | [fiche](https://www.tcgplayer.com/product/710260) |
| P-098  | Buggy              | CS 26-27 Event Pack | [fiche](https://www.tcgplayer.com/product/710254) |
| P-099  | Monkey.D.Luffy     | CS 26-27 Event Pack | [fiche](https://www.tcgplayer.com/product/710259) |
| P-100  | Marshall.D.Teach   | CS 26-27 Event Pack | [fiche](https://www.tcgplayer.com/product/710258) |

</details>

<details><summary><strong>CS 26-27 Event Pack Finalist Ver.</strong> (8)</summary>

| Numéro | Carte              | Version                           | TCGplayer                                         |
| ------ | ------------------ | --------------------------------- | ------------------------------------------------- |
| P-088  | Trafalgar Law      | CS 26-27 Event Pack Finalist Ver. | [fiche](https://www.tcgplayer.com/product/710212) |
| P-090  | Charlotte Smoothie | CS 26-27 Event Pack Finalist Ver. | [fiche](https://www.tcgplayer.com/product/710213) |
| P-091  | Shirahoshi         | CS 26-27 Event Pack Finalist Ver. | [fiche](https://www.tcgplayer.com/product/710214) |
| P-092  | Koby               | CS 26-27 Event Pack Finalist Ver. | [fiche](https://www.tcgplayer.com/product/710215) |
| P-097  | Shanks             | CS 26-27 Event Pack Finalist Ver. | [fiche](https://www.tcgplayer.com/product/710216) |
| P-098  | Buggy              | CS 26-27 Event Pack Finalist Ver. | [fiche](https://www.tcgplayer.com/product/710218) |
| P-099  | Monkey.D.Luffy     | CS 26-27 Event Pack Finalist Ver. | [fiche](https://www.tcgplayer.com/product/710219) |
| P-100  | Marshall.D.Teach   | CS 26-27 Event Pack Finalist Ver. | [fiche](https://www.tcgplayer.com/product/710221) |

</details>

<details><summary><strong>English Version 2nd Anniversary Set</strong> (8)</summary>

| Numéro   | Carte            | Version                             | TCGplayer                                         |
| -------- | ---------------- | ----------------------------------- | ------------------------------------------------- |
| OP05-119 | Monkey.D.Luffy   | English Version 2nd Anniversary Set | [fiche](https://www.tcgplayer.com/product/635479) |
| OP09-001 | Shanks           | English Version 2nd Anniversary Set | [fiche](https://www.tcgplayer.com/product/635471) |
| OP09-004 | Shanks           | English Version 2nd Anniversary Set | [fiche](https://www.tcgplayer.com/product/635477) |
| OP09-042 | Buggy            | English Version 2nd Anniversary Set | [fiche](https://www.tcgplayer.com/product/635470) |
| OP09-051 | Buggy            | English Version 2nd Anniversary Set | [fiche](https://www.tcgplayer.com/product/635476) |
| OP09-061 | Monkey.D.Luffy   | English Version 2nd Anniversary Set | [fiche](https://www.tcgplayer.com/product/635473) |
| OP09-081 | Marshall.D.Teach | English Version 2nd Anniversary Set | [fiche](https://www.tcgplayer.com/product/635472) |
| OP09-093 | Marshall.D.Teach | English Version 2nd Anniversary Set | [fiche](https://www.tcgplayer.com/product/635478) |

</details>

<details><summary><strong>Offline Regional 2024</strong> (8)</summary>

| Numéro   | Carte              | Version                             | TCGplayer                                         |
| -------- | ------------------ | ----------------------------------- | ------------------------------------------------- |
| OP03-089 | Brannew            | Offline Regional 2024 [Participant] | [fiche](https://www.tcgplayer.com/product/539183) |
| OP03-089 | Brannew            | Offline Regional 2024 [Winner]      | [fiche](https://www.tcgplayer.com/product/539185) |
| OP03-102 | Sanji              | Offline Regional 2024 [Participant] | [fiche](https://www.tcgplayer.com/product/539189) |
| OP03-102 | Sanji              | Offline Regional 2024 [Winner]      | [fiche](https://www.tcgplayer.com/product/539191) |
| ST01-015 | Gum-Gum Jet Pistol | Offline Regional 2024 [Participant] | [fiche](https://www.tcgplayer.com/product/539195) |
| ST01-015 | Gum-Gum Jet Pistol | Offline Regional 2024 [Winner]      | [fiche](https://www.tcgplayer.com/product/539197) |
| ST02-008 | Scratchmen Apoo    | Offline Regional 2024 [Participant] | [fiche](https://www.tcgplayer.com/product/539201) |
| ST02-008 | Scratchmen Apoo    | Offline Regional 2024 [Winner]      | [fiche](https://www.tcgplayer.com/product/539203) |

</details>

<details><summary><strong>Offline Regional 2024 Vol. 2</strong> (8)</summary>

| Numéro   | Carte               | Version                                    | TCGplayer                                         |
| -------- | ------------------- | ------------------------------------------ | ------------------------------------------------- |
| P-001    | Monkey.D.Luffy      | Offline Regional 2024 Vol. 2 [Participant] | [fiche](https://www.tcgplayer.com/product/544770) |
| P-001    | Monkey.D.Luffy      | Offline Regional 2024 Vol. 2 [Winner]      | [fiche](https://www.tcgplayer.com/product/544772) |
| P-003    | Eustass"Captain"Kid | Offline Regional 2024 Vol. 2 [Participant] | [fiche](https://www.tcgplayer.com/product/544776) |
| P-003    | Eustass"Captain"Kid | Offline Regional 2024 Vol. 2 [Winner]      | [fiche](https://www.tcgplayer.com/product/544780) |
| P-041    | Monkey.D.Luffy      | Offline Regional 2024 Vol. 2 [Participant] | [fiche](https://www.tcgplayer.com/product/544782) |
| P-041    | Monkey.D.Luffy      | Offline Regional 2024 Vol. 2 [Winner]      | [fiche](https://www.tcgplayer.com/product/544786) |
| ST03-008 | Trafalgar Law       | Offline Regional 2024 Vol. 2 [Participant] | [fiche](https://www.tcgplayer.com/product/544788) |
| ST03-008 | Trafalgar Law       | Offline Regional 2024 Vol. 2 [Winner]      | [fiche](https://www.tcgplayer.com/product/544792) |

</details>

<details><summary><strong>Sans produit indiqué</strong> (8)</summary>

| Numéro   | Carte             | Version                                 | TCGplayer                                         |
| -------- | ----------------- | --------------------------------------- | ------------------------------------------------- |
| EB01-003 | Kid & Killer      | CS 25-26 Regionals Textured Chase Promo | [fiche](https://www.tcgplayer.com/product/658339) |
| EB04-061 | Monkey.D.Luffy    | [Serial Number]                         | [fiche](https://www.tcgplayer.com/product/675742) |
| OP07-047 | Trafalgar Law     | CS 25-26 Regionals Textured Chase Promo | [fiche](https://www.tcgplayer.com/product/658341) |
| OP15-119 | Monkey.D.Luffy    | —                                       | [fiche](https://www.tcgplayer.com/product/710742) |
| P-085    | Jewelry Bonney    | CS 25-26 Regionals Textured Chase Promo | [fiche](https://www.tcgplayer.com/product/658338) |
| P-089    | Tony Tony.Chopper | CS 25-26 Regionals Textured Chase Promo | [fiche](https://www.tcgplayer.com/product/658340) |
| P-114    | Roronoa Zoro      | —                                       | [fiche](https://www.tcgplayer.com/product/683972) |
| ST01-001 | Monkey.D.Luffy    | [Serial Number]                         | [fiche](https://www.tcgplayer.com/product/451393) |

</details>

<details><summary><strong>4th Anniversary Treasure Campaign Pack</strong> (7)</summary>

| Numéro   | Carte            | Version                                | TCGplayer                                         |
| -------- | ---------------- | -------------------------------------- | ------------------------------------------------- |
| EB04-030 | Kaido            | 4th Anniversary Treasure Campaign Pack | [fiche](https://www.tcgplayer.com/product/714349) |
| OP12-049 | Buggy            | 4th Anniversary Treasure Campaign Pack | [fiche](https://www.tcgplayer.com/product/714350) |
| OP14-027 | Shanks           | 4th Anniversary Treasure Campaign Pack | [fiche](https://www.tcgplayer.com/product/714351) |
| P-099    | Monkey.D.Luffy   | 4th Anniversary Treasure Campaign Pack | [fiche](https://www.tcgplayer.com/product/714352) |
| P-100    | Marshall.D.Teach | 4th Anniversary Treasure Campaign Pack | [fiche](https://www.tcgplayer.com/product/714353) |
| ST15-002 | Edward.Newgate   | 4th Anniversary Treasure Campaign Pack | [fiche](https://www.tcgplayer.com/product/714354) |
| ST20-005 | Charlotte Linlin | 4th Anniversary Treasure Campaign Pack | [fiche](https://www.tcgplayer.com/product/714355) |

</details>

<details><summary><strong>Championship 2023</strong> (7)</summary>

| Numéro   | Carte          | Version                           | TCGplayer                                         |
| -------- | -------------- | --------------------------------- | ------------------------------------------------- |
| OP01-120 | Shanks         | Championship 2023 [Serial Number] | [fiche](https://www.tcgplayer.com/product/514047) |
| OP02-004 | Edward.Newgate | Championship 2023                 | [fiche](https://www.tcgplayer.com/product/514045) |
| OP02-008 | Jozu           | Championship 2023                 | [fiche](https://www.tcgplayer.com/product/514044) |
| OP02-096 | Kuzan          | Championship 2023                 | [fiche](https://www.tcgplayer.com/product/509466) |
| OP02-099 | Sakazuki       | Championship 2023                 | [fiche](https://www.tcgplayer.com/product/509467) |
| OP02-114 | Borsalino      | Championship 2023                 | [fiche](https://www.tcgplayer.com/product/509465) |
| OP03-013 | Marco          | Championship 2023                 | [fiche](https://www.tcgplayer.com/product/514046) |

</details>

<details><summary><strong>English Version 3rd Anniversary Set</strong> (7)</summary>

| Numéro   | Carte              | Version                             | TCGplayer                                         |
| -------- | ------------------ | ----------------------------------- | ------------------------------------------------- |
| OP13-001 | Monkey.D.Luffy     | English Version 3rd Anniversary Set | [fiche](https://www.tcgplayer.com/product/710696) |
| OP13-002 | Portgas.D.Ace      | English Version 3rd Anniversary Set | [fiche](https://www.tcgplayer.com/product/710694) |
| OP13-004 | Sabo               | English Version 3rd Anniversary Set | [fiche](https://www.tcgplayer.com/product/710697) |
| OP13-007 | Ace & Sabo & Luffy | English Version 3rd Anniversary Set | [fiche](https://www.tcgplayer.com/product/710702) |
| OP13-118 | Monkey.D.Luffy     | English Version 3rd Anniversary Set | [fiche](https://www.tcgplayer.com/product/710700) |
| OP13-119 | Portgas.D.Ace      | English Version 3rd Anniversary Set | [fiche](https://www.tcgplayer.com/product/710698) |
| OP13-120 | Sabo               | English Version 3rd Anniversary Set | [fiche](https://www.tcgplayer.com/product/710701) |

</details>

<details><summary><strong>Premium Card Collection -Live Action Edition Vol.2 Straw Hat Crew-</strong> (7)</summary>

| Numéro | Carte             | Version                                                            | TCGplayer                                         |
| ------ | ----------------- | ------------------------------------------------------------------ | ------------------------------------------------- |
| P-136  | Usopp             | Premium Card Collection -Live Action Edition Vol.2 Straw Hat Crew- | [fiche](https://www.tcgplayer.com/product/690672) |
| P-137  | Sanji             | Premium Card Collection -Live Action Edition Vol.2 Straw Hat Crew- | [fiche](https://www.tcgplayer.com/product/690673) |
| P-138  | Tony Tony.Chopper | Premium Card Collection -Live Action Edition Vol.2 Straw Hat Crew- | [fiche](https://www.tcgplayer.com/product/690674) |
| P-139  | Nami              | Premium Card Collection -Live Action Edition Vol.2 Straw Hat Crew- | [fiche](https://www.tcgplayer.com/product/690671) |
| P-140  | Monkey.D.Luffy    | Premium Card Collection -Live Action Edition Vol.2 Straw Hat Crew- | [fiche](https://www.tcgplayer.com/product/690669) |
| P-141  | Roronoa Zoro      | Premium Card Collection -Live Action Edition Vol.2 Straw Hat Crew- | [fiche](https://www.tcgplayer.com/product/690670) |
| P-142  | Merry Go          | Premium Card Collection -Live Action Edition Vol.2 Straw Hat Crew- | [fiche](https://www.tcgplayer.com/product/690675) |

</details>

<details><summary><strong>3-on-3 Cup</strong> (6)</summary>

| Numéro   | Carte             | Version                  | TCGplayer                                         |
| -------- | ----------------- | ------------------------ | ------------------------------------------------- |
| OP01-004 | Usopp             | 3-on-3 Cup [Participant] | [fiche](https://www.tcgplayer.com/product/503255) |
| OP01-004 | Usopp             | 3-on-3 Cup [Winner]      | [fiche](https://www.tcgplayer.com/product/503256) |
| ST01-006 | Tony Tony.Chopper | 3-on-3 Cup [Participant] | [fiche](https://www.tcgplayer.com/product/501750) |
| ST01-006 | Tony Tony.Chopper | 3-on-3 Cup [Winner]      | [fiche](https://www.tcgplayer.com/product/501749) |
| ST01-013 | Roronoa Zoro      | 3-on-3 Cup [Participant] | [fiche](https://www.tcgplayer.com/product/503253) |
| ST01-013 | Roronoa Zoro      | 3-on-3 Cup [Winner]      | [fiche](https://www.tcgplayer.com/product/503254) |

</details>

<details><summary><strong>3rd Anniversary Treasure Campaign Pack</strong> (6)</summary>

| Numéro   | Carte                                                             | Version                                | TCGplayer                                         |
| -------- | ----------------------------------------------------------------- | -------------------------------------- | ------------------------------------------------- |
| OP07-033 | Monkey.D.Luffy                                                    | 3rd Anniversary Treasure Campaign Pack | [fiche](https://www.tcgplayer.com/product/661695) |
| OP13-019 | But Ace Here Said You Deserved It!!                               | 3rd Anniversary Treasure Campaign Pack | [fiche](https://www.tcgplayer.com/product/661692) |
| OP13-040 | I Know You're Strong... So I'll Go All Out from the Very Start!!! | 3rd Anniversary Treasure Campaign Pack | [fiche](https://www.tcgplayer.com/product/661693) |
| OP13-057 | If I Bowed Down to Power, What's the Point in Living?             | 3rd Anniversary Treasure Campaign Pack | [fiche](https://www.tcgplayer.com/product/661690) |
| ST10-006 | Monkey.D.Luffy                                                    | 3rd Anniversary Treasure Campaign Pack | [fiche](https://www.tcgplayer.com/product/661694) |
| ST21-014 | Monkey.D.Luffy                                                    | 3rd Anniversary Treasure Campaign Pack | [fiche](https://www.tcgplayer.com/product/661704) |

</details>

<details><summary><strong>Beginners Deck Party [ST-31] - [ST-36]</strong> (6)</summary>

| Numéro   | Carte                                                          | Version                                | TCGplayer                                         |
| -------- | -------------------------------------------------------------- | -------------------------------------- | ------------------------------------------------- |
| EB04-022 | Issho                                                          | Beginners Deck Party [ST-31] - [ST-36] | [fiche](https://www.tcgplayer.com/product/712840) |
| OP10-108 | Scratchmen Apoo                                                | Beginners Deck Party [ST-31] - [ST-36] | [fiche](https://www.tcgplayer.com/product/712842) |
| OP11-074 | Streusen                                                       | Beginners Deck Party [ST-31] - [ST-36] | [fiche](https://www.tcgplayer.com/product/712844) |
| OP12-037 | Demon Aura Nine Sword Style Asura Blades Drawn Dead Man's Game | Beginners Deck Party [ST-31] - [ST-36] | [fiche](https://www.tcgplayer.com/product/712848) |
| OP12-084 | Emporio.Ivankov                                                | Beginners Deck Party [ST-31] - [ST-36] | [fiche](https://www.tcgplayer.com/product/712846) |
| ST21-017 | Gum-Gum Mole Pistol                                            | Beginners Deck Party [ST-31] - [ST-36] | [fiche](https://www.tcgplayer.com/product/712851) |

</details>

<details><summary><strong>Beginners Deck Party [ST-31] - [ST-36] + Winner</strong> (6)</summary>

| Numéro   | Carte                                                          | Version                                       | TCGplayer                                         |
| -------- | -------------------------------------------------------------- | --------------------------------------------- | ------------------------------------------------- |
| EB04-022 | Issho                                                          | Beginners Deck Party [ST-31] - [ST-36] Winner | [fiche](https://www.tcgplayer.com/product/712841) |
| OP10-108 | Scratchmen Apoo                                                | Beginners Deck Party [ST-31] - [ST-36] Winner | [fiche](https://www.tcgplayer.com/product/712843) |
| OP11-074 | Streusen                                                       | Beginners Deck Party [ST-31] - [ST-36] Winner | [fiche](https://www.tcgplayer.com/product/712845) |
| OP12-037 | Demon Aura Nine Sword Style Asura Blades Drawn Dead Man's Game | Beginners Deck Party [ST-31] - [ST-36] Winner | [fiche](https://www.tcgplayer.com/product/712849) |
| OP12-084 | Emporio.Ivankov                                                | Beginners Deck Party [ST-31] - [ST-36] Winner | [fiche](https://www.tcgplayer.com/product/712847) |
| ST21-017 | Gum-Gum Mole Pistol                                            | Beginners Deck Party [ST-31] - [ST-36] Winner | [fiche](https://www.tcgplayer.com/product/712852) |

</details>

<details><summary><strong>Championship 2024 Finalist Card Set</strong> (6)</summary>

| Numéro   | Carte        | Version                             | TCGplayer                                         |
| -------- | ------------ | ----------------------------------- | ------------------------------------------------- |
| OP01-077 | Perona       | Championship 2024 Finalist Card Set | [fiche](https://www.tcgplayer.com/product/579367) |
| OP05-102 | Gedatsu      | Championship 2024 Finalist Card Set | [fiche](https://www.tcgplayer.com/product/579368) |
| OP06-025 | Camie        | Championship 2024 Finalist Card Set | [fiche](https://www.tcgplayer.com/product/579369) |
| OP06-092 | Brook        | Championship 2024 Finalist Card Set | [fiche](https://www.tcgplayer.com/product/579370) |
| OP07-064 | Sanji        | Championship 2024 Finalist Card Set | [fiche](https://www.tcgplayer.com/product/579371) |
| OP08-020 | Drum Kingdom | Championship 2024 Finalist Card Set | [fiche](https://www.tcgplayer.com/product/579372) |

</details>

<details><summary><strong>Championship 2024 Finalist Card Set Vol. 2</strong> (6)</summary>

| Numéro   | Carte        | Version                                    | TCGplayer                                         |
| -------- | ------------ | ------------------------------------------ | ------------------------------------------------- |
| OP01-077 | Perona       | Championship 2024 Finalist Card Set Vol. 2 | [fiche](https://www.tcgplayer.com/product/622732) |
| OP05-102 | Gedatsu      | Championship 2024 Finalist Card Set Vol. 2 | [fiche](https://www.tcgplayer.com/product/622733) |
| OP06-025 | Camie        | Championship 2024 Finalist Card Set Vol. 2 | [fiche](https://www.tcgplayer.com/product/622736) |
| OP06-092 | Brook        | Championship 2024 Finalist Card Set Vol. 2 | [fiche](https://www.tcgplayer.com/product/622737) |
| OP07-064 | Sanji        | Championship 2024 Finalist Card Set Vol. 2 | [fiche](https://www.tcgplayer.com/product/622738) |
| OP08-020 | Drum Kingdom | Championship 2024 Finalist Card Set Vol. 2 | [fiche](https://www.tcgplayer.com/product/622739) |

</details>

<details><summary><strong>Championship 2024 Top Player Pack</strong> (6)</summary>

| Numéro   | Carte        | Version                           | TCGplayer                                         |
| -------- | ------------ | --------------------------------- | ------------------------------------------------- |
| OP01-077 | Perona       | Championship 2024 Top Player Pack | [fiche](https://www.tcgplayer.com/product/579378) |
| OP05-102 | Gedatsu      | Championship 2024 Top Player Pack | [fiche](https://www.tcgplayer.com/product/579377) |
| OP06-025 | Camie        | Championship 2024 Top Player Pack | [fiche](https://www.tcgplayer.com/product/579376) |
| OP06-092 | Brook        | Championship 2024 Top Player Pack | [fiche](https://www.tcgplayer.com/product/579375) |
| OP07-064 | Sanji        | Championship 2024 Top Player Pack | [fiche](https://www.tcgplayer.com/product/579374) |
| OP08-020 | Drum Kingdom | Championship 2024 Top Player Pack | [fiche](https://www.tcgplayer.com/product/579373) |

</details>

<details><summary><strong>Championship 2024 Top Player Pack Vol. 2</strong> (6)</summary>

| Numéro   | Carte        | Version                                  | TCGplayer                                         |
| -------- | ------------ | ---------------------------------------- | ------------------------------------------------- |
| OP01-077 | Perona       | Championship 2024 Top Player Pack Vol. 2 | [fiche](https://www.tcgplayer.com/product/622719) |
| OP05-102 | Gedatsu      | Championship 2024 Top Player Pack Vol. 2 | [fiche](https://www.tcgplayer.com/product/622720) |
| OP06-025 | Camie        | Championship 2024 Top Player Pack Vol. 2 | [fiche](https://www.tcgplayer.com/product/622721) |
| OP06-092 | Brook        | Championship 2024 Top Player Pack Vol. 2 | [fiche](https://www.tcgplayer.com/product/622722) |
| OP07-064 | Sanji        | Championship 2024 Top Player Pack Vol. 2 | [fiche](https://www.tcgplayer.com/product/622723) |
| OP08-020 | Drum Kingdom | Championship 2024 Top Player Pack Vol. 2 | [fiche](https://www.tcgplayer.com/product/622725) |

</details>

<details><summary><strong>CS 26-27 Top Player Pack Vol. 1</strong> (6)</summary>

| Numéro   | Carte         | Version                         | TCGplayer                                         |
| -------- | ------------- | ------------------------------- | ------------------------------------------------- |
| EB04-052 | Sanji         | CS 26-27 Top Player Pack Vol. 1 | [fiche](https://www.tcgplayer.com/product/710248) |
| OP10-032 | Tashigi       | CS 26-27 Top Player Pack Vol. 1 | [fiche](https://www.tcgplayer.com/product/710249) |
| OP11-012 | Franky        | CS 26-27 Top Player Pack Vol. 1 | [fiche](https://www.tcgplayer.com/product/710250) |
| OP13-046 | Vista         | CS 26-27 Top Player Pack Vol. 1 | [fiche](https://www.tcgplayer.com/product/710251) |
| OP13-067 | Scopper Gaban | CS 26-27 Top Player Pack Vol. 1 | [fiche](https://www.tcgplayer.com/product/710252) |
| OP13-087 | Saint Charlos | CS 26-27 Top Player Pack Vol. 1 | [fiche](https://www.tcgplayer.com/product/710253) |

</details>

<details><summary><strong>Flame-Flame Fruit Coliseum</strong> (6)</summary>

| Numéro   | Carte                 | Version                    | TCGplayer                                         |
| -------- | --------------------- | -------------------------- | ------------------------------------------------- |
| OP10-022 | Trafalgar Law         | Flame-Flame Fruit Coliseum | [fiche](https://www.tcgplayer.com/product/719662) |
| OP10-042 | Usopp                 | Flame-Flame Fruit Coliseum | [fiche](https://www.tcgplayer.com/product/719663) |
| OP13-004 | Sabo                  | Flame-Flame Fruit Coliseum | [fiche](https://www.tcgplayer.com/product/719664) |
| OP14-060 | Donquixote Doflamingo | Flame-Flame Fruit Coliseum | [fiche](https://www.tcgplayer.com/product/719665) |
| OP15-002 | Lucy                  | Flame-Flame Fruit Coliseum | [fiche](https://www.tcgplayer.com/product/719667) |
| OP15-039 | Rebecca               | Flame-Flame Fruit Coliseum | [fiche](https://www.tcgplayer.com/product/719666) |

</details>

<details><summary><strong>Premium Card Collection -Best Selection Vol. 2-</strong> (6)</summary>

| Numéro   | Carte             | Version                                         | TCGplayer                                         |
| -------- | ----------------- | ----------------------------------------------- | ------------------------------------------------- |
| OP01-114 | X.Drake           | Premium Card Collection -Best Selection Vol. 2- | [fiche](https://www.tcgplayer.com/product/587223) |
| OP05-005 | Karasu            | Premium Card Collection -Best Selection Vol. 2- | [fiche](https://www.tcgplayer.com/product/587221) |
| OP05-019 | Fire Fist         | Premium Card Collection -Best Selection Vol. 2- | [fiche](https://www.tcgplayer.com/product/587227) |
| OP06-104 | Kikunojo          | Premium Card Collection -Best Selection Vol. 2- | [fiche](https://www.tcgplayer.com/product/587226) |
| ST04-017 | Onigashima Island | Premium Card Collection -Best Selection Vol. 2- | [fiche](https://www.tcgplayer.com/product/587230) |
| ST06-008 | Hina              | Premium Card Collection -Best Selection Vol. 2- | [fiche](https://www.tcgplayer.com/product/587225) |

</details>

<details><summary><strong>Premium Card Collection -Leader Collection-</strong> (6)</summary>

| Numéro   | Carte               | Version                                     | TCGplayer                                         |
| -------- | ------------------- | ------------------------------------------- | ------------------------------------------------- |
| ST02-001 | Eustass"Captain"Kid | Premium Card Collection -Leader Collection- | [fiche](https://www.tcgplayer.com/product/567117) |
| ST03-001 | Crocodile           | Premium Card Collection -Leader Collection- | [fiche](https://www.tcgplayer.com/product/567116) |
| ST04-001 | Kaido               | Premium Card Collection -Leader Collection- | [fiche](https://www.tcgplayer.com/product/567115) |
| ST13-001 | Sabo                | Premium Card Collection -Leader Collection- | [fiche](https://www.tcgplayer.com/product/567114) |
| ST13-002 | Portgas.D.Ace       | Premium Card Collection -Leader Collection- | [fiche](https://www.tcgplayer.com/product/566953) |
| ST13-003 | Monkey.D.Luffy      | Premium Card Collection -Leader Collection- | [fiche](https://www.tcgplayer.com/product/566952) |

</details>

<details><summary><strong>Premium Card Collection -Uta-</strong> (6)</summary>

| Numéro   | Carte | Version                       | TCGplayer                                         |
| -------- | ----- | ----------------------------- | ------------------------------------------------- |
| OP01-005 | Uta   | Premium Card Collection -Uta- | [fiche](https://www.tcgplayer.com/product/564142) |
| OP02-120 | Uta   | Premium Card Collection -Uta- | [fiche](https://www.tcgplayer.com/product/564143) |
| P-011    | Uta   | Premium Card Collection -Uta- | [fiche](https://www.tcgplayer.com/product/564138) |
| P-031    | Uta   | Premium Card Collection -Uta- | [fiche](https://www.tcgplayer.com/product/564141) |
| ST05-004 | Uta   | Premium Card Collection -Uta- | [fiche](https://www.tcgplayer.com/product/564140) |
| ST08-002 | Uta   | Premium Card Collection -Uta- | [fiche](https://www.tcgplayer.com/product/564139) |

</details>

<details><summary><strong>Welcome Pack Vol. 1</strong> (6)</summary>

| Numéro   | Carte                | Version             | TCGplayer                                         |
| -------- | -------------------- | ------------------- | ------------------------------------------------- |
| OP04-087 | Trafalgar Law        | Welcome Pack Vol. 1 | [fiche](https://www.tcgplayer.com/product/599744) |
| OP05-004 | Emporio.Ivankov      | Welcome Pack Vol. 1 | [fiche](https://www.tcgplayer.com/product/599737) |
| OP05-030 | Donquixote Rosinante | Welcome Pack Vol. 1 | [fiche](https://www.tcgplayer.com/product/599735) |
| OP05-042 | Issho                | Welcome Pack Vol. 1 | [fiche](https://www.tcgplayer.com/product/599748) |
| OP05-070 | Fra-Nosuke           | Welcome Pack Vol. 1 | [fiche](https://www.tcgplayer.com/product/599739) |
| OP05-105 | Satori               | Welcome Pack Vol. 1 | [fiche](https://www.tcgplayer.com/product/599736) |

</details>

<details><summary><strong>Welcome Pack Vol. 2</strong> (6)</summary>

| Numéro   | Carte          | Version             | TCGplayer                                         |
| -------- | -------------- | ------------------- | ------------------------------------------------- |
| OP05-086 | Nefeltari Vivi | Welcome Pack Vol. 2 | [fiche](https://www.tcgplayer.com/product/652091) |
| OP06-101 | O-Nami         | Welcome Pack Vol. 2 | [fiche](https://www.tcgplayer.com/product/652093) |
| OP07-047 | Trafalgar Law  | Welcome Pack Vol. 2 | [fiche](https://www.tcgplayer.com/product/652236) |
| OP09-002 | Uta            | Welcome Pack Vol. 2 | [fiche](https://www.tcgplayer.com/product/652234) |
| OP09-076 | Roronoa Zoro   | Welcome Pack Vol. 2 | [fiche](https://www.tcgplayer.com/product/652239) |
| ST16-005 | Monkey.D.Luffy | Welcome Pack Vol. 2 | [fiche](https://www.tcgplayer.com/product/652240) |

</details>

<details><summary><strong>Beginners Deck Party [ST-23] - [ST-28] Participation Pack</strong> (5)</summary>

| Numéro   | Carte          | Version                                                   | TCGplayer                                         |
| -------- | -------------- | --------------------------------------------------------- | ------------------------------------------------- |
| OP06-101 | O-Nami         | Beginners Deck Party [ST-23] - [ST-28] Participation Pack | [fiche](https://www.tcgplayer.com/product/636550) |
| OP09-002 | Uta            | Beginners Deck Party [ST-23] - [ST-28] Participation Pack | [fiche](https://www.tcgplayer.com/product/636541) |
| OP09-069 | Trafalgar Law  | Beginners Deck Party [ST-23] - [ST-28] Participation Pack | [fiche](https://www.tcgplayer.com/product/636538) |
| OP10-085 | Jesus Burgess  | Beginners Deck Party [ST-23] - [ST-28] Participation Pack | [fiche](https://www.tcgplayer.com/product/636535) |
| ST16-005 | Monkey.D.Luffy | Beginners Deck Party [ST-23] - [ST-28] Participation Pack | [fiche](https://www.tcgplayer.com/product/636545) |

</details>

<details><summary><strong>Beginners Deck Party [ST-23] - [ST-28] Winner Pack</strong> (5)</summary>

| Numéro   | Carte          | Version                                            | TCGplayer                                         |
| -------- | -------------- | -------------------------------------------------- | ------------------------------------------------- |
| OP06-101 | O-Nami         | Beginners Deck Party [ST-23] - [ST-28] Winner Pack | [fiche](https://www.tcgplayer.com/product/636551) |
| OP09-002 | Uta            | Beginners Deck Party [ST-23] - [ST-28] Winner Pack | [fiche](https://www.tcgplayer.com/product/636543) |
| OP09-069 | Trafalgar Law  | Beginners Deck Party [ST-23] - [ST-28] Winner Pack | [fiche](https://www.tcgplayer.com/product/636539) |
| OP10-085 | Jesus Burgess  | Beginners Deck Party [ST-23] - [ST-28] Winner Pack | [fiche](https://www.tcgplayer.com/product/636536) |
| ST16-005 | Monkey.D.Luffy | Beginners Deck Party [ST-23] - [ST-28] Winner Pack | [fiche](https://www.tcgplayer.com/product/636546) |

</details>

<details><summary><strong>Offline Regional 2024 Vol. 3</strong> (5)</summary>

| Numéro   | Carte             | Version                                 | TCGplayer                                         |
| -------- | ----------------- | --------------------------------------- | ------------------------------------------------- |
| OP01-015 | Tony Tony.Chopper | Offline Regional 2024 Vol. 3 [Finalist] | [fiche](https://www.tcgplayer.com/product/583757) |
| OP01-015 | Tony Tony.Chopper | Offline Regional 2024 Vol. 3 [Winner]   | [fiche](https://www.tcgplayer.com/product/586029) |
| OP06-110 | Nekomamushi       | Offline Regional 2024 Vol. 3 [Winner]   | [fiche](https://www.tcgplayer.com/product/586027) |
| OP07-091 | Monkey.D.Luffy    | Offline Regional 2024 Vol. 3 [Finalist] | [fiche](https://www.tcgplayer.com/product/583762) |
| OP07-091 | Monkey.D.Luffy    | Offline Regional 2024 Vol. 3 [Winner]   | [fiche](https://www.tcgplayer.com/product/586023) |

</details>

<details><summary><strong>Premium Card Collection -6 assort vol.1-</strong> (5)</summary>

| Numéro   | Carte                          | Version                                  | TCGplayer                                         |
| -------- | ------------------------------ | ---------------------------------------- | ------------------------------------------------- |
| OP10-057 | Leo                            | Premium Card Collection -6 assort vol.1- | [fiche](https://www.tcgplayer.com/product/649705) |
| OP10-111 | Monkey.D.Luffy                 | Premium Card Collection -6 assort vol.1- | [fiche](https://www.tcgplayer.com/product/649706) |
| OP11-073 | Charlotte Linlin               | Premium Card Collection -6 assort vol.1- | [fiche](https://www.tcgplayer.com/product/649707) |
| OP12-018 | Color of the Supreme King Haki | Premium Card Collection -6 assort vol.1- | [fiche](https://www.tcgplayer.com/product/649708) |
| ST22-003 | Edward.Newgate                 | Premium Card Collection -6 assort vol.1- | [fiche](https://www.tcgplayer.com/product/649709) |

</details>

<details><summary><strong>Promotion Pack 2023</strong> (5)</summary>

| Numéro   | Carte          | Version             | TCGplayer                                         |
| -------- | -------------- | ------------------- | ------------------------------------------------- |
| OP01-039 | Killer         | Promotion Pack 2023 | [fiche](https://www.tcgplayer.com/product/483099) |
| OP01-079 | Ms. All Sunday | Promotion Pack 2023 | [fiche](https://www.tcgplayer.com/product/483103) |
| OP01-093 | Ulti           | Promotion Pack 2023 | [fiche](https://www.tcgplayer.com/product/483104) |
| OP02-018 | Marco          | Promotion Pack 2023 | [fiche](https://www.tcgplayer.com/product/483105) |
| ST06-002 | Koby           | Promotion Pack 2023 | [fiche](https://www.tcgplayer.com/product/483106) |

</details>

<details><summary><strong>ST15 - ST20 Release Event Winner Pack</strong> (5)</summary>

| Numéro   | Carte              | Version                               | TCGplayer                                         |
| -------- | ------------------ | ------------------------------------- | ------------------------------------------------- |
| OP02-022 | Whitebeard Pirates | ST15 - ST20 Release Event Winner Pack | [fiche](https://www.tcgplayer.com/product/588169) |
| OP03-116 | Shirahoshi         | ST15 - ST20 Release Event Winner Pack | [fiche](https://www.tcgplayer.com/product/588173) |
| OP07-040 | Crocodile          | ST15 - ST20 Release Event Winner Pack | [fiche](https://www.tcgplayer.com/product/588175) |
| P-045    | Roronoa Zoro       | ST15 - ST20 Release Event Winner Pack | [fiche](https://www.tcgplayer.com/product/588179) |
| ST06-006 | Tashigi            | ST15 - ST20 Release Event Winner Pack | [fiche](https://www.tcgplayer.com/product/588181) |

</details>

<details><summary><strong>Store Championship 2023 Participation Pack Vol.1</strong> (5)</summary>

| Numéro   | Carte                | Version                                          | TCGplayer                                         |
| -------- | -------------------- | ------------------------------------------------ | ------------------------------------------------- |
| OP01-017 | Nico Robin           | Store Championship 2023 Participation Pack Vol.1 | [fiche](https://www.tcgplayer.com/product/503020) |
| OP01-108 | Hitokiri Kamazo      | Store Championship 2023 Participation Pack Vol.1 | [fiche](https://www.tcgplayer.com/product/503019) |
| OP02-034 | Tony Tony.Chopper    | Store Championship 2023 Participation Pack Vol.1 | [fiche](https://www.tcgplayer.com/product/503018) |
| OP02-108 | Donquixote Rosinante | Store Championship 2023 Participation Pack Vol.1 | [fiche](https://www.tcgplayer.com/product/503017) |
| ST03-004 | Gecko Moria          | Store Championship 2023 Participation Pack Vol.1 | [fiche](https://www.tcgplayer.com/product/503022) |

</details>

<details><summary><strong>Store Championship Participation Pack Vol. 2</strong> (5)</summary>

| Numéro   | Carte    | Version                                      | TCGplayer                                         |
| -------- | -------- | -------------------------------------------- | ------------------------------------------------- |
| OP02-008 | Jozu     | Store Championship Participation Pack Vol. 2 | [fiche](https://www.tcgplayer.com/product/510712) |
| OP03-031 | Pearl    | Store Championship Participation Pack Vol. 2 | [fiche](https://www.tcgplayer.com/product/510718) |
| OP03-091 | Helmeppo | Store Championship Participation Pack Vol. 2 | [fiche](https://www.tcgplayer.com/product/510722) |
| OP03-102 | Sanji    | Store Championship Participation Pack Vol. 2 | [fiche](https://www.tcgplayer.com/product/510726) |
| ST05-008 | Shiki    | Store Championship Participation Pack Vol. 2 | [fiche](https://www.tcgplayer.com/product/510728) |

</details>

<details><summary><strong>Winner Pack Vol. 1</strong> (5)</summary>

| Numéro | Carte          | Version            | TCGplayer                                         |
| ------ | -------------- | ------------------ | ------------------------------------------------- |
| P-006  | Monkey.D.Luffy | Winner Pack Vol. 1 | [fiche](https://www.tcgplayer.com/product/457018) |
| P-007  | Monkey.D.Luffy | Winner Pack Vol. 1 | [fiche](https://www.tcgplayer.com/product/457019) |
| P-008  | Yamato         | Winner Pack Vol. 1 | [fiche](https://www.tcgplayer.com/product/457021) |
| P-009  | Trafalgar Law  | Winner Pack Vol. 1 | [fiche](https://www.tcgplayer.com/product/457023) |
| P-010  | Kaido          | Winner Pack Vol. 1 | [fiche](https://www.tcgplayer.com/product/457024) |

</details>

<details><summary><strong>Dash Pack 2025</strong> (4)</summary>

| Numéro   | Carte       | Version        | TCGplayer                                         |
| -------- | ----------- | -------------- | ------------------------------------------------- |
| OP05-062 | O-Nami      | Dash Pack 2025 | [fiche](https://www.tcgplayer.com/product/712033) |
| OP08-074 | Black Maria | Dash Pack 2025 | [fiche](https://www.tcgplayer.com/product/712037) |
| ST13-016 | Yamato      | Dash Pack 2025 | [fiche](https://www.tcgplayer.com/product/712036) |
| ST17-004 | Boa Hancock | Dash Pack 2025 | [fiche](https://www.tcgplayer.com/product/712035) |

</details>

<details><summary><strong>Event Pack Vol. 4</strong> (4)</summary>

| Numéro | Carte              | Version           | TCGplayer                                         |
| ------ | ------------------ | ----------------- | ------------------------------------------------- |
| P-038  | Trafalgar Law      | Event Pack Vol. 4 | [fiche](https://www.tcgplayer.com/product/544794) |
| P-044  | Sabo               | Event Pack Vol. 4 | [fiche](https://www.tcgplayer.com/product/544795) |
| P-063  | Jinbe              | Event Pack Vol. 4 | [fiche](https://www.tcgplayer.com/product/544796) |
| P-064  | Kouzuki Momonosuke | Event Pack Vol. 4 | [fiche](https://www.tcgplayer.com/product/544797) |

</details>

<details><summary><strong>Event Pack Vol. 9</strong> (4)</summary>

| Numéro | Carte          | Version           | TCGplayer                                         |
| ------ | -------------- | ----------------- | ------------------------------------------------- |
| P-040  | Kaido          | Event Pack Vol. 9 | [fiche](https://www.tcgplayer.com/product/709539) |
| P-108  | Monkey.D.Luffy | Event Pack Vol. 9 | [fiche](https://www.tcgplayer.com/product/709561) |
| P-116  | Nico Robin     | Event Pack Vol. 9 | [fiche](https://www.tcgplayer.com/product/709566) |
| P-118  | Lilith         | Event Pack Vol. 9 | [fiche](https://www.tcgplayer.com/product/709632) |

</details>

<details><summary><strong>Online Regional Champion Card Set 2025 Vol.2</strong> (4)</summary>

| Numéro   | Carte             | Version                                      | TCGplayer                                         |
| -------- | ----------------- | -------------------------------------------- | ------------------------------------------------- |
| EB01-003 | Kid & Killer      | Online Regional Champion Card Set 2025 Vol.2 | [fiche](https://www.tcgplayer.com/product/649741) |
| OP07-047 | Trafalgar Law     | Online Regional Champion Card Set 2025 Vol.2 | [fiche](https://www.tcgplayer.com/product/649744) |
| P-085    | Jewelry Bonney    | Online Regional Champion Card Set 2025 Vol.2 | [fiche](https://www.tcgplayer.com/product/649740) |
| P-089    | Tony Tony.Chopper | Online Regional Champion Card Set 2025 Vol.2 | [fiche](https://www.tcgplayer.com/product/649742) |

</details>

<details><summary><strong>Online Regional Finalist Card Set 2025 Vol.2</strong> (4)</summary>

| Numéro   | Carte             | Version                                      | TCGplayer                                         |
| -------- | ----------------- | -------------------------------------------- | ------------------------------------------------- |
| EB01-003 | Kid & Killer      | Online Regional Finalist Card Set 2025 Vol.2 | [fiche](https://www.tcgplayer.com/product/649737) |
| OP07-047 | Trafalgar Law     | Online Regional Finalist Card Set 2025 Vol.2 | [fiche](https://www.tcgplayer.com/product/649739) |
| P-085    | Jewelry Bonney    | Online Regional Finalist Card Set 2025 Vol.2 | [fiche](https://www.tcgplayer.com/product/649736) |
| P-089    | Tony Tony.Chopper | Online Regional Finalist Card Set 2025 Vol.2 | [fiche](https://www.tcgplayer.com/product/649738) |

</details>

<details><summary><strong>Online Regional Participation Pack 2025 Vol.2</strong> (4)</summary>

| Numéro   | Carte             | Version                                       | TCGplayer                                         |
| -------- | ----------------- | --------------------------------------------- | ------------------------------------------------- |
| EB01-003 | Kid & Killer      | Online Regional Participation Pack 2025 Vol.2 | [fiche](https://www.tcgplayer.com/product/649731) |
| OP07-047 | Trafalgar Law     | Online Regional Participation Pack 2025 Vol.2 | [fiche](https://www.tcgplayer.com/product/649733) |
| P-085    | Jewelry Bonney    | Online Regional Participation Pack 2025 Vol.2 | [fiche](https://www.tcgplayer.com/product/649730) |
| P-089    | Tony Tony.Chopper | Online Regional Participation Pack 2025 Vol.2 | [fiche](https://www.tcgplayer.com/product/649732) |

</details>

<details><summary><strong>Regional Participation Pack 2026 Vol.1</strong> (4)</summary>

| Numéro   | Carte             | Version                                | TCGplayer                                         |
| -------- | ----------------- | -------------------------------------- | ------------------------------------------------- |
| OP07-113 | Roronoa Zoro      | Regional Participation Pack 2026 Vol.1 | [fiche](https://www.tcgplayer.com/product/686285) |
| OP12-071 | Charlotte Pudding | Regional Participation Pack 2026 Vol.1 | [fiche](https://www.tcgplayer.com/product/686283) |
| OP12-089 | Hack              | Regional Participation Pack 2026 Vol.1 | [fiche](https://www.tcgplayer.com/product/686284) |
| ST12-003 | Dracule Mihawk    | Regional Participation Pack 2026 Vol.1 | [fiche](https://www.tcgplayer.com/product/686282) |

</details>

<details><summary><strong>Regional Participation Pack 2026 Vol.2</strong> (4)</summary>

| Numéro   | Carte           | Version                                | TCGplayer                                         |
| -------- | --------------- | -------------------------------------- | ------------------------------------------------- |
| OP07-015 | Monkey.D.Dragon | Regional Participation Pack 2026 Vol.2 | [fiche](https://www.tcgplayer.com/product/710728) |
| OP08-047 | Jozu            | Regional Participation Pack 2026 Vol.2 | [fiche](https://www.tcgplayer.com/product/710729) |
| OP14-026 | Kouzuki Oden    | Regional Participation Pack 2026 Vol.2 | [fiche](https://www.tcgplayer.com/product/710730) |
| OP14-107 | Shakuyaku       | Regional Participation Pack 2026 Vol.2 | [fiche](https://www.tcgplayer.com/product/710731) |

</details>

<details><summary><strong>Regionals Champion Card Set 26-27</strong> (4)</summary>

| Numéro   | Carte             | Version                           | TCGplayer                                         |
| -------- | ----------------- | --------------------------------- | ------------------------------------------------- |
| OP07-113 | Roronoa Zoro      | Regionals Champion Card Set 26-27 | [fiche](https://www.tcgplayer.com/product/686286) |
| OP12-071 | Charlotte Pudding | Regionals Champion Card Set 26-27 | [fiche](https://www.tcgplayer.com/product/686287) |
| OP12-089 | Hack              | Regionals Champion Card Set 26-27 | [fiche](https://www.tcgplayer.com/product/686288) |
| ST12-003 | Dracule Mihawk    | Regionals Champion Card Set 26-27 | [fiche](https://www.tcgplayer.com/product/686289) |

</details>

<details><summary><strong>Regionals Champion Card Set 26-27 Vol.2</strong> (4)</summary>

| Numéro   | Carte           | Version                                 | TCGplayer                                         |
| -------- | --------------- | --------------------------------------- | ------------------------------------------------- |
| OP07-015 | Monkey.D.Dragon | Regionals Champion Card Set 26-27 Vol.2 | [fiche](https://www.tcgplayer.com/product/710738) |
| OP08-047 | Jozu            | Regionals Champion Card Set 26-27 Vol.2 | [fiche](https://www.tcgplayer.com/product/710739) |
| OP14-026 | Kouzuki Oden    | Regionals Champion Card Set 26-27 Vol.2 | [fiche](https://www.tcgplayer.com/product/710736) |
| OP14-107 | Shakuyaku       | Regionals Champion Card Set 26-27 Vol.2 | [fiche](https://www.tcgplayer.com/product/710737) |

</details>

<details><summary><strong>Regionals Finalist Card Set 26-27</strong> (4)</summary>

| Numéro   | Carte             | Version                           | TCGplayer                                         |
| -------- | ----------------- | --------------------------------- | ------------------------------------------------- |
| OP07-113 | Roronoa Zoro      | Regionals Finalist Card Set 26-27 | [fiche](https://www.tcgplayer.com/product/683982) |
| OP12-071 | Charlotte Pudding | Regionals Finalist Card Set 26-27 | [fiche](https://www.tcgplayer.com/product/683984) |
| OP12-089 | Hack              | Regionals Finalist Card Set 26-27 | [fiche](https://www.tcgplayer.com/product/683985) |
| ST12-003 | Dracule Mihawk    | Regionals Finalist Card Set 26-27 | [fiche](https://www.tcgplayer.com/product/683986) |

</details>

<details><summary><strong>Regionals Finalist Card Set 26-27 Vol.2</strong> (4)</summary>

| Numéro   | Carte           | Version                                 | TCGplayer                                         |
| -------- | --------------- | --------------------------------------- | ------------------------------------------------- |
| OP07-015 | Monkey.D.Dragon | Regionals Finalist Card Set 26-27 Vol.2 | [fiche](https://www.tcgplayer.com/product/710733) |
| OP08-047 | Jozu            | Regionals Finalist Card Set 26-27 Vol.2 | [fiche](https://www.tcgplayer.com/product/710734) |
| OP14-026 | Kouzuki Oden    | Regionals Finalist Card Set 26-27 Vol.2 | [fiche](https://www.tcgplayer.com/product/710735) |
| OP14-107 | Shakuyaku       | Regionals Finalist Card Set 26-27 Vol.2 | [fiche](https://www.tcgplayer.com/product/710732) |

</details>

<details><summary><strong>Tournament Pack 2025 Vol. 1</strong> (4)</summary>

| Numéro   | Carte             | Version                     | TCGplayer                                         |
| -------- | ----------------- | --------------------------- | ------------------------------------------------- |
| EB01-014 | Sanji             | Tournament Pack 2025 Vol. 1 | [fiche](https://www.tcgplayer.com/product/607976) |
| OP06-047 | Charlotte Pudding | Tournament Pack 2025 Vol. 1 | [fiche](https://www.tcgplayer.com/product/607977) |
| OP06-076 | Hitokiri Kamazo   | Tournament Pack 2025 Vol. 1 | [fiche](https://www.tcgplayer.com/product/607978) |
| OP07-080 | Kaku              | Tournament Pack 2025 Vol. 1 | [fiche](https://www.tcgplayer.com/product/607979) |

</details>

<details><summary><strong>Tournament Pack 2026 Vol. 4</strong> (4)</summary>

| Numéro   | Carte                                                             | Version                     | TCGplayer                                         |
| -------- | ----------------------------------------------------------------- | --------------------------- | ------------------------------------------------- |
| OP09-099 | Fullalead                                                         | Tournament Pack 2026 Vol. 4 | [fiche](https://www.tcgplayer.com/product/722631) |
| OP13-040 | I Know You're Strong... So I'll Go All Out from the Very Start!!! | Tournament Pack 2026 Vol. 4 | [fiche](https://www.tcgplayer.com/product/722640) |
| OP15-066 | Satori                                                            | Tournament Pack 2026 Vol. 4 | [fiche](https://www.tcgplayer.com/product/722634) |
| ST15-004 | Thatch                                                            | Tournament Pack 2026 Vol. 4 | [fiche](https://www.tcgplayer.com/product/722637) |

</details>

<details><summary><strong>Tournament Pack Vol. 3</strong> (4)</summary>

| Numéro   | Carte          | Version                         | TCGplayer                                         |
| -------- | -------------- | ------------------------------- | ------------------------------------------------- |
| ST01-007 | Nami           | Tournament Pack Vol. 3 [Winner] | [fiche](https://www.tcgplayer.com/product/497000) |
| ST02-007 | Jewelry Bonney | Tournament Pack Vol. 3 [Winner] | [fiche](https://www.tcgplayer.com/product/497002) |
| ST03-007 | Sentomaru      | Tournament Pack Vol. 3 [Winner] | [fiche](https://www.tcgplayer.com/product/497004) |
| ST04-010 | Who's.Who      | Tournament Pack Vol. 3 [Winner] | [fiche](https://www.tcgplayer.com/product/497006) |

</details>

<details><summary><strong>Welcome Pack 2026 Vol.1</strong> (4)</summary>

| Numéro    | Carte          | Version                 | TCGplayer                                         |
| --------- | -------------- | ----------------------- | ------------------------------------------------- |
| OP10-111  | Monkey.D.Luffy | Welcome Pack 2026 Vol.1 | [fiche](https://www.tcgplayer.com/product/693122) |
| OP12-086  | Koala          | Welcome Pack 2026 Vol.1 | [fiche](https://www.tcgplayer.com/product/693121) |
| PRB02-006 | Roronoa Zoro   | Welcome Pack 2026 Vol.1 | [fiche](https://www.tcgplayer.com/product/693119) |
| ST21-003  | Sanji          | Welcome Pack 2026 Vol.1 | [fiche](https://www.tcgplayer.com/product/693117) |

</details>

<details><summary><strong>Winner Pack 2024 Oct.-Dec.</strong> (4)</summary>

| Numéro   | Carte             | Version                    | TCGplayer                                         |
| -------- | ----------------- | -------------------------- | ------------------------------------------------- |
| OP03-112 | Charlotte Pudding | Winner Pack 2024 Oct.-Dec. | [fiche](https://www.tcgplayer.com/product/583736) |
| OP04-010 | Tony Tony.Chopper | Winner Pack 2024 Oct.-Dec. | [fiche](https://www.tcgplayer.com/product/583737) |
| OP07-053 | Portgas.D.Ace     | Winner Pack 2024 Oct.-Dec. | [fiche](https://www.tcgplayer.com/product/583739) |
| OP07-100 | Edison            | Winner Pack 2024 Oct.-Dec. | [fiche](https://www.tcgplayer.com/product/583741) |

</details>

<details><summary><strong>Winner Pack 2025 Vol. 1</strong> (4)</summary>

| Numéro   | Carte             | Version                 | TCGplayer                                         |
| -------- | ----------------- | ----------------------- | ------------------------------------------------- |
| EB01-014 | Sanji             | Winner Pack 2025 Vol. 1 | [fiche](https://www.tcgplayer.com/product/607971) |
| OP06-047 | Charlotte Pudding | Winner Pack 2025 Vol. 1 | [fiche](https://www.tcgplayer.com/product/607973) |
| OP06-076 | Hitokiri Kamazo   | Winner Pack 2025 Vol. 1 | [fiche](https://www.tcgplayer.com/product/607974) |
| OP07-080 | Kaku              | Winner Pack 2025 Vol. 1 | [fiche](https://www.tcgplayer.com/product/607975) |

</details>

<details><summary><strong>Winner Pack 2026 Vol. 4</strong> (4)</summary>

| Numéro   | Carte                                                             | Version                 | TCGplayer                                         |
| -------- | ----------------------------------------------------------------- | ----------------------- | ------------------------------------------------- |
| OP09-099 | Fullalead                                                         | Winner Pack 2026 Vol. 4 | [fiche](https://www.tcgplayer.com/product/722632) |
| OP13-040 | I Know You're Strong... So I'll Go All Out from the Very Start!!! | Winner Pack 2026 Vol. 4 | [fiche](https://www.tcgplayer.com/product/722641) |
| OP15-066 | Satori                                                            | Winner Pack 2026 Vol. 4 | [fiche](https://www.tcgplayer.com/product/722636) |
| ST15-004 | Thatch                                                            | Winner Pack 2026 Vol. 4 | [fiche](https://www.tcgplayer.com/product/722638) |

</details>

<details><summary><strong>Winner Pack Vol. 4</strong> (4)</summary>

| Numéro   | Carte          | Version            | TCGplayer                                         |
| -------- | -------------- | ------------------ | ------------------------------------------------- |
| OP01-035 | Okiku          | Winner Pack Vol. 4 | [fiche](https://www.tcgplayer.com/product/503247) |
| ST01-011 | Brook          | Winner Pack Vol. 4 | [fiche](https://www.tcgplayer.com/product/503248) |
| ST03-005 | Dracule Mihawk | Winner Pack Vol. 4 | [fiche](https://www.tcgplayer.com/product/503249) |
| ST06-006 | Tashigi        | Winner Pack Vol. 4 | [fiche](https://www.tcgplayer.com/product/503250) |

</details>

<details><summary><strong>Winner Pack Vol. 5</strong> (4)</summary>

| Numéro   | Carte               | Version            | TCGplayer                                         |
| -------- | ------------------- | ------------------ | ------------------------------------------------- |
| ST01-012 | Monkey.D.Luffy      | Winner Pack Vol. 5 | [fiche](https://www.tcgplayer.com/product/519815) |
| ST02-013 | Eustass"Captain"Kid | Winner Pack Vol. 5 | [fiche](https://www.tcgplayer.com/product/519817) |
| ST03-003 | Crocodile           | Winner Pack Vol. 5 | [fiche](https://www.tcgplayer.com/product/519822) |
| ST04-003 | Kaido               | Winner Pack Vol. 5 | [fiche](https://www.tcgplayer.com/product/519824) |

</details>

<details><summary><strong>Winner Pack Vol. 6</strong> (4)</summary>

| Numéro   | Carte      | Version            | TCGplayer                                         |
| -------- | ---------- | ------------------ | ------------------------------------------------- |
| OP03-033 | Hatchan    | Winner Pack Vol. 6 | [fiche](https://www.tcgplayer.com/product/537441) |
| OP03-044 | Kaya       | Winner Pack Vol. 6 | [fiche](https://www.tcgplayer.com/product/537443) |
| OP03-088 | Fukurou    | Winner Pack Vol. 6 | [fiche](https://www.tcgplayer.com/product/537445) |
| OP03-116 | Shirahoshi | Winner Pack Vol. 6 | [fiche](https://www.tcgplayer.com/product/537447) |

</details>

<details><summary><strong>Winner Pack Vol. 7</strong> (4)</summary>

| Numéro   | Carte              | Version            | TCGplayer                                         |
| -------- | ------------------ | ------------------ | ------------------------------------------------- |
| OP01-041 | Kouzuki Momonosuke | Winner Pack Vol. 7 | [fiche](https://www.tcgplayer.com/product/548395) |
| OP05-106 | Shura              | Winner Pack Vol. 7 | [fiche](https://www.tcgplayer.com/product/548435) |
| P-017    | Trafalgar Law      | Winner Pack Vol. 7 | [fiche](https://www.tcgplayer.com/product/548437) |
| P-019    | Bepo               | Winner Pack Vol. 7 | [fiche](https://www.tcgplayer.com/product/548439) |

</details>

<details><summary><strong>CS 2023 Trophy Card</strong> (3)</summary>

| Numéro   | Carte | Version                         | TCGplayer                                         |
| -------- | ----- | ------------------------------- | ------------------------------------------------- |
| ST04-003 | Kaido | CS 2023 Trophy Card [2nd Place] | [fiche](https://www.tcgplayer.com/product/525703) |
| ST04-003 | Kaido | CS 2023 Trophy Card [3rd Place] | [fiche](https://www.tcgplayer.com/product/525702) |
| ST04-003 | Kaido | CS 2023 Trophy Card [Winner]    | [fiche](https://www.tcgplayer.com/product/525704) |

</details>

<details><summary><strong>Daz.Bonez + Online Regional 2024 Vol. 3</strong> (3)</summary>

| Numéro   | Carte | Version                                          | TCGplayer                                         |
| -------- | ----- | ------------------------------------------------ | ------------------------------------------------- |
| OP02-063 | Mr.1  | Daz.Bonez Online Regional 2024 Vol. 3            | [fiche](https://www.tcgplayer.com/product/585982) |
| OP02-063 | Mr.1  | Daz.Bonez Online Regional 2024 Vol. 3 [Finalist] | [fiche](https://www.tcgplayer.com/product/586016) |
| OP02-063 | Mr.1  | Daz.Bonez Online Regional 2024 Vol. 3 [Winner]   | [fiche](https://www.tcgplayer.com/product/586019) |

</details>

<details><summary><strong>Demo Deck 2023</strong> (3)</summary>

| Numéro   | Carte | Version        | TCGplayer                                         |
| -------- | ----- | -------------- | ------------------------------------------------- |
| OP01-004 | Usopp | Demo Deck 2023 | [fiche](https://www.tcgplayer.com/product/497384) |
| OP01-005 | Uta   | Demo Deck 2023 | [fiche](https://www.tcgplayer.com/product/497386) |
| OP01-013 | Sanji | Demo Deck 2023 | [fiche](https://www.tcgplayer.com/product/497385) |

</details>

<details><summary><strong>Jumbo</strong> (3)</summary>

| Numéro   | Carte          | Version | TCGplayer                                         |
| -------- | -------------- | ------- | ------------------------------------------------- |
| OP09-061 | Monkey.D.Luffy | Jumbo   | [fiche](https://www.tcgplayer.com/product/649678) |
| OP13-001 | Monkey.D.Luffy | Jumbo   | [fiche](https://www.tcgplayer.com/product/710263) |
| OP13-003 | Gol.D.Roger    | Jumbo   | [fiche](https://www.tcgplayer.com/product/668436) |

</details>

<details><summary><strong>Large Scale Extra Grand Battle 2026</strong> (3)</summary>

| Numéro   | Carte          | Version                             | TCGplayer                                         |
| -------- | -------------- | ----------------------------------- | ------------------------------------------------- |
| OP11-040 | Monkey.D.Luffy | Large Scale Extra Grand Battle 2026 | [fiche](https://www.tcgplayer.com/product/722598) |
| OP13-002 | Portgas.D.Ace  | Large Scale Extra Grand Battle 2026 | [fiche](https://www.tcgplayer.com/product/722597) |
| OP14-033 | Perona         | Large Scale Extra Grand Battle 2026 | [fiche](https://www.tcgplayer.com/product/722594) |

</details>

<details><summary><strong>Mini Case Set Vol. 3 Ryuda Artwork</strong> (3)</summary>

| Numéro   | Carte          | Version                            | TCGplayer                                         |
| -------- | -------------- | ---------------------------------- | ------------------------------------------------- |
| OP12-008 | Shanks         | Mini Case Set Vol. 3 Ryuda Artwork | [fiche](https://www.tcgplayer.com/product/725409) |
| OP13-051 | Boa Hancock    | Mini Case Set Vol. 3 Ryuda Artwork | [fiche](https://www.tcgplayer.com/product/725434) |
| P-108    | Monkey.D.Luffy | Mini Case Set Vol. 3 Ryuda Artwork | [fiche](https://www.tcgplayer.com/product/725429) |

</details>

<details><summary><strong>Mini Case Set Vol. 3 Sunohara Artwork</strong> (3)</summary>

| Numéro   | Carte          | Version                               | TCGplayer                                         |
| -------- | -------------- | ------------------------------------- | ------------------------------------------------- |
| OP12-008 | Shanks         | Mini Case Set Vol. 3 Sunohara Artwork | [fiche](https://www.tcgplayer.com/product/725407) |
| OP13-051 | Boa Hancock    | Mini Case Set Vol. 3 Sunohara Artwork | [fiche](https://www.tcgplayer.com/product/725432) |
| P-108    | Monkey.D.Luffy | Mini Case Set Vol. 3 Sunohara Artwork | [fiche](https://www.tcgplayer.com/product/725427) |

</details>

<details><summary><strong>Premium Card Collection -Live Action Edition Vol.2 Baroque Works-</strong> (3)</summary>

| Numéro | Carte          | Version                                                           | TCGplayer                                         |
| ------ | -------------- | ----------------------------------------------------------------- | ------------------------------------------------- |
| P-143  | Crocodile      | Premium Card Collection -Live Action Edition Vol.2 Baroque Works- | [fiche](https://www.tcgplayer.com/product/690662) |
| P-144  | Ms. All Sunday | Premium Card Collection -Live Action Edition Vol.2 Baroque Works- | [fiche](https://www.tcgplayer.com/product/690665) |
| P-145  | Ms. Wednesday  | Premium Card Collection -Live Action Edition Vol.2 Baroque Works- | [fiche](https://www.tcgplayer.com/product/690666) |

</details>

<details><summary><strong>Store Treasure Cup 2025</strong> (3)</summary>

| Numéro   | Carte             | Version                 | TCGplayer                                         |
| -------- | ----------------- | ----------------------- | ------------------------------------------------- |
| OP08-067 | Charlotte Pudding | Store Treasure Cup 2025 | [fiche](https://www.tcgplayer.com/product/632670) |
| OP12-031 | Tashigi           | Store Treasure Cup 2025 | [fiche](https://www.tcgplayer.com/product/657112) |
| OP13-120 | Sabo              | Store Treasure Cup 2025 | [fiche](https://www.tcgplayer.com/product/657113) |

</details>

<details><summary><strong>Tin Pack Set Vol. 2</strong> (3)</summary>

| Numéro | Carte          | Version             | TCGplayer                                         |
| ------ | -------------- | ------------------- | ------------------------------------------------- |
| P-073  | Sabo           | Tin Pack Set Vol. 2 | [fiche](https://www.tcgplayer.com/product/669296) |
| P-074  | Portgas.D.Ace  | Tin Pack Set Vol. 2 | [fiche](https://www.tcgplayer.com/product/669293) |
| P-075  | Monkey.D.Luffy | Tin Pack Set Vol. 2 | [fiche](https://www.tcgplayer.com/product/669279) |

</details>

<details><summary><strong>Tournament Pack 2026 Vol. 3</strong> (3)</summary>

| Numéro   | Carte          | Version                     | TCGplayer                                         |
| -------- | -------------- | --------------------------- | ------------------------------------------------- |
| EB04-023 | Chaka & Pell   | Tournament Pack 2026 Vol. 3 | [fiche](https://www.tcgplayer.com/product/708448) |
| OP14-023 | Kikunojo       | Tournament Pack 2026 Vol. 3 | [fiche](https://www.tcgplayer.com/product/708450) |
| OP14-105 | Gorgon Sisters | Tournament Pack 2026 Vol. 3 | [fiche](https://www.tcgplayer.com/product/708457) |

</details>

<details><summary><strong>Tournament Pack Vol. 2</strong> (3)</summary>

| Numéro   | Carte       | Version                         | TCGplayer                                         |
| -------- | ----------- | ------------------------------- | ------------------------------------------------- |
| OP01-021 | Franky      | Tournament Pack Vol. 2 [Winner] | [fiche](https://www.tcgplayer.com/product/483153) |
| OP01-033 | Izo         | Tournament Pack Vol. 2 [Winner] | [fiche](https://www.tcgplayer.com/product/483156) |
| ST04-011 | Black Maria | Tournament Pack Vol. 2 [Winner] | [fiche](https://www.tcgplayer.com/product/483160) |

</details>

<details><summary><strong>Treasure Cup August 2026</strong> (3)</summary>

| Numéro   | Carte          | Version                  | TCGplayer                                         |
| -------- | -------------- | ------------------------ | ------------------------------------------------- |
| OP15-092 | Monkey.D.Luffy | Treasure Cup August 2026 | [fiche](https://www.tcgplayer.com/product/721297) |
| OP15-113 | Roronoa Zoro   | Treasure Cup August 2026 | [fiche](https://www.tcgplayer.com/product/721296) |
| OP16-032 | Boa Hancock    | Treasure Cup August 2026 | [fiche](https://www.tcgplayer.com/product/721093) |

</details>

<details><summary><strong>Treasure Cup May 2026</strong> (3)</summary>

| Numéro   | Carte          | Version               | TCGplayer                                         |
| -------- | -------------- | --------------------- | ------------------------------------------------- |
| OP13-108 | Jewelry Bonney | Treasure Cup May 2026 | [fiche](https://www.tcgplayer.com/product/692134) |
| OP14-031 | Nami           | Treasure Cup May 2026 | [fiche](https://www.tcgplayer.com/product/692133) |
| OP15-060 | Enel           | Treasure Cup May 2026 | [fiche](https://www.tcgplayer.com/product/692135) |

</details>

<details><summary><strong>Winner Pack 2026 Vol. 3</strong> (3)</summary>

| Numéro   | Carte          | Version                 | TCGplayer                                         |
| -------- | -------------- | ----------------------- | ------------------------------------------------- |
| EB04-023 | Chaka & Pell   | Winner Pack 2026 Vol. 3 | [fiche](https://www.tcgplayer.com/product/708449) |
| OP14-023 | Kikunojo       | Winner Pack 2026 Vol. 3 | [fiche](https://www.tcgplayer.com/product/708451) |
| OP14-105 | Gorgon Sisters | Winner Pack 2026 Vol. 3 | [fiche](https://www.tcgplayer.com/product/708459) |

</details>

<details><summary><strong>1st Anniversary Tournament</strong> (2)</summary>

| Numéro | Carte          | Version                    | TCGplayer                                         |
| ------ | -------------- | -------------------------- | ------------------------------------------------- |
| P-037  | Monkey.D.Luffy | 1st Anniversary Tournament | [fiche](https://www.tcgplayer.com/product/520772) |
| P-041  | Monkey.D.Luffy | 1st Anniversary Tournament | [fiche](https://www.tcgplayer.com/product/520773) |

</details>

<details><summary><strong>2025 PSA Magazine Promo</strong> (2)</summary>

| Numéro   | Carte       | Version                 | TCGplayer                                         |
| -------- | ----------- | ----------------------- | ------------------------------------------------- |
| OP07-038 | Boa Hancock | 2025 PSA Magazine Promo | [fiche](https://www.tcgplayer.com/product/623618) |
| OP09-001 | Shanks      | 2025 PSA Magazine Promo | [fiche](https://www.tcgplayer.com/product/643883) |

</details>

<details><summary><strong>2nd Anniversary Tournament</strong> (2)</summary>

| Numéro   | Carte         | Version                    | TCGplayer                                         |
| -------- | ------------- | -------------------------- | ------------------------------------------------- |
| ST13-001 | Sabo          | 2nd Anniversary Tournament | [fiche](https://www.tcgplayer.com/product/600707) |
| ST13-002 | Portgas.D.Ace | 2nd Anniversary Tournament | [fiche](https://www.tcgplayer.com/product/600709) |

</details>

<details><summary><strong>CS 26-27 Finalist Card Set Vol. 1</strong> (2)</summary>

| Numéro   | Carte | Version                           | TCGplayer                                         |
| -------- | ----- | --------------------------------- | ------------------------------------------------- |
| EB04-052 | Sanji | CS 26-27 Finalist Card Set Vol. 1 | [fiche](https://www.tcgplayer.com/product/710268) |
| OP13-046 | Vista | CS 26-27 Finalist Card Set Vol. 1 | [fiche](https://www.tcgplayer.com/product/710275) |

</details>

<details><summary><strong>CS 26-27 Regionals Season 1</strong> (2)</summary>

| Numéro   | Carte            | Version                     | TCGplayer                                         |
| -------- | ---------------- | --------------------------- | ------------------------------------------------- |
| OP14-112 | Boa Hancock      | CS 26-27 Regionals Season 1 | [fiche](https://www.tcgplayer.com/product/684105) |
| OP14-119 | Dracule Mihawk - | CS 26-27 Regionals Season 1 | [fiche](https://www.tcgplayer.com/product/684110) |

</details>

<details><summary><strong>CS 26-27 Winner Card Set Vol. 1</strong> (2)</summary>

| Numéro   | Carte | Version                         | TCGplayer                                         |
| -------- | ----- | ------------------------------- | ------------------------------------------------- |
| EB04-052 | Sanji | CS 26-27 Winner Card Set Vol. 1 | [fiche](https://www.tcgplayer.com/product/710269) |
| OP13-046 | Vista | CS 26-27 Winner Card Set Vol. 1 | [fiche](https://www.tcgplayer.com/product/710274) |

</details>

<details><summary><strong>CS 26-27 Winner Card Set Vol.1</strong> (2)</summary>

| Numéro   | Carte         | Version                        | TCGplayer                                         |
| -------- | ------------- | ------------------------------ | ------------------------------------------------- |
| OP11-012 | Franky        | CS 26-27 Winner Card Set Vol.1 | [fiche](https://www.tcgplayer.com/product/710265) |
| OP13-067 | Scopper Gaban | CS 26-27 Winner Card Set Vol.1 | [fiche](https://www.tcgplayer.com/product/710273) |

</details>

<details><summary><strong>Daz.Bonez + Offline Regional 2024 Vol. 3</strong> (2)</summary>

| Numéro   | Carte | Version                                           | TCGplayer                                         |
| -------- | ----- | ------------------------------------------------- | ------------------------------------------------- |
| OP02-063 | Mr.1  | Daz.Bonez Offline Regional 2024 Vol. 3 [Finalist] | [fiche](https://www.tcgplayer.com/product/583758) |
| OP02-063 | Mr.1  | Daz.Bonez Offline Regional 2024 Vol. 3 [Winner]   | [fiche](https://www.tcgplayer.com/product/586025) |

</details>

<details><summary><strong>Illustration Box EX</strong> (2)</summary>

| Numéro   | Carte          | Version             | TCGplayer                                         |
| -------- | -------------- | ------------------- | ------------------------------------------------- |
| OP05-093 | Rob Lucci      | Illustration Box EX | [fiche](https://www.tcgplayer.com/product/623073) |
| OP08-105 | Jewelry Bonney | Illustration Box EX | [fiche](https://www.tcgplayer.com/product/623072) |

</details>

<details><summary><strong>Illustration Box Vol.1</strong> (2)</summary>

| Numéro   | Carte       | Version                         | TCGplayer                                         |
| -------- | ----------- | ------------------------------- | ------------------------------------------------- |
| OP05-062 | O-Nami      | Illustration Box Vol.1 Textured | [fiche](https://www.tcgplayer.com/product/623070) |
| ST17-004 | Boa Hancock | Illustration Box Vol.1 Textured | [fiche](https://www.tcgplayer.com/product/623069) |

</details>

<details><summary><strong>Illustration Box Vol.2</strong> (2)</summary>

| Numéro   | Carte       | Version                         | TCGplayer                                         |
| -------- | ----------- | ------------------------------- | ------------------------------------------------- |
| OP08-074 | Black Maria | Illustration Box Vol.2 Textured | [fiche](https://www.tcgplayer.com/product/623068) |
| ST13-016 | Yamato      | Illustration Box Vol.2 Textured | [fiche](https://www.tcgplayer.com/product/623071) |

</details>

<details><summary><strong>Illustration Box Vol.3</strong> (2)</summary>

| Numéro   | Carte          | Version                | TCGplayer                                         |
| -------- | -------------- | ---------------------- | ------------------------------------------------- |
| OP07-109 | Monkey.D.Luffy | Illustration Box Vol.3 | [fiche](https://www.tcgplayer.com/product/650706) |
| OP07-113 | Roronoa Zoro   | Illustration Box Vol.3 | [fiche](https://www.tcgplayer.com/product/650704) |

</details>

<details><summary><strong>Learn Together Deck Set - Set Sail Event</strong> (2)</summary>

| Numéro   | Carte          | Version                                  | TCGplayer                                         |
| -------- | -------------- | ---------------------------------------- | ------------------------------------------------- |
| OP10-111 | Monkey.D.Luffy | Learn Together Deck Set - Set Sail Event | [fiche](https://www.tcgplayer.com/product/656608) |
| OP10-113 | Roronoa Zoro   | Learn Together Deck Set - Set Sail Event | [fiche](https://www.tcgplayer.com/product/656609) |

</details>

<details><summary><strong>OP-07 Pre-Release Tournament</strong> (2)</summary>

| Numéro | Carte               | Version                               | TCGplayer                                         |
| ------ | ------------------- | ------------------------------------- | ------------------------------------------------- |
| P-067  | Eustass"Captain"Kid | OP-07 Pre-Release Tournament          | [fiche](https://www.tcgplayer.com/product/552050) |
| P-067  | Eustass"Captain"Kid | OP-07 Pre-Release Tournament [Winner] | [fiche](https://www.tcgplayer.com/product/552051) |

</details>

<details><summary><strong>OP10 Release Event</strong> (2)</summary>

| Numéro | Carte         | Version            | TCGplayer                                         |
| ------ | ------------- | ------------------ | ------------------------------------------------- |
| P-084  | Buggy         | OP10 Release Event | [fiche](https://www.tcgplayer.com/product/620828) |
| P-086  | Trafalgar Law | OP10 Release Event | [fiche](https://www.tcgplayer.com/product/620834) |

</details>

<details><summary><strong>Red Bull Double Don!! + Winner</strong> (2)</summary>

| Numéro    | Carte          | Version                               | TCGplayer                                         |
| --------- | -------------- | ------------------------------------- | ------------------------------------------------- |
| PRB02-005 | Monkey.D.Luffy | Red Bull Double Don!! Winner          | [fiche](https://www.tcgplayer.com/product/681873) |
| PRB02-005 | Monkey.D.Luffy | Red Bull Double Don!! Winner Textured | [fiche](https://www.tcgplayer.com/product/681874) |

</details>

<details><summary><strong>Sound Loader Ace and Sabo Edition 2026</strong> (2)</summary>

| Numéro   | Carte         | Version                                | TCGplayer                                         |
| -------- | ------------- | -------------------------------------- | ------------------------------------------------- |
| OP13-002 | Portgas.D.Ace | Sound Loader Ace and Sabo Edition 2026 | [fiche](https://www.tcgplayer.com/product/710938) |
| OP13-004 | Sabo          | Sound Loader Ace and Sabo Edition 2026 | [fiche](https://www.tcgplayer.com/product/710937) |

</details>

<details><summary><strong>Treasure Cup March 2026</strong> (2)</summary>

| Numéro   | Carte          | Version                 | TCGplayer                                         |
| -------- | -------------- | ----------------------- | ------------------------------------------------- |
| OP13-016 | Monkey.D.Garp  | Treasure Cup March 2026 | [fiche](https://www.tcgplayer.com/product/686281) |
| OP13-118 | Monkey.D.Luffy | Treasure Cup March 2026 | [fiche](https://www.tcgplayer.com/product/686279) |

</details>

<details><summary><strong>2026 PSA Magazine Promo</strong> (1)</summary>

| Numéro   | Carte          | Version                 | TCGplayer                                         |
| -------- | -------------- | ----------------------- | ------------------------------------------------- |
| OP14-020 | Dracule Mihawk | 2026 PSA Magazine Promo | [fiche](https://www.tcgplayer.com/product/710762) |

</details>

<details><summary><strong>2nd Anniversary Stamped Promo</strong> (1)</summary>

| Numéro | Carte          | Version                       | TCGplayer                                         |
| ------ | -------------- | ----------------------------- | ------------------------------------------------- |
| P-043  | Monkey.D.Luffy | 2nd Anniversary Stamped Promo | [fiche](https://www.tcgplayer.com/product/603076) |

</details>

<details><summary><strong>BANDAI CARD GAMES Fest 23-24 World Tour</strong> (1)</summary>

| Numéro | Carte          | Version                                 | TCGplayer                                         |
| ------ | -------------- | --------------------------------------- | ------------------------------------------------- |
| P-041  | Monkey.D.Luffy | BANDAI CARD GAMES Fest 23-24 World Tour | [fiche](https://www.tcgplayer.com/product/532752) |

</details>

<details><summary><strong>Bandai Card Games Fest 24-25</strong> (1)</summary>

| Numéro | Carte          | Version                      | TCGplayer                                         |
| ------ | -------------- | ---------------------------- | ------------------------------------------------- |
| P-080  | Monkey.D.Luffy | Bandai Card Games Fest 24-25 | [fiche](https://www.tcgplayer.com/product/580056) |

</details>

<details><summary><strong>Bentham + Store Championship Participation Pack Vol. 2</strong> (1)</summary>

| Numéro   | Carte          | Version                                              | TCGplayer                                         |
| -------- | -------------- | ---------------------------------------------------- | ------------------------------------------------- |
| OP01-084 | Mr.2.Bon.Kurei | Bentham Store Championship Participation Pack Vol. 2 | [fiche](https://www.tcgplayer.com/product/510707) |

</details>

<details><summary><strong>BVB x One Piece Campaign</strong> (1)</summary>

| Numéro   | Carte          | Version                  | TCGplayer                                         |
| -------- | -------------- | ------------------------ | ------------------------------------------------- |
| ST13-003 | Monkey.D.Luffy | BVB x One Piece Campaign | [fiche](https://www.tcgplayer.com/product/624989) |

</details>

<details><summary><strong>Certificate of our crew + Oversized</strong> (1)</summary>

| Numéro | Carte          | Version                           | TCGplayer                                         |
| ------ | -------------- | --------------------------------- | ------------------------------------------------- |
| 1/1000 | Monkey.D.Luffy | Certificate of our crew Oversized | [fiche](https://www.tcgplayer.com/product/695310) |

</details>

<details><summary><strong>Championship 2024 Finals 2nd Place</strong> (1)</summary>

| Numéro   | Carte  | Version                            | TCGplayer                                         |
| -------- | ------ | ---------------------------------- | ------------------------------------------------- |
| OP04-112 | Yamato | Championship 2024 Finals 2nd Place | [fiche](https://www.tcgplayer.com/product/579365) |

</details>

<details><summary><strong>Championship 2024 Finals 3rd Place</strong> (1)</summary>

| Numéro   | Carte  | Version                            | TCGplayer                                         |
| -------- | ------ | ---------------------------------- | ------------------------------------------------- |
| OP04-112 | Yamato | Championship 2024 Finals 3rd Place | [fiche](https://www.tcgplayer.com/product/579366) |

</details>

<details><summary><strong>Championship 2024 Finals Winner</strong> (1)</summary>

| Numéro   | Carte  | Version                         | TCGplayer                                         |
| -------- | ------ | ------------------------------- | ------------------------------------------------- |
| OP04-112 | Yamato | Championship 2024 Finals Winner | [fiche](https://www.tcgplayer.com/product/579364) |

</details>

<details><summary><strong>Championship 2024 World Final 1st Place</strong> (1)</summary>

| Numéro   | Carte          | Version                                 | TCGplayer                                         |
| -------- | -------------- | --------------------------------------- | ------------------------------------------------- |
| OP07-109 | Monkey.D.Luffy | Championship 2024 World Final 1st Place | [fiche](https://www.tcgplayer.com/product/619592) |

</details>

<details><summary><strong>Championship 2024 World Final 2nd Place</strong> (1)</summary>

| Numéro   | Carte          | Version                                 | TCGplayer                                         |
| -------- | -------------- | --------------------------------------- | ------------------------------------------------- |
| OP07-109 | Monkey.D.Luffy | Championship 2024 World Final 2nd Place | [fiche](https://www.tcgplayer.com/product/619591) |

</details>

<details><summary><strong>Championship 2024 World Final 3rd Place</strong> (1)</summary>

| Numéro   | Carte          | Version                                 | TCGplayer                                         |
| -------- | -------------- | --------------------------------------- | ------------------------------------------------- |
| OP07-109 | Monkey.D.Luffy | Championship 2024 World Final 3rd Place | [fiche](https://www.tcgplayer.com/product/619590) |

</details>

<details><summary><strong>College Basketball US Voyage</strong> (1)</summary>

| Numéro | Carte          | Version                      | TCGplayer                                         |
| ------ | -------------- | ---------------------------- | ------------------------------------------------- |
| P-055  | Monkey.D.Luffy | College Basketball US Voyage | [fiche](https://www.tcgplayer.com/product/675303) |

</details>

<details><summary><strong>Convention Promo 2025</strong> (1)</summary>

| Numéro   | Carte             | Version               | TCGplayer                                         |
| -------- | ----------------- | --------------------- | ------------------------------------------------- |
| OP09-029 | Tony Tony.Chopper | Convention Promo 2025 | [fiche](https://www.tcgplayer.com/product/627696) |

</details>

<details><summary><strong>CS 2024 Participation</strong> (1)</summary>

| Numéro | Carte          | Version               | TCGplayer                                         |
| ------ | -------------- | --------------------- | ------------------------------------------------- |
| P-041  | Monkey.D.Luffy | CS 2024 Participation | [fiche](https://www.tcgplayer.com/product/580055) |

</details>

<details><summary><strong>CS 26-27 2nd Place Trophy Card</strong> (1)</summary>

| Numéro   | Carte                 | Version                        | TCGplayer                                         |
| -------- | --------------------- | ------------------------------ | ------------------------------------------------- |
| OP14-069 | Donquixote Doflamingo | CS 26-27 2nd Place Trophy Card | [fiche](https://www.tcgplayer.com/product/710277) |

</details>

<details><summary><strong>CS 26-27 3rd Place Trophy Card</strong> (1)</summary>

| Numéro   | Carte                 | Version                        | TCGplayer                                         |
| -------- | --------------------- | ------------------------------ | ------------------------------------------------- |
| OP14-069 | Donquixote Doflamingo | CS 26-27 3rd Place Trophy Card | [fiche](https://www.tcgplayer.com/product/710276) |

</details>

<details><summary><strong>CS 26-27 Celebration Pack + Serial Numbered</strong> (1)</summary>

| Numéro   | Carte | Version                                   | TCGplayer                                         |
| -------- | ----- | ----------------------------------------- | ------------------------------------------------- |
| OP08-106 | Nami  | CS 26-27 Celebration Pack Serial Numbered | [fiche](https://www.tcgplayer.com/product/710222) |

</details>

<details><summary><strong>CS26-27 Regionals Season 1</strong> (1)</summary>

| Numéro   | Carte     | Version                    | TCGplayer                                         |
| -------- | --------- | -------------------------- | ------------------------------------------------- |
| OP14-120 | Crocodile | CS26-27 Regionals Season 1 | [fiche](https://www.tcgplayer.com/product/683981) |

</details>

<details><summary><strong>CS26-27 Regionals Season 2 Top 16</strong> (1)</summary>

| Numéro   | Carte      | Version                           | TCGplayer                                         |
| -------- | ---------- | --------------------------------- | ------------------------------------------------- |
| OP15-109 | Nico Robin | CS26-27 Regionals Season 2 Top 16 | [fiche](https://www.tcgplayer.com/product/710741) |

</details>

<details><summary><strong>Daz.Bonez + Beginners Deck Party [ST-23] - [ST-28] Participation Pack</strong> (1)</summary>

| Numéro   | Carte | Version                                                             | TCGplayer                                         |
| -------- | ----- | ------------------------------------------------------------------- | ------------------------------------------------- |
| EB01-027 | Mr. 1 | Daz.Bonez Beginners Deck Party [ST-23] - [ST-28] Participation Pack | [fiche](https://www.tcgplayer.com/product/636548) |

</details>

<details><summary><strong>Daz.Bonez + Beginners Deck Party [ST-23] - [ST-28] Winner Pack</strong> (1)</summary>

| Numéro   | Carte | Version                                                      | TCGplayer                                         |
| -------- | ----- | ------------------------------------------------------------ | ------------------------------------------------- |
| EB01-027 | Mr. 1 | Daz.Bonez Beginners Deck Party [ST-23] - [ST-28] Winner Pack | [fiche](https://www.tcgplayer.com/product/636549) |

</details>

<details><summary><strong>Extra Grand Battle for Stores Spring 2026</strong> (1)</summary>

| Numéro   | Carte  | Version                                   | TCGplayer                                         |
| -------- | ------ | ----------------------------------------- | ------------------------------------------------- |
| OP14-033 | Perona | Extra Grand Battle for Stores Spring 2026 | [fiche](https://www.tcgplayer.com/product/692136) |

</details>

<details><summary><strong>Finalist Card Set Vol. 1</strong> (1)</summary>

| Numéro   | Carte         | Version                  | TCGplayer                                         |
| -------- | ------------- | ------------------------ | ------------------------------------------------- |
| OP13-087 | Saint Charlos | Finalist Card Set Vol. 1 | [fiche](https://www.tcgplayer.com/product/710267) |

</details>

<details><summary><strong>Finalist Card Set Vol.1</strong> (1)</summary>

| Numéro   | Carte   | Version                 | TCGplayer                                         |
| -------- | ------- | ----------------------- | ------------------------------------------------- |
| OP10-032 | Tashigi | Finalist Card Set Vol.1 | [fiche](https://www.tcgplayer.com/product/710271) |

</details>

<details><summary><strong>Galdino + Premium Card Collection -Live Action Edition Vol.2 Baroque Works-</strong> (1)</summary>

| Numéro | Carte | Version                                                                   | TCGplayer                                         |
| ------ | ----- | ------------------------------------------------------------------------- | ------------------------------------------------- |
| P-148  | Mr.3  | Galdino Premium Card Collection -Live Action Edition Vol.2 Baroque Works- | [fiche](https://www.tcgplayer.com/product/690663) |

</details>

<details><summary><strong>Gem + Premium Card Collection -Live Action Edition Vol.2 Baroque Works-</strong> (1)</summary>

| Numéro | Carte | Version                                                               | TCGplayer                                         |
| ------ | ----- | --------------------------------------------------------------------- | ------------------------------------------------- |
| P-149  | Mr.5  | Gem Premium Card Collection -Live Action Edition Vol.2 Baroque Works- | [fiche](https://www.tcgplayer.com/product/690664) |

</details>

<details><summary><strong>Gen Con 2023</strong> (1)</summary>

| Numéro | Carte          | Version      | TCGplayer                                         |
| ------ | -------------- | ------------ | ------------------------------------------------- |
| P-037  | Monkey.D.Luffy | Gen Con 2023 | [fiche](https://www.tcgplayer.com/product/510578) |

</details>

<details><summary><strong>Heroines Battle Vol.2</strong> (1)</summary>

| Numéro   | Carte | Version               | TCGplayer                                         |
| -------- | ----- | --------------------- | ------------------------------------------------- |
| EB03-006 | Nami  | Heroines Battle Vol.2 | [fiche](https://www.tcgplayer.com/product/727951) |

</details>

<details><summary><strong>Heroines Battle Vol.2 Winner</strong> (1)</summary>

| Numéro   | Carte | Version                      | TCGplayer                                         |
| -------- | ----- | ---------------------------- | ------------------------------------------------- |
| EB03-006 | Nami  | Heroines Battle Vol.2 Winner | [fiche](https://www.tcgplayer.com/product/727952) |

</details>

<details><summary><strong>Heroines Special Set</strong> (1)</summary>

| Numéro   | Carte          | Version              | TCGplayer                                         |
| -------- | -------------- | -------------------- | ------------------------------------------------- |
| OP13-012 | Nefeltari Vivi | Heroines Special Set | [fiche](https://www.tcgplayer.com/product/710744) |

</details>

<details><summary><strong>Ichiban Kuji Exclusive</strong> (1)</summary>

| Numéro   | Carte          | Version                | TCGplayer                                         |
| -------- | -------------- | ---------------------- | ------------------------------------------------- |
| OP13-001 | Monkey.D.Luffy | Ichiban Kuji Exclusive | [fiche](https://www.tcgplayer.com/product/696119) |

</details>

<details><summary><strong>Illustration Box Vol.4</strong> (1)</summary>

| Numéro   | Carte          | Version                | TCGplayer                                         |
| -------- | -------------- | ---------------------- | ------------------------------------------------- |
| ST12-003 | Dracule Mihawk | Illustration Box Vol.4 | [fiche](https://www.tcgplayer.com/product/650728) |

</details>

<details><summary><strong>Marianne + Premium Card Collection -Live Action Edition Vol.2 Baroque Works-</strong> (1)</summary>

| Numéro | Carte           | Version                                                                    | TCGplayer                                         |
| ------ | --------------- | -------------------------------------------------------------------------- | ------------------------------------------------- |
| P-146  | Miss.Goldenweek | Marianne Premium Card Collection -Live Action Edition Vol.2 Baroque Works- | [fiche](https://www.tcgplayer.com/product/690667) |

</details>

<details><summary><strong>Mikita + Premium Card Collection -Live Action Edition Vol.2 Baroque Works-</strong> (1)</summary>

| Numéro | Carte          | Version                                                                  | TCGplayer                                         |
| ------ | -------------- | ------------------------------------------------------------------------ | ------------------------------------------------- |
| P-147  | Miss.Valentine | Mikita Premium Card Collection -Live Action Edition Vol.2 Baroque Works- | [fiche](https://www.tcgplayer.com/product/690668) |

</details>

<details><summary><strong>Mikita + Tournament Pack 2026 Vol. 3</strong> (1)</summary>

| Numéro   | Carte          | Version                            | TCGplayer                                         |
| -------- | -------------- | ---------------------------------- | ------------------------------------------------- |
| OP14-087 | Miss.Valentine | Mikita Tournament Pack 2026 Vol. 3 | [fiche](https://www.tcgplayer.com/product/708452) |

</details>

<details><summary><strong>Mikita + Winner Pack 2026 Vol. 3</strong> (1)</summary>

| Numéro   | Carte          | Version                        | TCGplayer                                         |
| -------- | -------------- | ------------------------------ | ------------------------------------------------- |
| OP14-087 | Miss.Valentine | Mikita Winner Pack 2026 Vol. 3 | [fiche](https://www.tcgplayer.com/product/708453) |

</details>

<details><summary><strong>Navy + Judge Pack Vol. 4</strong> (1)</summary>

| Numéro   | Carte  | Version                | TCGplayer                                         |
| -------- | ------ | ---------------------- | ------------------------------------------------- |
| OP06-074 | Zephyr | Navy Judge Pack Vol. 4 | [fiche](https://www.tcgplayer.com/product/583751) |

</details>

<details><summary><strong>October Championship 2024 Online Regional</strong> (1)</summary>

| Numéro   | Carte      | Version                                   | TCGplayer                                         |
| -------- | ---------- | ----------------------------------------- | ------------------------------------------------- |
| OP03-116 | Shirahoshi | October Championship 2024 Online Regional | [fiche](https://www.tcgplayer.com/product/584365) |

</details>

<details><summary><strong>Official Playmat - Flame-Flame Fruit Coliseum Edition</strong> (1)</summary>

| Numéro   | Carte         | Version                                               | TCGplayer                                         |
| -------- | ------------- | ----------------------------------------------------- | ------------------------------------------------- |
| OP16-001 | Portgas.D.Ace | Official Playmat - Flame-Flame Fruit Coliseum Edition | [fiche](https://www.tcgplayer.com/product/717035) |

</details>

<details><summary><strong>Official Playmat -Bandai Card Games Fest 24-25 Edition-</strong> (1)</summary>

| Numéro   | Carte | Version                                                 | TCGplayer                                         |
| -------- | ----- | ------------------------------------------------------- | ------------------------------------------------- |
| OP11-106 | Zeus  | Official Playmat -Bandai Card Games Fest 24-25 Edition- | [fiche](https://www.tcgplayer.com/product/641163) |

</details>

<details><summary><strong>OP-03 Pre-Release Tournament</strong> (1)</summary>

| Numéro   | Carte          | Version                               | TCGplayer                                         |
| -------- | -------------- | ------------------------------------- | ------------------------------------------------- |
| ST01-009 | Nefeltari Vivi | OP-03 Pre-Release Tournament [Winner] | [fiche](https://www.tcgplayer.com/product/497408) |

</details>

<details><summary><strong>OP-06 Pre-Release Tournament</strong> (1)</summary>

| Numéro | Carte        | Version                               | TCGplayer                                         |
| ------ | ------------ | ------------------------------------- | ------------------------------------------------- |
| P-045  | Roronoa Zoro | OP-06 Pre-Release Tournament [Winner] | [fiche](https://www.tcgplayer.com/product/537439) |

</details>

<details><summary><strong>OP10 Release Event Winner</strong> (1)</summary>

| Numéro | Carte | Version                   | TCGplayer                                         |
| ------ | ----- | ------------------------- | ------------------------------------------------- |
| P-084  | Buggy | OP10 Release Event Winner | [fiche](https://www.tcgplayer.com/product/620829) |

</details>

<details><summary><strong>OP18 4th Anniversary</strong> (1)</summary>

| Numéro | Carte          | Version              | TCGplayer                                         |
| ------ | -------------- | -------------------- | ------------------------------------------------- |
| P-161  | Monkey.D.Luffy | OP18 4th Anniversary | [fiche](https://www.tcgplayer.com/product/733375) |

</details>

<details><summary><strong>OP18 4th Anniversary + Winner</strong> (1)</summary>

| Numéro | Carte          | Version                     | TCGplayer                                         |
| ------ | -------------- | --------------------------- | ------------------------------------------------- |
| P-161  | Monkey.D.Luffy | OP18 4th Anniversary Winner | [fiche](https://www.tcgplayer.com/product/733376) |

</details>

<details><summary><strong>Pirates Party 2026 Vol. 4</strong> (1)</summary>

| Numéro | Carte          | Version                   | TCGplayer                                         |
| ------ | -------------- | ------------------------- | ------------------------------------------------- |
| P-160  | Nefeltari Vivi | Pirates Party 2026 Vol. 4 | [fiche](https://www.tcgplayer.com/product/727895) |

</details>

<details><summary><strong>Pre-Release</strong> (1)</summary>

| Numéro | Carte  | Version              | TCGplayer                                         |
| ------ | ------ | -------------------- | ------------------------------------------------- |
| P-025  | Smoker | Pre-Release [Winner] | [fiche](https://www.tcgplayer.com/product/482216) |

</details>

<details><summary><strong>Pre-Release Tournament + Winner</strong> (1)</summary>

| Numéro | Carte          | Version                       | TCGplayer                                         |
| ------ | -------------- | ----------------------------- | ------------------------------------------------- |
| P-036  | Monkey.D.Luffy | Pre-Release Tournament Winner | [fiche](https://www.tcgplayer.com/product/515362) |

</details>

<details><summary><strong>Red Bull Double Don!!</strong> (1)</summary>

| Numéro    | Carte          | Version               | TCGplayer                                         |
| --------- | -------------- | --------------------- | ------------------------------------------------- |
| PRB02-005 | Monkey.D.Luffy | Red Bull Double Don!! | [fiche](https://www.tcgplayer.com/product/681872) |

</details>

<details><summary><strong>Retail Promo</strong> (1)</summary>

| Numéro | Carte          | Version      | TCGplayer                                         |
| ------ | -------------- | ------------ | ------------------------------------------------- |
| P-006  | Monkey.D.Luffy | Retail Promo | [fiche](https://www.tcgplayer.com/product/518865) |

</details>

<details><summary><strong>Sealed Battle 2024 Vol. 2</strong> (1)</summary>

| Numéro | Carte       | Version                   | TCGplayer                                         |
| ------ | ----------- | ------------------------- | ------------------------------------------------- |
| P-066  | Boa Hancock | Sealed Battle 2024 Vol. 2 | [fiche](https://www.tcgplayer.com/product/552138) |

</details>

<details><summary><strong>Serial Numbered</strong> (1)</summary>

| Numéro   | Carte  | Version         | TCGplayer                                         |
| -------- | ------ | --------------- | ------------------------------------------------- |
| EB02-006 | Yamato | Serial Numbered | [fiche](https://www.tcgplayer.com/product/692137) |

</details>

<details><summary><strong>Sound Loader - Luffy Edition 2025</strong> (1)</summary>

| Numéro   | Carte          | Version                           | TCGplayer                                         |
| -------- | -------------- | --------------------------------- | ------------------------------------------------- |
| EB02-010 | Monkey.D.Luffy | Sound Loader - Luffy Edition 2025 | [fiche](https://www.tcgplayer.com/product/649772) |

</details>

<details><summary><strong>Sound Loader Vol. 1</strong> (1)</summary>

| Numéro   | Carte          | Version             | TCGplayer                                         |
| -------- | -------------- | ------------------- | ------------------------------------------------- |
| OP05-060 | Monkey.D.Luffy | Sound Loader Vol. 1 | [fiche](https://www.tcgplayer.com/product/594591) |

</details>

<details><summary><strong>Sound Loader Vol. 2</strong> (1)</summary>

| Numéro   | Carte | Version             | TCGplayer                                         |
| -------- | ----- | ------------------- | ------------------------------------------------- |
| OP05-098 | Enel  | Sound Loader Vol. 2 | [fiche](https://www.tcgplayer.com/product/594592) |

</details>

<details><summary><strong>Special Goods Set -Former Four Emperors-</strong> (1)</summary>

| Numéro   | Carte          | Version                                  | TCGplayer                                         |
| -------- | -------------- | ---------------------------------------- | ------------------------------------------------- |
| OP02-001 | Edward.Newgate | Special Goods Set -Former Four Emperors- | [fiche](https://www.tcgplayer.com/product/546699) |

</details>

<details><summary><strong>Starter Deck 11: Uta Deck Battle</strong> (1)</summary>

| Numéro | Carte          | Version                                   | TCGplayer                                         |
| ------ | -------------- | ----------------------------------------- | ------------------------------------------------- |
| P-061  | Monkey.D.Luffy | Starter Deck 11: Uta Deck Battle [Winner] | [fiche](https://www.tcgplayer.com/product/532116) |

</details>

<details><summary><strong>Store Championship Trophy Card</strong> (1)</summary>

| Numéro | Carte          | Version                        | TCGplayer                                         |
| ------ | -------------- | ------------------------------ | ------------------------------------------------- |
| P-001  | Monkey.D.Luffy | Store Championship Trophy Card | [fiche](https://www.tcgplayer.com/product/503023) |

</details>

<details><summary><strong>Store Championship Vol. 2 Winner</strong> (1)</summary>

| Numéro | Carte               | Version                          | TCGplayer                                         |
| ------ | ------------------- | -------------------------------- | ------------------------------------------------- |
| P-003  | Eustass"Captain"Kid | Store Championship Vol. 2 Winner | [fiche](https://www.tcgplayer.com/product/510733) |

</details>

<details><summary><strong>Store Tournament 2025 Vol. 4</strong> (1)</summary>

| Numéro | Carte             | Version                      | TCGplayer                                         |
| ------ | ----------------- | ---------------------------- | ------------------------------------------------- |
| P-101  | Tony Tony.Chopper | Store Tournament 2025 Vol. 4 | [fiche](https://www.tcgplayer.com/product/668173) |

</details>

<details><summary><strong>Tournament Pack 2026 Vol. 2</strong> (1)</summary>

| Numéro | Carte             | Version                     | TCGplayer                                         |
| ------ | ----------------- | --------------------------- | ------------------------------------------------- |
| P-101  | Tony Tony.Chopper | Tournament Pack 2026 Vol. 2 | [fiche](https://www.tcgplayer.com/product/684309) |

</details>

<details><summary><strong>Treasure Booster Set</strong> (1)</summary>

| Numéro   | Carte          | Version              | TCGplayer                                         |
| -------- | -------------- | -------------------- | ------------------------------------------------- |
| ST10-006 | Monkey.D.Luffy | Treasure Booster Set | [fiche](https://www.tcgplayer.com/product/565288) |

</details>

<details><summary><strong>Treasure Cup 2026</strong> (1)</summary>

| Numéro   | Carte         | Version           | TCGplayer                                         |
| -------- | ------------- | ----------------- | ------------------------------------------------- |
| OP13-119 | Portgas.D.Ace | Treasure Cup 2026 | [fiche](https://www.tcgplayer.com/product/686280) |

</details>

<details><summary><strong>Treasure Cup 2026 + Store</strong> (1)</summary>

| Numéro   | Carte         | Version                 | TCGplayer                                         |
| -------- | ------------- | ----------------------- | ------------------------------------------------- |
| OP13-119 | Portgas.D.Ace | Treasure Cup 2026 Store | [fiche](https://www.tcgplayer.com/product/682929) |

</details>

<details><summary><strong>Two Legends Pre-Release Winner</strong> (1)</summary>

| Numéro | Carte | Version                        | TCGplayer                                         |
| ------ | ----- | ------------------------------ | ------------------------------------------------- |
| P-071  | Marco | Two Legends Pre-Release Winner | [fiche](https://www.tcgplayer.com/product/577143) |

</details>

<details><summary><strong>Winner Card Set Vol. 1</strong> (1)</summary>

| Numéro   | Carte         | Version                | TCGplayer                                         |
| -------- | ------------- | ---------------------- | ------------------------------------------------- |
| OP13-087 | Saint Charlos | Winner Card Set Vol. 1 | [fiche](https://www.tcgplayer.com/product/710266) |

</details>

<details><summary><strong>Winner Card Set Vol.1</strong> (1)</summary>

| Numéro   | Carte   | Version               | TCGplayer                                         |
| -------- | ------- | --------------------- | ------------------------------------------------- |
| OP10-032 | Tashigi | Winner Card Set Vol.1 | [fiche](https://www.tcgplayer.com/product/710270) |

</details>

<details><summary><strong>Zala + Judge Pack Vol. 3</strong> (1)</summary>

| Numéro   | Carte             | Version                | TCGplayer                                         |
| -------- | ----------------- | ---------------------- | ------------------------------------------------- |
| OP05-073 | Miss Doublefinger | Zala Judge Pack Vol. 3 | [fiche](https://www.tcgplayer.com/product/544623) |

</details>

## Cartes d’avant-première

Communes et peu communes que TCGplayer range à part comme distribuées aux avant-premières (« Release Event ») de chaque booster, par set. À confirmer avant import : si elles ne portent aucun tampon, ce sont les mêmes cartes que celles du booster et cette partie tombe.

<details><summary><strong>OP15-EB04: Adventure on Kami's Island Release Event Cards</strong> (89)</summary>

| Numéro   | Carte                                                | Version | TCGplayer                                         |
| -------- | ---------------------------------------------------- | ------- | ------------------------------------------------- |
| EB04-004 | Zeff                                                 | —       | [fiche](https://www.tcgplayer.com/product/688624) |
| EB04-005 | Trafalgar Law                                        | —       | [fiche](https://www.tcgplayer.com/product/688623) |
| EB04-006 | Moda                                                 | —       | [fiche](https://www.tcgplayer.com/product/688625) |
| EB04-009 | It's My Student's Farewell. I Want It to Be Proper.  | —       | [fiche](https://www.tcgplayer.com/product/686649) |
| EB04-010 | Lulucia Kingdom                                      | —       | [fiche](https://www.tcgplayer.com/product/686647) |
| EB04-042 | Alpha                                                | —       | [fiche](https://www.tcgplayer.com/product/688626) |
| EB04-045 | Ginny                                                | —       | [fiche](https://www.tcgplayer.com/product/686348) |
| EB04-046 | Doll                                                 | —       | [fiche](https://www.tcgplayer.com/product/686349) |
| EB04-049 | Finger Pistol Yellow Lotus                           | —       | [fiche](https://www.tcgplayer.com/product/686350) |
| EB04-051 | Emet                                                 | —       | [fiche](https://www.tcgplayer.com/product/686351) |
| EB04-053 | Sentomaru                                            | —       | [fiche](https://www.tcgplayer.com/product/688628) |
| EB04-055 | Bartholomew Kuma                                     | —       | [fiche](https://www.tcgplayer.com/product/686352) |
| EB04-056 | Pacifista                                            | —       | [fiche](https://www.tcgplayer.com/product/686353) |
| EB04-057 | Vegapunk                                             | —       | [fiche](https://www.tcgplayer.com/product/686354) |
| EB04-060 | Gum-Gum Hawk Gatling                                 | —       | [fiche](https://www.tcgplayer.com/product/686355) |
| OP15-004 | Sea Cat                                              | —       | [fiche](https://www.tcgplayer.com/product/686356) |
| OP15-005 | Cabaji                                               | —       | [fiche](https://www.tcgplayer.com/product/686359) |
| OP15-006 | Cavendish                                            | —       | [fiche](https://www.tcgplayer.com/product/686422) |
| OP15-009 | Koby                                                 | —       | [fiche](https://www.tcgplayer.com/product/686423) |
| OP15-010 | Nezumi                                               | —       | [fiche](https://www.tcgplayer.com/product/686648) |
| OP15-012 | Buggy                                                | —       | [fiche](https://www.tcgplayer.com/product/686360) |
| OP15-013 | Pincers                                              | —       | [fiche](https://www.tcgplayer.com/product/686361) |
| OP15-015 | Higuma                                               | —       | [fiche](https://www.tcgplayer.com/product/686362) |
| OP15-016 | Fullbody                                             | —       | [fiche](https://www.tcgplayer.com/product/686424) |
| OP15-017 | Morgan                                               | —       | [fiche](https://www.tcgplayer.com/product/686363) |
| OP15-018 | Mohji                                                | —       | [fiche](https://www.tcgplayer.com/product/686364) |
| OP15-019 | Barrier Bulls                                        | —       | [fiche](https://www.tcgplayer.com/product/686425) |
| OP15-021 | Just Watch Me, Ace!!!                                | —       | [fiche](https://www.tcgplayer.com/product/686426) |
| OP15-026 | Jango                                                | —       | [fiche](https://www.tcgplayer.com/product/686427) |
| OP15-027 | Dracule Mihawk                                       | —       | [fiche](https://www.tcgplayer.com/product/686365) |
| OP15-028 | Meowban Brothers                                     | —       | [fiche](https://www.tcgplayer.com/product/686428) |
| OP15-029 | Bartholomew Kuma                                     | —       | [fiche](https://www.tcgplayer.com/product/686366) |
| OP15-030 | Hyouzou                                              | —       | [fiche](https://www.tcgplayer.com/product/686429) |
| OP15-031 | Purinpurin                                           | —       | [fiche](https://www.tcgplayer.com/product/686367) |
| OP15-033 | Hody Jones                                           | —       | [fiche](https://www.tcgplayer.com/product/686368) |
| OP15-034 | Yorki                                                | —       | [fiche](https://www.tcgplayer.com/product/686369) |
| OP15-035 | Laboon                                               | —       | [fiche](https://www.tcgplayer.com/product/686430) |
| OP15-037 | The Outcome Will Tell Us Who's Strong and Who's Weak | —       | [fiche](https://www.tcgplayer.com/product/686431) |
| OP15-041 | Orlumbus                                             | —       | [fiche](https://www.tcgplayer.com/product/686432) |
| OP15-043 | Kelly Funk                                           | —       | [fiche](https://www.tcgplayer.com/product/686371) |
| OP15-044 | Koala                                                | —       | [fiche](https://www.tcgplayer.com/product/686372) |
| OP15-045 | Sai                                                  | —       | [fiche](https://www.tcgplayer.com/product/686433) |
| OP15-048 | Chinjao                                              | —       | [fiche](https://www.tcgplayer.com/product/686373) |
| OP15-049 | Hajrudin                                             | —       | [fiche](https://www.tcgplayer.com/product/686434) |
| OP15-050 | Bobby Funk                                           | —       | [fiche](https://www.tcgplayer.com/product/686374) |
| OP15-051 | Monkey.D.Luffy                                       | —       | [fiche](https://www.tcgplayer.com/product/686435) |
| OP15-052 | Leo                                                  | —       | [fiche](https://www.tcgplayer.com/product/686440) |
| OP15-054 | And No One Else Can Have It! It's Our Memento of Him | —       | [fiche](https://www.tcgplayer.com/product/686375) |
| OP15-056 | Would You Let Me Eat the Flame-Flame Fruit?          | —       | [fiche](https://www.tcgplayer.com/product/686379) |
| OP15-057 | Dressrosa Kingdom                                    | —       | [fiche](https://www.tcgplayer.com/product/686380) |
| OP15-059 | Amazon                                               | —       | [fiche](https://www.tcgplayer.com/product/686381) |
| OP15-062 | Captain Seamars                                      | —       | [fiche](https://www.tcgplayer.com/product/686441) |
| OP15-064 | Kotori                                               | —       | [fiche](https://www.tcgplayer.com/product/686382) |
| OP15-065 | Goro                                                 | —       | [fiche](https://www.tcgplayer.com/product/686383) |
| OP15-068 | Heavenly Warriors                                    | —       | [fiche](https://www.tcgplayer.com/product/686401) |
| OP15-069 | Nola                                                 | —       | [fiche](https://www.tcgplayer.com/product/686442) |
| OP15-070 | Fuza                                                 | —       | [fiche](https://www.tcgplayer.com/product/686402) |
| OP15-071 | Holly                                                | —       | [fiche](https://www.tcgplayer.com/product/686403) |
| OP15-072 | Hotori                                               | —       | [fiche](https://www.tcgplayer.com/product/686404) |
| OP15-073 | Yama                                                 | —       | [fiche](https://www.tcgplayer.com/product/686405) |
| OP15-074 | Varie                                                | —       | [fiche](https://www.tcgplayer.com/product/686443) |
| OP15-075 | El Thor                                              | —       | [fiche](https://www.tcgplayer.com/product/686444) |
| OP15-076 | Lightning Beast Kiten                                | —       | [fiche](https://www.tcgplayer.com/product/686445) |
| OP15-079 | Absalom                                              | —       | [fiche](https://www.tcgplayer.com/product/686406) |
| OP15-081 | Sanji                                                | —       | [fiche](https://www.tcgplayer.com/product/686446) |
| OP15-082 | Charlotte Lola                                       | —       | [fiche](https://www.tcgplayer.com/product/686407) |
| OP15-083 | Spoil                                                | —       | [fiche](https://www.tcgplayer.com/product/686408) |
| OP15-084 | Dr. Hogback                                          | —       | [fiche](https://www.tcgplayer.com/product/686409) |
| OP15-087 | Nico Robin                                           | —       | [fiche](https://www.tcgplayer.com/product/686410) |
| OP15-089 | Franky                                               | —       | [fiche](https://www.tcgplayer.com/product/686447) |
| OP15-090 | Perona                                               | —       | [fiche](https://www.tcgplayer.com/product/686448) |
| OP15-091 | Margarita                                            | —       | [fiche](https://www.tcgplayer.com/product/686411) |
| OP15-093 | The Risky Brothers                                   | —       | [fiche](https://www.tcgplayer.com/product/686412) |
| OP15-094 | Roronoa Zoro                                         | —       | [fiche](https://www.tcgplayer.com/product/686449) |
| OP15-095 | Gum-Gum Storm                                        | —       | [fiche](https://www.tcgplayer.com/product/686450) |
| OP15-097 | I Find It Embarrassing as a Human Being              | —       | [fiche](https://www.tcgplayer.com/product/686413) |
| OP15-099 | Urouge                                               | —       | [fiche](https://www.tcgplayer.com/product/686451) |
| OP15-100 | Kamakiri                                             | —       | [fiche](https://www.tcgplayer.com/product/686414) |
| OP15-101 | Kalgara                                              | —       | [fiche](https://www.tcgplayer.com/product/686452) |
| OP15-103 | Genbo                                                | —       | [fiche](https://www.tcgplayer.com/product/686415) |
| OP15-104 | Conis                                                | —       | [fiche](https://www.tcgplayer.com/product/686416) |
| OP15-105 | Jewelry Bonney                                       | —       | [fiche](https://www.tcgplayer.com/product/686453) |
| OP15-106 | Octoballoon                                          | —       | [fiche](https://www.tcgplayer.com/product/686417) |
| OP15-107 | Tony Tony.Chopper                                    | —       | [fiche](https://www.tcgplayer.com/product/686454) |
| OP15-110 | Braham                                               | —       | [fiche](https://www.tcgplayer.com/product/686418) |
| OP15-111 | Mont Blanc Noland                                    | —       | [fiche](https://www.tcgplayer.com/product/686419) |
| OP15-112 | Raki                                                 | —       | [fiche](https://www.tcgplayer.com/product/686420) |
| OP15-115 | Impact Dial                                          | —       | [fiche](https://www.tcgplayer.com/product/686421) |
| OP15-117 | Heso!!                                               | —       | [fiche](https://www.tcgplayer.com/product/686455) |

</details>

<details><summary><strong>OP14-EB04: The Azure Sea's Seven Release Event Cards</strong> (88)</summary>

| Numéro   | Carte                                                     | Version      | TCGplayer                                         |
| -------- | --------------------------------------------------------- | ------------ | ------------------------------------------------- |
| EB04-011 | Scaled Neptunian                                          | —            | [fiche](https://www.tcgplayer.com/product/671794) |
| EB04-014 | Kouzuki Sukiyaki                                          | —            | [fiche](https://www.tcgplayer.com/product/671795) |
| EB04-016 | Bird Neptunian                                            | —            | [fiche](https://www.tcgplayer.com/product/671796) |
| EB04-017 | Mystoms                                                   | —            | [fiche](https://www.tcgplayer.com/product/671797) |
| EB04-020 | Shark Brick Fist                                          | —            | [fiche](https://www.tcgplayer.com/product/671798) |
| EB04-021 | Igaram                                                    | —            | [fiche](https://www.tcgplayer.com/product/671799) |
| EB04-024 | Terracotta                                                | —            | [fiche](https://www.tcgplayer.com/product/671800) |
| EB04-029 | I Heard the Sound...of a Lady's Teardrops Falling         | —            | [fiche](https://www.tcgplayer.com/product/671851) |
| EB04-033 | Groggy Monsters                                           | —            | [fiche](https://www.tcgplayer.com/product/671802) |
| EB04-034 | Charlotte Pudding                                         | —            | [fiche](https://www.tcgplayer.com/product/671803) |
| EB04-035 | Hitokiri Kamazo                                           | —            | [fiche](https://www.tcgplayer.com/product/671804) |
| EB04-037 | Porche                                                    | —            | [fiche](https://www.tcgplayer.com/product/671805) |
| EB04-041 | Stealth Black                                             | —            | [fiche](https://www.tcgplayer.com/product/671793) |
| OP14-002 | Urouge                                                    | —            | [fiche](https://www.tcgplayer.com/product/671852) |
| OP14-003 | Capone"Gang"Bege                                          | —            | [fiche](https://www.tcgplayer.com/product/671806) |
| OP14-004 | Cavendish                                                 | —            | [fiche](https://www.tcgplayer.com/product/671853) |
| OP14-005 | Killer                                                    | —            | [fiche](https://www.tcgplayer.com/product/671807) |
| OP14-006 | Shachi & Penguin                                          | —            | [fiche](https://www.tcgplayer.com/product/671808) |
| OP14-007 | Jewelry Bonney                                            | —            | [fiche](https://www.tcgplayer.com/product/671809) |
| OP14-008 | Scratchmen Apoo                                           | —            | [fiche](https://www.tcgplayer.com/product/671810) |
| OP14-010 | Basil Hawkins                                             | —            | [fiche](https://www.tcgplayer.com/product/671854) |
| OP14-011 | Bartolomeo                                                | —            | [fiche](https://www.tcgplayer.com/product/671855) |
| OP14-012 | Bepo                                                      | —            | [fiche](https://www.tcgplayer.com/product/671811) |
| OP14-017 | Chambres                                                  | —            | [fiche](https://www.tcgplayer.com/product/671812) |
| OP14-019 | I Have a Plan to Take Down One of the Four Emperors!!     | —            | [fiche](https://www.tcgplayer.com/product/671856) |
| OP14-021 | Issho                                                     | —            | [fiche](https://www.tcgplayer.com/product/671813) |
| OP14-022 | Usopp                                                     | —            | [fiche](https://www.tcgplayer.com/product/671857) |
| OP14-024 | Kin'emon                                                  | —            | [fiche](https://www.tcgplayer.com/product/671814) |
| OP14-025 | Kuro                                                      | —            | [fiche](https://www.tcgplayer.com/product/671815) |
| OP14-026 | Kouzuki Oden                                              | —            | [fiche](https://www.tcgplayer.com/product/671858) |
| OP14-028 | Johnny                                                    | —            | [fiche](https://www.tcgplayer.com/product/671816) |
| OP14-030 | Chaka & Pell                                              | —            | [fiche](https://www.tcgplayer.com/product/671817) |
| OP14-032 | Humandrill                                                | —            | [fiche](https://www.tcgplayer.com/product/671859) |
| OP14-035 | Yosaku                                                    | —            | [fiche](https://www.tcgplayer.com/product/671818) |
| OP14-036 | Strive to Surpass me, Roronoa Zoro!!!                     | —            | [fiche](https://www.tcgplayer.com/product/671819) |
| OP14-038 | I Never Bother to Remember the Faces of Trash             | —            | [fiche](https://www.tcgplayer.com/product/671860) |
| OP14-039 | Coffin Boat                                               | —            | [fiche](https://www.tcgplayer.com/product/671861) |
| OP14-044 | Edward.Newgate                                            | —            | [fiche](https://www.tcgplayer.com/product/671820) |
| OP14-045 | Kuroobi                                                   | —            | [fiche](https://www.tcgplayer.com/product/671862) |
| OP14-046 | Koala                                                     | —            | [fiche](https://www.tcgplayer.com/product/671863) |
| OP14-048 | Shiryu                                                    | —            | [fiche](https://www.tcgplayer.com/product/671821) |
| OP14-050 | Chew                                                      | —            | [fiche](https://www.tcgplayer.com/product/671864) |
| OP14-051 | Hatchan                                                   | —            | [fiche](https://www.tcgplayer.com/product/671822) |
| OP14-052 | Hannyabal                                                 | —            | [fiche](https://www.tcgplayer.com/product/671823) |
| OP14-053 | Vista                                                     | —            | [fiche](https://www.tcgplayer.com/product/671824) |
| OP14-054 | Fisher Tiger                                              | —            | [fiche](https://www.tcgplayer.com/product/671865) |
| OP14-055 | The Macro Gang                                            | —            | [fiche](https://www.tcgplayer.com/product/671825) |
| OP14-056 | Wadatsumi                                                 | —            | [fiche](https://www.tcgplayer.com/product/671826) |
| OP14-057 | Don't Worry!! I'm Here!!                                  | —            | [fiche](https://www.tcgplayer.com/product/671827) |
| OP14-059 | Please Take Me with You!! I Can Be of Great Help to You!! | —            | [fiche](https://www.tcgplayer.com/product/671866) |
| OP14-062 | Gladius                                                   | —            | [fiche](https://www.tcgplayer.com/product/671828) |
| OP14-064 | Giolla                                                    | —            | [fiche](https://www.tcgplayer.com/product/671829) |
| OP14-065 | Senor Pink                                                | —            | [fiche](https://www.tcgplayer.com/product/671830) |
| OP14-066 | Diamante                                                  | —            | [fiche](https://www.tcgplayer.com/product/671831) |
| OP14-067 | Dellinger                                                 | —            | [fiche](https://www.tcgplayer.com/product/671867) |
| OP14-068 | Trebol                                                    | —            | [fiche](https://www.tcgplayer.com/product/671868) |
| OP14-070 | Buffalo                                                   | —            | [fiche](https://www.tcgplayer.com/product/671832) |
| OP14-071 | Pica                                                      | —            | [fiche](https://www.tcgplayer.com/product/671869) |
| OP14-072 | Baby 5                                                    | —            | [fiche](https://www.tcgplayer.com/product/671870) |
| OP14-073 | Machvise                                                  | —            | [fiche](https://www.tcgplayer.com/product/671833) |
| OP14-075 | Lao.G                                                     | —            | [fiche](https://www.tcgplayer.com/product/671834) |
| OP14-077 | Penta-Chromatic String                                    | —            | [fiche](https://www.tcgplayer.com/product/671871) |
| OP14-078 | Bullet String                                             | —            | [fiche](https://www.tcgplayer.com/product/671835) |
| OP14-081 | Spider Mice                                               | —            | [fiche](https://www.tcgplayer.com/product/671836) |
| OP14-082 | Oinkchuck                                                 | —            | [fiche](https://www.tcgplayer.com/product/671837) |
| OP14-083 | Ms. Wednesday                                             | —            | [fiche](https://www.tcgplayer.com/product/671872) |
| OP14-085 | Miss.Goldenweek                                           | Marianne     | [fiche](https://www.tcgplayer.com/product/671873) |
| OP14-086 | Miss Doublefinger                                         | Zala         | [fiche](https://www.tcgplayer.com/product/671838) |
| OP14-088 | Miss.MerryChristmas                                       | Drophy       | [fiche](https://www.tcgplayer.com/product/671839) |
| OP14-089 | Ryuma                                                     | —            | [fiche](https://www.tcgplayer.com/product/671840) |
| OP14-093 | Mr.4                                                      | Babe         | [fiche](https://www.tcgplayer.com/product/671841) |
| OP14-094 | Mr.5                                                      | Gem          | [fiche](https://www.tcgplayer.com/product/671874) |
| OP14-095 | Mr.9                                                      | —            | [fiche](https://www.tcgplayer.com/product/671842) |
| OP14-097 | Hurry Up and Make Me the Pirate King!                     | —            | [fiche](https://www.tcgplayer.com/product/671875) |
| OP14-098 | Crescent Cutlass                                          | —            | [fiche](https://www.tcgplayer.com/product/671843) |
| OP14-099 | Disappointed?                                             | —            | [fiche](https://www.tcgplayer.com/product/671876) |
| OP14-101 | Oars                                                      | —            | [fiche](https://www.tcgplayer.com/product/671844) |
| OP14-102 | Kumacy                                                    | —            | [fiche](https://www.tcgplayer.com/product/671845) |
| OP14-103 | Gloriosa                                                  | Grandma Nyon | [fiche](https://www.tcgplayer.com/product/671846) |
| OP14-105 | Gorgon Sisters                                            | —            | [fiche](https://www.tcgplayer.com/product/671877) |
| OP14-106 | Salome                                                    | —            | [fiche](https://www.tcgplayer.com/product/671847) |
| OP14-107 | Shakuyaku                                                 | —            | [fiche](https://www.tcgplayer.com/product/671878) |
| OP14-109 | Victoria Cindry                                           | —            | [fiche](https://www.tcgplayer.com/product/671848) |
| OP14-113 | Marguerite                                                | —            | [fiche](https://www.tcgplayer.com/product/671879) |
| OP14-114 | Ran                                                       | —            | [fiche](https://www.tcgplayer.com/product/671880) |
| OP14-115 | Rindo                                                     | —            | [fiche](https://www.tcgplayer.com/product/671849) |
| OP14-116 | Salamander                                                | —            | [fiche](https://www.tcgplayer.com/product/671850) |
| OP14-117 | Brick Bat                                                 | —            | [fiche](https://www.tcgplayer.com/product/671881) |

</details>

<details><summary><strong>OP05: Awakening of the New Era Release Event Cards (1st Anniversary Tournament)</strong> (75)</summary>

| Numéro   | Carte                                | Version   | TCGplayer                                         |
| -------- | ------------------------------------ | --------- | ------------------------------------------------- |
| OP05-003 | Inazuma                              | —         | [fiche](https://www.tcgplayer.com/product/530887) |
| OP05-004 | Emporio.Ivankov                      | —         | [fiche](https://www.tcgplayer.com/product/530889) |
| OP05-008 | Chaka                                | —         | [fiche](https://www.tcgplayer.com/product/530890) |
| OP05-009 | Toh-Toh                              | —         | [fiche](https://www.tcgplayer.com/product/530891) |
| OP05-010 | Nico Robin                           | —         | [fiche](https://www.tcgplayer.com/product/530892) |
| OP05-011 | Bartholomew Kuma                     | —         | [fiche](https://www.tcgplayer.com/product/530893) |
| OP05-012 | Hack                                 | —         | [fiche](https://www.tcgplayer.com/product/530894) |
| OP05-013 | Bunny Joe                            | —         | [fiche](https://www.tcgplayer.com/product/530896) |
| OP05-014 | Pell                                 | —         | [fiche](https://www.tcgplayer.com/product/530897) |
| OP05-018 | Emporio Energy Hormone               | —         | [fiche](https://www.tcgplayer.com/product/530898) |
| OP05-020 | Four Thousand-Brick Fist             | —         | [fiche](https://www.tcgplayer.com/product/530899) |
| OP05-021 | Revolutionary Army HQ                | —         | [fiche](https://www.tcgplayer.com/product/530900) |
| OP05-024 | Kuween                               | —         | [fiche](https://www.tcgplayer.com/product/530901) |
| OP05-025 | Gladius                              | —         | [fiche](https://www.tcgplayer.com/product/530902) |
| OP05-026 | Sarquiss                             | —         | [fiche](https://www.tcgplayer.com/product/530903) |
| OP05-027 | Trafalgar Law                        | —         | [fiche](https://www.tcgplayer.com/product/530904) |
| OP05-028 | Donquixote Doflamingo                | —         | [fiche](https://www.tcgplayer.com/product/530905) |
| OP05-029 | Donquixote Doflamingo                | —         | [fiche](https://www.tcgplayer.com/product/530906) |
| OP05-031 | Buffalo                              | —         | [fiche](https://www.tcgplayer.com/product/530907) |
| OP05-033 | Baby 5                               | —         | [fiche](https://www.tcgplayer.com/product/530908) |
| OP05-035 | Bellamy                              | —         | [fiche](https://www.tcgplayer.com/product/530909) |
| OP05-036 | Monet                                | —         | [fiche](https://www.tcgplayer.com/product/530910) |
| OP05-038 | Charlestone                          | —         | [fiche](https://www.tcgplayer.com/product/530911) |
| OP05-039 | Stick-Stickem Meteora                | —         | [fiche](https://www.tcgplayer.com/product/530912) |
| OP05-040 | Birdcage                             | —         | [fiche](https://www.tcgplayer.com/product/530913) |
| OP05-044 | John Giant                           | —         | [fiche](https://www.tcgplayer.com/product/530914) |
| OP05-045 | Stainless                            | —         | [fiche](https://www.tcgplayer.com/product/530915) |
| OP05-046 | Dalmatian                            | —         | [fiche](https://www.tcgplayer.com/product/530916) |
| OP05-047 | Basil Hawkins                        | —         | [fiche](https://www.tcgplayer.com/product/530917) |
| OP05-048 | Bastille                             | —         | [fiche](https://www.tcgplayer.com/product/530918) |
| OP05-049 | Haccha                               | —         | [fiche](https://www.tcgplayer.com/product/530919) |
| OP05-052 | Maynard                              | —         | [fiche](https://www.tcgplayer.com/product/530920) |
| OP05-053 | Mozambia                             | —         | [fiche](https://www.tcgplayer.com/product/530921) |
| OP05-054 | Monkey.D.Garp                        | —         | [fiche](https://www.tcgplayer.com/product/530922) |
| OP05-056 | X.Barrels                            | —         | [fiche](https://www.tcgplayer.com/product/530923) |
| OP05-058 | It's a Waste of Human Life!!         | —         | [fiche](https://www.tcgplayer.com/product/530924) |
| OP05-059 | Let Us Begin the World of Violence!! | —         | [fiche](https://www.tcgplayer.com/product/530925) |
| OP05-061 | Uso-Hachi                            | —         | [fiche](https://www.tcgplayer.com/product/530926) |
| OP05-062 | O-Nami                               | —         | [fiche](https://www.tcgplayer.com/product/530927) |
| OP05-063 | O-Robi                               | —         | [fiche](https://www.tcgplayer.com/product/530928) |
| OP05-065 | San-Gorou                            | —         | [fiche](https://www.tcgplayer.com/product/530929) |
| OP05-066 | Jinbe                                | —         | [fiche](https://www.tcgplayer.com/product/530930) |
| OP05-068 | Chopa-Emon                           | —         | [fiche](https://www.tcgplayer.com/product/530931) |
| OP05-070 | Fra-Nosuke                           | —         | [fiche](https://www.tcgplayer.com/product/530932) |
| OP05-072 | Hone-Kichi                           | —         | [fiche](https://www.tcgplayer.com/product/530933) |
| OP05-073 | Miss Doublefinger                    | Zala      | [fiche](https://www.tcgplayer.com/product/530934) |
| OP05-075 | Mr.1                                 | Daz.Bonez | [fiche](https://www.tcgplayer.com/product/530935) |
| OP05-077 | Gamma Knife                          | —         | [fiche](https://www.tcgplayer.com/product/530936) |
| OP05-078 | Punk Rotten                          | —         | [fiche](https://www.tcgplayer.com/product/530937) |
| OP05-079 | Viola                                | —         | [fiche](https://www.tcgplayer.com/product/530938) |
| OP05-080 | Elizabello II                        | —         | [fiche](https://www.tcgplayer.com/product/530939) |
| OP05-081 | One-Legged Toy Soldier               | —         | [fiche](https://www.tcgplayer.com/product/530940) |
| OP05-083 | Sterry                               | —         | [fiche](https://www.tcgplayer.com/product/530941) |
| OP05-084 | Saint Charlos                        | —         | [fiche](https://www.tcgplayer.com/product/530942) |
| OP05-085 | Nefeltari Cobra                      | —         | [fiche](https://www.tcgplayer.com/product/530943) |
| OP05-087 | Hakuba                               | —         | [fiche](https://www.tcgplayer.com/product/530944) |
| OP05-089 | Saint Mjosgard                       | —         | [fiche](https://www.tcgplayer.com/product/530945) |
| OP05-090 | Riku Doldo III                       | —         | [fiche](https://www.tcgplayer.com/product/530946) |
| OP05-092 | Saint Rosward                        | —         | [fiche](https://www.tcgplayer.com/product/530947) |
| OP05-095 | Dragon Claw                          | —         | [fiche](https://www.tcgplayer.com/product/530948) |
| OP05-096 | I Bid 500 Million!!                  | —         | [fiche](https://www.tcgplayer.com/product/530949) |
| OP05-097 | Mary Geoise                          | —         | [fiche](https://www.tcgplayer.com/product/530950) |
| OP05-099 | Amazon                               | —         | [fiche](https://www.tcgplayer.com/product/530951) |
| OP05-103 | Kotori                               | —         | [fiche](https://www.tcgplayer.com/product/530952) |
| OP05-104 | Conis                                | —         | [fiche](https://www.tcgplayer.com/product/530953) |
| OP05-107 | Lieutenant Spacey                    | —         | [fiche](https://www.tcgplayer.com/product/530954) |
| OP05-108 | Nola                                 | —         | [fiche](https://www.tcgplayer.com/product/530955) |
| OP05-109 | Pagaya                               | —         | [fiche](https://www.tcgplayer.com/product/530956) |
| OP05-110 | Holly                                | —         | [fiche](https://www.tcgplayer.com/product/530957) |
| OP05-111 | Hotori                               | —         | [fiche](https://www.tcgplayer.com/product/530958) |
| OP05-112 | Captain McKinley                     | —         | [fiche](https://www.tcgplayer.com/product/530959) |
| OP05-113 | Yama                                 | —         | [fiche](https://www.tcgplayer.com/product/530960) |
| OP05-114 | El Thor                              | —         | [fiche](https://www.tcgplayer.com/product/530961) |
| OP05-116 | Hino Bird Zap                        | —         | [fiche](https://www.tcgplayer.com/product/530962) |
| OP05-117 | Upper Yard                           | —         | [fiche](https://www.tcgplayer.com/product/530963) |

</details>

<details><summary><strong>OP07: 500 Years in the Future Release Event Cards</strong> (75)</summary>

| Numéro   | Carte                                        | Version      | TCGplayer                                         |
| -------- | -------------------------------------------- | ------------ | ------------------------------------------------- |
| OP07-006 | Sterry                                       | —            | [fiche](https://www.tcgplayer.com/product/552056) |
| OP07-007 | Dice                                         | —            | [fiche](https://www.tcgplayer.com/product/552057) |
| OP07-008 | Mr. Tanaka                                   | —            | [fiche](https://www.tcgplayer.com/product/552101) |
| OP07-009 | Dogura & Magura                              | —            | [fiche](https://www.tcgplayer.com/product/552058) |
| OP07-011 | Bluejam                                      | —            | [fiche](https://www.tcgplayer.com/product/552059) |
| OP07-012 | Porchemy                                     | —            | [fiche](https://www.tcgplayer.com/product/552060) |
| OP07-013 | Masked Deuce                                 | —            | [fiche](https://www.tcgplayer.com/product/552102) |
| OP07-014 | Moda                                         | —            | [fiche](https://www.tcgplayer.com/product/552103) |
| OP07-017 | Dragon Breath                                | —            | [fiche](https://www.tcgplayer.com/product/552104) |
| OP07-018 | Keep Out                                     | —            | [fiche](https://www.tcgplayer.com/product/552061) |
| OP07-020 | Aladine                                      | —            | [fiche](https://www.tcgplayer.com/product/552062) |
| OP07-023 | Caribou                                      | —            | [fiche](https://www.tcgplayer.com/product/552105) |
| OP07-024 | Koala                                        | —            | [fiche](https://www.tcgplayer.com/product/552063) |
| OP07-025 | Coribou                                      | —            | [fiche](https://www.tcgplayer.com/product/552064) |
| OP07-027 | Jinbe                                        | —            | [fiche](https://www.tcgplayer.com/product/552065) |
| OP07-028 | Scratchmen Apoo                              | —            | [fiche](https://www.tcgplayer.com/product/552066) |
| OP07-030 | Pappag                                       | —            | [fiche](https://www.tcgplayer.com/product/552067) |
| OP07-031 | Bartolomeo                                   | —            | [fiche](https://www.tcgplayer.com/product/552106) |
| OP07-033 | Monkey.D.Luffy                               | —            | [fiche](https://www.tcgplayer.com/product/552107) |
| OP07-034 | Roronoa Zoro                                 | —            | [fiche](https://www.tcgplayer.com/product/552108) |
| OP07-035 | Karmic Punishment                            | —            | [fiche](https://www.tcgplayer.com/product/552068) |
| OP07-037 | More Pizza!!                                 | —            | [fiche](https://www.tcgplayer.com/product/552109) |
| OP07-039 | Edward Weevil                                | —            | [fiche](https://www.tcgplayer.com/product/552069) |
| OP07-040 | Crocodile                                    | —            | [fiche](https://www.tcgplayer.com/product/552110) |
| OP07-041 | Gloriosa                                     | Grandma Nyon | [fiche](https://www.tcgplayer.com/product/552111) |
| OP07-042 | Gecko Moria                                  | —            | [fiche](https://www.tcgplayer.com/product/552070) |
| OP07-043 | Salome                                       | —            | [fiche](https://www.tcgplayer.com/product/552112) |
| OP07-044 | Dracule Mihawk                               | —            | [fiche](https://www.tcgplayer.com/product/552071) |
| OP07-048 | Donquixote Doflamingo                        | —            | [fiche](https://www.tcgplayer.com/product/552113) |
| OP07-049 | Buckin                                       | —            | [fiche](https://www.tcgplayer.com/product/552072) |
| OP07-050 | Boa Sandersonia                              | —            | [fiche](https://www.tcgplayer.com/product/552073) |
| OP07-052 | Boa Marigold                                 | —            | [fiche](https://www.tcgplayer.com/product/552074) |
| OP07-055 | Snake Dance                                  | —            | [fiche](https://www.tcgplayer.com/product/552075) |
| OP07-056 | Slave Arrow                                  | —            | [fiche](https://www.tcgplayer.com/product/552114) |
| OP07-058 | Island of Women                              | —            | [fiche](https://www.tcgplayer.com/product/552076) |
| OP07-060 | Itomimizu                                    | —            | [fiche](https://www.tcgplayer.com/product/552115) |
| OP07-061 | Vinsmoke Sanji                               | —            | [fiche](https://www.tcgplayer.com/product/552077) |
| OP07-062 | Vinsmoke Reiju                               | —            | [fiche](https://www.tcgplayer.com/product/552078) |
| OP07-063 | Capote                                       | —            | [fiche](https://www.tcgplayer.com/product/552079) |
| OP07-065 | Gina                                         | —            | [fiche](https://www.tcgplayer.com/product/552116) |
| OP07-067 | Tonjit                                       | —            | [fiche](https://www.tcgplayer.com/product/552080) |
| OP07-068 | Hamburg                                      | —            | [fiche](https://www.tcgplayer.com/product/552117) |
| OP07-069 | Pickles                                      | —            | [fiche](https://www.tcgplayer.com/product/552081) |
| OP07-070 | Big Bun                                      | —            | [fiche](https://www.tcgplayer.com/product/552118) |
| OP07-074 | Monda                                        | —            | [fiche](https://www.tcgplayer.com/product/552082) |
| OP07-075 | Slow-Slow Beam                               | —            | [fiche](https://www.tcgplayer.com/product/552119) |
| OP07-076 | Slow-Slow Beam Sword                         | —            | [fiche](https://www.tcgplayer.com/product/552083) |
| OP07-078 | Megaton Nine-Tails Rush                      | —            | [fiche](https://www.tcgplayer.com/product/552084) |
| OP07-081 | Kalifa                                       | —            | [fiche](https://www.tcgplayer.com/product/552085) |
| OP07-082 | Captain John                                 | —            | [fiche](https://www.tcgplayer.com/product/552120) |
| OP07-083 | Gecko Moria                                  | —            | [fiche](https://www.tcgplayer.com/product/552121) |
| OP07-084 | Gismonda                                     | —            | [fiche](https://www.tcgplayer.com/product/552086) |
| OP07-086 | Spandam                                      | —            | [fiche](https://www.tcgplayer.com/product/552087) |
| OP07-087 | Baskerville                                  | —            | [fiche](https://www.tcgplayer.com/product/552088) |
| OP07-088 | Hattori                                      | —            | [fiche](https://www.tcgplayer.com/product/552122) |
| OP07-089 | Maha                                         | —            | [fiche](https://www.tcgplayer.com/product/552089) |
| OP07-090 | Morgans                                      | —            | [fiche](https://www.tcgplayer.com/product/552090) |
| OP07-092 | Joseph                                       | —            | [fiche](https://www.tcgplayer.com/product/552123) |
| OP07-094 | Shave                                        | —            | [fiche](https://www.tcgplayer.com/product/552124) |
| OP07-095 | Iron Body                                    | —            | [fiche](https://www.tcgplayer.com/product/552091) |
| OP07-098 | Atlas                                        | —            | [fiche](https://www.tcgplayer.com/product/552125) |
| OP07-099 | Usopp                                        | —            | [fiche](https://www.tcgplayer.com/product/552092) |
| OP07-100 | Edison                                       | —            | [fiche](https://www.tcgplayer.com/product/552093) |
| OP07-101 | Shaka                                        | —            | [fiche](https://www.tcgplayer.com/product/552126) |
| OP07-102 | Jinbe                                        | —            | [fiche](https://www.tcgplayer.com/product/552094) |
| OP07-103 | Tony Tony.Chopper                            | —            | [fiche](https://www.tcgplayer.com/product/552095) |
| OP07-104 | Nico Robin                                   | —            | [fiche](https://www.tcgplayer.com/product/552127) |
| OP07-105 | Pythagoras                                   | —            | [fiche](https://www.tcgplayer.com/product/552128) |
| OP07-106 | Fuza                                         | —            | [fiche](https://www.tcgplayer.com/product/552096) |
| OP07-108 | Vega Force 01                                | —            | [fiche](https://www.tcgplayer.com/product/552097) |
| OP07-110 | York                                         | —            | [fiche](https://www.tcgplayer.com/product/552098) |
| OP07-113 | Roronoa Zoro                                 | —            | [fiche](https://www.tcgplayer.com/product/552129) |
| OP07-114 | He Possesses the World's Most Brilliant Mind | —            | [fiche](https://www.tcgplayer.com/product/552130) |
| OP07-115 | I Re-Quasar Helllp!!                         | —            | [fiche](https://www.tcgplayer.com/product/552099) |
| OP07-117 | Egghead                                      | —            | [fiche](https://www.tcgplayer.com/product/552100) |

</details>

<details><summary><strong>OP08: Two Legends Release Event Cards</strong> (75)</summary>

| Numéro   | Carte                                           | Version | TCGplayer                                         |
| -------- | ----------------------------------------------- | ------- | ------------------------------------------------- |
| OP08-003 | Twenty Doctors                                  | —       | [fiche](https://www.tcgplayer.com/product/575915) |
| OP08-004 | Kuromarimo                                      | —       | [fiche](https://www.tcgplayer.com/product/575916) |
| OP08-005 | Chess                                           | —       | [fiche](https://www.tcgplayer.com/product/575917) |
| OP08-006 | Chessmarimo                                     | —       | [fiche](https://www.tcgplayer.com/product/576452) |
| OP08-009 | Maria Onion Bear                                | —       | [fiche](https://www.tcgplayer.com/product/575918) |
| OP08-010 | Hiking Bear                                     | —       | [fiche](https://www.tcgplayer.com/product/576453) |
| OP08-011 | Musshuru                                        | —       | [fiche](https://www.tcgplayer.com/product/575919) |
| OP08-012 | Lapins                                          | —       | [fiche](https://www.tcgplayer.com/product/576454) |
| OP08-013 | Robson                                          | —       | [fiche](https://www.tcgplayer.com/product/576455) |
| OP08-017 | I'd Never Shoot You!!!!                         | —       | [fiche](https://www.tcgplayer.com/product/575920) |
| OP08-019 | Munch-Munch Mutation                            | —       | [fiche](https://www.tcgplayer.com/product/576456) |
| OP08-020 | Drum Kingdom                                    | —       | [fiche](https://www.tcgplayer.com/product/575921) |
| OP08-022 | Inuarashi                                       | —       | [fiche](https://www.tcgplayer.com/product/576457) |
| OP08-024 | Concelot                                        | —       | [fiche](https://www.tcgplayer.com/product/576458) |
| OP08-025 | Shishilian                                      | —       | [fiche](https://www.tcgplayer.com/product/575922) |
| OP08-026 | Giovanni                                        | —       | [fiche](https://www.tcgplayer.com/product/575923) |
| OP08-027 | Tristan                                         | —       | [fiche](https://www.tcgplayer.com/product/575924) |
| OP08-028 | Nekomamushi                                     | —       | [fiche](https://www.tcgplayer.com/product/576459) |
| OP08-029 | Pekoms                                          | —       | [fiche](https://www.tcgplayer.com/product/575925) |
| OP08-031 | Miyagi                                          | —       | [fiche](https://www.tcgplayer.com/product/575926) |
| OP08-032 | Milky                                           | —       | [fiche](https://www.tcgplayer.com/product/576460) |
| OP08-033 | Roddy                                           | —       | [fiche](https://www.tcgplayer.com/product/575927) |
| OP08-035 | BB                                              | —       | [fiche](https://www.tcgplayer.com/product/575928) |
| OP08-037 | Garchu                                          | —       | [fiche](https://www.tcgplayer.com/product/576461) |
| OP08-038 | We Would Never Sell a Comrade to an Enemy!!!    | —       | [fiche](https://www.tcgplayer.com/product/575929) |
| OP08-040 | Atmos                                           | —       | [fiche](https://www.tcgplayer.com/product/576462) |
| OP08-041 | Aphelandra                                      | —       | [fiche](https://www.tcgplayer.com/product/575930) |
| OP08-042 | Edward Weevil                                   | —       | [fiche](https://www.tcgplayer.com/product/576463) |
| OP08-044 | Kingdew                                         | —       | [fiche](https://www.tcgplayer.com/product/576464) |
| OP08-045 | Thatch                                          | —       | [fiche](https://www.tcgplayer.com/product/576465) |
| OP08-048 | Sweetpea                                        | —       | [fiche](https://www.tcgplayer.com/product/575931) |
| OP08-049 | Speed Jil                                       | —       | [fiche](https://www.tcgplayer.com/product/575932) |
| OP08-050 | Namule                                          | —       | [fiche](https://www.tcgplayer.com/product/575933) |
| OP08-051 | Buckin                                          | —       | [fiche](https://www.tcgplayer.com/product/575934) |
| OP08-054 | You Can't Take Our King This Early in the Game. | —       | [fiche](https://www.tcgplayer.com/product/575935) |
| OP08-055 | Phoenix Brand                                   | —       | [fiche](https://www.tcgplayer.com/product/576466) |
| OP08-056 | Moby Dick                                       | —       | [fiche](https://www.tcgplayer.com/product/575936) |
| OP08-059 | Alber                                           | —       | [fiche](https://www.tcgplayer.com/product/576467) |
| OP08-061 | Charlotte Oven                                  | —       | [fiche](https://www.tcgplayer.com/product/576468) |
| OP08-062 | Charlotte Katakuri                              | —       | [fiche](https://www.tcgplayer.com/product/576469) |
| OP08-064 | Charlotte Cracker                               | —       | [fiche](https://www.tcgplayer.com/product/575937) |
| OP08-065 | Charlotte Smoothie                              | —       | [fiche](https://www.tcgplayer.com/product/575938) |
| OP08-066 | Charlotte Brulee                                | —       | [fiche](https://www.tcgplayer.com/product/576470) |
| OP08-068 | Charlotte Perospero                             | —       | [fiche](https://www.tcgplayer.com/product/575939) |
| OP08-070 | Baron Tamago                                    | —       | [fiche](https://www.tcgplayer.com/product/575940) |
| OP08-071 | Count Niwatori                                  | —       | [fiche](https://www.tcgplayer.com/product/575941) |
| OP08-072 | Biscuit Warrior                                 | —       | [fiche](https://www.tcgplayer.com/product/575942) |
| OP08-073 | Viscount Hiyoko                                 | —       | [fiche](https://www.tcgplayer.com/product/575943) |
| OP08-075 | Candy Maiden                                    | —       | [fiche](https://www.tcgplayer.com/product/575944) |
| OP08-076 | It's to Die For                                 | —       | [fiche](https://www.tcgplayer.com/product/576471) |
| OP08-078 | Ulti                                            | —       | [fiche](https://www.tcgplayer.com/product/575945) |
| OP08-081 | Guernica                                        | —       | [fiche](https://www.tcgplayer.com/product/576437) |
| OP08-083 | Sheepshead                                      | —       | [fiche](https://www.tcgplayer.com/product/576472) |
| OP08-085 | Jinbe                                           | —       | [fiche](https://www.tcgplayer.com/product/576473) |
| OP08-086 | Ginrummy                                        | —       | [fiche](https://www.tcgplayer.com/product/576438) |
| OP08-087 | Scratchmen Apoo                                 | —       | [fiche](https://www.tcgplayer.com/product/576474) |
| OP08-088 | Duval                                           | —       | [fiche](https://www.tcgplayer.com/product/576475) |
| OP08-089 | Basil Hawkins                                   | —       | [fiche](https://www.tcgplayer.com/product/576439) |
| OP08-090 | Hamlet                                          | —       | [fiche](https://www.tcgplayer.com/product/576440) |
| OP08-093 | X.Drake                                         | —       | [fiche](https://www.tcgplayer.com/product/576442) |
| OP08-095 | Iron Body Fang Flash                            | —       | [fiche](https://www.tcgplayer.com/product/576476) |
| OP08-096 | People's Dreams Don't Ever End!!                | —       | [fiche](https://www.tcgplayer.com/product/576443) |
| OP08-097 | Heliceratops                                    | —       | [fiche](https://www.tcgplayer.com/product/576444) |
| OP08-099 | Kalgara                                         | —       | [fiche](https://www.tcgplayer.com/product/576445) |
| OP08-100 | South Bird                                      | —       | [fiche](https://www.tcgplayer.com/product/576477) |
| OP08-101 | Charlotte Angel                                 | —       | [fiche](https://www.tcgplayer.com/product/576446) |
| OP08-102 | Charlotte Opera                                 | —       | [fiche](https://www.tcgplayer.com/product/576478) |
| OP08-103 | Charlotte Custard                               | —       | [fiche](https://www.tcgplayer.com/product/576479) |
| OP08-104 | Charlotte Poire                                 | —       | [fiche](https://www.tcgplayer.com/product/576447) |
| OP08-107 | Nitro                                           | —       | [fiche](https://www.tcgplayer.com/product/576448) |
| OP08-108 | Mont Blanc Cricket                              | —       | [fiche](https://www.tcgplayer.com/product/576449) |
| OP08-111 | S-Shark                                         | —       | [fiche](https://www.tcgplayer.com/product/576480) |
| OP08-113 | S-Bear                                          | —       | [fiche](https://www.tcgplayer.com/product/576450) |
| OP08-116 | Burn Bazooka                                    | —       | [fiche](https://www.tcgplayer.com/product/576451) |
| OP08-117 | Burn Blade                                      | —       | [fiche](https://www.tcgplayer.com/product/576481) |

</details>

<details><summary><strong>OP09: Emperors in the New World Release Event Cards (2nd Anniversary Tournament)</strong> (75)</summary>

| Numéro   | Carte                                       | Version   | TCGplayer                                         |
| -------- | ------------------------------------------- | --------- | ------------------------------------------------- |
| OP09-003 | Shachi & Penguin                            | —         | [fiche](https://www.tcgplayer.com/product/600713) |
| OP09-006 | Howling Gab                                 | —         | [fiche](https://www.tcgplayer.com/product/600715) |
| OP09-007 | Heat                                        | —         | [fiche](https://www.tcgplayer.com/product/600716) |
| OP09-008 | Building Snake                              | —         | [fiche](https://www.tcgplayer.com/product/600759) |
| OP09-010 | Bonk Punch                                  | —         | [fiche](https://www.tcgplayer.com/product/600717) |
| OP09-011 | Hongo                                       | —         | [fiche](https://www.tcgplayer.com/product/600760) |
| OP09-012 | Monster                                     | —         | [fiche](https://www.tcgplayer.com/product/600718) |
| OP09-014 | Limejuice                                   | —         | [fiche](https://www.tcgplayer.com/product/600761) |
| OP09-016 | Rockstar                                    | —         | [fiche](https://www.tcgplayer.com/product/600719) |
| OP09-017 | Wire                                        | —         | [fiche](https://www.tcgplayer.com/product/600762) |
| OP09-018 | Get Out of Here!                            | —         | [fiche](https://www.tcgplayer.com/product/600763) |
| OP09-019 | Nobody Hurts a Friend of Mine!!!!           | —         | [fiche](https://www.tcgplayer.com/product/600720) |
| OP09-021 | Red Force                                   | —         | [fiche](https://www.tcgplayer.com/product/600721) |
| OP09-024 | Usopp                                       | —         | [fiche](https://www.tcgplayer.com/product/600722) |
| OP09-025 | Crocodile                                   | —         | [fiche](https://www.tcgplayer.com/product/600764) |
| OP09-027 | Sabo                                        | —         | [fiche](https://www.tcgplayer.com/product/600765) |
| OP09-028 | Sanji                                       | —         | [fiche](https://www.tcgplayer.com/product/600723) |
| OP09-029 | Tony Tony.Chopper                           | —         | [fiche](https://www.tcgplayer.com/product/600724) |
| OP09-030 | Trafalgar Law                               | —         | [fiche](https://www.tcgplayer.com/product/600766) |
| OP09-032 | Donquixote Rosinante                        | —         | [fiche](https://www.tcgplayer.com/product/600767) |
| OP09-033 | Nico Robin                                  | —         | [fiche](https://www.tcgplayer.com/product/600725) |
| OP09-035 | Portgas.D.Ace                               | —         | [fiche](https://www.tcgplayer.com/product/600768) |
| OP09-036 | Monkey.D.Luffy                              | —         | [fiche](https://www.tcgplayer.com/product/600726) |
| OP09-038 | Rob Lucci                                   | —         | [fiche](https://www.tcgplayer.com/product/600727) |
| OP09-040 | Thunder Lance Flip Caliber Phoenix Shot     | —         | [fiche](https://www.tcgplayer.com/product/600769) |
| OP09-041 | Soul Franky Swing Arm Boxing Solid          | —         | [fiche](https://www.tcgplayer.com/product/600728) |
| OP09-043 | Alvida                                      | —         | [fiche](https://www.tcgplayer.com/product/600770) |
| OP09-044 | Izo                                         | —         | [fiche](https://www.tcgplayer.com/product/600771) |
| OP09-045 | Cabaji                                      | —         | [fiche](https://www.tcgplayer.com/product/600772) |
| OP09-047 | Kouzuki Oden                                | —         | [fiche](https://www.tcgplayer.com/product/600729) |
| OP09-049 | Jozu                                        | —         | [fiche](https://www.tcgplayer.com/product/600730) |
| OP09-052 | Marco                                       | —         | [fiche](https://www.tcgplayer.com/product/600731) |
| OP09-053 | Mohji                                       | —         | [fiche](https://www.tcgplayer.com/product/600773) |
| OP09-054 | Richie                                      | —         | [fiche](https://www.tcgplayer.com/product/600732) |
| OP09-055 | Mr.1                                        | Daz.Bonez | [fiche](https://www.tcgplayer.com/product/600733) |
| OP09-058 | Special Muggy Ball                          | —         | [fiche](https://www.tcgplayer.com/product/600734) |
| OP09-059 | Murder at the Steam Bath                    | —         | [fiche](https://www.tcgplayer.com/product/600774) |
| OP09-060 | Emptee Bluffs Island                        | —         | [fiche](https://www.tcgplayer.com/product/600735) |
| OP09-063 | Usopp                                       | —         | [fiche](https://www.tcgplayer.com/product/600736) |
| OP09-064 | Killer                                      | —         | [fiche](https://www.tcgplayer.com/product/600775) |
| OP09-066 | Jean Bart                                   | —         | [fiche](https://www.tcgplayer.com/product/600776) |
| OP09-067 | Jinbe                                       | —         | [fiche](https://www.tcgplayer.com/product/600737) |
| OP09-068 | Tony Tony.Chopper                           | —         | [fiche](https://www.tcgplayer.com/product/600777) |
| OP09-070 | Nami                                        | —         | [fiche](https://www.tcgplayer.com/product/600778) |
| OP09-071 | Nico Robin                                  | —         | [fiche](https://www.tcgplayer.com/product/600738) |
| OP09-073 | Brook                                       | —         | [fiche](https://www.tcgplayer.com/product/600739) |
| OP09-074 | Bepo                                        | —         | [fiche](https://www.tcgplayer.com/product/600740) |
| OP09-075 | Eustass"Captain"Kid                         | —         | [fiche](https://www.tcgplayer.com/product/600779) |
| OP09-077 | Gum-Gum Lightning                           | —         | [fiche](https://www.tcgplayer.com/product/600780) |
| OP09-079 | Gum-Gum Jump Rope                           | —         | [fiche](https://www.tcgplayer.com/product/600741) |
| OP09-080 | Thousand Sunny                              | —         | [fiche](https://www.tcgplayer.com/product/600742) |
| OP09-082 | Avalo Pizarro                               | —         | [fiche](https://www.tcgplayer.com/product/600743) |
| OP09-084 | Catarina Devon                              | —         | [fiche](https://www.tcgplayer.com/product/600781) |
| OP09-085 | Gecko Moria                                 | —         | [fiche](https://www.tcgplayer.com/product/600744) |
| OP09-087 | Charlotte Pudding                           | —         | [fiche](https://www.tcgplayer.com/product/600745) |
| OP09-088 | Shiryu                                      | —         | [fiche](https://www.tcgplayer.com/product/600782) |
| OP09-089 | Stronger                                    | —         | [fiche](https://www.tcgplayer.com/product/600783) |
| OP09-091 | Vasco Shot                                  | —         | [fiche](https://www.tcgplayer.com/product/600746) |
| OP09-092 | Marshall.D.Teach                            | —         | [fiche](https://www.tcgplayer.com/product/600747) |
| OP09-094 | Peachbeard                                  | —         | [fiche](https://www.tcgplayer.com/product/600748) |
| OP09-097 | Black Vortex                                | —         | [fiche](https://www.tcgplayer.com/product/600749) |
| OP09-098 | Black Hole                                  | —         | [fiche](https://www.tcgplayer.com/product/600784) |
| OP09-099 | Fullalead                                   | —         | [fiche](https://www.tcgplayer.com/product/600750) |
| OP09-100 | Karasu                                      | —         | [fiche](https://www.tcgplayer.com/product/600785) |
| OP09-105 | Sanji                                       | —         | [fiche](https://www.tcgplayer.com/product/600751) |
| OP09-106 | Nico Olvia                                  | —         | [fiche](https://www.tcgplayer.com/product/600752) |
| OP09-108 | Bartholomew Kuma                            | —         | [fiche](https://www.tcgplayer.com/product/600786) |
| OP09-109 | Jaguar.D.Saul                               | —         | [fiche](https://www.tcgplayer.com/product/600787) |
| OP09-110 | Pierre                                      | —         | [fiche](https://www.tcgplayer.com/product/600753) |
| OP09-111 | Brook                                       | —         | [fiche](https://www.tcgplayer.com/product/600754) |
| OP09-112 | Belo Betty                                  | —         | [fiche](https://www.tcgplayer.com/product/600755) |
| OP09-113 | Morley                                      | —         | [fiche](https://www.tcgplayer.com/product/600756) |
| OP09-114 | Lindbergh                                   | —         | [fiche](https://www.tcgplayer.com/product/600757) |
| OP09-115 | Ice Block Partisan                          | —         | [fiche](https://www.tcgplayer.com/product/600788) |
| OP09-116 | Never Underestimate the Power of Miracles!! | —         | [fiche](https://www.tcgplayer.com/product/600758) |

</details>

<details><summary><strong>OP16: The Time of Battle Release Event Cards</strong> (75)</summary>

| Numéro   | Carte                                                | Version | TCGplayer                                         |
| -------- | ---------------------------------------------------- | ------- | ------------------------------------------------- |
| OP16-002 | Izo                                                  | —       | [fiche](https://www.tcgplayer.com/product/696771) |
| OP16-004 | Curiel                                               | —       | [fiche](https://www.tcgplayer.com/product/696713) |
| OP16-005 | Thatch                                               | —       | [fiche](https://www.tcgplayer.com/product/696772) |
| OP16-006 | Shanks                                               | —       | [fiche](https://www.tcgplayer.com/product/696714) |
| OP16-007 | Jozu                                                 | —       | [fiche](https://www.tcgplayer.com/product/696773) |
| OP16-008 | Squard                                               | —       | [fiche](https://www.tcgplayer.com/product/696715) |
| OP16-009 | Speed Jil                                            | —       | [fiche](https://www.tcgplayer.com/product/696716) |
| OP16-010 | Namule                                               | —       | [fiche](https://www.tcgplayer.com/product/696774) |
| OP16-013 | McGuy                                                | —       | [fiche](https://www.tcgplayer.com/product/696717) |
| OP16-016 | Ramba                                                | —       | [fiche](https://www.tcgplayer.com/product/696718) |
| OP16-018 | Rockstar                                             | —       | [fiche](https://www.tcgplayer.com/product/696719) |
| OP16-019 | Let's Show 'Em What We're Made Of!!                  | —       | [fiche](https://www.tcgplayer.com/product/696720) |
| OP16-020 | If You're Coming with Me...Kiss Your Lives Goodbye!! | —       | [fiche](https://www.tcgplayer.com/product/696775) |
| OP16-023 | Arlong                                               | —       | [fiche](https://www.tcgplayer.com/product/696721) |
| OP16-024 | Inazuma                                              | —       | [fiche](https://www.tcgplayer.com/product/696776) |
| OP16-025 | Bunkov                                               | —       | [fiche](https://www.tcgplayer.com/product/696777) |
| OP16-028 | Smoker                                               | —       | [fiche](https://www.tcgplayer.com/product/696722) |
| OP16-029 | Antlerkov                                            | —       | [fiche](https://www.tcgplayer.com/product/696778) |
| OP16-031 | Buggy                                                | —       | [fiche](https://www.tcgplayer.com/product/696779) |
| OP16-033 | Morley                                               | —       | [fiche](https://www.tcgplayer.com/product/696723) |
| OP16-035 | Roronoa Zoro                                         | —       | [fiche](https://www.tcgplayer.com/product/696724) |
| OP16-036 | Mr.2.Bon.Kurei                                       | Bentham | [fiche](https://www.tcgplayer.com/product/696725) |
| OP16-037 | Mr.3                                                 | Galdino | [fiche](https://www.tcgplayer.com/product/696726) |
| OP16-039 | Gum-Gum Twin Jet Pistol                              | —       | [fiche](https://www.tcgplayer.com/product/696727) |
| OP16-040 | Gum-Gum Hammer Rifle                                 | —       | [fiche](https://www.tcgplayer.com/product/696780) |
| OP16-043 | Usopp                                                | —       | [fiche](https://www.tcgplayer.com/product/696781) |
| OP16-044 | Emporio.Ivankov                                      | —       | [fiche](https://www.tcgplayer.com/product/696728) |
| OP16-045 | Crocodile                                            | —       | [fiche](https://www.tcgplayer.com/product/696783) |
| OP16-046 | Jinbe                                                | —       | [fiche](https://www.tcgplayer.com/product/696729) |
| OP16-047 | Donquixote Doflamingo                                | —       | [fiche](https://www.tcgplayer.com/product/696730) |
| OP16-049 | Portgas.D.Ace                                        | —       | [fiche](https://www.tcgplayer.com/product/696731) |
| OP16-050 | Miss Olive                                           | —       | [fiche](https://www.tcgplayer.com/product/696784) |
| OP16-051 | Mohji & Cabaji                                       | —       | [fiche](https://www.tcgplayer.com/product/696732) |
| OP16-052 | Monkey.D.Luffy                                       | —       | [fiche](https://www.tcgplayer.com/product/696785) |
| OP16-053 | Roronoa Zoro                                         | —       | [fiche](https://www.tcgplayer.com/product/696733) |
| OP16-057 | Captain Buggy's Our Savior!!                         | —       | [fiche](https://www.tcgplayer.com/product/696734) |
| OP16-059 | We'll Change This Mission from Sneaky to Flashy!     | —       | [fiche](https://www.tcgplayer.com/product/696786) |
| OP16-061 | Older Brother Marine                                 | —       | [fiche](https://www.tcgplayer.com/product/696735) |
| OP16-062 | Younger Brother Marine                               | —       | [fiche](https://www.tcgplayer.com/product/696736) |
| OP16-066 | Sengoku                                              | —       | [fiche](https://www.tcgplayer.com/product/696787) |
| OP16-067 | Tsuru                                                | —       | [fiche](https://www.tcgplayer.com/product/696788) |
| OP16-068 | Trafalgar Law                                        | —       | [fiche](https://www.tcgplayer.com/product/696738) |
| OP16-069 | Donquixote Doflamingo                                | —       | [fiche](https://www.tcgplayer.com/product/696739) |
| OP16-070 | Donquixote Rosinante                                 | —       | [fiche](https://www.tcgplayer.com/product/696789) |
| OP16-071 | Benevolent King of the Waves                         | —       | [fiche](https://www.tcgplayer.com/product/696741) |
| OP16-072 | Hannyabal                                            | —       | [fiche](https://www.tcgplayer.com/product/696743) |
| OP16-074 | Magellan                                             | —       | [fiche](https://www.tcgplayer.com/product/696744) |
| OP16-075 | Monkey.D.Garp                                        | —       | [fiche](https://www.tcgplayer.com/product/696747) |
| OP16-076 | The Three Admirals!!                                 | —       | [fiche](https://www.tcgplayer.com/product/696790) |
| OP16-078 | Marineford                                           | —       | [fiche](https://www.tcgplayer.com/product/696791) |
| OP16-081 | Otama                                                | —       | [fiche](https://www.tcgplayer.com/product/696749) |
| OP16-083 | Kouzuki Oden                                         | —       | [fiche](https://www.tcgplayer.com/product/696752) |
| OP16-084 | Kouzuki Momonosuke                                   | —       | [fiche](https://www.tcgplayer.com/product/696792) |
| OP16-086 | Sanji                                                | —       | [fiche](https://www.tcgplayer.com/product/696755) |
| OP16-087 | Shinobu                                              | —       | [fiche](https://www.tcgplayer.com/product/696793) |
| OP16-088 | Shimotsuki Ushimaru                                  | —       | [fiche](https://www.tcgplayer.com/product/696757) |
| OP16-089 | Dracule Mihawk                                       | —       | [fiche](https://www.tcgplayer.com/product/696758) |
| OP16-090 | Tony Tony.Chopper                                    | —       | [fiche](https://www.tcgplayer.com/product/696759) |
| OP16-092 | Nico Robin                                           | —       | [fiche](https://www.tcgplayer.com/product/696794) |
| OP16-093 | Bartholomew Kuma                                     | —       | [fiche](https://www.tcgplayer.com/product/696760) |
| OP16-094 | Portgas.D.Ace                                        | —       | [fiche](https://www.tcgplayer.com/product/696795) |
| OP16-099 | I've Come Here... To Cut Those Chains!!!             | —       | [fiche](https://www.tcgplayer.com/product/696796) |
| OP16-100 | Hallowed Glacier Slash                               | —       | [fiche](https://www.tcgplayer.com/product/696761) |
| OP16-101 | Mahoroba                                             | —       | [fiche](https://www.tcgplayer.com/product/696762) |
| OP16-102 | Avalo Pizarro                                        | —       | [fiche](https://www.tcgplayer.com/product/696797) |
| OP16-103 | Van Augur                                            | —       | [fiche](https://www.tcgplayer.com/product/696798) |
| OP16-105 | Gecko Moria                                          | —       | [fiche](https://www.tcgplayer.com/product/696763) |
| OP16-107 | Jesus Burgess                                        | —       | [fiche](https://www.tcgplayer.com/product/696765) |
| OP16-109 | Doc Q                                                | —       | [fiche](https://www.tcgplayer.com/product/696799) |
| OP16-111 | Boa Sandersonia                                      | —       | [fiche](https://www.tcgplayer.com/product/696766) |
| OP16-112 | Boa Hancock                                          | —       | [fiche](https://www.tcgplayer.com/product/696768) |
| OP16-113 | Boa Marigold                                         | —       | [fiche](https://www.tcgplayer.com/product/696800) |
| OP16-114 | Laffitte                                             | —       | [fiche](https://www.tcgplayer.com/product/696769) |
| OP16-115 | Black Vortex                                         | —       | [fiche](https://www.tcgplayer.com/product/696801) |
| OP16-117 | Black Hole                                           | —       | [fiche](https://www.tcgplayer.com/product/696770) |

</details>

<details><summary><strong>OP04: Kingdoms of Intrigue Release Event Cards</strong> (74)</summary>

| Numéro   | Carte                                                    | Version  | TCGplayer                                         |
| -------- | -------------------------------------------------------- | -------- | ------------------------------------------------- |
| OP04-003 | Usopp                                                    | —        | [fiche](https://www.tcgplayer.com/product/516834) |
| OP04-004 | Karoo                                                    | —        | [fiche](https://www.tcgplayer.com/product/516835) |
| OP04-005 | Kung Fu Jugon                                            | —        | [fiche](https://www.tcgplayer.com/product/516836) |
| OP04-006 | Koza                                                     | —        | [fiche](https://www.tcgplayer.com/product/516837) |
| OP04-007 | Sanji                                                    | —        | [fiche](https://www.tcgplayer.com/product/516838) |
| OP04-009 | Super Spot-Billed Duck Troops                            | —        | [fiche](https://www.tcgplayer.com/product/516839) |
| OP04-010 | Tony Tony.Chopper                                        | —        | [fiche](https://www.tcgplayer.com/product/516840) |
| OP04-011 | Nami                                                     | —        | [fiche](https://www.tcgplayer.com/product/516841) |
| OP04-012 | Nefeltari Cobra                                          | —        | [fiche](https://www.tcgplayer.com/product/516842) |
| OP04-014 | Monkey.D.Luffy                                           | —        | [fiche](https://www.tcgplayer.com/product/516843) |
| OP04-017 | Happiness Punch                                          | —        | [fiche](https://www.tcgplayer.com/product/516844) |
| OP04-018 | Enchanting Vertigo Dance                                 | —        | [fiche](https://www.tcgplayer.com/product/516845) |
| OP04-021 | Viola                                                    | —        | [fiche](https://www.tcgplayer.com/product/516846) |
| OP04-022 | Eric                                                     | —        | [fiche](https://www.tcgplayer.com/product/516847) |
| OP04-023 | Kuro                                                     | —        | [fiche](https://www.tcgplayer.com/product/516848) |
| OP04-025 | Giolla                                                   | —        | [fiche](https://www.tcgplayer.com/product/516849) |
| OP04-027 | Daddy Masterson                                          | —        | [fiche](https://www.tcgplayer.com/product/516850) |
| OP04-029 | Dellinger                                                | —        | [fiche](https://www.tcgplayer.com/product/516851) |
| OP04-032 | Baby 5                                                   | —        | [fiche](https://www.tcgplayer.com/product/516852) |
| OP04-033 | Machvise                                                 | —        | [fiche](https://www.tcgplayer.com/product/516853) |
| OP04-034 | Lao.G                                                    | —        | [fiche](https://www.tcgplayer.com/product/516854) |
| OP04-037 | Flapping Thread                                          | —        | [fiche](https://www.tcgplayer.com/product/516856) |
| OP04-038 | The Weak Do Not Have the Right to Choose How They Die!!! | —        | [fiche](https://www.tcgplayer.com/product/516857) |
| OP04-041 | Apis                                                     | —        | [fiche](https://www.tcgplayer.com/product/516858) |
| OP04-042 | Ipponmatsu                                               | —        | [fiche](https://www.tcgplayer.com/product/516859) |
| OP04-046 | Queen                                                    | —        | [fiche](https://www.tcgplayer.com/product/516860) |
| OP04-047 | Ice Oni                                                  | —        | [fiche](https://www.tcgplayer.com/product/516861) |
| OP04-048 | Sasaki                                                   | —        | [fiche](https://www.tcgplayer.com/product/516862) |
| OP04-049 | Jack                                                     | —        | [fiche](https://www.tcgplayer.com/product/516863) |
| OP04-050 | Hanger                                                   | —        | [fiche](https://www.tcgplayer.com/product/516864) |
| OP04-052 | Black Maria                                              | —        | [fiche](https://www.tcgplayer.com/product/516865) |
| OP04-053 | Page One                                                 | —        | [fiche](https://www.tcgplayer.com/product/516866) |
| OP04-054 | Rokki                                                    | —        | [fiche](https://www.tcgplayer.com/product/516867) |
| OP04-055 | Plague Rounds                                            | —        | [fiche](https://www.tcgplayer.com/product/516868) |
| OP04-057 | Dragon Twister Demolition Breath                         | —        | [fiche](https://www.tcgplayer.com/product/516869) |
| OP04-059 | Iceburg                                                  | —        | [fiche](https://www.tcgplayer.com/product/516870) |
| OP04-061 | Tom                                                      | —        | [fiche](https://www.tcgplayer.com/product/516871) |
| OP04-062 | Bananagator                                              | —        | [fiche](https://www.tcgplayer.com/product/516872) |
| OP04-065 | Miss.Goldenweek                                          | Marianne | [fiche](https://www.tcgplayer.com/product/516873) |
| OP04-067 | Miss.MerryChristmas                                      | Drophy   | [fiche](https://www.tcgplayer.com/product/516874) |
| OP04-068 | Yokozuna                                                 | —        | [fiche](https://www.tcgplayer.com/product/516875) |
| OP04-069 | Mr.2.Bon.Kurei                                           | Bentham  | [fiche](https://www.tcgplayer.com/product/516876) |
| OP04-070 | Mr.3                                                     | Galdino  | [fiche](https://www.tcgplayer.com/product/516877) |
| OP04-071 | Mr.4                                                     | Babe     | [fiche](https://www.tcgplayer.com/product/516878) |
| OP04-073 | Mr.13 & Ms.Friday                                        | —        | [fiche](https://www.tcgplayer.com/product/516879) |
| OP04-075 | Nez-Palm Cannon                                          | —        | [fiche](https://www.tcgplayer.com/product/516880) |
| OP04-076 | Weakness...Is an Unforgivable Sin.                       | —        | [fiche](https://www.tcgplayer.com/product/516881) |
| OP04-077 | Ideo                                                     | —        | [fiche](https://www.tcgplayer.com/product/516882) |
| OP04-078 | Oimo & Kashii                                            | —        | [fiche](https://www.tcgplayer.com/product/516883) |
| OP04-079 | Orlumbus                                                 | —        | [fiche](https://www.tcgplayer.com/product/516884) |
| OP04-080 | Gyats                                                    | —        | [fiche](https://www.tcgplayer.com/product/516885) |
| OP04-084 | Stussy                                                   | —        | [fiche](https://www.tcgplayer.com/product/516886) |
| OP04-085 | Suleiman                                                 | —        | [fiche](https://www.tcgplayer.com/product/516887) |
| OP04-086 | Chinjao                                                  | —        | [fiche](https://www.tcgplayer.com/product/516888) |
| OP04-087 | Trafalgar Law                                            | —        | [fiche](https://www.tcgplayer.com/product/516889) |
| OP04-088 | Hajrudin                                                 | —        | [fiche](https://www.tcgplayer.com/product/516890) |
| OP04-091 | Leo                                                      | —        | [fiche](https://www.tcgplayer.com/product/516891) |
| OP04-093 | Gum-Gum King Kong Gun                                    | —        | [fiche](https://www.tcgplayer.com/product/516892) |
| OP04-095 | Barrier!!                                                | —        | [fiche](https://www.tcgplayer.com/product/516893) |
| OP04-096 | Corrida Coliseum                                         | —        | [fiche](https://www.tcgplayer.com/product/516894) |
| OP04-097 | Otama                                                    | —        | [fiche](https://www.tcgplayer.com/product/516895) |
| OP04-098 | Toko                                                     | —        | [fiche](https://www.tcgplayer.com/product/516896) |
| OP04-101 | Carmel                                                   | —        | [fiche](https://www.tcgplayer.com/product/516897) |
| OP04-103 | Kouzuki Hiyori                                           | —        | [fiche](https://www.tcgplayer.com/product/516898) |
| OP04-106 | Charlotte Bavarois                                       | —        | [fiche](https://www.tcgplayer.com/product/516899) |
| OP04-107 | Charlotte Perospero                                      | —        | [fiche](https://www.tcgplayer.com/product/516900) |
| OP04-108 | Charlotte Moscato                                        | —        | [fiche](https://www.tcgplayer.com/product/516901) |
| OP04-109 | Tonoyasu                                                 | —        | [fiche](https://www.tcgplayer.com/product/516902) |
| OP04-110 | Pound                                                    | —        | [fiche](https://www.tcgplayer.com/product/516903) |
| OP04-111 | Hera                                                     | —        | [fiche](https://www.tcgplayer.com/product/516904) |
| OP04-113 | Rabiyan                                                  | —        | [fiche](https://www.tcgplayer.com/product/516905) |
| OP04-114 | Randolph                                                 | —        | [fiche](https://www.tcgplayer.com/product/516906) |
| OP04-115 | Gun Modoki                                               | —        | [fiche](https://www.tcgplayer.com/product/516907) |
| OP04-116 | Diable Jambe Joue Shot                                   | —        | [fiche](https://www.tcgplayer.com/product/516908) |

</details>

<details><summary><strong>OP17: The World's Strongest Warriors Release Event Cards</strong> (73)</summary>

| Numéro   | Carte                                                           | Version | TCGplayer                                         |
| -------- | --------------------------------------------------------------- | ------- | ------------------------------------------------- |
| OP17-002 | Atmos                                                           | —       | [fiche](https://www.tcgplayer.com/product/712666) |
| OP17-004 | Inuarashi & Nekomamushi                                         | —       | [fiche](https://www.tcgplayer.com/product/712667) |
| OP17-006 | Kingdew                                                         | —       | [fiche](https://www.tcgplayer.com/product/712668) |
| OP17-009 | Haruta                                                          | —       | [fiche](https://www.tcgplayer.com/product/712669) |
| OP17-010 | Fossa                                                           | —       | [fiche](https://www.tcgplayer.com/product/712670) |
| OP17-011 | Blamenco                                                        | —       | [fiche](https://www.tcgplayer.com/product/712671) |
| OP17-012 | Blenheim                                                        | —       | [fiche](https://www.tcgplayer.com/product/712672) |
| OP17-013 | Portgas.D.Ace                                                   | —       | [fiche](https://www.tcgplayer.com/product/712673) |
| OP17-014 | Whitey Bay                                                      | —       | [fiche](https://www.tcgplayer.com/product/712674) |
| OP17-015 | Marco                                                           | —       | [fiche](https://www.tcgplayer.com/product/712675) |
| OP17-016 | Rakuyo                                                          | —       | [fiche](https://www.tcgplayer.com/product/712676) |
| OP17-017 | Ga Ha Ha Ha!!                                                   | —       | [fiche](https://www.tcgplayer.com/product/712677) |
| OP17-018 | The Power to Destroy the World                                  | —       | [fiche](https://www.tcgplayer.com/product/712678) |
| OP17-021 | Crone Oli                                                       | —       | [fiche](https://www.tcgplayer.com/product/712679) |
| OP17-023 | Nami                                                            | —       | [fiche](https://www.tcgplayer.com/product/712680) |
| OP17-024 | Howling Gab                                                     | —       | [fiche](https://www.tcgplayer.com/product/712681) |
| OP17-025 | Building Snake                                                  | —       | [fiche](https://www.tcgplayer.com/product/712682) |
| OP17-026 | Fugar                                                           | —       | [fiche](https://www.tcgplayer.com/product/712683) |
| OP17-028 | Bonk Punch & Monster                                            | —       | [fiche](https://www.tcgplayer.com/product/712684) |
| OP17-030 | Monkey.D.Luffy                                                  | —       | [fiche](https://www.tcgplayer.com/product/712685) |
| OP17-034 | Rockstar                                                        | —       | [fiche](https://www.tcgplayer.com/product/712686) |
| OP17-035 | Roronoa Zoro                                                    | —       | [fiche](https://www.tcgplayer.com/product/712687) |
| OP17-036 | Withdraw Now and Allow Me to Save Face                          | —       | [fiche](https://www.tcgplayer.com/product/712688) |
| OP17-038 | I Think He's Seen an Ugly Future...                             | —       | [fiche](https://www.tcgplayer.com/product/712689) |
| OP17-041 | Wang Zhi                                                        | —       | [fiche](https://www.tcgplayer.com/product/712690) |
| OP17-043 | Ganzui                                                          | —       | [fiche](https://www.tcgplayer.com/product/712691) |
| OP17-044 | Captain John                                                    | —       | [fiche](https://www.tcgplayer.com/product/712692) |
| OP17-045 | Kyo                                                             | —       | [fiche](https://www.tcgplayer.com/product/712693) |
| OP17-047 | Shiki                                                           | —       | [fiche](https://www.tcgplayer.com/product/712694) |
| OP17-050 | Streusen                                                        | —       | [fiche](https://www.tcgplayer.com/product/712695) |
| OP17-051 | Jinbe                                                           | —       | [fiche](https://www.tcgplayer.com/product/712696) |
| OP17-052 | Don Marlon                                                      | —       | [fiche](https://www.tcgplayer.com/product/712697) |
| OP17-053 | Barbell                                                         | —       | [fiche](https://www.tcgplayer.com/product/712698) |
| OP17-056 | Rocks Pirates                                                   | —       | [fiche](https://www.tcgplayer.com/product/712699) |
| OP17-057 | Fullalead                                                       | —       | [fiche](https://www.tcgplayer.com/product/712700) |
| OP17-059 | Aramaki                                                         | —       | [fiche](https://www.tcgplayer.com/product/712701) |
| OP17-064 | King                                                            | —       | [fiche](https://www.tcgplayer.com/product/712702) |
| OP17-065 | Queen                                                           | —       | [fiche](https://www.tcgplayer.com/product/712703) |
| OP17-066 | Kurozumi Orochi                                                 | —       | [fiche](https://www.tcgplayer.com/product/712704) |
| OP17-067 | Kurozumi Kanjuro                                                | —       | [fiche](https://www.tcgplayer.com/product/712705) |
| OP17-068 | Sasaki                                                          | —       | [fiche](https://www.tcgplayer.com/product/712706) |
| OP17-069 | Jack                                                            | —       | [fiche](https://www.tcgplayer.com/product/712707) |
| OP17-070 | Scratchmen Apoo                                                 | —       | [fiche](https://www.tcgplayer.com/product/712708) |
| OP17-071 | Who's.Who                                                       | —       | [fiche](https://www.tcgplayer.com/product/712709) |
| OP17-072 | Black Maria                                                     | —       | [fiche](https://www.tcgplayer.com/product/712710) |
| OP17-073 | Basil Hawkins                                                   | —       | [fiche](https://www.tcgplayer.com/product/712711) |
| OP17-075 | X.Drake                                                         | —       | [fiche](https://www.tcgplayer.com/product/712712) |
| OP17-077 | Kundali Dragon Swarm                                            | —       | [fiche](https://www.tcgplayer.com/product/712713) |
| OP17-078 | Drunken Dragon Bagua                                            | —       | [fiche](https://www.tcgplayer.com/product/712714) |
| OP17-083 | Jinbe                                                           | —       | [fiche](https://www.tcgplayer.com/product/712716) |
| OP17-084 | Tony Tony.Chopper                                               | —       | [fiche](https://www.tcgplayer.com/product/712717) |
| OP17-085 | Dorry                                                           | —       | [fiche](https://www.tcgplayer.com/product/712718) |
| OP17-086 | Nami                                                            | —       | [fiche](https://www.tcgplayer.com/product/712719) |
| OP17-088 | Hajrudin                                                        | —       | [fiche](https://www.tcgplayer.com/product/712720) |
| OP17-090 | Franky                                                          | —       | [fiche](https://www.tcgplayer.com/product/712721) |
| OP17-091 | Brook                                                           | —       | [fiche](https://www.tcgplayer.com/product/712722) |
| OP17-092 | Brogy                                                           | —       | [fiche](https://www.tcgplayer.com/product/712723) |
| OP17-094 | Rodo                                                            | —       | [fiche](https://www.tcgplayer.com/product/712724) |
| OP17-095 | Roronoa Zoro                                                    | —       | [fiche](https://www.tcgplayer.com/product/712725) |
| OP17-097 | I'll Feed on This Rage and Use It to Bring the World to Ruin!!! | —       | [fiche](https://www.tcgplayer.com/product/712726) |
| OP17-098 | Gum-Gum Kong Gun                                                | —       | [fiche](https://www.tcgplayer.com/product/712727) |
| OP17-100 | Capone"Gang"Bege                                                | —       | [fiche](https://www.tcgplayer.com/product/712728) |
| OP17-101 | Caribou                                                         | —       | [fiche](https://www.tcgplayer.com/product/712729) |
| OP17-102 | Charlotte Oven                                                  | —       | [fiche](https://www.tcgplayer.com/product/712730) |
| OP17-104 | Charlotte Cracker                                               | —       | [fiche](https://www.tcgplayer.com/product/712732) |
| OP17-105 | Charlotte Chiffon                                               | —       | [fiche](https://www.tcgplayer.com/product/712733) |
| OP17-106 | Charlotte Smoothie                                              | —       | [fiche](https://www.tcgplayer.com/product/712734) |
| OP17-107 | Charlotte Daifuku                                               | —       | [fiche](https://www.tcgplayer.com/product/712735) |
| OP17-108 | Charlotte Brulee                                                | —       | [fiche](https://www.tcgplayer.com/product/712736) |
| OP17-110 | Charlotte Perospero                                             | —       | [fiche](https://www.tcgplayer.com/product/712737) |
| OP17-111 | Charlotte Mont-d'or                                             | —       | [fiche](https://www.tcgplayer.com/product/712738) |
| OP17-116 | Fulgora                                                         | —       | [fiche](https://www.tcgplayer.com/product/712739) |
| OP17-117 | Maser Saber                                                     | —       | [fiche](https://www.tcgplayer.com/product/712740) |

</details>

<details><summary><strong>OP18: The Dominance of God Release Event Cards</strong> (73)</summary>

| Numéro   | Carte                                      | Version   | TCGplayer                                         |
| -------- | ------------------------------------------ | --------- | ------------------------------------------------- |
| OP18-002 | Igaram                                     | —         | [fiche](https://www.tcgplayer.com/product/733357) |
| OP18-003 | Sea Cat                                    | —         | [fiche](https://www.tcgplayer.com/product/733297) |
| OP18-005 | Kung Fu Jugon                              | —         | [fiche](https://www.tcgplayer.com/product/733319) |
| OP18-006 | Koza                                       | —         | [fiche](https://www.tcgplayer.com/product/733320) |
| OP18-007 | Smoker                                     | —         | [fiche](https://www.tcgplayer.com/product/733321) |
| OP18-010 | Tony Tony.Chopper                          | —         | [fiche](https://www.tcgplayer.com/product/733343) |
| OP18-012 | Pincers                                    | —         | [fiche](https://www.tcgplayer.com/product/733358) |
| OP18-014 | Portgas.D.Ace                              | —         | [fiche](https://www.tcgplayer.com/product/733322) |
| OP18-015 | Eyelashes                                  | —         | [fiche](https://www.tcgplayer.com/product/733349) |
| OP18-016 | Monkey.D.Luffy                             | —         | [fiche](https://www.tcgplayer.com/product/733303) |
| OP18-017 | Roronoa Zoro                               | —         | [fiche](https://www.tcgplayer.com/product/733309) |
| OP18-018 | Let's Go, Karoo!!                          | —         | [fiche](https://www.tcgplayer.com/product/733314) |
| OP18-020 | Stop Fighting!!!                           | —         | [fiche](https://www.tcgplayer.com/product/733355) |
| OP18-023 | Gaimon                                     | —         | [fiche](https://www.tcgplayer.com/product/733323) |
| OP18-024 | Kokoro                                     | —         | [fiche](https://www.tcgplayer.com/product/733307) |
| OP18-025 | Gonbe                                      | —         | [fiche](https://www.tcgplayer.com/product/733304) |
| OP18-028 | Chimney                                    | —         | [fiche](https://www.tcgplayer.com/product/733298) |
| OP18-030 | Nami                                       | —         | [fiche](https://www.tcgplayer.com/product/733359) |
| OP18-032 | Buggy                                      | —         | [fiche](https://www.tcgplayer.com/product/733344) |
| OP18-033 | Banban                                     | —         | [fiche](https://www.tcgplayer.com/product/733324) |
| OP18-035 | Michael & Hoichael                         | —         | [fiche](https://www.tcgplayer.com/product/733325) |
| OP18-036 | Monkey.D.Luffy                             | —         | [fiche](https://www.tcgplayer.com/product/733350) |
| OP18-037 | Yokozuna                                   | —         | [fiche](https://www.tcgplayer.com/product/733360) |
| OP18-038 | Shoot Down That Flag.                      | —         | [fiche](https://www.tcgplayer.com/product/733356) |
| OP18-040 | Diable Jambe Flambe Shot                   | —         | [fiche](https://www.tcgplayer.com/product/733315) |
| OP18-042 | Hack                                       | —         | [fiche](https://www.tcgplayer.com/product/733326) |
| OP18-043 | Accelegator                                | —         | [fiche](https://www.tcgplayer.com/product/733327) |
| OP18-044 | Mr.Beans & Miss.Katherina                  | —         | [fiche](https://www.tcgplayer.com/product/733305) |
| OP18-045 | Mr.Prince                                  | —         | [fiche](https://www.tcgplayer.com/product/733328) |
| OP18-047 | Mr.1                                       | Daz.Bonez | [fiche](https://www.tcgplayer.com/product/733351) |
| OP18-052 | Mr.5 & Miss.Valentine                      | —         | [fiche](https://www.tcgplayer.com/product/733345) |
| OP18-053 | Mr.7 & Miss.Father'sDay                    | —         | [fiche](https://www.tcgplayer.com/product/733361) |
| OP18-054 | Mr.8 & Ms. Monday                          | —         | [fiche](https://www.tcgplayer.com/product/733362) |
| OP18-055 | Mr.9 & Ms.Wednesday                        | —         | [fiche](https://www.tcgplayer.com/product/733310) |
| OP18-056 | Mr.13 & Ms.Friday                          | —         | [fiche](https://www.tcgplayer.com/product/733299) |
| OP18-057 | Atomic Dicer                               | —         | [fiche](https://www.tcgplayer.com/product/733363) |
| OP18-058 | This Kingdom is Doomed. You Can't Save It! | —         | [fiche](https://www.tcgplayer.com/product/733316) |
| OP18-062 | Oimo & Kashii                              | —         | [fiche](https://www.tcgplayer.com/product/733329) |
| OP18-063 | Kiwi & Mozu                                | —         | [fiche](https://www.tcgplayer.com/product/733346) |
| OP18-066 | Zambai                                     | —         | [fiche](https://www.tcgplayer.com/product/733300) |
| OP18-067 | Charlotte Smoothie                         | —         | [fiche](https://www.tcgplayer.com/product/733330) |
| OP18-068 | Senor Pink                                 | —         | [fiche](https://www.tcgplayer.com/product/733331) |
| OP18-069 | Sodomu & Gomora                            | —         | [fiche](https://www.tcgplayer.com/product/733311) |
| OP18-071 | Trebol                                     | —         | [fiche](https://www.tcgplayer.com/product/733332) |
| OP18-073 | T-Bone                                     | —         | [fiche](https://www.tcgplayer.com/product/733333) |
| OP18-076 | Shark Submerge 3                           | —         | [fiche](https://www.tcgplayer.com/product/733342) |
| OP18-077 | White Hobby Horse 1                        | —         | [fiche](https://www.tcgplayer.com/product/733352) |
| OP18-078 | Mini-Merry                                 | —         | [fiche](https://www.tcgplayer.com/product/733365) |
| OP18-080 | Van Augur                                  | —         | [fiche](https://www.tcgplayer.com/product/733366) |
| OP18-081 | Oars                                       | —         | [fiche](https://www.tcgplayer.com/product/733334) |
| OP18-082 | Catarina Devon                             | —         | [fiche](https://www.tcgplayer.com/product/733335) |
| OP18-085 | Cerberus                                   | —         | [fiche](https://www.tcgplayer.com/product/733347) |
| OP18-086 | Goldberg                                   | —         | [fiche](https://www.tcgplayer.com/product/733301) |
| OP18-087 | Stansen                                    | —         | [fiche](https://www.tcgplayer.com/product/733336) |
| OP18-089 | Dorry                                      | —         | [fiche](https://www.tcgplayer.com/product/733306) |
| OP18-090 | Brook                                      | —         | [fiche](https://www.tcgplayer.com/product/733337) |
| OP18-091 | Brogy                                      | —         | [fiche](https://www.tcgplayer.com/product/733312) |
| OP18-094 | Hee Hee Hee!! I Smell Adventure!!          | —         | [fiche](https://www.tcgplayer.com/product/733317) |
| OP18-095 | I'm Late, I'm Very Late!!                  | —         | [fiche](https://www.tcgplayer.com/product/733367) |
| OP18-097 | Abyss Pentagram                            | —         | [fiche](https://www.tcgplayer.com/product/733368) |
| OP18-098 | Onigumo                                    | —         | [fiche](https://www.tcgplayer.com/product/733338) |
| OP18-101 | Kumadori                                   | —         | [fiche](https://www.tcgplayer.com/product/733348) |
| OP18-102 | Jerry                                      | —         | [fiche](https://www.tcgplayer.com/product/733339) |
| OP18-104 | Strawberry                                 | —         | [fiche](https://www.tcgplayer.com/product/733340) |
| OP18-106 | Doberman                                   | —         | [fiche](https://www.tcgplayer.com/product/733308) |
| OP18-107 | Nero                                       | —         | [fiche](https://www.tcgplayer.com/product/733369) |
| OP18-108 | Funkfreed                                  | —         | [fiche](https://www.tcgplayer.com/product/733354) |
| OP18-109 | Fukurou                                    | —         | [fiche](https://www.tcgplayer.com/product/733370) |
| OP18-111 | Momonga                                    | —         | [fiche](https://www.tcgplayer.com/product/733313) |
| OP18-112 | Yamakaji                                   | —         | [fiche](https://www.tcgplayer.com/product/733302) |
| OP18-114 | Wanze                                      | —         | [fiche](https://www.tcgplayer.com/product/733341) |
| OP18-115 | Ten Finger Pistol                          | —         | [fiche](https://www.tcgplayer.com/product/733371) |
| OP18-116 | Iron Body Empty Tree                       | —         | [fiche](https://www.tcgplayer.com/product/733318) |

</details>

<details><summary><strong>OP03: Pillars of Strength Release Event Cards</strong> (72)</summary>

| Numéro   | Carte                          | Version | TCGplayer                                         |
| -------- | ------------------------------ | ------- | ------------------------------------------------- |
| OP03-002 | Adio                           | —       | [fiche](https://www.tcgplayer.com/product/501695) |
| OP03-004 | Curiel                         | —       | [fiche](https://www.tcgplayer.com/product/501643) |
| OP03-005 | Thatch                         | —       | [fiche](https://www.tcgplayer.com/product/501696) |
| OP03-006 | Speed Jil                      | —       | [fiche](https://www.tcgplayer.com/product/501644) |
| OP03-007 | Namule                         | —       | [fiche](https://www.tcgplayer.com/product/501645) |
| OP03-008 | Buggy                          | —       | [fiche](https://www.tcgplayer.com/product/501697) |
| OP03-010 | Fossa                          | —       | [fiche](https://www.tcgplayer.com/product/501647) |
| OP03-011 | Blamenco                       | —       | [fiche](https://www.tcgplayer.com/product/501698) |
| OP03-014 | Monkey.D.Garp                  | —       | [fiche](https://www.tcgplayer.com/product/501699) |
| OP03-015 | Lim                            | —       | [fiche](https://www.tcgplayer.com/product/501700) |
| OP03-017 | Cross Fire                     | —       | [fiche](https://www.tcgplayer.com/product/501701) |
| OP03-019 | Fiery Doll                     | —       | [fiche](https://www.tcgplayer.com/product/501649) |
| OP03-020 | Striker                        | —       | [fiche](https://www.tcgplayer.com/product/501650) |
| OP03-023 | Alvida                         | —       | [fiche](https://www.tcgplayer.com/product/501652) |
| OP03-026 | Kuroobi                        | —       | [fiche](https://www.tcgplayer.com/product/501702) |
| OP03-027 | Sham                           | —       | [fiche](https://www.tcgplayer.com/product/501654) |
| OP03-029 | Chew                           | —       | [fiche](https://www.tcgplayer.com/product/501703) |
| OP03-031 | Pearl                          | —       | [fiche](https://www.tcgplayer.com/product/501655) |
| OP03-032 | Buggy                          | —       | [fiche](https://www.tcgplayer.com/product/501656) |
| OP03-033 | Hatchan                        | —       | [fiche](https://www.tcgplayer.com/product/501704) |
| OP03-034 | Buchi                          | —       | [fiche](https://www.tcgplayer.com/product/501705) |
| OP03-035 | Momoo                          | —       | [fiche](https://www.tcgplayer.com/product/501657) |
| OP03-036 | Out-of-the-Bag                 | —       | [fiche](https://www.tcgplayer.com/product/501658) |
| OP03-037 | Tooth Attack                   | —       | [fiche](https://www.tcgplayer.com/product/501659) |
| OP03-039 | One, Two, Jango                | —       | [fiche](https://www.tcgplayer.com/product/501706) |
| OP03-042 | Usopp's Pirate Crew            | —       | [fiche](https://www.tcgplayer.com/product/501660) |
| OP03-043 | Gaimon                         | —       | [fiche](https://www.tcgplayer.com/product/501661) |
| OP03-045 | Carne                          | —       | [fiche](https://www.tcgplayer.com/product/501707) |
| OP03-046 | Genzo                          | —       | [fiche](https://www.tcgplayer.com/product/501662) |
| OP03-048 | Nojiko                         | —       | [fiche](https://www.tcgplayer.com/product/501708) |
| OP03-049 | Patty                          | —       | [fiche](https://www.tcgplayer.com/product/501709) |
| OP03-050 | Boodle                         | —       | [fiche](https://www.tcgplayer.com/product/501710) |
| OP03-052 | Merry                          | —       | [fiche](https://www.tcgplayer.com/product/501663) |
| OP03-053 | Yosaku & Johnny                | —       | [fiche](https://www.tcgplayer.com/product/501664) |
| OP03-054 | Usopp's Rubber Band of Doom!!! | —       | [fiche](https://www.tcgplayer.com/product/501665) |
| OP03-055 | Gum-Gum Giant Gavel            | —       | [fiche](https://www.tcgplayer.com/product/501666) |
| OP03-059 | Kaku                           | —       | [fiche](https://www.tcgplayer.com/product/501712) |
| OP03-060 | Kalifa                         | —       | [fiche](https://www.tcgplayer.com/product/501713) |
| OP03-061 | Kiwi & Mozu                    | —       | [fiche](https://www.tcgplayer.com/product/501667) |
| OP03-063 | Zambai                         | —       | [fiche](https://www.tcgplayer.com/product/501714) |
| OP03-064 | Tilestone                      | —       | [fiche](https://www.tcgplayer.com/product/501668) |
| OP03-065 | Chimney & Gonbe                | —       | [fiche](https://www.tcgplayer.com/product/501669) |
| OP03-067 | Peepley Lulu                   | —       | [fiche](https://www.tcgplayer.com/product/501715) |
| OP03-068 | Minozebra                      | —       | [fiche](https://www.tcgplayer.com/product/501670) |
| OP03-069 | Minorhinoceros                 | —       | [fiche](https://www.tcgplayer.com/product/501671) |
| OP03-073 | Hull Dismantler Slash          | —       | [fiche](https://www.tcgplayer.com/product/501672) |
| OP03-074 | Top Knot                       | —       | [fiche](https://www.tcgplayer.com/product/501716) |
| OP03-075 | Galley-La Company              | —       | [fiche](https://www.tcgplayer.com/product/501673) |
| OP03-079 | Vergo                          | —       | [fiche](https://www.tcgplayer.com/product/501717) |
| OP03-082 | Kumadori                       | —       | [fiche](https://www.tcgplayer.com/product/501674) |
| OP03-083 | Corgy                          | —       | [fiche](https://www.tcgplayer.com/product/501675) |
| OP03-084 | Jerry                          | —       | [fiche](https://www.tcgplayer.com/product/501676) |
| OP03-085 | Jabra                          | —       | [fiche](https://www.tcgplayer.com/product/501681) |
| OP03-087 | Nero                           | —       | [fiche](https://www.tcgplayer.com/product/501682) |
| OP03-088 | Fukurou                        | —       | [fiche](https://www.tcgplayer.com/product/501718) |
| OP03-091 | Helmeppo                       | —       | [fiche](https://www.tcgplayer.com/product/501683) |
| OP03-093 | Wanze                          | —       | [fiche](https://www.tcgplayer.com/product/501719) |
| OP03-095 | Soap Sheep                     | —       | [fiche](https://www.tcgplayer.com/product/501684) |
| OP03-096 | Tempest Kick Sky Slicer        | —       | [fiche](https://www.tcgplayer.com/product/501721) |
| OP03-098 | Enies Lobby                    | —       | [fiche](https://www.tcgplayer.com/product/501685) |
| OP03-100 | Kingbaum                       | —       | [fiche](https://www.tcgplayer.com/product/501694) |
| OP03-101 | Camie                          | —       | [fiche](https://www.tcgplayer.com/product/501686) |
| OP03-103 | Bobbin the Disposer            | —       | [fiche](https://www.tcgplayer.com/product/501687) |
| OP03-104 | Shirley                        | —       | [fiche](https://www.tcgplayer.com/product/501722) |
| OP03-105 | Charlotte Oven                 | —       | [fiche](https://www.tcgplayer.com/product/501723) |
| OP03-106 | Charlotte Opera                | —       | [fiche](https://www.tcgplayer.com/product/501688) |
| OP03-107 | Charlotte Galette              | —       | [fiche](https://www.tcgplayer.com/product/501689) |
| OP03-109 | Charlotte Chiffon              | —       | [fiche](https://www.tcgplayer.com/product/501690) |
| OP03-111 | Charlotte Praline              | —       | [fiche](https://www.tcgplayer.com/product/501691) |
| OP03-116 | Shirahoshi                     | —       | [fiche](https://www.tcgplayer.com/product/501724) |
| OP03-117 | Napoleon                       | —       | [fiche](https://www.tcgplayer.com/product/501725) |
| OP03-120 | Tropical Torment               | —       | [fiche](https://www.tcgplayer.com/product/501692) |

</details>

<details><summary><strong>OP10: Royal Blood Release Event Cards</strong> (72)</summary>

| Numéro   | Carte                                                           | Version    | TCGplayer                                         |
| -------- | --------------------------------------------------------------- | ---------- | ------------------------------------------------- |
| OP10-006 | Caesar Clown                                                    | —          | [fiche](https://www.tcgplayer.com/product/620742) |
| OP10-007 | Ceaser Soldier                                                  | —          | [fiche](https://www.tcgplayer.com/product/620743) |
| OP10-008 | Scotch                                                          | —          | [fiche](https://www.tcgplayer.com/product/620741) |
| OP10-010 | Chadros.Higelyges                                               | Brownbeard | [fiche](https://www.tcgplayer.com/product/620744) |
| OP10-012 | Dragon Number Thirteen                                          | —          | [fiche](https://www.tcgplayer.com/product/620745) |
| OP10-013 | Nami                                                            | —          | [fiche](https://www.tcgplayer.com/product/620746) |
| OP10-014 | Franky                                                          | —          | [fiche](https://www.tcgplayer.com/product/620747) |
| OP10-015 | Mocha                                                           | —          | [fiche](https://www.tcgplayer.com/product/620748) |
| OP10-017 | Rock                                                            | —          | [fiche](https://www.tcgplayer.com/product/620749) |
| OP10-018 | Ten-Layer Igloo                                                 | —          | [fiche](https://www.tcgplayer.com/product/620750) |
| OP10-020 | Gum-Gum UFO                                                     | —          | [fiche](https://www.tcgplayer.com/product/620751) |
| OP10-021 | Punk Hazard                                                     | —          | [fiche](https://www.tcgplayer.com/product/620752) |
| OP10-023 | Issho                                                           | —          | [fiche](https://www.tcgplayer.com/product/620753) |
| OP10-024 | Edward.Newgate                                                  | —          | [fiche](https://www.tcgplayer.com/product/620754) |
| OP10-026 | Kin'emon                                                        | —          | [fiche](https://www.tcgplayer.com/product/620755) |
| OP10-027 | Kin'emon                                                        | —          | [fiche](https://www.tcgplayer.com/product/620756) |
| OP10-028 | Kouzuki Momonosuke                                              | —          | [fiche](https://www.tcgplayer.com/product/620757) |
| OP10-031 | Sengoku                                                         | —          | [fiche](https://www.tcgplayer.com/product/620758) |
| OP10-033 | Nami                                                            | —          | [fiche](https://www.tcgplayer.com/product/620759) |
| OP10-034 | Franky                                                          | —          | [fiche](https://www.tcgplayer.com/product/620760) |
| OP10-035 | Brook                                                           | —          | [fiche](https://www.tcgplayer.com/product/620761) |
| OP10-038 | Roronoa Zoro                                                    | —          | [fiche](https://www.tcgplayer.com/product/620763) |
| OP10-039 | Gum-Gum Dragon Fire Pistol Twister Star                         | —          | [fiche](https://www.tcgplayer.com/product/620764) |
| OP10-040 | The Weak Do Not Have the Right to Choose How They Die           | —          | [fiche](https://www.tcgplayer.com/product/620765) |
| OP10-043 | Moocy                                                           | —          | [fiche](https://www.tcgplayer.com/product/620766) |
| OP10-044 | Cub                                                             | —          | [fiche](https://www.tcgplayer.com/product/620767) |
| OP10-047 | Koala                                                           | —          | [fiche](https://www.tcgplayer.com/product/620768) |
| OP10-048 | Sai                                                             | —          | [fiche](https://www.tcgplayer.com/product/620769) |
| OP10-050 | Hajrudin                                                        | —          | [fiche](https://www.tcgplayer.com/product/620770) |
| OP10-051 | Hack                                                            | —          | [fiche](https://www.tcgplayer.com/product/620771) |
| OP10-052 | Bartolomeo                                                      | —          | [fiche](https://www.tcgplayer.com/product/620772) |
| OP10-053 | Bian                                                            | —          | [fiche](https://www.tcgplayer.com/product/620773) |
| OP10-054 | Blue Gilly                                                      | —          | [fiche](https://www.tcgplayer.com/product/620774) |
| OP10-056 | Mansherry                                                       | —          | [fiche](https://www.tcgplayer.com/product/620775) |
| OP10-060 | Barrier-Barrier Pistol                                          | —          | [fiche](https://www.tcgplayer.com/product/620776) |
| OP10-061 | Special Long-Range Attack!! Bagworm                             | —          | [fiche](https://www.tcgplayer.com/product/620777) |
| OP10-064 | Clone Soldier                                                   | —          | [fiche](https://www.tcgplayer.com/product/620778) |
| OP10-066 | Giolla                                                          | —          | [fiche](https://www.tcgplayer.com/product/620779) |
| OP10-068 | Diamante                                                        | —          | [fiche](https://www.tcgplayer.com/product/620780) |
| OP10-069 | Fighting Fish                                                   | —          | [fiche](https://www.tcgplayer.com/product/620781) |
| OP10-070 | Trebol                                                          | —          | [fiche](https://www.tcgplayer.com/product/620782) |
| OP10-073 | Buffalo                                                         | —          | [fiche](https://www.tcgplayer.com/product/620783) |
| OP10-074 | Pica                                                            | —          | [fiche](https://www.tcgplayer.com/product/620784) |
| OP10-075 | Foxy                                                            | —          | [fiche](https://www.tcgplayer.com/product/620785) |
| OP10-076 | Baby 5                                                          | —          | [fiche](https://www.tcgplayer.com/product/620786) |
| OP10-077 | Bellamy                                                         | —          | [fiche](https://www.tcgplayer.com/product/620787) |
| OP10-079 | God Thread                                                      | —          | [fiche](https://www.tcgplayer.com/product/620788) |
| OP10-080 | Little Black Bears                                              | —          | [fiche](https://www.tcgplayer.com/product/620789) |
| OP10-081 | Usopp                                                           | —          | [fiche](https://www.tcgplayer.com/product/620790) |
| OP10-083 | Kouzuki Momonosuke                                              | —          | [fiche](https://www.tcgplayer.com/product/620791) |
| OP10-084 | Sanjuan.Wolf                                                    | —          | [fiche](https://www.tcgplayer.com/product/620792) |
| OP10-085 | Jesus Burgess                                                   | —          | [fiche](https://www.tcgplayer.com/product/620793) |
| OP10-087 | Tony Tony.Chopper                                               | —          | [fiche](https://www.tcgplayer.com/product/620794) |
| OP10-088 | Nami                                                            | —          | [fiche](https://www.tcgplayer.com/product/620795) |
| OP10-089 | Nico Robin                                                      | —          | [fiche](https://www.tcgplayer.com/product/620796) |
| OP10-091 | Brook                                                           | —          | [fiche](https://www.tcgplayer.com/product/620797) |
| OP10-092 | Perona                                                          | —          | [fiche](https://www.tcgplayer.com/product/620798) |
| OP10-093 | Saint Homing                                                    | —          | [fiche](https://www.tcgplayer.com/product/620799) |
| OP10-094 | Ryuma                                                           | —          | [fiche](https://www.tcgplayer.com/product/620800) |
| OP10-096 | There's No Longer Any Need for the Seven Warlords of the Sea!!! | —          | [fiche](https://www.tcgplayer.com/product/620801) |
| OP10-097 | Gum-Gum Rhino Schneider                                         | —          | [fiche](https://www.tcgplayer.com/product/620802) |
| OP10-100 | Inazuma                                                         | —          | [fiche](https://www.tcgplayer.com/product/620803) |
| OP10-102 | Emporio.Ivankov                                                 | —          | [fiche](https://www.tcgplayer.com/product/620805) |
| OP10-104 | Caribou                                                         | —          | [fiche](https://www.tcgplayer.com/product/620806) |
| OP10-105 | Cavendish                                                       | —          | [fiche](https://www.tcgplayer.com/product/620807) |
| OP10-106 | Killer                                                          | —          | [fiche](https://www.tcgplayer.com/product/620808) |
| OP10-107 | Jewelry Bonney                                                  | —          | [fiche](https://www.tcgplayer.com/product/620809) |
| OP10-108 | Scratchmen Apoo                                                 | —          | [fiche](https://www.tcgplayer.com/product/620810) |
| OP10-110 | Heat & Wire                                                     | —          | [fiche](https://www.tcgplayer.com/product/620811) |
| OP10-113 | Roronoa Zoro                                                    | —          | [fiche](https://www.tcgplayer.com/product/620812) |
| OP10-115 | Let's Meet Again in the New World                               | —          | [fiche](https://www.tcgplayer.com/product/620814) |
| OP10-117 | ROOM                                                            | —          | [fiche](https://www.tcgplayer.com/product/620815) |

</details>

<details><summary><strong>OP13: Carrying On His Will Release Event Cards (3rd Anniversary Tournament)</strong> (72)</summary>

| Numéro   | Carte                                                                              | Version                                    | TCGplayer                                         |
| -------- | ---------------------------------------------------------------------------------- | ------------------------------------------ | ------------------------------------------------- |
| OP07-053 | Portgas.D.Ace                                                                      | 3rd Anniversary Tournament 3 Brothers Pack | [fiche](https://www.tcgplayer.com/product/661881) |
| OP13-006 | Woop Slap                                                                          | —                                          | [fiche](https://www.tcgplayer.com/product/661372) |
| OP13-009 | Curly.Dadan                                                                        | —                                          | [fiche](https://www.tcgplayer.com/product/661374) |
| OP13-010 | Lord of the Coast                                                                  | —                                          | [fiche](https://www.tcgplayer.com/product/661375) |
| OP13-011 | Nefeltari Cobra                                                                    | —                                          | [fiche](https://www.tcgplayer.com/product/661418) |
| OP13-013 | Higuma                                                                             | —                                          | [fiche](https://www.tcgplayer.com/product/661376) |
| OP13-014 | Portgas.D.Rouge                                                                    | —                                          | [fiche](https://www.tcgplayer.com/product/661377) |
| OP13-015 | Makino                                                                             | —                                          | [fiche](https://www.tcgplayer.com/product/661419) |
| OP13-018 | Wapol                                                                              | —                                          | [fiche](https://www.tcgplayer.com/product/661420) |
| OP13-020 | Meteor Fist                                                                        | —                                          | [fiche](https://www.tcgplayer.com/product/661421) |
| OP13-022 | Windmill Village                                                                   | —                                          | [fiche](https://www.tcgplayer.com/product/661379) |
| OP13-024 | Gordon                                                                             | —                                          | [fiche](https://www.tcgplayer.com/product/661380) |
| OP13-025 | Koby                                                                               | —                                          | [fiche](https://www.tcgplayer.com/product/661381) |
| OP13-026 | Sunny-Kun                                                                          | —                                          | [fiche](https://www.tcgplayer.com/product/661382) |
| OP13-029 | Jinbe                                                                              | —                                          | [fiche](https://www.tcgplayer.com/product/661422) |
| OP13-030 | Tony Tony.Chopper                                                                  | —                                          | [fiche](https://www.tcgplayer.com/product/661423) |
| OP13-032 | Nico Robin                                                                         | —                                          | [fiche](https://www.tcgplayer.com/product/661424) |
| OP13-033 | Franky                                                                             | —                                          | [fiche](https://www.tcgplayer.com/product/661383) |
| OP13-034 | Brook                                                                              | —                                          | [fiche](https://www.tcgplayer.com/product/661384) |
| OP13-035 | Bepo                                                                               | —                                          | [fiche](https://www.tcgplayer.com/product/661385) |
| OP13-036 | Helmeppo                                                                           | —                                          | [fiche](https://www.tcgplayer.com/product/661425) |
| OP13-038 | Gum-Gum Elephant Gun                                                               | —                                          | [fiche](https://www.tcgplayer.com/product/661426) |
| OP13-039 | Gum-Gum Snake Shot                                                                 | —                                          | [fiche](https://www.tcgplayer.com/product/661386) |
| OP13-041 | Izo                                                                                | —                                          | [fiche](https://www.tcgplayer.com/product/661427) |
| OP13-044 | Curiel                                                                             | —                                          | [fiche](https://www.tcgplayer.com/product/661387) |
| OP13-045 | Haruta                                                                             | —                                          | [fiche](https://www.tcgplayer.com/product/661388) |
| OP13-047 | Fossa                                                                              | —                                          | [fiche](https://www.tcgplayer.com/product/661389) |
| OP13-048 | Blamenco                                                                           | —                                          | [fiche](https://www.tcgplayer.com/product/661428) |
| OP13-049 | Blenheim                                                                           | —                                          | [fiche](https://www.tcgplayer.com/product/661429) |
| OP13-050 | Boa Sandersonia                                                                    | —                                          | [fiche](https://www.tcgplayer.com/product/661390) |
| OP13-052 | Boa Marigold                                                                       | —                                          | [fiche](https://www.tcgplayer.com/product/661430) |
| OP13-053 | Marshall.D.Teach                                                                   | —                                          | [fiche](https://www.tcgplayer.com/product/661391) |
| OP13-055 | Rakuyo                                                                             | —                                          | [fiche](https://www.tcgplayer.com/product/661392) |
| OP13-056 | LittleOars Jr.                                                                     | —                                          | [fiche](https://www.tcgplayer.com/product/661393) |
| OP13-058 | Phoenix Pyreapple                                                                  | —                                          | [fiche](https://www.tcgplayer.com/product/661431) |
| OP13-059 | Brilliant Punk                                                                     | —                                          | [fiche](https://www.tcgplayer.com/product/661394) |
| OP13-060 | Amatsuki Toki                                                                      | —                                          | [fiche](https://www.tcgplayer.com/product/661395) |
| OP13-061 | Inuarashi                                                                          | —                                          | [fiche](https://www.tcgplayer.com/product/661396) |
| OP13-062 | Crocus                                                                             | —                                          | [fiche](https://www.tcgplayer.com/product/661432) |
| OP13-063 | Kouzuki Oden                                                                       | —                                          | [fiche](https://www.tcgplayer.com/product/661433) |
| OP13-068 | Douglas Bullet                                                                     | —                                          | [fiche](https://www.tcgplayer.com/product/661397) |
| OP13-069 | Tom                                                                                | —                                          | [fiche](https://www.tcgplayer.com/product/661398) |
| OP13-070 | Napoleon                                                                           | —                                          | [fiche](https://www.tcgplayer.com/product/661399) |
| OP13-071 | Nekomamushi                                                                        | —                                          | [fiche](https://www.tcgplayer.com/product/661434) |
| OP13-073 | Prometheus                                                                         | —                                          | [fiche](https://www.tcgplayer.com/product/661435) |
| OP13-074 | Hera                                                                               | —                                          | [fiche](https://www.tcgplayer.com/product/661400) |
| OP13-075 | Guess We'll Have Another Scrap. You Can Only Risk Death While You're Still Alive!! | —                                          | [fiche](https://www.tcgplayer.com/product/661436) |
| OP13-077 | Go All the Way to the Top!!                                                        | —                                          | [fiche](https://www.tcgplayer.com/product/661401) |
| OP13-078 | Oro Jackson                                                                        | —                                          | [fiche](https://www.tcgplayer.com/product/661402) |
| OP13-085 | Saint Jalmac                                                                       | —                                          | [fiche](https://www.tcgplayer.com/product/661404) |
| OP13-086 | Saint Shalria                                                                      | —                                          | [fiche](https://www.tcgplayer.com/product/661437) |
| OP13-087 | Saint Charlos                                                                      | —                                          | [fiche](https://www.tcgplayer.com/product/661438) |
| OP13-088 | Terry Gilteo                                                                       | —                                          | [fiche](https://www.tcgplayer.com/product/661439) |
| OP13-090 | Hack                                                                               | —                                          | [fiche](https://www.tcgplayer.com/product/661440) |
| OP13-092 | Saint Mjosgard                                                                     | —                                          | [fiche](https://www.tcgplayer.com/product/661405) |
| OP13-093 | Morgans                                                                            | —                                          | [fiche](https://www.tcgplayer.com/product/661406) |
| OP13-094 | York                                                                               | —                                          | [fiche](https://www.tcgplayer.com/product/661407) |
| OP13-095 | Saint Rosward                                                                      | —                                          | [fiche](https://www.tcgplayer.com/product/661408) |
| OP13-097 | The World's Equilibrium Cannot Be Maintained Forever                               | —                                          | [fiche](https://www.tcgplayer.com/product/661409) |
| OP13-098 | Never Existed... in the First Place...                                             | —                                          | [fiche](https://www.tcgplayer.com/product/661441) |
| OP13-099 | The Empty Throne                                                                   | —                                          | [fiche](https://www.tcgplayer.com/product/661410) |
| OP13-101 | Atlas                                                                              | —                                          | [fiche](https://www.tcgplayer.com/product/661442) |
| OP13-102 | Edison                                                                             | —                                          | [fiche](https://www.tcgplayer.com/product/661443) |
| OP13-103 | Gyogyo                                                                             | —                                          | [fiche](https://www.tcgplayer.com/product/661411) |
| OP13-105 | Kouzuki Momonosuke                                                                 | —                                          | [fiche](https://www.tcgplayer.com/product/661412) |
| OP13-106 | Conney                                                                             | —                                          | [fiche](https://www.tcgplayer.com/product/661413) |
| OP13-107 | Shaka                                                                              | —                                          | [fiche](https://www.tcgplayer.com/product/661414) |
| OP13-109 | Jewelry Bonney                                                                     | —                                          | [fiche](https://www.tcgplayer.com/product/661444) |
| OP13-111 | Pythagoras                                                                         | —                                          | [fiche](https://www.tcgplayer.com/product/661445) |
| OP13-112 | Vegapunk                                                                           | —                                          | [fiche](https://www.tcgplayer.com/product/661415) |
| OP13-115 | Paper Art Afterimage                                                               | —                                          | [fiche](https://www.tcgplayer.com/product/661416) |
| ST01-012 | Monkey.D.Luffy                                                                     | 3rd Anniversary Tournament 3 Brothers Pack | [fiche](https://www.tcgplayer.com/product/661882) |

</details>

<details><summary><strong>OP11: A Fist of Divine Speed Release Event Cards</strong> (71)</summary>

| Numéro   | Carte                                       | Version | TCGplayer                                         |
| -------- | ------------------------------------------- | ------- | ------------------------------------------------- |
| OP11-002 | Ain                                         | —       | [fiche](https://www.tcgplayer.com/product/634447) |
| OP11-003 | Usopp                                       | —       | [fiche](https://www.tcgplayer.com/product/634448) |
| OP11-005 | Smoker                                      | —       | [fiche](https://www.tcgplayer.com/product/634449) |
| OP11-006 | Zephyr                                      | —       | [fiche](https://www.tcgplayer.com/product/634450) |
| OP11-007 | Tashigi                                     | —       | [fiche](https://www.tcgplayer.com/product/634451) |
| OP11-011 | Bins                                        | —       | [fiche](https://www.tcgplayer.com/product/634453) |
| OP11-012 | Franky                                      | —       | [fiche](https://www.tcgplayer.com/product/634454) |
| OP11-015 | Mocha                                       | —       | [fiche](https://www.tcgplayer.com/product/634455) |
| OP11-016 | Roronoa Zoro                                | —       | [fiche](https://www.tcgplayer.com/product/634456) |
| OP11-017 | X.Drake                                     | —       | [fiche](https://www.tcgplayer.com/product/634457) |
| OP11-019 | Glorp Web!!                                 | —       | [fiche](https://www.tcgplayer.com/product/634458) |
| OP11-020 | X Calibur                                   | —       | [fiche](https://www.tcgplayer.com/product/634459) |
| OP11-024 | Aladine                                     | —       | [fiche](https://www.tcgplayer.com/product/634460) |
| OP11-025 | Ishilly                                     | —       | [fiche](https://www.tcgplayer.com/product/634461) |
| OP11-026 | Scaled Neptunian                            | —       | [fiche](https://www.tcgplayer.com/product/634462) |
| OP11-027 | Bulge-Eyed Neptunian                        | —       | [fiche](https://www.tcgplayer.com/product/634463) |
| OP11-029 | Charlotte Praline                           | —       | [fiche](https://www.tcgplayer.com/product/634464) |
| OP11-032 | Surume                                      | —       | [fiche](https://www.tcgplayer.com/product/634465) |
| OP11-033 | Bird Neptunian                              | —       | [fiche](https://www.tcgplayer.com/product/634466) |
| OP11-034 | Hatchan                                     | —       | [fiche](https://www.tcgplayer.com/product/634467) |
| OP11-035 | Fisher Tiger                                | —       | [fiche](https://www.tcgplayer.com/product/634468) |
| OP11-036 | Spotted Neptunian                           | —       | [fiche](https://www.tcgplayer.com/product/634469) |
| OP11-037 | Ancient Weapon Poseidon                     | —       | [fiche](https://www.tcgplayer.com/product/634470) |
| OP11-039 | Vagabond Drill                              | —       | [fiche](https://www.tcgplayer.com/product/634471) |
| OP11-042 | Vito                                        | —       | [fiche](https://www.tcgplayer.com/product/634472) |
| OP11-043 | Vinsmoke Ichiji                             | —       | [fiche](https://www.tcgplayer.com/product/634473) |
| OP11-044 | Vinsmoke Judge                              | —       | [fiche](https://www.tcgplayer.com/product/634474) |
| OP11-045 | Vinsmoke Niji                               | —       | [fiche](https://www.tcgplayer.com/product/634475) |
| OP11-046 | Vinsmoke Yonji                              | —       | [fiche](https://www.tcgplayer.com/product/634476) |
| OP11-050 | Gotti                                       | —       | [fiche](https://www.tcgplayer.com/product/634477) |
| OP11-052 | Charlotte Lola                              | —       | [fiche](https://www.tcgplayer.com/product/634478) |
| OP11-053 | Tony Tony.Chopper                           | —       | [fiche](https://www.tcgplayer.com/product/634479) |
| OP11-055 | Bartolomeo                                  | —       | [fiche](https://www.tcgplayer.com/product/634480) |
| OP11-057 | Pedro                                       | —       | [fiche](https://www.tcgplayer.com/product/634481) |
| OP11-058 | Monkey.D.Luffy                              | —       | [fiche](https://www.tcgplayer.com/product/634482) |
| OP11-059 | Gum-Gum King Cobra                          | —       | [fiche](https://www.tcgplayer.com/product/634483) |
| OP11-061 | Gum-Gum Jet Culverin                        | —       | [fiche](https://www.tcgplayer.com/product/634484) |
| OP11-063 | Little Sadi                                 | —       | [fiche](https://www.tcgplayer.com/product/634485) |
| OP11-064 | Saldeath                                    | —       | [fiche](https://www.tcgplayer.com/product/634486) |
| OP11-068 | Charlotte Daifuku                           | —       | [fiche](https://www.tcgplayer.com/product/634488) |
| OP11-072 | Charlotte Mont-d'or                         | —       | [fiche](https://www.tcgplayer.com/product/634489) |
| OP11-074 | Streusen                                    | —       | [fiche](https://www.tcgplayer.com/product/634490) |
| OP11-075 | Jaguar.D.Saul                               | —       | [fiche](https://www.tcgplayer.com/product/634491) |
| OP11-076 | Hannyabal                                   | —       | [fiche](https://www.tcgplayer.com/product/634492) |
| OP11-077 | Randolph                                    | —       | [fiche](https://www.tcgplayer.com/product/634493) |
| OP11-078 | Decuplets                                   | —       | [fiche](https://www.tcgplayer.com/product/634494) |
| OP11-085 | Kurozumi Orochi                             | —       | [fiche](https://www.tcgplayer.com/product/634497) |
| OP11-086 | Coribou                                     | —       | [fiche](https://www.tcgplayer.com/product/634498) |
| OP11-087 | Miss Sarahebi                               | —       | [fiche](https://www.tcgplayer.com/product/634499) |
| OP11-088 | Shu                                         | —       | [fiche](https://www.tcgplayer.com/product/634500) |
| OP11-089 | Black Maria                                 | —       | [fiche](https://www.tcgplayer.com/product/634501) |
| OP11-090 | Briscola                                    | —       | [fiche](https://www.tcgplayer.com/product/634502) |
| OP11-091 | Berry Good                                  | —       | [fiche](https://www.tcgplayer.com/product/634503) |
| OP11-093 | Bogard                                      | —       | [fiche](https://www.tcgplayer.com/product/634504) |
| OP11-094 | Morgan                                      | —       | [fiche](https://www.tcgplayer.com/product/634505) |
| OP11-096 | Ripper                                      | —       | [fiche](https://www.tcgplayer.com/product/634506) |
| OP11-097 | After All These Years I'm Losing My Edge!!! | —       | [fiche](https://www.tcgplayer.com/product/634507) |
| OP11-098 | Blue Hole                                   | —       | [fiche](https://www.tcgplayer.com/product/634508) |
| OP11-100 | Otohime                                     | —       | [fiche](https://www.tcgplayer.com/product/634509) |
| OP11-102 | Camie                                       | —       | [fiche](https://www.tcgplayer.com/product/634510) |
| OP11-103 | Long-Jaw Neptunian                          | —       | [fiche](https://www.tcgplayer.com/product/634511) |
| OP11-105 | Charlotte Chiffon                           | —       | [fiche](https://www.tcgplayer.com/product/634512) |
| OP11-107 | Topknot Neptunian                           | —       | [fiche](https://www.tcgplayer.com/product/634513) |
| OP11-109 | Pappag                                      | —       | [fiche](https://www.tcgplayer.com/product/634514) |
| OP11-110 | Fukaboshi                                   | —       | [fiche](https://www.tcgplayer.com/product/634515) |
| OP11-111 | Mamboshi                                    | —       | [fiche](https://www.tcgplayer.com/product/634516) |
| OP11-112 | Megalo                                      | —       | [fiche](https://www.tcgplayer.com/product/634517) |
| OP11-113 | Ryuboshi                                    | —       | [fiche](https://www.tcgplayer.com/product/634519) |
| OP11-115 | You're Just Not My Type!                    | —       | [fiche](https://www.tcgplayer.com/product/634520) |
| OP11-116 | Merman Combat Ultramarine                   | —       | [fiche](https://www.tcgplayer.com/product/634521) |
| OP11-117 | Fish-Man Island                             | —       | [fiche](https://www.tcgplayer.com/product/634522) |

</details>

<details><summary><strong>OP02: Paramount War Release Event Cards</strong> (67)</summary>

| Numéro   | Carte                       | Version   | TCGplayer                                         |
| -------- | --------------------------- | --------- | ------------------------------------------------- |
| OP02-003 | Atmos                       | —         | [fiche](https://www.tcgplayer.com/product/486633) |
| OP02-005 | Curly.Dadan                 | —         | [fiche](https://www.tcgplayer.com/product/486716) |
| OP02-006 | Kingdew                     | —         | [fiche](https://www.tcgplayer.com/product/486654) |
| OP02-007 | Thatch                      | —         | [fiche](https://www.tcgplayer.com/product/486690) |
| OP02-009 | Squard                      | —         | [fiche](https://www.tcgplayer.com/product/486758) |
| OP02-010 | Dogura                      | —         | [fiche](https://www.tcgplayer.com/product/486641) |
| OP02-012 | Blenheim                    | —         | [fiche](https://www.tcgplayer.com/product/486634) |
| OP02-014 | Whitey Bay                  | —         | [fiche](https://www.tcgplayer.com/product/486767) |
| OP02-015 | Makino                      | —         | [fiche](https://www.tcgplayer.com/product/486739) |
| OP02-016 | Magura                      | —         | [fiche](https://www.tcgplayer.com/product/486661) |
| OP02-019 | Rakuyo                      | —         | [fiche](https://www.tcgplayer.com/product/486753) |
| OP02-020 | LittleOars Jr.              | —         | [fiche](https://www.tcgplayer.com/product/486660) |
| OP02-022 | Whitebeard Pirates          | —         | [fiche](https://www.tcgplayer.com/product/486765) |
| OP02-024 | Moby Dick                   | —         | [fiche](https://www.tcgplayer.com/product/486663) |
| OP02-027 | Inuarashi                   | —         | [fiche](https://www.tcgplayer.com/product/486733) |
| OP02-031 | Kouzuki Toki                | —         | [fiche](https://www.tcgplayer.com/product/486737) |
| OP02-032 | Shishilian                  | —         | [fiche](https://www.tcgplayer.com/product/486757) |
| OP02-034 | Tony Tony.Chopper           | —         | [fiche](https://www.tcgplayer.com/product/486760) |
| OP02-035 | Trafalgar Law               | —         | [fiche](https://www.tcgplayer.com/product/486694) |
| OP02-038 | Nekomamushi                 | —         | [fiche](https://www.tcgplayer.com/product/486665) |
| OP02-044 | Wanda                       | —         | [fiche](https://www.tcgplayer.com/product/486700) |
| OP02-046 | Diable Jambe Venaison Shoot | —         | [fiche](https://www.tcgplayer.com/product/486721) |
| OP02-048 | Land of Wano                | —         | [fiche](https://www.tcgplayer.com/product/486658) |
| OP02-052 | Cabaji                      | —         | [fiche](https://www.tcgplayer.com/product/486636) |
| OP02-053 | Crocodile                   | —         | [fiche](https://www.tcgplayer.com/product/486637) |
| OP02-054 | Gecko Moria                 | —         | [fiche](https://www.tcgplayer.com/product/486647) |
| OP02-055 | Dracule Mihawk              | —         | [fiche](https://www.tcgplayer.com/product/486644) |
| OP02-056 | Donquixote Doflamingo       | —         | [fiche](https://www.tcgplayer.com/product/486723) |
| OP02-057 | Bartholomew Kuma            | —         | [fiche](https://www.tcgplayer.com/product/486708) |
| OP02-059 | Boa Hancock                 | —         | [fiche](https://www.tcgplayer.com/product/486712) |
| OP02-060 | Mohji                       | —         | [fiche](https://www.tcgplayer.com/product/486664) |
| OP02-061 | Morley                      | —         | [fiche](https://www.tcgplayer.com/product/486745) |
| OP02-063 | Mr.1                        | Daz.Bonez | [fiche](https://www.tcgplayer.com/product/486747) |
| OP02-066 | Impel Down All Stars        | —         | [fiche](https://www.tcgplayer.com/product/486649) |
| OP02-067 | Arabesque Brick Fist        | —         | [fiche](https://www.tcgplayer.com/product/486706) |
| OP02-069 | DEATH WINK                  | —         | [fiche](https://www.tcgplayer.com/product/486638) |
| OP02-070 | New Kama Land               | —         | [fiche](https://www.tcgplayer.com/product/486666) |
| OP02-074 | Saldeath                    | —         | [fiche](https://www.tcgplayer.com/product/486672) |
| OP02-077 | Solitaire                   | —         | [fiche](https://www.tcgplayer.com/product/486683) |
| OP02-078 | Daifugo                     | —         | [fiche](https://www.tcgplayer.com/product/486718) |
| OP02-079 | Douglas Bullet              | —         | [fiche](https://www.tcgplayer.com/product/486725) |
| OP02-080 | Dobon                       | —         | [fiche](https://www.tcgplayer.com/product/486640) |
| OP02-081 | Domino                      | —         | [fiche](https://www.tcgplayer.com/product/486642) |
| OP02-082 | Byrnndi World               | —         | [fiche](https://www.tcgplayer.com/product/486714) |
| OP02-084 | Blugori                     | —         | [fiche](https://www.tcgplayer.com/product/486635) |
| OP02-086 | Minokoala                   | —         | [fiche](https://www.tcgplayer.com/product/486741) |
| OP02-087 | Minotaur                    | —         | [fiche](https://www.tcgplayer.com/product/486743) |
| OP02-088 | Sphinx                      | —         | [fiche](https://www.tcgplayer.com/product/486685) |
| OP02-090 | Hydra                       | —         | [fiche](https://www.tcgplayer.com/product/486729) |
| OP02-091 | Venom Road                  | —         | [fiche](https://www.tcgplayer.com/product/486699) |
| OP02-092 | Impel Down                  | —         | [fiche](https://www.tcgplayer.com/product/486648) |
| OP02-094 | Isuka                       | —         | [fiche](https://www.tcgplayer.com/product/486735) |
| OP02-095 | Onigumo                     | —         | [fiche](https://www.tcgplayer.com/product/486752) |
| OP02-097 | Komille                     | —         | [fiche](https://www.tcgplayer.com/product/486656) |
| OP02-100 | Jango                       | —         | [fiche](https://www.tcgplayer.com/product/486651) |
| OP02-101 | Strawberry                  | —         | [fiche](https://www.tcgplayer.com/product/486686) |
| OP02-104 | Sentomaru                   | —         | [fiche](https://www.tcgplayer.com/product/486675) |
| OP02-105 | Tashigi                     | —         | [fiche](https://www.tcgplayer.com/product/486688) |
| OP02-106 | Tsuru                       | —         | [fiche](https://www.tcgplayer.com/product/486763) |
| OP02-107 | Doberman                    | —         | [fiche](https://www.tcgplayer.com/product/486639) |
| OP02-108 | Donquixote Rosinante        | —         | [fiche](https://www.tcgplayer.com/product/486643) |
| OP02-109 | Jaguar.D.Saul               | —         | [fiche](https://www.tcgplayer.com/product/486650) |
| OP02-111 | Fullbody                    | —         | [fiche](https://www.tcgplayer.com/product/486646) |
| OP02-112 | Bell-mere                   | —         | [fiche](https://www.tcgplayer.com/product/486710) |
| OP02-113 | Helmeppo                    | —         | [fiche](https://www.tcgplayer.com/product/486727) |
| OP02-116 | Yamakaji                    | —         | [fiche](https://www.tcgplayer.com/product/486701) |
| OP02-118 | Yasakani Sacred Jewel       | —         | [fiche](https://www.tcgplayer.com/product/486702) |

</details>

<details><summary><strong>OP12: Legacy of the Master Release Event Cards</strong> (66)</summary>

| Numéro   | Carte                                                            | Version | TCGplayer                                         |
| -------- | ---------------------------------------------------------------- | ------- | ------------------------------------------------- |
| OP12-002 | Edward.Newgate                                                   | —       | [fiche](https://www.tcgplayer.com/product/649296) |
| OP12-003 | Crocus                                                           | —       | [fiche](https://www.tcgplayer.com/product/649297) |
| OP12-004 | Kouzuki Oden                                                     | —       | [fiche](https://www.tcgplayer.com/product/649298) |
| OP12-005 | Shiki                                                            | —       | [fiche](https://www.tcgplayer.com/product/649294) |
| OP12-007 | Shanks                                                           | —       | [fiche](https://www.tcgplayer.com/product/649293) |
| OP12-010 | Douglas Bullet                                                   | —       | [fiche](https://www.tcgplayer.com/product/649299) |
| OP12-011 | Duval                                                            | —       | [fiche](https://www.tcgplayer.com/product/649292) |
| OP12-012 | Buggy                                                            | —       | [fiche](https://www.tcgplayer.com/product/649291) |
| OP12-013 | Hatchan                                                          | —       | [fiche](https://www.tcgplayer.com/product/649290) |
| OP12-016 | To Never Doubt--That Is Power!                                   | —       | [fiche](https://www.tcgplayer.com/product/649289) |
| OP12-017 | Color of Observation Haki                                        | —       | [fiche](https://www.tcgplayer.com/product/649300) |
| OP12-019 | Color of Arms Haki                                               | —       | [fiche](https://www.tcgplayer.com/product/649288) |
| OP12-021 | Ipponmatsu                                                       | —       | [fiche](https://www.tcgplayer.com/product/649287) |
| OP12-022 | Inuarashi                                                        | —       | [fiche](https://www.tcgplayer.com/product/649286) |
| OP12-023 | Kawamatsu                                                        | —       | [fiche](https://www.tcgplayer.com/product/649301) |
| OP12-024 | Gyukimaru                                                        | —       | [fiche](https://www.tcgplayer.com/product/649285) |
| OP12-025 | Kin'emon                                                         | —       | [fiche](https://www.tcgplayer.com/product/649284) |
| OP12-027 | Koushirou                                                        | —       | [fiche](https://www.tcgplayer.com/product/649304) |
| OP12-029 | Shimotsuki Kouzaburou                                            | —       | [fiche](https://www.tcgplayer.com/product/649305) |
| OP12-032 | Nekomamushi                                                      | —       | [fiche](https://www.tcgplayer.com/product/649306) |
| OP12-033 | Helmeppo                                                         | —       | [fiche](https://www.tcgplayer.com/product/649282) |
| OP12-035 | Morgan                                                           | —       | [fiche](https://www.tcgplayer.com/product/649281) |
| OP12-036 | Roronoa Zoro                                                     | —       | [fiche](https://www.tcgplayer.com/product/649280) |
| OP12-038 | Two-Sword Style Rashomon                                         | —       | [fiche](https://www.tcgplayer.com/product/649279) |
| OP12-042 | Alvida                                                           | —       | [fiche](https://www.tcgplayer.com/product/649278) |
| OP12-048 | Donquixote Rosinante                                             | —       | [fiche](https://www.tcgplayer.com/product/649275) |
| OP12-049 | Buggy                                                            | —       | [fiche](https://www.tcgplayer.com/product/649307) |
| OP12-051 | Hina                                                             | —       | [fiche](https://www.tcgplayer.com/product/649309) |
| OP12-054 | Marshall.D.Teach                                                 | —       | [fiche](https://www.tcgplayer.com/product/649273) |
| OP12-055 | Mohji & Cabaji                                                   | —       | [fiche](https://www.tcgplayer.com/product/649310) |
| OP12-058 | I Will Make Whitebeard the King of the Pirates                   | —       | [fiche](https://www.tcgplayer.com/product/649271) |
| OP12-059 | Concasser                                                        | —       | [fiche](https://www.tcgplayer.com/product/649311) |
| OP12-064 | Vergo                                                            | —       | [fiche](https://www.tcgplayer.com/product/649270) |
| OP12-065 | Emporio.Ivankov                                                  | —       | [fiche](https://www.tcgplayer.com/product/649312) |
| OP12-066 | Carne                                                            | —       | [fiche](https://www.tcgplayer.com/product/649269) |
| OP12-067 | Carmen                                                           | —       | [fiche](https://www.tcgplayer.com/product/649268) |
| OP12-068 | Gin                                                              | —       | [fiche](https://www.tcgplayer.com/product/649313) |
| OP12-069 | Crocodile                                                        | —       | [fiche](https://www.tcgplayer.com/product/649267) |
| OP12-072 | Zeff                                                             | —       | [fiche](https://www.tcgplayer.com/product/649314) |
| OP12-074 | Patty                                                            | —       | [fiche](https://www.tcgplayer.com/product/649266) |
| OP12-075 | Ms. All Sunday                                                   | —       | [fiche](https://www.tcgplayer.com/product/649265) |
| OP12-076 | Monet                                                            | —       | [fiche](https://www.tcgplayer.com/product/649315) |
| OP12-077 | The "Extinguishes All Sound Created by Your Influence" Technique | —       | [fiche](https://www.tcgplayer.com/product/649264) |
| OP12-078 | Brochette Blow                                                   | —       | [fiche](https://www.tcgplayer.com/product/649316) |
| OP12-080 | Baratie                                                          | —       | [fiche](https://www.tcgplayer.com/product/649263) |
| OP12-082 | Issho                                                            | —       | [fiche](https://www.tcgplayer.com/product/649262) |
| OP12-083 | Inazuma                                                          | —       | [fiche](https://www.tcgplayer.com/product/649317) |
| OP12-084 | Emporio.Ivankov                                                  | —       | [fiche](https://www.tcgplayer.com/product/649318) |
| OP12-085 | Karasu                                                           | —       | [fiche](https://www.tcgplayer.com/product/649261) |
| OP12-088 | Bastille                                                         | —       | [fiche](https://www.tcgplayer.com/product/649260) |
| OP12-091 | Poker                                                            | —       | [fiche](https://www.tcgplayer.com/product/649258) |
| OP12-092 | Mizerka                                                          | —       | [fiche](https://www.tcgplayer.com/product/649319) |
| OP12-093 | Morley                                                           | —       | [fiche](https://www.tcgplayer.com/product/649320) |
| OP12-095 | Lindbergh                                                        | —       | [fiche](https://www.tcgplayer.com/product/649257) |
| OP12-096 | Ursa Shock                                                       | —       | [fiche](https://www.tcgplayer.com/product/649256) |
| OP12-101 | Jewelry Bonney                                                   | —       | [fiche](https://www.tcgplayer.com/product/649255) |
| OP12-103 | Seto                                                             | —       | [fiche](https://www.tcgplayer.com/product/649322) |
| OP12-104 | Sentomaru                                                        | —       | [fiche](https://www.tcgplayer.com/product/649254) |
| OP12-105 | Trafalgar Lammy                                                  | —       | [fiche](https://www.tcgplayer.com/product/649253) |
| OP12-106 | Trafalgar Law                                                    | —       | [fiche](https://www.tcgplayer.com/product/649323) |
| OP12-109 | Pacifista                                                        | —       | [fiche](https://www.tcgplayer.com/product/649252) |
| OP12-110 | Buffalo                                                          | —       | [fiche](https://www.tcgplayer.com/product/649251) |
| OP12-111 | Baby 5                                                           | —       | [fiche](https://www.tcgplayer.com/product/649250) |
| OP12-114 | Wyper                                                            | —       | [fiche](https://www.tcgplayer.com/product/649325) |
| OP12-115 | I Love You!!                                                     | —       | [fiche](https://www.tcgplayer.com/product/649326) |
| OP12-116 | We'll Ring the Bell Waiting for You!!                            | —       | [fiche](https://www.tcgplayer.com/product/649248) |

</details>

<details><summary><strong>OP06: Wings of the Captain Release Event Cards</strong> (65)</summary>

| Numéro   | Carte                                      | Version | TCGplayer                                         |
| -------- | ------------------------------------------ | ------- | ------------------------------------------------- |
| OP06-002 | Inazuma                                    | —       | [fiche](https://www.tcgplayer.com/product/541676) |
| OP06-004 | Baron Omatsuri                             | —       | [fiche](https://www.tcgplayer.com/product/541677) |
| OP06-005 | Gasparde                                   | —       | [fiche](https://www.tcgplayer.com/product/541678) |
| OP06-006 | Saga                                       | —       | [fiche](https://www.tcgplayer.com/product/541723) |
| OP06-008 | Schneider                                  | —       | [fiche](https://www.tcgplayer.com/product/541679) |
| OP06-012 | Bear.King                                  | —       | [fiche](https://www.tcgplayer.com/product/541724) |
| OP06-014 | Ratchet                                    | —       | [fiche](https://www.tcgplayer.com/product/541680) |
| OP06-015 | Lily Carnation                             | —       | [fiche](https://www.tcgplayer.com/product/541681) |
| OP06-016 | Raise Max                                  | —       | [fiche](https://www.tcgplayer.com/product/541725) |
| OP06-017 | Meteor-Strike of Love                      | —       | [fiche](https://www.tcgplayer.com/product/541682) |
| OP06-019 | Blue Dragon Seal Water Stream              | —       | [fiche](https://www.tcgplayer.com/product/541726) |
| OP06-024 | Ikaros Much                                | —       | [fiche](https://www.tcgplayer.com/product/541727) |
| OP06-026 | Koushirou                                  | —       | [fiche](https://www.tcgplayer.com/product/541683) |
| OP06-027 | Gyro                                       | —       | [fiche](https://www.tcgplayer.com/product/541684) |
| OP06-028 | Zeo                                        | —       | [fiche](https://www.tcgplayer.com/product/541685) |
| OP06-029 | Daruma                                     | —       | [fiche](https://www.tcgplayer.com/product/541728) |
| OP06-030 | Dosun                                      | —       | [fiche](https://www.tcgplayer.com/product/541686) |
| OP06-031 | Hatchan                                    | —       | [fiche](https://www.tcgplayer.com/product/541729) |
| OP06-032 | Hammond                                    | —       | [fiche](https://www.tcgplayer.com/product/541687) |
| OP06-034 | Hyouzou                                    | —       | [fiche](https://www.tcgplayer.com/product/541730) |
| OP06-037 | Wadatsumi                                  | —       | [fiche](https://www.tcgplayer.com/product/541688) |
| OP06-038 | The Billion-fold World Trichiliocosm       | —       | [fiche](https://www.tcgplayer.com/product/541731) |
| OP06-040 | Shark Arrows                               | —       | [fiche](https://www.tcgplayer.com/product/541689) |
| OP06-041 | The Ark Noah                               | —       | [fiche](https://www.tcgplayer.com/product/541690) |
| OP06-044 | Gion                                       | —       | [fiche](https://www.tcgplayer.com/product/541732) |
| OP06-045 | Kuzan                                      | —       | [fiche](https://www.tcgplayer.com/product/541733) |
| OP06-046 | Sakazuki                                   | —       | [fiche](https://www.tcgplayer.com/product/541734) |
| OP06-048 | Zeff                                       | —       | [fiche](https://www.tcgplayer.com/product/541691) |
| OP06-049 | Sengoku                                    | —       | [fiche](https://www.tcgplayer.com/product/541692) |
| OP06-052 | Tokikake                                   | —       | [fiche](https://www.tcgplayer.com/product/541693) |
| OP06-053 | Jaguar.D.Saul                              | —       | [fiche](https://www.tcgplayer.com/product/541694) |
| OP06-054 | Borsalino                                  | —       | [fiche](https://www.tcgplayer.com/product/541735) |
| OP06-055 | Monkey.D.Garp                              | —       | [fiche](https://www.tcgplayer.com/product/541695) |
| OP06-057 | But I Will Never Doubt a Woman's Tears!!!! | —       | [fiche](https://www.tcgplayer.com/product/541696) |
| OP06-059 | White Snake                                | —       | [fiche](https://www.tcgplayer.com/product/541737) |
| OP06-063 | Vinsmoke Sora                              | —       | [fiche](https://www.tcgplayer.com/product/541738) |
| OP06-070 | Eldoraggo                                  | —       | [fiche](https://www.tcgplayer.com/product/541701) |
| OP06-071 | Gild Tesoro                                | —       | [fiche](https://www.tcgplayer.com/product/541739) |
| OP06-072 | Cosette                                    | —       | [fiche](https://www.tcgplayer.com/product/541702) |
| OP06-073 | Shiki                                      | —       | [fiche](https://www.tcgplayer.com/product/541740) |
| OP06-075 | Count Battler                              | —       | [fiche](https://www.tcgplayer.com/product/541703) |
| OP06-076 | Hitokiri Kamazo                            | —       | [fiche](https://www.tcgplayer.com/product/541741) |
| OP06-078 | GERMA 66                                   | —       | [fiche](https://www.tcgplayer.com/product/541742) |
| OP06-082 | Inuppe                                     | —       | [fiche](https://www.tcgplayer.com/product/541705) |
| OP06-083 | Oars                                       | —       | [fiche](https://www.tcgplayer.com/product/541743) |
| OP06-084 | Jigoro of the Wind                         | —       | [fiche](https://www.tcgplayer.com/product/541706) |
| OP06-085 | Kumacy                                     | —       | [fiche](https://www.tcgplayer.com/product/541744) |
| OP06-087 | Cerberus                                   | —       | [fiche](https://www.tcgplayer.com/product/541707) |
| OP06-088 | Sai                                        | —       | [fiche](https://www.tcgplayer.com/product/541745) |
| OP06-089 | Taralan                                    | —       | [fiche](https://www.tcgplayer.com/product/541708) |
| OP06-094 | Lola                                       | —       | [fiche](https://www.tcgplayer.com/product/541709) |
| OP06-095 | Shadows Asgard                             | —       | [fiche](https://www.tcgplayer.com/product/541747) |
| OP06-096 | ...Nothing...at All!!!                     | —       | [fiche](https://www.tcgplayer.com/product/541710) |
| OP06-098 | Thriller Bark                              | —       | [fiche](https://www.tcgplayer.com/product/541711) |
| OP06-099 | Aisa                                       | —       | [fiche](https://www.tcgplayer.com/product/541712) |
| OP06-102 | Kamakiri                                   | —       | [fiche](https://www.tcgplayer.com/product/541713) |
| OP06-103 | Kawamatsu                                  | —       | [fiche](https://www.tcgplayer.com/product/541714) |
| OP06-105 | Genbo                                      | —       | [fiche](https://www.tcgplayer.com/product/541715) |
| OP06-108 | Tenguyama Hitetsu                          | —       | [fiche](https://www.tcgplayer.com/product/541716) |
| OP06-109 | Denjiro                                    | —       | [fiche](https://www.tcgplayer.com/product/541749) |
| OP06-110 | Nekomamushi                                | —       | [fiche](https://www.tcgplayer.com/product/541750) |
| OP06-111 | Braham                                     | —       | [fiche](https://www.tcgplayer.com/product/541717) |
| OP06-112 | Raizo                                      | —       | [fiche](https://www.tcgplayer.com/product/541718) |
| OP06-113 | Raki                                       | —       | [fiche](https://www.tcgplayer.com/product/541719) |
| OP06-117 | The Ark Maxim                              | —       | [fiche](https://www.tcgplayer.com/product/541720) |

</details>

## Super Pre-Release

Versions tamponnées des starter decks ST-01 à ST-04.

<details><summary><strong>ST-02: Starter Deck 2 Worst Generation (Super Pre-Release Edition)</strong> (17)</summary>

| Numéro   | Carte               | Version | TCGplayer                                         |
| -------- | ------------------- | ------- | ------------------------------------------------- |
| ST02-001 | Eustass"Captain"Kid | —       | [fiche](https://www.tcgplayer.com/product/415183) |
| ST02-002 | Vito                | —       | [fiche](https://www.tcgplayer.com/product/416218) |
| ST02-003 | Urouge              | —       | [fiche](https://www.tcgplayer.com/product/417066) |
| ST02-004 | Capone"Gang"Bege    | —       | [fiche](https://www.tcgplayer.com/product/419043) |
| ST02-005 | Killer              | —       | [fiche](https://www.tcgplayer.com/product/418558) |
| ST02-006 | Koby                | —       | [fiche](https://www.tcgplayer.com/product/418354) |
| ST02-007 | Jewelry Bonney      | —       | [fiche](https://www.tcgplayer.com/product/418677) |
| ST02-008 | Scratchmen Apoo     | —       | [fiche](https://www.tcgplayer.com/product/417462) |
| ST02-009 | Trafalgar Law       | —       | [fiche](https://www.tcgplayer.com/product/415805) |
| ST02-010 | Basil Hawkins       | —       | [fiche](https://www.tcgplayer.com/product/419415) |
| ST02-011 | Heat                | —       | [fiche](https://www.tcgplayer.com/product/418831) |
| ST02-012 | Bepo                | —       | [fiche](https://www.tcgplayer.com/product/419257) |
| ST02-013 | Eustass"Captain"Kid | —       | [fiche](https://www.tcgplayer.com/product/415523) |
| ST02-014 | X.Drake             | —       | [fiche](https://www.tcgplayer.com/product/416054) |
| ST02-015 | Scalpel             | —       | [fiche](https://www.tcgplayer.com/product/418012) |
| ST02-016 | Repel               | —       | [fiche](https://www.tcgplayer.com/product/418167) |
| ST02-017 | Straw Sword         | —       | [fiche](https://www.tcgplayer.com/product/417264) |

</details>

<details><summary><strong>ST-01: Starter Deck 1 Straw Hat Crew (Super Pre-Release Edition)</strong> (15)</summary>

| Numéro   | Carte              | Version | TCGplayer                                         |
| -------- | ------------------ | ------- | ------------------------------------------------- |
| ST01-001 | Monkey.D.Luffy     | —       | [fiche](https://www.tcgplayer.com/product/412113) |
| ST01-002 | Usopp              | —       | [fiche](https://www.tcgplayer.com/product/412744) |
| ST01-003 | Karoo              | —       | [fiche](https://www.tcgplayer.com/product/415270) |
| ST01-004 | Sanji              | —       | [fiche](https://www.tcgplayer.com/product/415843) |
| ST01-005 | Jinbe              | —       | [fiche](https://www.tcgplayer.com/product/416474) |
| ST01-007 | Nami               | —       | [fiche](https://www.tcgplayer.com/product/416939) |
| ST01-008 | Nico Robin         | —       | [fiche](https://www.tcgplayer.com/product/417583) |
| ST01-009 | Nefeltari Vivi     | —       | [fiche](https://www.tcgplayer.com/product/418080) |
| ST01-010 | Franky             | —       | [fiche](https://www.tcgplayer.com/product/418482) |
| ST01-011 | Brook              | —       | [fiche](https://www.tcgplayer.com/product/418673) |
| ST01-013 | Roronoa Zoro       | —       | [fiche](https://www.tcgplayer.com/product/419388) |
| ST01-014 | Guard Point        | —       | [fiche](https://www.tcgplayer.com/product/419678) |
| ST01-015 | Gum-Gum Jet Pistol | —       | [fiche](https://www.tcgplayer.com/product/419963) |
| ST01-016 | Diable Jambe       | —       | [fiche](https://www.tcgplayer.com/product/420304) |
| ST01-017 | Thousand Sunny     | —       | [fiche](https://www.tcgplayer.com/product/421107) |

</details>

<details><summary><strong>ST-04: Starter Deck 4 Animal Kingdom Pirates (Super Pre-Release Edition)</strong> (14)</summary>

| Numéro   | Carte                     | Version | TCGplayer                                         |
| -------- | ------------------------- | ------- | ------------------------------------------------- |
| ST04-001 | Kaido                     | —       | [fiche](https://www.tcgplayer.com/product/422935) |
| ST04-002 | Ulti                      | —       | [fiche](https://www.tcgplayer.com/product/423105) |
| ST04-004 | King                      | —       | [fiche](https://www.tcgplayer.com/product/423659) |
| ST04-006 | Sasaki                    | —       | [fiche](https://www.tcgplayer.com/product/424177) |
| ST04-007 | Sheepshead                | —       | [fiche](https://www.tcgplayer.com/product/424674) |
| ST04-008 | Jack                      | —       | [fiche](https://www.tcgplayer.com/product/424960) |
| ST04-009 | Ginrummy                  | —       | [fiche](https://www.tcgplayer.com/product/425175) |
| ST04-010 | Who's.Who                 | —       | [fiche](https://www.tcgplayer.com/product/425374) |
| ST04-011 | Black Maria               | —       | [fiche](https://www.tcgplayer.com/product/425673) |
| ST04-012 | Page One                  | —       | [fiche](https://www.tcgplayer.com/product/425858) |
| ST04-013 | X.Drake                   | —       | [fiche](https://www.tcgplayer.com/product/426012) |
| ST04-014 | Lead Performer "Disaster" | —       | [fiche](https://www.tcgplayer.com/product/426237) |
| ST04-015 | Brachio Bomber            | —       | [fiche](https://www.tcgplayer.com/product/426501) |
| ST04-017 | Onigashima Island         | —       | [fiche](https://www.tcgplayer.com/product/427223) |

</details>

<details><summary><strong>ST-03: Starter Deck 3 The Seven Warlords of The Sea (Super Pre-Release Edition)</strong> (13)</summary>

| Numéro   | Carte                 | Version | TCGplayer                                         |
| -------- | --------------------- | ------- | ------------------------------------------------- |
| ST03-001 | Crocodile             | —       | [fiche](https://www.tcgplayer.com/product/419882) |
| ST03-003 | Crocodile             | —       | [fiche](https://www.tcgplayer.com/product/420103) |
| ST03-004 | Gecko Moria           | —       | [fiche](https://www.tcgplayer.com/product/422032) |
| ST03-006 | Jinbe                 | —       | [fiche](https://www.tcgplayer.com/product/421875) |
| ST03-007 | Sentomaru             | —       | [fiche](https://www.tcgplayer.com/product/420908) |
| ST03-009 | Donquixote Doflamingo | —       | [fiche](https://www.tcgplayer.com/product/420317) |
| ST03-010 | Bartholomew Kuma      | —       | [fiche](https://www.tcgplayer.com/product/422877) |
| ST03-011 | Buggy                 | —       | [fiche](https://www.tcgplayer.com/product/422584) |
| ST03-012 | Pacifista             | —       | [fiche](https://www.tcgplayer.com/product/421246) |
| ST03-014 | Marshall.D.Teach      | —       | [fiche](https://www.tcgplayer.com/product/421466) |
| ST03-015 | Sables                | —       | [fiche](https://www.tcgplayer.com/product/421076) |
| ST03-016 | Thrust Pad Cannon     | —       | [fiche](https://www.tcgplayer.com/product/420715) |
| ST03-017 | Love-Love Mellow      | —       | [fiche](https://www.tcgplayer.com/product/421695) |

</details>

## Decks hors liste

Decks dont les cartes ne sont pas sur la liste officielle anglaise.

<details><summary><strong>LT01: Learn Together Deck Set</strong> (44)</summary>

| Numéro   | Carte                                                   | Version    | TCGplayer                                         |
| -------- | ------------------------------------------------------- | ---------- | ------------------------------------------------- |
| EB01-003 | Kid & Killer                                            | —          | [fiche](https://www.tcgplayer.com/product/659236) |
| EB01-012 | Cavendish                                               | Zoro Deck  | [fiche](https://www.tcgplayer.com/product/656644) |
| EB02-019 | Roronoa Zoro                                            | Zoro Deck  | [fiche](https://www.tcgplayer.com/product/656641) |
| EB02-022 | Usopp                                                   | Nami Deck  | [fiche](https://www.tcgplayer.com/product/656692) |
| OP01-016 | Nami                                                    | Luffy Deck | [fiche](https://www.tcgplayer.com/product/656656) |
| OP06-018 | Gum-Gum King Kong Gatling                               | Luffy Deck | [fiche](https://www.tcgplayer.com/product/656676) |
| OP06-036 | Ryuma                                                   | Zoro Deck  | [fiche](https://www.tcgplayer.com/product/656642) |
| OP06-038 | The Billion-fold World Trichiliocosm                    | Zoro Deck  | [fiche](https://www.tcgplayer.com/product/656650) |
| OP07-015 | Monkey.D.Dragon                                         | —          | [fiche](https://www.tcgplayer.com/product/659235) |
| OP07-044 | Dracule Mihawk                                          | —          | [fiche](https://www.tcgplayer.com/product/664050) |
| OP08-028 | Nekomamushi                                             | —          | [fiche](https://www.tcgplayer.com/product/664053) |
| OP09-005 | Silvers Rayleigh                                        | Luffy Deck | [fiche](https://www.tcgplayer.com/product/656666) |
| OP09-107 | Nico Robin                                              | Nami Deck  | [fiche](https://www.tcgplayer.com/product/656699) |
| OP10-011 | Tony Tony.Chopper                                       | Luffy Deck | [fiche](https://www.tcgplayer.com/product/656660) |
| OP10-013 | Nami                                                    | Luffy Deck | [fiche](https://www.tcgplayer.com/product/656669) |
| OP10-019 | Divine Departure                                        | Luffy Deck | [fiche](https://www.tcgplayer.com/product/656674) |
| OP10-020 | Gum-Gum UFO                                             | —          | [fiche](https://www.tcgplayer.com/product/664052) |
| OP10-030 | Smoker                                                  | Zoro Deck  | [fiche](https://www.tcgplayer.com/product/656645) |
| OP11-016 | Roronoa Zoro                                            | Luffy Deck | [fiche](https://www.tcgplayer.com/product/656671) |
| OP11-048 | Capone"Gang"Bege                                        | Nami Deck  | [fiche](https://www.tcgplayer.com/product/656688) |
| OP11-051 | Sanji                                                   | Nami Deck  | [fiche](https://www.tcgplayer.com/product/656700) |
| OP11-054 | Nami                                                    | —          | [fiche](https://www.tcgplayer.com/product/656695) |
| OP11-056 | Brook                                                   | Nami Deck  | [fiche](https://www.tcgplayer.com/product/656693) |
| OP11-060 | Let's Crash This Wedding!!!                             | Nami Deck  | [fiche](https://www.tcgplayer.com/product/656704) |
| OP11-114 | Gum-Gum Fire-Fist Pistol Red Hawk                       | Nami Deck  | [fiche](https://www.tcgplayer.com/product/656702) |
| OP11-118 | Monkey.D.Luffy                                          | Nami Deck  | [fiche](https://www.tcgplayer.com/product/656701) |
| OP12-025 | Kin'emon                                                | Zoro Deck  | [fiche](https://www.tcgplayer.com/product/656648) |
| OP12-028 | Kouzuki Hiyori                                          | Zoro Deck  | [fiche](https://www.tcgplayer.com/product/656637) |
| OP12-029 | Shimotsuki Kouzaburou                                   | Zoro Deck  | [fiche](https://www.tcgplayer.com/product/656640) |
| OP12-031 | Tashigi                                                 | Zoro Deck  | [fiche](https://www.tcgplayer.com/product/656646) |
| OP12-032 | Nekomamushi                                             | Zoro Deck  | [fiche](https://www.tcgplayer.com/product/656649) |
| OP12-036 | Roronoa Zoro                                            | Zoro Deck  | [fiche](https://www.tcgplayer.com/product/656643) |
| OP12-039 | Luffy Is the Man Who Will Become the King of Pirates!!! | Zoro Deck  | [fiche](https://www.tcgplayer.com/product/656651) |
| P-053    | Nami                                                    | Nami Deck  | [fiche](https://www.tcgplayer.com/product/656694) |
| P-056    | Roronoa Zoro                                            | Nami Deck  | [fiche](https://www.tcgplayer.com/product/656691) |
| P-069    | Koala                                                   | Luffy Deck | [fiche](https://www.tcgplayer.com/product/656654) |
| ST10-004 | Sanji                                                   | —          | [fiche](https://www.tcgplayer.com/product/659233) |
| ST12-008 | Roronoa Zoro                                            | —          | [fiche](https://www.tcgplayer.com/product/664049) |
| ST21-003 | Sanji                                                   | Luffy Deck | [fiche](https://www.tcgplayer.com/product/656657) |
| ST21-008 | Tony Tony.Chopper                                       | Luffy Deck | [fiche](https://www.tcgplayer.com/product/656662) |
| ST21-010 | Nico Robin                                              | Luffy Deck | [fiche](https://www.tcgplayer.com/product/656659) |
| ST21-014 | Monkey.D.Luffy                                          | Luffy Deck | [fiche](https://www.tcgplayer.com/product/656673) |
| ST21-015 | Roronoa Zoro                                            | Luffy Deck | [fiche](https://www.tcgplayer.com/product/656665) |
| ST21-017 | Gum-Gum Mole Pistol                                     | Luffy Deck | [fiche](https://www.tcgplayer.com/product/656677) |

</details>

<details><summary><strong>Revision Pack Cards</strong> (31)</summary>

| Numéro   | Carte                     | Version | TCGplayer                                         |
| -------- | ------------------------- | ------- | ------------------------------------------------- |
| ST01-001 | Monkey.D.Luffy            | —       | [fiche](https://www.tcgplayer.com/product/599769) |
| ST01-005 | Jinbe                     | —       | [fiche](https://www.tcgplayer.com/product/599777) |
| ST01-007 | Nami                      | —       | [fiche](https://www.tcgplayer.com/product/599781) |
| ST01-015 | Gum-Gum Jet Pistol        | —       | [fiche](https://www.tcgplayer.com/product/599789) |
| ST01-016 | Diable Jambe              | —       | [fiche](https://www.tcgplayer.com/product/599793) |
| ST01-017 | Thousand Sunny            | —       | [fiche](https://www.tcgplayer.com/product/599801) |
| ST02-005 | Killer                    | —       | [fiche](https://www.tcgplayer.com/product/599806) |
| ST02-007 | Jewelry Bonney            | —       | [fiche](https://www.tcgplayer.com/product/599810) |
| ST02-008 | Scratchmen Apoo           | —       | [fiche](https://www.tcgplayer.com/product/599812) |
| ST02-009 | Trafalgar Law             | —       | [fiche](https://www.tcgplayer.com/product/599815) |
| ST02-015 | Scalpel                   | —       | [fiche](https://www.tcgplayer.com/product/599820) |
| ST02-016 | Repel                     | —       | [fiche](https://www.tcgplayer.com/product/599822) |
| ST02-017 | Straw Sword               | —       | [fiche](https://www.tcgplayer.com/product/599834) |
| ST03-001 | Crocodile                 | —       | [fiche](https://www.tcgplayer.com/product/599838) |
| ST03-003 | Crocodile                 | —       | [fiche](https://www.tcgplayer.com/product/599837) |
| ST03-007 | Sentomaru                 | —       | [fiche](https://www.tcgplayer.com/product/599833) |
| ST03-009 | Donquixote Doflamingo     | —       | [fiche](https://www.tcgplayer.com/product/599832) |
| ST03-014 | Marshall.D.Teach          | —       | [fiche](https://www.tcgplayer.com/product/599830) |
| ST03-015 | Sables                    | —       | [fiche](https://www.tcgplayer.com/product/599829) |
| ST03-016 | Thrust Pad Cannon         | —       | [fiche](https://www.tcgplayer.com/product/599827) |
| ST03-017 | Love-Love Mellow          | —       | [fiche](https://www.tcgplayer.com/product/599823) |
| ST04-001 | Kaido                     | —       | [fiche](https://www.tcgplayer.com/product/599819) |
| ST04-002 | Ulti                      | —       | [fiche](https://www.tcgplayer.com/product/599817) |
| ST04-003 | Kaido                     | —       | [fiche](https://www.tcgplayer.com/product/599813) |
| ST04-004 | King                      | —       | [fiche](https://www.tcgplayer.com/product/599809) |
| ST04-008 | Jack                      | —       | [fiche](https://www.tcgplayer.com/product/599805) |
| ST04-010 | Who's.Who                 | —       | [fiche](https://www.tcgplayer.com/product/599802) |
| ST04-014 | Lead Performer "Disaster" | —       | [fiche](https://www.tcgplayer.com/product/599796) |
| ST04-015 | Brachio Bomber            | —       | [fiche](https://www.tcgplayer.com/product/599785) |
| ST04-016 | Blast Breath              | —       | [fiche](https://www.tcgplayer.com/product/599780) |
| ST04-017 | Onigashima Island         | —       | [fiche](https://www.tcgplayer.com/product/599774) |

</details>

<details><summary><strong>SD01: Set Sail Deck Set</strong> (27)</summary>

| Numéro   | Carte                | Version    | TCGplayer                                         |
| -------- | -------------------- | ---------- | ------------------------------------------------- |
| OP05-106 | Shura                | Luffy Deck | [fiche](https://www.tcgplayer.com/product/716432) |
| OP05-108 | Nola                 | Luffy Deck | [fiche](https://www.tcgplayer.com/product/716739) |
| OP05-113 | Yama                 | Luffy Deck | [fiche](https://www.tcgplayer.com/product/716653) |
| OP05-116 | Hino Bird Zap        | Luffy Deck | [fiche](https://www.tcgplayer.com/product/721562) |
| OP12-002 | Edward.Newgate       | Ace Deck   | [fiche](https://www.tcgplayer.com/product/716663) |
| OP12-103 | Seto                 | Luffy Deck | [fiche](https://www.tcgplayer.com/product/716665) |
| OP15-102 | Gan.Fall             | Luffy Deck | [fiche](https://www.tcgplayer.com/product/716726) |
| OP15-103 | Genbo                | Luffy Deck | [fiche](https://www.tcgplayer.com/product/716634) |
| OP15-107 | Tony Tony.Chopper    | Luffy Deck | [fiche](https://www.tcgplayer.com/product/716670) |
| OP15-108 | Nami                 | Luffy Deck | [fiche](https://www.tcgplayer.com/product/716744) |
| OP15-109 | Nico Robin           | Luffy Deck | [fiche](https://www.tcgplayer.com/product/716669) |
| OP15-113 | Roronoa Zoro         | Luffy Deck | [fiche](https://www.tcgplayer.com/product/716628) |
| OP15-114 | Wyper                | Luffy Deck | [fiche](https://www.tcgplayer.com/product/716433) |
| OP15-116 | Gum-Gum Golden Rifle | Luffy Deck | [fiche](https://www.tcgplayer.com/product/716434) |
| OP16-002 | Izo                  | Ace Deck   | [fiche](https://www.tcgplayer.com/product/716666) |
| OP16-003 | Edward.Newgate       | Ace Deck   | [fiche](https://www.tcgplayer.com/product/716725) |
| OP16-004 | Curiel               | Ace Deck   | [fiche](https://www.tcgplayer.com/product/716742) |
| OP16-005 | Thatch               | Ace Deck   | [fiche](https://www.tcgplayer.com/product/716743) |
| OP16-007 | Jozu                 | Ace Deck   | [fiche](https://www.tcgplayer.com/product/721563) |
| OP16-010 | Namule               | Ace Deck   | [fiche](https://www.tcgplayer.com/product/716741) |
| OP16-011 | Vista                | Ace Deck   | [fiche](https://www.tcgplayer.com/product/721565) |
| OP16-014 | Marco                | Ace Deck   | [fiche](https://www.tcgplayer.com/product/716668) |
| OP16-015 | Monkey.D.Luffy       | Ace Deck   | [fiche](https://www.tcgplayer.com/product/716431) |
| OP16-016 | Ramba                | Ace Deck   | [fiche](https://www.tcgplayer.com/product/716667) |
| OP16-017 | LittleOars Jr.       | Ace Deck   | [fiche](https://www.tcgplayer.com/product/721564) |
| OP16-021 | Moby Dick            | Ace Deck   | [fiche](https://www.tcgplayer.com/product/716430) |
| ST15-003 | Kingdew              | Ace Deck   | [fiche](https://www.tcgplayer.com/product/716518) |

</details>

<details><summary><strong>One Piece Demo Deck Cards</strong> (22)</summary>

| Numéro   | Carte              | Version | TCGplayer                                         |
| -------- | ------------------ | ------- | ------------------------------------------------- |
| OP01-001 | Roronoa Zoro       | —       | [fiche](https://www.tcgplayer.com/product/602789) |
| OP01-003 | Monkey.D.Luffy     | —       | [fiche](https://www.tcgplayer.com/product/602806) |
| OP01-004 | Usopp              | —       | [fiche](https://www.tcgplayer.com/product/602792) |
| OP01-005 | Uta                | —       | [fiche](https://www.tcgplayer.com/product/602793) |
| OP01-008 | Cavendish          | —       | [fiche](https://www.tcgplayer.com/product/602810) |
| OP01-011 | Gordon             | —       | [fiche](https://www.tcgplayer.com/product/602794) |
| OP01-012 | Sai                | —       | [fiche](https://www.tcgplayer.com/product/602807) |
| OP01-015 | Tony Tony.Chopper  | —       | [fiche](https://www.tcgplayer.com/product/602808) |
| OP01-016 | Nami               | —       | [fiche](https://www.tcgplayer.com/product/602796) |
| OP01-019 | Bartolomeo         | —       | [fiche](https://www.tcgplayer.com/product/602811) |
| OP01-021 | Franky             | —       | [fiche](https://www.tcgplayer.com/product/602797) |
| P-001    | Monkey.D.Luffy     | —       | [fiche](https://www.tcgplayer.com/product/602790) |
| P-022    | Monkey.D.Luffy     | —       | [fiche](https://www.tcgplayer.com/product/705728) |
| P-080    | Monkey.D.Luffy     | —       | [fiche](https://www.tcgplayer.com/product/705727) |
| ST01-005 | Jinbe              | —       | [fiche](https://www.tcgplayer.com/product/602799) |
| ST01-006 | Tony Tony.Chopper  | —       | [fiche](https://www.tcgplayer.com/product/602800) |
| ST01-008 | Nico Robin         | —       | [fiche](https://www.tcgplayer.com/product/602801) |
| ST01-010 | Franky             | —       | [fiche](https://www.tcgplayer.com/product/602812) |
| ST01-011 | Brook              | —       | [fiche](https://www.tcgplayer.com/product/602802) |
| ST01-014 | Guard Point        | —       | [fiche](https://www.tcgplayer.com/product/602803) |
| ST01-015 | Gum-Gum Jet Pistol | —       | [fiche](https://www.tcgplayer.com/product/602804) |
| ST01-017 | Thousand Sunny     | —       | [fiche](https://www.tcgplayer.com/product/602805) |

</details>

## Impressions de boosters

Impressions rattachées à un booster par TCGplayer mais absentes chez nous (Dash Pack, Box Topper…).

<details><summary><strong>OP15-EB04: Adventure on Kami's Island</strong> (7)</summary>

| Numéro   | Carte                 | Version                           | TCGplayer                                         |
| -------- | --------------------- | --------------------------------- | ------------------------------------------------- |
| OP15-014 | Bartolomeo            | Dash Pack                         | [fiche](https://www.tcgplayer.com/product/686292) |
| OP15-023 | Arlong                | Dash Pack                         | [fiche](https://www.tcgplayer.com/product/686291) |
| OP15-042 | Kyros                 | Dash Pack                         | [fiche](https://www.tcgplayer.com/product/686293) |
| OP15-076 | Lightning Beast Kiten | Dash Pack                         | [fiche](https://www.tcgplayer.com/product/686294) |
| OP15-094 | Roronoa Zoro          | Dash Pack                         | [fiche](https://www.tcgplayer.com/product/686295) |
| OP15-108 | Nami                  | CS26-27 Regionals Season 2 Top 64 | [fiche](https://www.tcgplayer.com/product/710740) |
| OP15-108 | Nami                  | Dash Pack                         | [fiche](https://www.tcgplayer.com/product/686296) |

</details>

<details><summary><strong>OP04: Kingdoms of Intrigue</strong> (6)</summary>

| Numéro   | Carte          | Version   | TCGplayer                                         |
| -------- | -------------- | --------- | ------------------------------------------------- |
| OP03-006 | Speed Jil      | Dash Pack | [fiche](https://www.tcgplayer.com/product/517224) |
| OP03-032 | Buggy          | Dash Pack | [fiche](https://www.tcgplayer.com/product/517221) |
| OP03-050 | Boodle         | Dash Pack | [fiche](https://www.tcgplayer.com/product/517222) |
| OP03-070 | Monkey.D.Luffy | Dash Pack | [fiche](https://www.tcgplayer.com/product/517219) |
| OP03-081 | Kalifa         | Dash Pack | [fiche](https://www.tcgplayer.com/product/517223) |
| OP03-116 | Shirahoshi     | Dash Pack | [fiche](https://www.tcgplayer.com/product/517220) |

</details>

<details><summary><strong>EB05: Extra Booster One Piece Heroines Edition Vol. 2</strong> (2)</summary>

| Numéro   | Carte      | Version         | TCGplayer                                         |
| -------- | ---------- | --------------- | ------------------------------------------------- |
| EB05-027 | Hibari     | —               | [fiche](https://www.tcgplayer.com/product/716975) |
| EB05-033 | Nico Robin | O-Robi Misprint | [fiche](https://www.tcgplayer.com/product/736391) |

</details>

<details><summary><strong>OP11: A Fist of Divine Speed</strong> (1)</summary>

| Numéro   | Carte     | Version | TCGplayer                                         |
| -------- | --------- | ------- | ------------------------------------------------- |
| OP11-076 | Hannyabal | —       | [fiche](https://www.tcgplayer.com/product/632448) |

</details>

<details><summary><strong>ST-29: Starter Deck 29 Egghead</strong> (1)</summary>

| Numéro   | Carte           | Version | TCGplayer                                         |
| -------- | --------------- | ------- | ------------------------------------------------- |
| ST29-015 | Raw Heat Strike | —       | [fiche](https://www.tcgplayer.com/product/671611) |

</details>

<details><summary><strong>ST-31: Starter Deck 31 RED Monkey.D.Luffy</strong> (1)</summary>

| Numéro | Carte             | Version | TCGplayer                                         |
| ------ | ----------------- | ------- | ------------------------------------------------- |
| P-101  | Tony Tony.Chopper | —       | [fiche](https://www.tcgplayer.com/product/711418) |

</details>

## Produits à venir

Produits déjà au catalogue TCGplayer mais pas encore sur la liste officielle.

<details><summary><strong>EB06: Extra Booster East Blue</strong> (9)</summary>

| Numéro   | Carte               | Version | TCGplayer                                         |
| -------- | ------------------- | ------- | ------------------------------------------------- |
| EB06-001 | Monkey.D.Luffy      | —       | [fiche](https://www.tcgplayer.com/product/735500) |
| EB06-003 | Shanks              | —       | [fiche](https://www.tcgplayer.com/product/736761) |
| EB06-007 | Yasopp              | —       | [fiche](https://www.tcgplayer.com/product/735501) |
| EB06-016 | Kuro                | —       | [fiche](https://www.tcgplayer.com/product/736762) |
| EB06-017 | Makino              | —       | [fiche](https://www.tcgplayer.com/product/735950) |
| EB06-024 | Buggy               | —       | [fiche](https://www.tcgplayer.com/product/736136) |
| EB06-033 | Kaya & Merry        | —       | [fiche](https://www.tcgplayer.com/product/736390) |
| EB06-042 | Usopp's Pirate Crew | —       | [fiche](https://www.tcgplayer.com/product/736757) |
| EB06-052 | Ushiano             | —       | [fiche](https://www.tcgplayer.com/product/736760) |

</details>

## DON!! à vérifier

DON!! de TCGplayer sans équivalent trouvé dans `data/don-cards.json`.

<details><summary><strong>Tous</strong> (47)</summary>

| DON!!                                                       | Set TCGplayer                                                    | TCGplayer                                         |
| ----------------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------- |
| DON!! Card                                                  | One Piece Demo Deck Cards                                        | [fiche](https://www.tcgplayer.com/product/672598) |
| DON!! Card (3D Text)                                        | One Piece Promotion Cards                                        | [fiche](https://www.tcgplayer.com/product/544805) |
| DON!! Card (Black and Gold)                                 | One Piece Promotion Cards                                        | [fiche](https://www.tcgplayer.com/product/623626) |
| DON!! Card (Blue)                                           | One Piece Promotion Cards                                        | [fiche](https://www.tcgplayer.com/product/482239) |
| DON!! Card (Bronze)                                         | One Piece Promotion Cards                                        | [fiche](https://www.tcgplayer.com/product/483171) |
| DON!! Card (CS 2023 Celebration Pack)                       | One Piece Promotion Cards                                        | [fiche](https://www.tcgplayer.com/product/525340) |
| DON!! Card (Championship 2024 World Final)                  | One Piece Promotion Cards                                        | [fiche](https://www.tcgplayer.com/product/619595) |
| DON!! Card (Gold)                                           | One Piece Promotion Cards                                        | [fiche](https://www.tcgplayer.com/product/482236) |
| DON!! Card (Green)                                          | One Piece Promotion Cards                                        | [fiche](https://www.tcgplayer.com/product/483167) |
| DON!! Card (Judge Promo Championship 25-26)                 | One Piece Promotion Cards                                        | [fiche](https://www.tcgplayer.com/product/693163) |
| DON!! Card (Judge Promo Championship 26-27)                 | One Piece Promotion Cards                                        | [fiche](https://www.tcgplayer.com/product/719824) |
| DON!! Card (LA Dodgers 2026 Promo)                          | One Piece Promotion Cards                                        | [fiche](https://www.tcgplayer.com/product/696699) |
| DON!! Card (Official 9 Pocket Binder Vol.1)                 | One Piece Promotion Cards                                        | [fiche](https://www.tcgplayer.com/product/717459) |
| DON!! Card (Orange)                                         | One Piece Promotion Cards                                        | [fiche](https://www.tcgplayer.com/product/483168) |
| DON!! Card (Pink)                                           | One Piece Promotion Cards                                        | [fiche](https://www.tcgplayer.com/product/483169) |
| DON!! Card (Portgas.D.Ace) (Devil Fruits Collection Vol. 2) | One Piece Promotion Cards                                        | [fiche](https://www.tcgplayer.com/product/593448) |
| DON!! Card (Purple)                                         | One Piece Promotion Cards                                        | [fiche](https://www.tcgplayer.com/product/482240) |
| DON!! Card (Silver)                                         | One Piece Promotion Cards                                        | [fiche](https://www.tcgplayer.com/product/482241) |
| DON!! Card (Teal)                                           | One Piece Promotion Cards                                        | [fiche](https://www.tcgplayer.com/product/483170) |
| DON!! Card (Tournament Pack Vol. 2)                         | One Piece Promotion Cards                                        | [fiche](https://www.tcgplayer.com/product/483145) |
| DON!! Card (Tournament Pack Vol. 2) [Winner]                | One Piece Promotion Cards                                        | [fiche](https://www.tcgplayer.com/product/483146) |
| DON!! Card (Yellow)                                         | One Piece Promotion Cards                                        | [fiche](https://www.tcgplayer.com/product/482238) |
| DON!! Card (Manga)                                          | OP02: Paramount War                                              | [fiche](https://www.tcgplayer.com/product/482273) |
| DON!! Card (Black & White) (Special DON!! Card Pack)        | OP04: Kingdoms of Intrigue                                       | [fiche](https://www.tcgplayer.com/product/517478) |
| DON!! Card (Color) (Special DON!! Card Pack)                | OP04: Kingdoms of Intrigue                                       | [fiche](https://www.tcgplayer.com/product/517477) |
| DON!! Card (Alternate Art)                                  | OP17: The World's Strongest Warriors                             | [fiche](https://www.tcgplayer.com/product/712747) |
| DON!! Card (Alternate Art)                                  | OP17: The World's Strongest Warriors                             | [fiche](https://www.tcgplayer.com/product/712747) |
| DON!! Card (Alternate Art)                                  | OP18: The Dominance of God                                       | [fiche](https://www.tcgplayer.com/product/735288) |
| DON!! Card (Alternate Art) (Gold)                           | OP18: The Dominance of God                                       | [fiche](https://www.tcgplayer.com/product/735289) |
| DON!! Card (Double Pack Set Vol. 13) (Monkey.D.Luffy)       | OP18: The Dominance of God                                       | [fiche](https://www.tcgplayer.com/product/735286) |
| DON!! Card (Iceberg)                                        | PRB01: Premium Booster -The Best-                                | [fiche](https://www.tcgplayer.com/product/593809) |
| DON!! Card (Iceberg) (Gold)                                 | PRB01: Premium Booster -The Best-                                | [fiche](https://www.tcgplayer.com/product/586887) |
| DON!! Card (King) (Gold)                                    | PRB01: Premium Booster -The Best-                                | [fiche](https://www.tcgplayer.com/product/586556) |
| DON!! Card (Luffy) (Gold)                                   | PRB01: Premium Booster -The Best-                                | [fiche](https://www.tcgplayer.com/product/587706) |
| DON!! Card (Rosinante) (Gold)                               | PRB01: Premium Booster -The Best-                                | [fiche](https://www.tcgplayer.com/product/587191) |
| DON!! Card (Whitebeard)                                     | PRB01: Premium Booster -The Best-                                | [fiche](https://www.tcgplayer.com/product/593828) |
| DON!! Card (Whitebeard) (Gold)                              | PRB01: Premium Booster -The Best-                                | [fiche](https://www.tcgplayer.com/product/587955) |
| DON!! Card (GEAR5 Luffy)                                    | PRB02: Premium Booster -The Best- Vol. 2                         | [fiche](https://www.tcgplayer.com/product/655119) |
| DON!! Card (GEAR5 Luffy) (Gold)                             | PRB02: Premium Booster -The Best- Vol. 2                         | [fiche](https://www.tcgplayer.com/product/655118) |
| DON!! Card (Gear 4 Luffy)                                   | PRB02: Premium Booster -The Best- Vol. 2                         | [fiche](https://www.tcgplayer.com/product/655895) |
| DON!! Card (Gear 4 Luffy) (Gold)                            | PRB02: Premium Booster -The Best- Vol. 2                         | [fiche](https://www.tcgplayer.com/product/655896) |
| DON!! Card (Nami) (Gold)                                    | PRB02: Premium Booster -The Best- Vol. 2                         | [fiche](https://www.tcgplayer.com/product/655899) |
| DON!! Card (Teach)                                          | PRB02: Premium Booster -The Best- Vol. 2                         | [fiche](https://www.tcgplayer.com/product/655128) |
| DON!! Card (Teach) (Gold)                                   | PRB02: Premium Booster -The Best- Vol. 2                         | [fiche](https://www.tcgplayer.com/product/655126) |
| DON!! Card // Green Compass                                 | ST-01: Starter Deck 1 Straw Hat Crew                             | [fiche](https://www.tcgplayer.com/product/549343) |
| DON!! Card                                                  | ST-01: Starter Deck 1 Straw Hat Crew (Super Pre-Release Edition) | [fiche](https://www.tcgplayer.com/product/434340) |
| DON!! Card                                                  | ST-21: Starter Deck 21 EX Gear 5                                 | [fiche](https://www.tcgplayer.com/product/624351) |

</details>

## Exclusivités japonaises

Impressions de la liste officielle japonaise sans impression anglaise correspondante, par produit (traduit ; le texte original est dans le CSV quand il n’est pas traduit). Le nom est l’anglais du numéro quand il existe.

<details><summary><strong>Family Deck Set</strong> (38)</summary>

| Impression JP | Carte                             | Rareté | Liste officielle                                                        |
| ------------- | --------------------------------- | ------ | ----------------------------------------------------------------------- |
| ST01-001_p1   | Monkey.D.Luffy                    | L      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST01-001) |
| ST01-002_r1   | Usopp                             | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST01-002) |
| ST01-003_r1   | Karoo                             | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST01-003) |
| ST01-004_r1   | Sanji                             | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST01-004) |
| ST01-009_r1   | Nefeltari Vivi                    | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST01-009) |
| ST01-014_r2   | Guard Point                       | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST01-014) |
| ST01-016_r1   | Diable Jambe                      | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST01-016) |
| ST01-017_r1   | Thousand Sunny                    | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST01-017) |
| ST02-001_p1   | Eustass"Captain"Kid               | L      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST02-001) |
| ST02-002_r1   | Vito                              | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST02-002) |
| ST02-003_r1   | Urouge                            | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST02-003) |
| ST02-004_r1   | Capone"Gang"Bege                  | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST02-004) |
| ST02-005_r1   | Killer                            | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST02-005) |
| ST02-006_r1   | Koby                              | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST02-006) |
| ST02-007_r1   | Jewelry Bonney                    | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST02-007) |
| ST02-009_r1   | Trafalgar Law                     | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST02-009) |
| ST02-010_r1   | Basil Hawkins                     | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST02-010) |
| ST02-011_r1   | Heat                              | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST02-011) |
| ST02-012_r1   | Bepo                              | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST02-012) |
| ST02-014_r1   | X.Drake                           | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST02-014) |
| ST02-015_r1   | Scalpel                           | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST02-015) |
| ST02-016_r1   | Repel                             | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST02-016) |
| ST02-017_r1   | Straw Sword                       | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST02-017) |
| ST05-001_r1   | Shanks                            | L      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST05-001) |
| ST05-003_r1   | Ann                               | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST05-003) |
| ST05-004_r1   | Uta                               | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST05-004) |
| ST05-005_r1   | Carina                            | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST05-005) |
| ST05-006_r1   | Gild Tesoro                       | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST05-006) |
| ST05-007_r1   | Gordon                            | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST05-007) |
| ST05-008_r1   | Shiki                             | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST05-008) |
| ST05-009_r1   | Scarlet                           | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST05-009) |
| ST05-010_r1   | Zephyr                            | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST05-010) |
| ST05-011_r1   | Douglas Bullet                    | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST05-011) |
| ST05-012_r1   | Baccarat                          | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST05-012) |
| ST05-013_r1   | Bins                              | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST05-013) |
| ST05-015_r1   | Dr. Indigo                        | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST05-015) |
| ST05-016_r1   | Lion's Threat Imperial Earth Bind | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST05-016) |
| ST05-017_r1   | Union Armada                      | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST05-017) |

</details>

<details><summary><strong>Promotion Card Set 2026</strong> (15)</summary>

| Impression JP | Carte                   | Rareté | Liste officielle                                                        |
| ------------- | ----------------------- | ------ | ----------------------------------------------------------------------- |
| OP01-039_p3   | Killer                  | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP01-039) |
| OP01-055_p2   | You Can Be My Samurai!! | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP01-055) |
| OP02-005_p4   | Curly.Dadan             | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP02-005) |
| OP02-068_p2   | Gum-Gum Rain            | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP02-068) |
| OP03-008_p3   | Buggy                   | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP03-008) |
| OP03-044_p4   | Kaya                    | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP03-044) |
| OP03-048_p2   | Nojiko                  | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP03-048) |
| OP03-072_p2   | Gum-Gum Jet Gatling     | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP03-072) |
| OP03-097_p1   | Six King Pistol         | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP03-097) |
| OP04-016_p2   | Bad Manners Kick Course | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP04-016) |
| OP04-077_p2   | Ideo                    | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP04-077) |
| OP04-096_p2   | Corrida Coliseum        | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP04-096) |
| ST01-011_p6   | Brook                   | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST01-011) |
| ST02-007_p5   | Jewelry Bonney          | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST02-007) |
| ST06-008_p3   | Hina                    | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST06-008) |

</details>

<details><summary><strong>Weekly Shōnen Jump n° 4-5 — offre par correspondance (22/12/2025)</strong> (14)</summary>

| Impression JP | Carte                    | Rareté | Liste officielle                                                        |
| ------------- | ------------------------ | ------ | ----------------------------------------------------------------------- |
| OP13-007_p2   | Ace & Sabo & Luffy       | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP13-007) |
| P-122         | エース＆サボ＆ルフィ     | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-122)    |
| P-123         | エドワード・ニューゲート | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-123)    |
| P-124         | カーリー・ダダン         | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-124)    |
| P-125         | コビー                   | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-125)    |
| P-126         | サボ                     | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-126)    |
| P-127         | シャンクス               | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-127)    |
| P-128         | ポートガス・Ｄ・エース   | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-128)    |
| P-129         | マキノ                   | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-129)    |
| P-130         | モンキー・Ｄ・ガープ     | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-130)    |
| P-131         | モンキー・Ｄ・ドラゴン   | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-131)    |
| P-132         | モンキー・Ｄ・ルフィ     | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-132)    |
| P-133         | ヤマト                   | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-133)    |
| P-134         | 食い逃げ常習犯           | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-134)    |

</details>

<details><summary><strong>Premium Booster ONE PIECE CARD THE BEST Storage Box Set</strong> (12)</summary>

| Impression JP | Carte               | Rareté | Liste officielle                                                        |
| ------------- | ------------------- | ------ | ----------------------------------------------------------------------- |
| OP05-093_p3   | Rob Lucci           | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP05-093) |
| OP05-093_p4   | Rob Lucci           | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP05-093) |
| OP08-105_p2   | Jewelry Bonney      | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP08-105) |
| OP08-105_p3   | Jewelry Bonney      | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP08-105) |
| ST01-007_p6   | Nami                | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST01-007) |
| ST01-007_p7   | Nami                | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST01-007) |
| ST10-013_p3   | Eustass"Captain"Kid | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST10-013) |
| ST10-013_p4   | Eustass"Captain"Kid | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST10-013) |
| ST16-001_p1   | Uta                 | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST16-001) |
| ST16-001_p2   | Uta                 | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST16-001) |
| ST17-004_p1   | Boa Hancock         | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST17-004) |
| ST17-004_p2   | Boa Hancock         | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST17-004) |

</details>

<details><summary><strong>Premium Card Collection - Best Selection vol.2 -</strong> (11)</summary>

| Impression JP | Carte                                | Rareté | Liste officielle                                                        |
| ------------- | ------------------------------------ | ------ | ----------------------------------------------------------------------- |
| OP01-114_p2   | X.Drake                              | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP01-114) |
| OP03-055_p1   | Gum-Gum Giant Gavel                  | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP03-055) |
| OP04-095_p1   | Barrier!!                            | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP04-095) |
| OP05-005_p1   | Karasu                               | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP05-005) |
| OP05-019_p1   | Fire Fist                            | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP05-019) |
| OP05-114_p1   | El Thor                              | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP05-114) |
| OP06-038_p1   | The Billion-fold World Trichiliocosm | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP06-038) |
| OP06-104_p1   | Kikunojo                             | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP06-104) |
| ST02-004_p2   | Capone"Gang"Bege                     | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST02-004) |
| ST04-017_p1   | Onigashima Island                    | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST04-017) |
| ST06-008_p1   | Hina                                 | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST06-008) |

</details>

<details><summary><strong>Promotion Pack EX vol.5</strong> (9)</summary>

| Impression JP | Carte                   | Rareté | Liste officielle                                                        |
| ------------- | ----------------------- | ------ | ----------------------------------------------------------------------- |
| OP11-107_p1   | Topknot Neptunian       | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP11-107) |
| OP14-004_p1   | Cavendish               | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP14-004) |
| OP14-118_p2   | You'll Frighten Me... ♡ | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP14-118) |
| OP15-074_p1   | Varie                   | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP15-074) |
| OP16-097_p1   | Yamato                  | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP16-097) |
| OP17-044_p1   | Captain John            | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP17-044) |
| P-093_p1      | Trafalgar Law           | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-093)    |
| P-097_p1      | Shanks                  | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-097)    |
| ST32-001_p1   | Kin'emon                | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST32-001) |

</details>

<details><summary><strong>Campagne « Commençons » Promotion Pack</strong> (8)</summary>

| Impression JP | Carte             | Rareté | Liste officielle                                                        |
| ------------- | ----------------- | ------ | ----------------------------------------------------------------------- |
| EB01-006_p5   | Tony Tony.Chopper | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=EB01-006) |
| EB01-046_p2   | Brook             | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=EB01-046) |
| EB01-046_p3   | Brook             | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=EB01-046) |
| OP01-077_p4   | Perona            | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP01-077) |
| OP01-077_p5   | Perona            | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP01-077) |
| OP08-074_p2   | Black Maria       | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP08-074) |
| OP08-074_p3   | Black Maria       | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP08-074) |
| OP09-050_p3   | Nami              | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP09-050) |

</details>

<details><summary><strong>ONE PIECE CARD GAME English 2nd ANNIVERSARY SET</strong> (8)</summary>

| Impression JP | Carte            | Rareté | Liste officielle                                                        |
| ------------- | ---------------- | ------ | ----------------------------------------------------------------------- |
| OP05-119_p8   | Monkey.D.Luffy   | SEC    | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP05-119) |
| OP09-001_p3   | Shanks           | L      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP09-001) |
| OP09-004_p7   | Shanks           | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP09-004) |
| OP09-042_p3   | Buggy            | L      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP09-042) |
| OP09-051_p4   | Buggy            | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP09-051) |
| OP09-061_p3   | Monkey.D.Luffy   | L      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP09-061) |
| OP09-081_p3   | Marshall.D.Teach | L      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP09-081) |
| OP09-093_p6   | Marshall.D.Teach | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP09-093) |

</details>

<details><summary><strong>Premium Card Collection -Live Action Edition vol.2 Baroque Works-</strong> (7)</summary>

| Impression JP | Carte                                | Rareté | Liste officielle                                                     |
| ------------- | ------------------------------------ | ------ | -------------------------------------------------------------------- |
| P-143         | クロコダイル                         | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-143) |
| P-144         | ミス・オールサンデー                 | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-144) |
| P-145         | ミス・ウェンズデー                   | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-145) |
| P-146         | ミス・ゴールデンウィーク(マリアンヌ) | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-146) |
| P-147         | ミス・バレンタイン(ミキータ)         | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-147) |
| P-148         | Mr.３(ギャルディーノ)                | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-148) |
| P-149         | Mr.５(ジェム)                        | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-149) |

</details>

<details><summary><strong>Premium Card Collection -Live Action Edition vol.2 Straw Hat Crew-</strong> (7)</summary>

| Impression JP | Carte                    | Rareté | Liste officielle                                                     |
| ------------- | ------------------------ | ------ | -------------------------------------------------------------------- |
| P-136         | ウソップ                 | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-136) |
| P-137         | サンジ                   | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-137) |
| P-138         | トニートニー・チョッパー | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-138) |
| P-139         | ナミ                     | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-139) |
| P-140         | モンキー・D・ルフィ      | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-140) |
| P-141         | ロロノア・ゾロ           | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-141) |
| P-142         | ゴーイング・メリー号     | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-142) |

</details>

<details><summary><strong>Premium Card Collection ‐ONE PIECE FILM RED ‐</strong> (7)</summary>

| Impression JP | Carte          | Rareté | Liste officielle                                                        |
| ------------- | -------------- | ------ | ----------------------------------------------------------------------- |
| OP01-014_p2   | Jinbe          | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP01-014) |
| OP01-021_p4   | Franky         | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP01-021) |
| P-016_p2      | Shanks         | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-016)    |
| P-022_p2      | Monkey.D.Luffy | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-022)    |
| ST01-002_p4   | Usopp          | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST01-002) |
| ST01-004_p4   | Sanji          | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST01-004) |
| ST01-013_p3   | Roronoa Zoro   | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST01-013) |

</details>

<details><summary><strong>Promotion Card Set</strong> (7)</summary>

| Impression JP | Carte             | Rareté | Liste officielle                                                        |
| ------------- | ----------------- | ------ | ----------------------------------------------------------------------- |
| OP01-005_p4   | Uta               | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP01-005) |
| OP01-021_p5   | Franky            | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP01-021) |
| P-028_p2      | Portgas.D.Ace     | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-028)    |
| ST01-005_p3   | Jinbe             | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST01-005) |
| ST01-006_p7   | Tony Tony.Chopper | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST01-006) |
| ST01-008_p3   | Nico Robin        | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST01-008) |
| ST01-013_p4   | Roronoa Zoro      | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST01-013) |

</details>

<details><summary><strong>Promotion Pack EX Vol.1</strong> (7)</summary>

| Impression JP | Carte            | Rareté | Liste officielle                                                        |
| ------------- | ---------------- | ------ | ----------------------------------------------------------------------- |
| OP01-039_p1   | Killer           | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP01-039) |
| OP01-114_p1   | X.Drake          | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP01-114) |
| OP02-004_p3   | Edward.Newgate   | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP02-004) |
| OP02-008_p1   | Jozu             | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP02-008) |
| OP04-100_p2   | Capone"Gang"Bege | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP04-100) |
| ST02-010_p2   | Basil Hawkins    | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST02-010) |
| ST03-008_p5   | Trafalgar Law    | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST03-008) |

</details>

<details><summary><strong>Promotion Pack EX Vol.2</strong> (7)</summary>

| Impression JP | Carte            | Rareté | Liste officielle                                                        |
| ------------- | ---------------- | ------ | ----------------------------------------------------------------------- |
| OP05-102_p2   | Gedatsu          | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP05-102) |
| OP06-025_p2   | Camie            | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP06-025) |
| OP06-092_p1   | Brook            | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP06-092) |
| OP07-064_p3   | Sanji            | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP07-064) |
| OP08-020_p1   | Drum Kingdom     | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP08-020) |
| P-066_p1      | ボア・ハンコック | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-066)    |
| ST04-003_p5   | Kaido            | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST04-003) |

</details>

<details><summary><strong>Promotion Pack EX Vol.3</strong> (7)</summary>

| Impression JP | Carte               | Rareté | Liste officielle                                                        |
| ------------- | ------------------- | ------ | ----------------------------------------------------------------------- |
| EB02-054_p2   | Sanji               | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=EB02-054) |
| OP07-015_p3   | Monkey.D.Dragon     | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP07-015) |
| OP08-106_p5   | Nami                | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP08-106) |
| OP10-032_p2   | Tashigi             | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP10-032) |
| OP11-071_p1   | Charlotte Perospero | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP11-071) |
| OP12-071_p1   | Charlotte Pudding   | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP12-071) |
| OP12-089_p1   | Hack                | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP12-089) |

</details>

<details><summary><strong>Promotion Pack EX Vol.4</strong> (7)</summary>

| Impression JP | Carte          | Rareté | Liste officielle                                                         |
| ------------- | -------------- | ------ | ------------------------------------------------------------------------ |
| EB03-027_p1   | Marguerite     | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=EB03-027)  |
| EB04-058_p2   | Borsalino      | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=EB04-058)  |
| OP08-047_p1   | Jozu           | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP08-047)  |
| OP14-083_p1   | Ms. Wednesday  | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP14-083)  |
| PRB02-005_p2  | Monkey.D.Luffy | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=PRB02-005) |
| ST23-001_p1   | Uta            | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST23-001)  |
| ST29-009_p2   | Nico Robin     | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST29-009)  |

</details>

<details><summary><strong>Flame-Flame Fruit Coliseum — prix des premiers</strong> (6)</summary>

| Impression JP | Carte                 | Rareté | Liste officielle                                                        |
| ------------- | --------------------- | ------ | ----------------------------------------------------------------------- |
| OP10-022_p2   | Trafalgar Law         | L      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP10-022) |
| OP10-042_p4   | Usopp                 | L      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP10-042) |
| OP13-004_p3   | Sabo                  | L      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP13-004) |
| OP14-060_p2   | Donquixote Doflamingo | L      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP14-060) |
| OP15-002_p2   | Lucy                  | L      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP15-002) |
| OP15-039_p2   | Rebecca               | L      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP15-039) |

</details>

<details><summary><strong>Premium Card Collection -Uta-</strong> (6)</summary>

| Impression JP | Carte | Rareté | Liste officielle                                                        |
| ------------- | ----- | ------ | ----------------------------------------------------------------------- |
| OP01-005_p3   | Uta   | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP01-005) |
| OP02-120_p3   | Uta   | SEC    | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP02-120) |
| P-011_p1      | Uta   | L      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-011)    |
| P-031_p1      | Uta   | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-031)    |
| ST05-004_p2   | Uta   | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST05-004) |
| ST08-002_p2   | Uta   | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST08-002) |

</details>

<details><summary><strong>Weekly Shōnen Jump — offre par correspondance</strong> (6)</summary>

| Impression JP | Carte          | Rareté | Liste officielle                                                        |
| ------------- | -------------- | ------ | ----------------------------------------------------------------------- |
| OP01-001_p3   | Roronoa Zoro   | L      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP01-001) |
| OP06-022_p4   | Yamato         | L      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP06-022) |
| OP07-019_p4   | Jewelry Bonney | L      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP07-019) |
| OP07-097_p3   | Vegapunk       | L      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP07-097) |
| OP08-002_p3   | Marco          | L      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP08-002) |
| ST01-001_p4   | Monkey.D.Luffy | L      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST01-001) |

</details>

<details><summary><strong>ONE PIECE CARD GAME BASE SHOP Limited Card Collection vol.1</strong> (5)</summary>

| Impression JP | Carte             | Rareté | Liste officielle                                                        |
| ------------- | ----------------- | ------ | ----------------------------------------------------------------------- |
| OP05-098_p4   | Enel              | L      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP05-098) |
| OP06-021_p3   | Perona            | L      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP06-021) |
| OP08-001_p3   | Tony Tony.Chopper | L      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP08-001) |
| OP10-003_p2   | Sugar             | L      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP10-003) |
| OP10-042_p3   | Usopp             | L      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP10-042) |

</details>

<details><summary><strong>ONE PIECE CARD GAME Promotion Pack Vol.5</strong> (5)</summary>

| Impression JP | Carte                | Rareté | Liste officielle                                                        |
| ------------- | -------------------- | ------ | ----------------------------------------------------------------------- |
| OP01-017_p3   | Nico Robin           | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP01-017) |
| OP01-108_p1   | Hitokiri Kamazo      | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP01-108) |
| OP02-108_p2   | Donquixote Rosinante | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP02-108) |
| ST03-004_p1   | Gecko Moria          | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST03-004) |
| ST07-007_p1   | Charlotte Brulee     | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST07-007) |

</details>

<details><summary><strong>3e anniversaire Treasure Campaign Pack</strong> (4)</summary>

| Impression JP | Carte                                                             | Rareté | Liste officielle                                                        |
| ------------- | ----------------------------------------------------------------- | ------ | ----------------------------------------------------------------------- |
| OP07-033_p2   | Monkey.D.Luffy                                                    | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP07-033) |
| OP13-019_p1   | But Ace Here Said You Deserved It!!                               | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP13-019) |
| OP13-040_p1   | I Know You're Strong... So I'll Go All Out from the Very Start!!! | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP13-040) |
| OP13-057_p1   | If I Bowed Down to Power, What's the Point in Living?             | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP13-057) |

</details>

<details><summary><strong>Jump GIGA 2023 SPRING — offre par correspondance</strong> (4)</summary>

| Impression JP | Carte             | Rareté | Liste officielle                                                        |
| ------------- | ----------------- | ------ | ----------------------------------------------------------------------- |
| OP01-077_p3   | Perona            | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP01-077) |
| OP02-029_p2   | Carrot            | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP02-029) |
| OP02-105_p3   | Tashigi           | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP02-105) |
| ST07-008_p3   | Charlotte Pudding | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST07-008) |

</details>

<details><summary><strong>Promotion Pack Vol.8</strong> (4)</summary>

| Impression JP | Carte           | Rareté | Liste officielle                                                        |
| ------------- | --------------- | ------ | ----------------------------------------------------------------------- |
| OP11-012_p1   | Franky          | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP11-012) |
| OP11-065_p1   | Charlotte Anana | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP11-065) |
| OP11-096_p1   | Ripper          | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP11-096) |
| OP12-036_p1   | Roronoa Zoro    | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP12-036) |

</details>

<details><summary><strong>Promotion Pack Vol.9</strong> (4)</summary>

| Impression JP | Carte         | Rareté | Liste officielle                                                        |
| ------------- | ------------- | ------ | ----------------------------------------------------------------------- |
| OP13-046_p1   | Vista         | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP13-046) |
| OP13-071_p1   | Nekomamushi   | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP13-071) |
| OP13-087_p1   | Saint Charlos | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP13-087) |
| OP14-026_p1   | Kouzuki Oden  | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP14-026) |

</details>

<details><summary><strong>Standard Battle Pack Vol.17</strong> (4)</summary>

| Impression JP | Carte             | Rareté | Liste officielle                                                        |
| ------------- | ----------------- | ------ | ----------------------------------------------------------------------- |
| OP15-068_p1   | Heavenly Warriors | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP15-068) |
| OP16-010_p1   | Namule            | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP16-010) |
| OP16-024_p1   | Inazuma           | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP16-024) |
| OP16-092_p2   | Nico Robin        | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP16-092) |

</details>

<details><summary><strong>Standard Battle Pack Vol.18</strong> (4)</summary>

| Impression JP | Carte     | Rareté | Liste officielle                                                        |
| ------------- | --------- | ------ | ----------------------------------------------------------------------- |
| EB02-001_p1   | Karoo     | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=EB02-001) |
| EB05-050_p2   | Atlas     | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=EB05-050) |
| OP16-045_p1   | Crocodile | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP16-045) |
| OP17-090_p1   | Franky    | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP17-090) |

</details>

<details><summary><strong>Premium Card Collection -Flame-Flame Fruit ColiseumEdition-</strong> (3)</summary>

| Impression JP | Carte          | Rareté | Liste officielle                                                     |
| ------------- | -------------- | ------ | -------------------------------------------------------------------- |
| P-152_p1      | Edward.Newgate | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-152) |
| P-153_p1      | Portgas.D.Ace  | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-153) |
| P-154_p1      | Monkey.D.Luffy | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-154) |

</details>

<details><summary><strong>Saikyō Jump numéro de mai — offre par correspondance (4/4/2024)</strong> (3)</summary>

| Impression JP | Carte          | Rareté | Liste officielle                                                     |
| ------------- | -------------- | ------ | -------------------------------------------------------------------- |
| P-073         | Sabo           | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-073) |
| P-074         | Portgas.D.Ace  | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-074) |
| P-075         | Monkey.D.Luffy | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-075) |

</details>

<details><summary><strong>Standard Battle Pack Vol.15</strong> (3)</summary>

| Impression JP | Carte          | Rareté | Liste officielle                                                        |
| ------------- | -------------- | ------ | ----------------------------------------------------------------------- |
| EB04-023_p1   | Chaka & Pell   | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=EB04-023) |
| OP14-023_p1   | Kikunojo       | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP14-023) |
| OP14-105_p1   | Gorgon Sisters | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP14-105) |

</details>

<details><summary><strong>7-Eleven — carte de campagne partenaire</strong> (2)</summary>

| Impression JP | Carte               | Rareté | Liste officielle                                                     |
| ------------- | ------------------- | ------ | -------------------------------------------------------------------- |
| P-003_p3      | Eustass"Captain"Kid | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-003) |
| P-041_p3      | Monkey.D.Luffy      | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-041) |

</details>

<details><summary><strong>ONE PIECE CARD GAME 3rd ANNIVERSARY COMPLETE GUIDE — supplément</strong> (2)</summary>

| Impression JP | Carte  | Rareté | Liste officielle                                                        |
| ------------- | ------ | ------ | ----------------------------------------------------------------------- |
| EB02-017_p2   | Nami   | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=EB02-017) |
| OP07-107_p2   | Franky | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP07-107) |

</details>

<details><summary><strong>Premium Card Collection -Best Selection vol.3-</strong> (2)</summary>

| Impression JP | Carte | Rareté | Liste officielle                                                        |
| ------------- | ----- | ------ | ----------------------------------------------------------------------- |
| P-072_p1      | Ryuma | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-072)    |
| ST05-002_p2   | Ain   | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST05-002) |

</details>

<details><summary><strong>Standard Battle Pack Vol.4</strong> (2)</summary>

| Impression JP | Carte              | Rareté | Liste officielle                                                        |
| ------------- | ------------------ | ------ | ----------------------------------------------------------------------- |
| ST01-015_p2   | Gum-Gum Jet Pistol | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST01-015) |
| ST02-008_p2   | Scratchmen Apoo    | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST02-008) |

</details>

<details><summary><strong>1st ANNIVERSARY SET</strong> (1)</summary>

| Impression JP | Carte | Rareté | Liste officielle                                                        |
| ------------- | ----- | ------ | ----------------------------------------------------------------------- |
| OP03-013_p3   | Marco | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP03-013) |

</details>

<details><summary><strong>2nd ANNIVERSARY SET</strong> (1)</summary>

| Impression JP | Carte | Rareté | Liste officielle                                                        |
| ------------- | ----- | ------ | ----------------------------------------------------------------------- |
| OP03-044_p3   | Kaya  | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP03-044) |

</details>

<details><summary><strong>8 Pack Battle 2024 — prix du vainqueur</strong> (1)</summary>

| Impression JP | Carte | Rareté | Liste officielle                                                        |
| ------------- | ----- | ------ | ----------------------------------------------------------------------- |
| ST10-004_p1   | Sanji | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST10-004) |

</details>

<details><summary><strong>8 Pack Battle avril 2026</strong> (1)</summary>

| Impression JP | Carte           | Rareté | Liste officielle                                                        |
| ------------- | --------------- | ------ | ----------------------------------------------------------------------- |
| EB02-035_p2   | Sanji & Pudding | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=EB02-035) |

</details>

<details><summary><strong>8 Pack Battle octobre 2026</strong> (1)</summary>

| Impression JP | Carte          | Rareté | Liste officielle                                                        |
| ------------- | -------------- | ------ | ----------------------------------------------------------------------- |
| OP16-034_p2   | Monkey.D.Luffy | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP16-034) |

</details>

<details><summary><strong>BANDAI CARD GAMES Fest 24-25 World Tour — cadeau de visite</strong> (1)</summary>

| Impression JP | Carte               | Rareté | Liste officielle                                                     |
| ------------- | ------------------- | ------ | -------------------------------------------------------------------- |
| P-080         | モンキー・D・ルフィ | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-080) |

</details>

<details><summary><strong>BANDAI CARD GAMES Fest23-24 World Tour TOUR FINAL in JAPAN — cadeau de visite</strong> (1)</summary>

| Impression JP | Carte          | Rareté | Liste officielle                                                     |
| ------------- | -------------- | ------ | -------------------------------------------------------------------- |
| P-041_p4      | Monkey.D.Luffy | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-041) |

</details>

<details><summary><strong>Campagne Nami numérotée</strong> (1)</summary>

| Impression JP | Carte | Rareté | Liste officielle                                                        |
| ------------- | ----- | ------ | ----------------------------------------------------------------------- |
| OP08-106_p3   | Nami  | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP08-106) |

</details>

<details><summary><strong>Championship 2022 qualifs — prix du top 16</strong> (1)</summary>

| Impression JP | Carte        | Rareté | Liste officielle                                                        |
| ------------- | ------------ | ------ | ----------------------------------------------------------------------- |
| ST01-013_p5   | Roronoa Zoro | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST01-013) |

</details>

<details><summary><strong>Championship 2023 1e qualifs régional — prix du top 16</strong> (1)</summary>

| Impression JP | Carte     | Rareté | Liste officielle                                                        |
| ------------- | --------- | ------ | ----------------------------------------------------------------------- |
| OP02-114_p3   | Borsalino | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP02-114) |

</details>

<details><summary><strong>Championship 2023 1e qualifs régional — prix du top 8</strong> (1)</summary>

| Impression JP | Carte | Rareté | Liste officielle                                                        |
| ------------- | ----- | ------ | ----------------------------------------------------------------------- |
| OP02-096_p3   | Kuzan | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP02-096) |

</details>

<details><summary><strong>Championship 2023 1e qualifs 決勝 — prix du top 32</strong> (1)</summary>

| Impression JP | Carte    | Rareté | Liste officielle                                                        |
| ------------- | -------- | ------ | ----------------------------------------------------------------------- |
| OP02-099_p4   | Sakazuki | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP02-099) |

</details>

<details><summary><strong>Championship 2023 2e qualifs régional — prix du top 16</strong> (1)</summary>

| Impression JP | Carte               | Rareté | Liste officielle                                                        |
| ------------- | ------------------- | ------ | ----------------------------------------------------------------------- |
| ST10-013_p2   | Eustass"Captain"Kid | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST10-013) |

</details>

<details><summary><strong>Championship 25-26 Season2 決勝 — prix du top 32</strong> (1)</summary>

| Impression JP | Carte          | Rareté | Liste officielle                                                        |
| ------------- | -------------- | ------ | ----------------------------------------------------------------------- |
| OP13-118_p5   | Monkey.D.Luffy | SEC    | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP13-118) |

</details>

<details><summary><strong>Championship 25-26Season 2 phase finale — prix des premiers</strong> (1)</summary>

| Impression JP | Carte         | Rareté | Liste officielle                                                        |
| ------------- | ------------- | ------ | ----------------------------------------------------------------------- |
| OP13-119_p5   | Portgas.D.Ace | SEC    | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP13-119) |

</details>

<details><summary><strong>Championship 25-26Season 2 régional決勝 — prix de qualification</strong> (1)</summary>

| Impression JP | Carte | Rareté | Liste officielle                                                        |
| ------------- | ----- | ------ | ----------------------------------------------------------------------- |
| OP13-120_p5   | Sabo  | SEC    | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP13-120) |

</details>

<details><summary><strong>Championship Set 2023(anciens Empereurs)</strong> (1)</summary>

| Impression JP | Carte          | Rareté | Liste officielle                                                        |
| ------------- | -------------- | ------ | ----------------------------------------------------------------------- |
| OP02-001_p3   | Edward.Newgate | L      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP02-001) |

</details>

<details><summary><strong>Extra Grand Battle octobre 2026 — prix des premiers</strong> (1)</summary>

| Impression JP | Carte                  | Rareté | Liste officielle                                                        |
| ------------- | ---------------------- | ------ | ----------------------------------------------------------------------- |
| OP17-054_p2   | Miss Buckingham Stussy | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP17-054) |

</details>

<details><summary><strong>Extra Grand Battle octobre 2026 — prix du vainqueur</strong> (1)</summary>

| Impression JP | Carte          | Rareté | Liste officielle                                                        |
| ------------- | -------------- | ------ | ----------------------------------------------------------------------- |
| ST30-012_p2   | Monkey.D.Luffy | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST30-012) |

</details>

<details><summary><strong>Flagship Battle 2022 — prix du top 8</strong> (1)</summary>

| Impression JP | Carte             | Rareté | Liste officielle                                                        |
| ------------- | ----------------- | ------ | ----------------------------------------------------------------------- |
| ST01-006_p6   | Tony Tony.Chopper | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST01-006) |

</details>

<details><summary><strong>Flagship Battle 2022 — prix du vainqueur</strong> (1)</summary>

| Impression JP | Carte          | Rareté | Liste officielle                                                        |
| ------------- | -------------- | ------ | ----------------------------------------------------------------------- |
| ST01-001_p3   | Monkey.D.Luffy | L      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST01-001) |

</details>

<details><summary><strong>Flagship Battle avril 2023 — prix du top 8</strong> (1)</summary>

| Impression JP | Carte | Rareté | Liste officielle                                                        |
| ------------- | ----- | ------ | ----------------------------------------------------------------------- |
| ST04-005_p2   | Queen | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST04-005) |

</details>

<details><summary><strong>Flagship Battle avril 2026 — prix des premiers</strong> (1)</summary>

| Impression JP | Carte | Rareté | Liste officielle                                                        |
| ------------- | ----- | ------ | ----------------------------------------------------------------------- |
| OP15-060_p2   | Enel  | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP15-060) |

</details>

<details><summary><strong>Flagship Battle avril 2026 — prix du vainqueur</strong> (1)</summary>

| Impression JP | Carte          | Rareté | Liste officielle                                                        |
| ------------- | -------------- | ------ | ----------------------------------------------------------------------- |
| EB04-061_p2   | Monkey.D.Luffy | SEC    | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=EB04-061) |

</details>

<details><summary><strong>Flagship Battle janvier 2026 — prix du top 8</strong> (1)</summary>

| Impression JP | Carte          | Rareté | Liste officielle                                                        |
| ------------- | -------------- | ------ | ----------------------------------------------------------------------- |
| OP13-108_p2   | Jewelry Bonney | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP13-108) |

</details>

<details><summary><strong>Flagship Battle janvier 2027 — prix des premiers</strong> (1)</summary>

| Impression JP | Carte | Rareté | Liste officielle                                                        |
| ------------- | ----- | ------ | ----------------------------------------------------------------------- |
| OP17-048_p2   | Shiki | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP17-048) |

</details>

<details><summary><strong>Flagship Battle janvier 2027 — prix du vainqueur</strong> (1)</summary>

| Impression JP | Carte          | Rareté | Liste officielle                                                        |
| ------------- | -------------- | ------ | ----------------------------------------------------------------------- |
| OP18-119_p3   | Saint Shamrock | SEC    | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP18-119) |

</details>

<details><summary><strong>Flagship Battle juillet 2023 — prix du top 8</strong> (1)</summary>

| Impression JP | Carte | Rareté | Liste officielle                                                        |
| ------------- | ----- | ------ | ----------------------------------------------------------------------- |
| OP02-098_p3   | Koby  | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP02-098) |

</details>

<details><summary><strong>Flagship Battle juillet 2023 — prix du vainqueur</strong> (1)</summary>

| Impression JP | Carte  | Rareté | Liste officielle                                                        |
| ------------- | ------ | ------ | ----------------------------------------------------------------------- |
| OP01-120_p4   | Shanks | SEC    | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP01-120) |

</details>

<details><summary><strong>Flagship Battle juillet 2024 — prix du top 8</strong> (1)</summary>

| Impression JP | Carte  | Rareté | Liste officielle                                                        |
| ------------- | ------ | ------ | ----------------------------------------------------------------------- |
| OP04-112_p2   | Yamato | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP04-112) |

</details>

<details><summary><strong>Flagship Battle juillet 2026 — prix du top 8</strong> (1)</summary>

| Impression JP | Carte        | Rareté | Liste officielle                                                        |
| ------------- | ------------ | ------ | ----------------------------------------------------------------------- |
| OP15-113_p2   | Roronoa Zoro | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP15-113) |

</details>

<details><summary><strong>Flagship Battle juillet 2026 — prix du vainqueur</strong> (1)</summary>

| Impression JP | Carte       | Rareté | Liste officielle                                                        |
| ------------- | ----------- | ------ | ----------------------------------------------------------------------- |
| OP16-032_p2   | Boa Hancock | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP16-032) |

</details>

<details><summary><strong>Flagship Battle octobre 2023 — prix du top 8</strong> (1)</summary>

| Impression JP | Carte            | Rareté | Liste officielle                                                        |
| ------------- | ---------------- | ------ | ----------------------------------------------------------------------- |
| ST07-010_p2   | Charlotte Linlin | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST07-010) |

</details>

<details><summary><strong>Flagship Battle octobre 2023 — prix du vainqueur</strong> (1)</summary>

| Impression JP | Carte | Rareté | Liste officielle                                                        |
| ------------- | ----- | ------ | ----------------------------------------------------------------------- |
| OP01-094_p3   | Kaido | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP01-094) |

</details>

<details><summary><strong>Flagship Battle octobre 2026 — prix des premiers</strong> (1)</summary>

| Impression JP | Carte        | Rareté | Liste officielle                                                        |
| ------------- | ------------ | ------ | ----------------------------------------------------------------------- |
| OP17-027_p2   | Benn.Beckman | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP17-027) |

</details>

<details><summary><strong>Flagship Battle octobre 2026 — prix du vainqueur</strong> (1)</summary>

| Impression JP | Carte          | Rareté | Liste officielle                                                        |
| ------------- | -------------- | ------ | ----------------------------------------------------------------------- |
| ST32-003_p1   | Dracule Mihawk | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST32-003) |

</details>

<details><summary><strong>Ichiban Kuji ONE PIECE CARD GAME — cadeau d’achat</strong> (1)</summary>

| Impression JP | Carte          | Rareté | Liste officielle                                                        |
| ------------- | -------------- | ------ | ----------------------------------------------------------------------- |
| OP13-001_p1   | Monkey.D.Luffy | L      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP13-001) |

</details>

<details><summary><strong>MOS Burger — carte de campagne partenaire</strong> (1)</summary>

| Impression JP | Carte               | Rareté | Liste officielle                                                     |
| ------------- | ------------------- | ------ | -------------------------------------------------------------------- |
| P-080_p1      | モンキー・D・ルフィ | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-080) |

</details>

<details><summary><strong>ONE PIECE CARD GAME 1st ANNIVERSARY COMPLETE GUIDE — carte bonus</strong> (1)</summary>

| Impression JP | Carte    | Rareté | Liste officielle                                                     |
| ------------- | -------- | ------ | -------------------------------------------------------------------- |
| P-040         | カイドウ | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-040) |

</details>

<details><summary><strong>ONE PIECE CARD GAME SOUND LOADER Volume.2 — carte bonus</strong> (1)</summary>

| Impression JP | Carte | Rareté | Liste officielle                                                        |
| ------------- | ----- | ------ | ----------------------------------------------------------------------- |
| OP05-098_p2   | Enel  | L      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP05-098) |

</details>

<details><summary><strong>ONE PIECE Gakuen tome 10 — supplément</strong> (1)</summary>

| Impression JP | Carte         | Rareté | Liste officielle                                                        |
| ------------- | ------------- | ------ | ----------------------------------------------------------------------- |
| OP12-106_p2   | Trafalgar Law | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP12-106) |

</details>

<details><summary><strong>ONE PIECE magazine Weekly Shōnen Jump & ONE PIECE 020​ — supplément</strong> (1)</summary>

| Impression JP | Carte          | Rareté | Liste officielle                                                        |
| ------------- | -------------- | ------ | ----------------------------------------------------------------------- |
| ST21-014_p2   | Monkey.D.Luffy | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST21-014) |

</details>

<details><summary><strong>Playmat officiel Nefertari Vivi</strong> (1)</summary>

| Impression JP | Carte          | Rareté | Liste officielle                                                        |
| ------------- | -------------- | ------ | ----------------------------------------------------------------------- |
| OP13-012_p1   | Nefeltari Vivi | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP13-012) |

</details>

<details><summary><strong>Premium Card Collection - Best Selection vol.1 -</strong> (1)</summary>

| Impression JP | Carte       | Rareté | Liste officielle                                                        |
| ------------- | ----------- | ------ | ----------------------------------------------------------------------- |
| ST05-014_p3   | Buena Festa | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST05-014) |

</details>

<details><summary><strong>Rencontre (交流会) janvier 2025 — cadeau</strong> (1)</summary>

| Impression JP | Carte        | Rareté | Liste officielle                                                     |
| ------------- | ------------ | ------ | -------------------------------------------------------------------- |
| P-087         | ニコ・ロビン | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-087) |

</details>

<details><summary><strong>Rencontre (交流会) janvier 2026 — cadeau</strong> (1)</summary>

| Impression JP | Carte  | Rareté | Liste officielle                                                     |
| ------------- | ------ | ------ | -------------------------------------------------------------------- |
| P-118         | リリス | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-118) |

</details>

<details><summary><strong>Rencontre (交流会) janvier 2027 — cadeau</strong> (1)</summary>

| Impression JP | Carte       | Rareté | Liste officielle                                                     |
| ------------- | ----------- | ------ | -------------------------------------------------------------------- |
| P-162         | Mr.プリンス | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-162) |

</details>

<details><summary><strong>Rencontre (交流会) novembre 2025 — cadeau</strong> (1)</summary>

| Impression JP | Carte          | Rareté | Liste officielle                                                     |
| ------------- | -------------- | ------ | -------------------------------------------------------------------- |
| P-114         | ロロノア・ゾロ | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-114) |

</details>

<details><summary><strong>Rencontre (交流会) novembre 2026 — cadeau</strong> (1)</summary>

| Impression JP | Carte              | Rareté | Liste officielle                                                     |
| ------------- | ------------------ | ------ | -------------------------------------------------------------------- |
| P-160         | ネフェルタリ・ビビ | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-160) |

</details>

<details><summary><strong>Rencontre (交流会) septembre 2024 — cadeau</strong> (1)</summary>

| Impression JP | Carte                | Rareté | Liste officielle                                                     |
| ------------- | -------------------- | ------ | -------------------------------------------------------------------- |
| P-086         | トラファルガー・ロー | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-086) |

</details>

<details><summary><strong>Saikyō Jump numéro d’avril — supplément (4/3/2024)</strong> (1)</summary>

| Impression JP | Carte            | Rareté | Liste officielle                                                     |
| ------------- | ---------------- | ------ | -------------------------------------------------------------------- |
| P-066         | ボア・ハンコック | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-066) |

</details>

<details><summary><strong>Saikyō Jump numéro d’avril — supplément (4/3/2026)</strong> (1)</summary>

| Impression JP | Carte    | Rareté | Liste officielle                                                     |
| ------------- | -------- | ------ | -------------------------------------------------------------------- |
| P-121         | ブルック | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-121) |

</details>

<details><summary><strong>Saikyō Jump numéro d’octobre — supplément (4/9/2025)</strong> (1)</summary>

| Impression JP | Carte                 | Rareté | Liste officielle                                                     |
| ------------- | --------------------- | ------ | -------------------------------------------------------------------- |
| P-109         | ポートガス・D・エース | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-109) |

</details>

<details><summary><strong>Saikyō Jump numéro de janvier — supplément (4/12/2023)</strong> (1)</summary>

| Impression JP | Carte        | Rareté | Liste officielle                                                     |
| ------------- | ------------ | ------ | -------------------------------------------------------------------- |
| P-064         | 光月モモの助 | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-064) |

</details>

<details><summary><strong>Saikyō Jump numéro de janvier — supplément (4/12/2025)</strong> (1)</summary>

| Impression JP | Carte        | Rareté | Liste officielle                                                     |
| ------------- | ------------ | ------ | -------------------------------------------------------------------- |
| P-116         | ニコ・ロビン | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-116) |

</details>

<details><summary><strong>Saikyō Jump numéro de juillet — supplément (4/6/2025)</strong> (1)</summary>

| Impression JP | Carte  | Rareté | Liste officielle                                                     |
| ------------- | ------ | ------ | -------------------------------------------------------------------- |
| P-095         | サンジ | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-095) |

</details>

<details><summary><strong>Saikyō Jump numéro de juillet — supplément (4/6/2026)</strong> (1)</summary>

| Impression JP | Carte      | Rareté | Liste officielle                                                     |
| ------------- | ---------- | ------ | -------------------------------------------------------------------- |
| P-151         | スモーカー | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-151) |

</details>

<details><summary><strong>Standard Battle décembre 2026 — prix du vainqueur</strong> (1)</summary>

| Impression JP | Carte | Rareté | Liste officielle                                                        |
| ------------- | ----- | ------ | ----------------------------------------------------------------------- |
| EB05-050_p1   | Atlas | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=EB05-050) |

</details>

<details><summary><strong>Standard Battle juin — prix du vainqueur</strong> (1)</summary>

| Impression JP | Carte              | Rareté | Liste officielle                                                        |
| ------------- | ------------------ | ------ | ----------------------------------------------------------------------- |
| ST01-015_p3   | Gum-Gum Jet Pistol | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST01-015) |

</details>

<details><summary><strong>Standard Battle mars — prix du vainqueur</strong> (1)</summary>

| Impression JP | Carte          | Rareté | Liste officielle                                                        |
| ------------- | -------------- | ------ | ----------------------------------------------------------------------- |
| ST03-005_p2   | Dracule Mihawk | C      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST03-005) |

</details>

<details><summary><strong>Standard Battle mars 2024 — prix du vainqueur</strong> (1)</summary>

| Impression JP | Carte         | Rareté | Liste officielle                                                     |
| ------------- | ------------- | ------ | -------------------------------------------------------------------- |
| P-017_p2      | Trafalgar Law | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-017) |

</details>

<details><summary><strong>Standard Battle mars 2026 — prix du vainqueur</strong> (1)</summary>

| Impression JP | Carte                  | Rareté | Liste officielle                                                        |
| ------------- | ---------------------- | ------ | ----------------------------------------------------------------------- |
| OP14-087_p2   | Miss.Valentine(Mikita) | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP14-087) |

</details>

<details><summary><strong>Standard Battle Pack Vol.5</strong> (1)</summary>

| Impression JP | Carte               | Rareté | Liste officielle                                                        |
| ------------- | ------------------- | ------ | ----------------------------------------------------------------------- |
| ST02-013_p3   | Eustass"Captain"Kid | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST02-013) |

</details>

<details><summary><strong>Standard Battle Pack Vol.9</strong> (1)</summary>

| Impression JP | Carte             | Rareté | Liste officielle                                                        |
| ------------- | ----------------- | ------ | ----------------------------------------------------------------------- |
| OP06-047_p2   | Charlotte Pudding | R      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP06-047) |

</details>

<details><summary><strong>Standard Battle septembre 2026 — prix du vainqueur</strong> (1)</summary>

| Impression JP | Carte      | Rareté | Liste officielle                                                        |
| ------------- | ---------- | ------ | ----------------------------------------------------------------------- |
| OP16-092_p1   | Nico Robin | UC     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=OP16-092) |

</details>

<details><summary><strong>V Jump numéro d’avril — supplément (20/2/2026)</strong> (1)</summary>

| Impression JP | Carte  | Rareté | Liste officielle                                                     |
| ------------- | ------ | ------ | -------------------------------------------------------------------- |
| P-120         | サンジ | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-120) |

</details>

<details><summary><strong>V Jump numéro d’avril — supplément (21/2/2024)</strong> (1)</summary>

| Impression JP | Carte              | Rareté | Liste officielle                                                     |
| ------------- | ------------------ | ------ | -------------------------------------------------------------------- |
| P-067         | ユースタス・キッド | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-067) |

</details>

<details><summary><strong>V Jump numéro d’octobre — offre par correspondance</strong> (1)</summary>

| Impression JP | Carte          | Rareté | Liste officielle                                                        |
| ------------- | -------------- | ------ | ----------------------------------------------------------------------- |
| ST12-003_p1   | Dracule Mihawk | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST12-003) |

</details>

<details><summary><strong>V Jump numéro d’octobre — supplément (21/8/2023)</strong> (1)</summary>

| Impression JP | Carte | Rareté | Liste officielle                                                     |
| ------------- | ----- | ------ | -------------------------------------------------------------------- |
| P-044         | Sabo  | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-044) |

</details>

<details><summary><strong>V Jump numéro d’octobre — supplément (21/8/2025)</strong> (1)</summary>

| Impression JP | Carte               | Rareté | Liste officielle                                                     |
| ------------- | ------------------- | ------ | -------------------------------------------------------------------- |
| P-108         | モンキー・D・ルフィ | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-108) |

</details>

<details><summary><strong>V Jump numéro de janvier — supplément (21/11/2023)</strong> (1)</summary>

| Impression JP | Carte | Rareté | Liste officielle                                                     |
| ------------- | ----- | ------ | -------------------------------------------------------------------- |
| P-063         | Jinbe | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-063) |

</details>

<details><summary><strong>V Jump numéro de juillet — supplément (19/5/2023)</strong> (1)</summary>

| Impression JP | Carte                | Rareté | Liste officielle                                                     |
| ------------- | -------------------- | ------ | -------------------------------------------------------------------- |
| P-038         | トラファルガー・ロー | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-038) |

</details>

<details><summary><strong>V Jump numéro de juillet — supplément (21/5/2025)</strong> (1)</summary>

| Impression JP | Carte          | Rareté | Liste officielle                                                     |
| ------------- | -------------- | ------ | -------------------------------------------------------------------- |
| P-094         | ロロノア・ゾロ | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-094) |

</details>

<details><summary><strong>V Jump numéro de juillet — supplément (21/5/2026)</strong> (1)</summary>

| Impression JP | Carte  | Rareté | Liste officielle                                                     |
| ------------- | ------ | ------ | -------------------------------------------------------------------- |
| P-150         | クザン | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-150) |

</details>

<details><summary><strong>Weekly Shōnen Jump — supplément (15/10/2024)</strong> (1)</summary>

| Impression JP | Carte | Rareté | Liste officielle                                                     |
| ------------- | ----- | ------ | -------------------------------------------------------------------- |
| P-084         | Buggy | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-084) |

</details>

<details><summary><strong>Weekly Shōnen Jump n° 19 — offre par correspondance (7/4/2025)</strong> (1)</summary>

| Impression JP | Carte          | Rareté | Liste officielle                                                        |
| ------------- | -------------- | ------ | ----------------------------------------------------------------------- |
| ST01-012_p7   | Monkey.D.Luffy | SR     | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=ST01-012) |

</details>

<details><summary><strong>Weekly Shōnen Jump n° 33 — supplément — offre par correspondance (13/7/2026)</strong> (1)</summary>

| Impression JP | Carte               | Rareté | Liste officielle                                                     |
| ------------- | ------------------- | ------ | -------------------------------------------------------------------- |
| P-159_p1      | モンキー・D・ルフィ | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-159) |

</details>

<details><summary><strong>Weekly Shōnen Jump n° 33 — supplément (13/7/2026)</strong> (1)</summary>

| Impression JP | Carte               | Rareté | Liste officielle                                                     |
| ------------- | ------------------- | ------ | -------------------------------------------------------------------- |
| P-159         | モンキー・D・ルフィ | P      | [liste](https://www.onepiece-cardgame.com/cardlist/?freewords=P-159) |

</details>

## Exclusivités chinoises

Impressions de la liste officielle chinoise sans impression japonaise correspondante. Le site chinois ne donne pas d’identifiant de variante : la colonne « Variante » reprend le suffixe du nom de son image.

<details><summary><strong>Carte promo (宣传卡)</strong> (178)</summary>

| Numéro    | Carte                                                             | Variante                                                              | Image                                                                                                                                          |
| --------- | ----------------------------------------------------------------- | --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| EB01-007  | Yamato                                                            | _02                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1752456502648EB01-007_02.png)                                                           |
| EB01-027  | Mr.1(Daz.Bonez)                                                   | _02                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1756711509122EB01-027_02.png)                                                           |
| EB02-002  | Sabo                                                              | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1758520803083EB02-002_01.png)                                                           |
| EB02-002  | Sabo                                                              | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1764216566364EB02-002_01.png)                                                           |
| EB02-002  | Sabo                                                              | _02                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1765186035371EB02-002_02.png)                                                           |
| EB03-052  | Shirahoshi                                                        | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/dad9cd6e6a404036ac262a4da48522bb/EB03-052_01.png)                                       |
| EB04-011  | Scaled Neptunian                                                  | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/3b0ef857e88840a99d78bfb07c0a88d2/EB04-011_01.png)                                       |
| EB04-023  | Chaka & Pell                                                      | _02                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1782872145810EB04-023_02.png)                                                           |
| EB04-030  | Kaido                                                             | 5830d5159ad34db4b00668d90e0e111b                                      | [image](https://source.windoent.com/OnePiecePc/Picture/5830d5159ad34db4b00668d90e0e111b.png)                                                   |
| OP01-006  | Otama                                                             | _02                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1734503315612OP01-006_02.png)                                                           |
| OP01-033  | Izo                                                               | _d                                                                    | [image](https://source.windoent.com/OnePiecePc/Picture/1711006542843OP01-033_d.png)                                                            |
| OP01-035  | Okiku                                                             | _d                                                                    | [image](https://source.windoent.com/OnePiecePc/Picture/1711006559548OP01-035_d.png)                                                            |
| OP01-039  | Killer                                                            | —                                                                     | [image](https://source.windoent.com/OnePiecePc/Picture/1727243070222OP01-039.png)                                                              |
| OP01-070  | Dracule Mihawk                                                    | _logo_d%282%29                                                        | [image](https://source.windoent.com/OnePiecePc/Picture/1721287511227OP01-070_logo_d%282%29.png)                                                |
| OP01-079  | Ms. All Sunday                                                    | SP                                                                    | [image](https://source.windoent.com/OnePiecePc/Picture/1695091303515OP01-079SP.png)                                                            |
| OP01-093  | Ulti                                                              | SP                                                                    | [image](https://source.windoent.com/OnePiecePc/Picture/1695091365207OP01-093SP.png)                                                            |
| OP01-114  | X.Drake                                                           | —                                                                     | [image](https://source.windoent.com/OnePiecePc/Picture/1727243183278OP01-114.png)                                                              |
| OP03-026  | Kuroobi                                                           | P                                                                     | [image](https://source.windoent.com/OnePiecePc/Picture/1691142212080OP03-026P.png)                                                             |
| OP03-032  | Buggy                                                             | P                                                                     | [image](https://source.windoent.com/OnePiecePc/Picture/1691142188966OP03-032P.png)                                                             |
| OP03-050  | Boodle                                                            | P                                                                     | [image](https://source.windoent.com/OnePiecePc/Picture/1691142200074OP03-050P.png)                                                             |
| OP03-069  | Minorhinoceros                                                    | P                                                                     | [image](https://source.windoent.com/OnePiecePc/Picture/1691142188974OP03-069P.png)                                                             |
| OP03-070  | Monkey.D.Luffy                                                    | P                                                                     | [image](https://source.windoent.com/OnePiecePc/Picture/1691142212083OP03-070P.png)                                                             |
| OP03-070  | Monkey.D.Luffy                                                    | _02                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1726740024205OP03-070_02.png)                                                           |
| OP03-081  | Kalifa                                                            | SP                                                                    | [image](https://source.windoent.com/OnePiecePc/Picture/1691142188977OP03-081SP.png)                                                            |
| OP03-088  | Fukurou                                                           | d                                                                     | [image](https://source.windoent.com/OnePiecePc/Picture/1709103394189OP03-088d.png)                                                             |
| OP03-088  | Fukurou                                                           | _03                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1716795635265OP03-088_03.png)                                                           |
| OP03-091  | Helmeppo                                                          | P                                                                     | [image](https://source.windoent.com/OnePiecePc/Picture/1691142200077OP03-091P.png)                                                             |
| OP03-102  | Sanji                                                             | SP                                                                    | [image](https://source.windoent.com/OnePiecePc/Picture/1694420619787OP03-102SP.png)                                                            |
| OP03-102  | Sanji                                                             | _03                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1716795701760OP03-102_03.png)                                                           |
| OP03-109  | Charlotte Chiffon                                                 | P                                                                     | [image](https://source.windoent.com/OnePiecePc/Picture/1691142188986OP03-109P.png)                                                             |
| OP03-114  | Charlotte Linlin                                                  | _03                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1722421496804OP03-114_03.png)                                                           |
| OP03-116  | Shirahoshi                                                        | _03                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1716795780155OP03-116_03.png)                                                           |
| OP03-116  | Shirahoshi                                                        | _08                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1730358768108OP03-116_08.png)                                                           |
| OP04-044  | Kaido                                                             | SP                                                                    | [image](https://source.windoent.com/OnePiecePc/Picture/1691142212083OP04-044SP.png)                                                            |
| OP04-100  | Capone"Gang"Bege                                                  | —                                                                     | [image](https://source.windoent.com/OnePiecePc/Picture/1727243240372OP04-100.png)                                                              |
| OP05-004  | Emporio.Ivankov                                                   | OP                                                                    | [image](https://source.windoent.com/OnePiecePc/Picture/1700014169760OP05-004OP.png)                                                            |
| OP05-004  | Emporio.Ivankov                                                   | _03                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1752456502658OP05-004_03.png)                                                           |
| OP05-025  | Gladius                                                           | OP                                                                    | [image](https://source.windoent.com/OnePiecePc/Picture/1700014240818OP05-025OP.png)                                                            |
| OP05-030  | Donquixote Rosinante                                              | _02                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1752456502661OP05-030_02.png)                                                           |
| OP05-036  | Monet                                                             | _02                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1730358768112OP05-036_02.png)                                                           |
| OP05-042  | Issho                                                             | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1752456502662OP05-042_01.png)                                                           |
| OP05-047  | Basil Hawkins                                                     | OP                                                                    | [image](https://source.windoent.com/OnePiecePc/Picture/1700014324756OP05-047OP.png)                                                            |
| OP05-062  | O-Nami                                                            | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1750755831838OP05-062_01.png)                                                           |
| OP05-086  | Nefeltari Vivi                                                    | _02                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1752456502663OP05-086_02.png)                                                           |
| OP05-087  | Hakuba                                                            | OP                                                                    | [image](https://source.windoent.com/OnePiecePc/Picture/1700014616138OP05-087OP.png)                                                            |
| OP05-102  | Gedatsu                                                           | _03                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1752456502664OP05-102_03.png)                                                           |
| OP05-104  | Conis                                                             | OP                                                                    | [image](https://source.windoent.com/OnePiecePc/Picture/1700014692316OP05-104OP.png)                                                            |
| OP05-105  | Satori                                                            | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1752456502665OP05-105_01.png)                                                           |
| OP06-025  | Camie                                                             | _03                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1752456502665OP06-025_03.png)                                                           |
| OP06-069  | Vinsmoke Reiju                                                    | —                                                                     | [image](https://source.windoent.com/OnePiecePc/Picture/1727243009770OP06-069.png)                                                              |
| OP06-092  | Brook                                                             | _02                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1752456502667OP06-092_02.png)                                                           |
| OP06-101  | O-Nami                                                            | _05                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1756711613485OP06-101_05.png)                                                           |
| OP06-101  | O-Nami                                                            | _03                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1752456502668OP06-101_03.png)                                                           |
| OP07-015  | Monkey.D.Dragon                                                   | _05                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1772172687845OP07-015_05.png)                                                           |
| OP07-064  | Sanji                                                             | _04                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1752456502670OP07-064_04.png)                                                           |
| OP08-020  | Drum Kingdom                                                      | _02                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1752456502670OP08-020_02.png)                                                           |
| OP08-105  | Jewelry Bonney                                                    | _02                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1736149077022OP08-105_02.png)                                                           |
| OP09-002  | Uta                                                               | _05                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1756711680595OP09-002_05.png)                                                           |
| OP09-002  | Uta                                                               | _03                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1752456502671OP09-002_03.png)                                                           |
| OP09-009  | Benn.Beckman                                                      | _02                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1745464680117OP09-009_02.png)                                                           |
| OP09-033  | Nico Robin                                                        | _03                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1758520893203OP09-033_03.png)                                                           |
| OP09-033  | Nico Robin                                                        | _03                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1764216566372OP09-033_03.png)                                                           |
| OP09-033  | Nico Robin                                                        | _04                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1765186035375OP09-033_04.png)                                                           |
| OP09-043  | Alvida                                                            | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1744870619966OP09-043_01.png)                                                           |
| OP09-068  | Tony Tony.Chopper                                                 | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1758520984637OP09-068_01.png)                                                           |
| OP09-068  | Tony Tony.Chopper                                                 | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1764216566372OP09-068_01.png)                                                           |
| OP09-068  | Tony Tony.Chopper                                                 | _02                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1765186035376OP09-068_02.png)                                                           |
| OP09-069  | Trafalgar Law                                                     | _05                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1756711757233OP09-069_05.png)                                                           |
| OP09-069  | Trafalgar Law                                                     | _03                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1747886944050OP09-069_03.png)                                                           |
| OP09-102  | Professor Clover                                                  | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/41e2e71c3974415295e59179e9aab15b/OP09-102_01.png)                                       |
| OP10-085  | Jesus Burgess                                                     | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1756711852602OP10-085_01.png)                                                           |
| OP10-111  | Monkey.D.Luffy                                                    | _03                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1783250845172OP10-111_03.png)                                                           |
| OP10-113  | Roronoa Zoro                                                      | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1782872145816OP10-113_01.png)                                                           |
| OP11-040  | Monkey.D.Luffy                                                    | _02                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/cd5a863ab09642a69acbf672236f538c/OP11-040_02.png)                                       |
| OP11-049  | Carrot                                                            | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1758521086070OP11-049_01.png)                                                           |
| OP11-049  | Carrot                                                            | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1764216566374OP11-049_01.png)                                                           |
| OP11-049  | Carrot                                                            | _02                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1765186035377OP11-049_02.png)                                                           |
| OP11-084  | Kuzan                                                             | _03                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1758521239440OP11-084_03.png)                                                           |
| OP11-084  | Kuzan                                                             | _02                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1752456502678OP11-084_02.png)                                                           |
| OP11-084  | Kuzan                                                             | _03                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1764216566375OP11-084_03.png)                                                           |
| OP11-084  | Kuzan                                                             | _04                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1765186035377OP11-084_04.png)                                                           |
| OP12-008  | Shanks                                                            | _1                                                                    | [image](https://source.windoent.com/OnePiecePc/Picture/45daf81d38f24ba1be0f2adb1fa820b7/OP12-008_1.png)                                        |
| OP12-008  | Shanks                                                            | _2                                                                    | [image](https://source.windoent.com/OnePiecePc/Picture/262849c43fb140af950ac0407283fa36/OP12-008_2.png)                                        |
| OP12-028  | Kouzuki Hiyori                                                    | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1764216566376OP12-028_01.png)                                                           |
| OP12-028  | Kouzuki Hiyori                                                    | _02                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1764216566376OP12-028_02.png)                                                           |
| OP12-049  | Buggy                                                             | ec62157492e041e08eb01f663b545712                                      | [image](https://source.windoent.com/OnePiecePc/Picture/ec62157492e041e08eb01f663b545712.png)                                                   |
| OP12-062  | Vinsmoke Sora                                                     | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1764216566377OP12-062_01.png)                                                           |
| OP12-069  | Crocodile                                                         | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1752456502740OP12-069_01.png)                                                           |
| OP12-093  | Morley                                                            | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1764216566377OP12-093_01.png)                                                           |
| OP12-106  | Trafalgar Law                                                     | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1764216566377OP12-106_01.png)                                                           |
| OP12-106  | Trafalgar Law                                                     | _02                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1765186035377OP12-106_02.png)                                                           |
| OP12-112  | Baby 5                                                            | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1764216566377OP12-112_01.png)                                                           |
| OP13-002  | Portgas.D.Ace                                                     | _02                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/c7cc8a200c7d4a669f98f70643aa2b97/OP13-002_02.png)                                       |
| OP13-002  | Portgas.D.Ace                                                     | _03                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/9df3264629c14921a5692c8c2b7517e9/OP13-002_03.png)                                       |
| OP13-004  | Sabo                                                              | _04                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/45f466e2bd774f42bc26caa753d5ed55/OP13-004_04.png)                                       |
| OP13-007  | Ace & Sabo & Luffy                                                | _03                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/84e6097728bd4cb885024c6b82b425c6/OP13-007_03.png)                                       |
| OP13-031  | Trafalgar Law                                                     | 13325ea2488548dab4e8dde02e2d9ce1                                      | [image](https://source.windoent.com/OnePiecePc/Picture/13325ea2488548dab4e8dde02e2d9ce1.png)                                                   |
| OP13-040  | I Know You're Strong... So I'll Go All Out from the Very Start!!! | _02                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1780380979346OP13-040_02.png)                                                           |
| OP13-040  | I Know You're Strong... So I'll Go All Out from the Very Start!!! | _03                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1780380979347OP13-040_03.png)                                                           |
| OP13-051  | Boa Hancock                                                       | _1                                                                    | [image](https://source.windoent.com/OnePiecePc/Picture/f5ad153cd4194882877431a0d194572a/OP13-051_1.png)                                        |
| OP13-051  | Boa Hancock                                                       | _2                                                                    | [image](https://source.windoent.com/OnePiecePc/Picture/b68f01e172da4f12b6ed1271ba39152d/OP13-051_2.png)                                        |
| OP13-118  | Monkey.D.Luffy                                                    | _06                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/261d1268323f4e999ae69f0f8e953637/OP13-118_06.png)                                       |
| OP13-119  | Portgas.D.Ace                                                     | _05                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/ffc778a447cd4abc8d9b8f7d13081636/OP13-119_05.png)                                       |
| OP13-120  | Sabo                                                              | _05                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/6f025dce75fd4819a6727dd0716b2c42/OP13-120_05.png)                                       |
| OP14-010  | Basil Hawkins                                                     | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/3246d7aee22a44e3815c13e69ff2bbe9/OP14-010_01.png)                                       |
| OP14-023  | Kikunojo                                                          | _02                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1782872145818OP14-023_02.png)                                                           |
| OP14-027  | Shanks                                                            | 3c89b69b46814a9798d609c443e4ba00                                      | [image](https://source.windoent.com/OnePiecePc/Picture/3c89b69b46814a9798d609c443e4ba00.png)                                                   |
| OP14-069  | Donquixote Doflamingo                                             | _02                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1782872145818OP14-069_02.png)                                                           |
| OP14-069  | Donquixote Doflamingo                                             | _03                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1782872145819OP14-069_03.png)                                                           |
| OP14-119  | Dracule Mihawk                                                    | _03                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1782872145819OP14-119_03.png)                                                           |
| OP15-023  | Arlong                                                            | ed68fe93efa14fdbabc4d9540d5bb113                                      | [image](https://source.windoent.com/OnePiecePc/Picture/ed68fe93efa14fdbabc4d9540d5bb113.png)                                                   |
| OP15-040  | Viola                                                             | dc0b01a820df415e8421513ee485014c                                      | [image](https://source.windoent.com/OnePiecePc/Picture/dc0b01a820df415e8421513ee485014c.png)                                                   |
| OP15-066  | Satori                                                            | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1780380979348OP15-066_01.png)                                                           |
| OP15-067  | Shura                                                             | b3ae0196f19c4fb4a373dc544e2da063                                      | [image](https://source.windoent.com/OnePiecePc/Picture/b3ae0196f19c4fb4a373dc544e2da063.png)                                                   |
| OP15-076  | Lightning Beast Kiten                                             | 63410556f6614baebf2fc53166cd70f3                                      | [image](https://source.windoent.com/OnePiecePc/Picture/63410556f6614baebf2fc53166cd70f3.png)                                                   |
| OP15-108  | Nami                                                              | 6d49d94e97ec4939883b15624a96fbd1                                      | [image](https://source.windoent.com/OnePiecePc/Picture/6d49d94e97ec4939883b15624a96fbd1.png)                                                   |
| OP15-108  | Nami                                                              | _03                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/18b479038ba247a499e6b8f7e7ef3f2a/OP15-108_03.png)                                       |
| OP15-109  | Nico Robin                                                        | 97d02b9801cf4485b792a7575a09d600                                      | [image](https://source.windoent.com/OnePiecePc/Picture/97d02b9801cf4485b792a7575a09d600.png)                                                   |
| OP15-109  | Nico Robin                                                        | _03                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/9d7353d8e98c4a778c4e2c4502d7180e/OP15-109_03.png)                                       |
| OP15-109  | Nico Robin                                                        | _04                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/4cdc03acf7334ec0ae28e96b566d148e/OP15-109_04.png)                                       |
| OP15-109  | Nico Robin                                                        | _05                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/f193b225231e4f099bf1906da338f265/OP15-109_05.png)                                       |
| OP15-109  | Nico Robin                                                        | _06                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/7e58001e8e874db89be0687a6b130a61/OP15-109_06.png)                                       |
| OP15-119  | Monkey.D.Luffy                                                    | 98af512e53d34a0dae39243f5012e99e                                      | [image](https://source.windoent.com/OnePiecePc/Picture/98af512e53d34a0dae39243f5012e99e.png)                                                   |
| OP15-119  | Monkey.D.Luffy                                                    | _03                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/feefbf4fb47b4f98a2b662384b90836a/OP15-119_03.png)                                       |
| OP16-011  | Vista                                                             | 4e74d924596944a6a56f4985768bbac3                                      | [image](https://source.windoent.com/OnePiecePc/Picture/4e74d924596944a6a56f4985768bbac3.png)                                                   |
| OP16-027  | Jinbe                                                             | 9e725b2f3feb4f0abce5919fac44ddeb                                      | [image](https://source.windoent.com/OnePiecePc/Picture/9e725b2f3feb4f0abce5919fac44ddeb.png)                                                   |
| OP16-054  | Mr.1(Daz.Bonez)                                                   | 00e80f0dedfe486a964abc33d0f448b1                                      | [image](https://source.windoent.com/OnePiecePc/Picture/00e80f0dedfe486a964abc33d0f448b1.png)                                                   |
| OP16-079  | Yamato                                                            | 28b590068f5641c6baf9da6b530cc69d                                      | [image](https://source.windoent.com/OnePiecePc/Picture/28b590068f5641c6baf9da6b530cc69d.png)                                                   |
| OP16-081  | Otama                                                             | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/704cebd630f14acd8dcd713191fcf4b0/OP16-081_01.png)                                       |
| OP16-091  | Nami                                                              | 238eb59059df4da5ae8d50978f015336                                      | [image](https://source.windoent.com/OnePiecePc/Picture/238eb59059df4da5ae8d50978f015336.png)                                                   |
| OP16-096  | Yamato                                                            | 3ad82412a58c41319bc74940798276dc                                      | [image](https://source.windoent.com/OnePiecePc/Picture/3ad82412a58c41319bc74940798276dc.png)                                                   |
| OP16-097  | Yamato                                                            | _02                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/6c8599ba994844a8a038c002994a29e9/OP16-097_02.png)                                       |
| OP16-110  | Vasco Shot                                                        | ac85e504b3684d7bb1cd08f02f1305be                                      | [image](https://source.windoent.com/OnePiecePc/Picture/ac85e504b3684d7bb1cd08f02f1305be.png)                                                   |
| OP17-016  | Rakuyo                                                            | f451020eacdc4c02b1d6b681b8654943                                      | [image](https://source.windoent.com/OnePiecePc/Picture/f451020eacdc4c02b1d6b681b8654943.png)                                                   |
| OP17-103  | Charlotte Katakuri                                                | 8cb46042180b4ff99898b4fb5dc295b8                                      | [image](https://source.windoent.com/OnePiecePc/Picture/8cb46042180b4ff99898b4fb5dc295b8.png)                                                   |
| P-001     | Monkey.D.Luffy                                                    | P-01NY                                                                | [image](https://source.windoent.com/OnePiecePc/Picture/1711007000235P-01NY.png)                                                                |
| P-042     | Roronoa Zoro                                                      | %E4%BC%81%E4%B8%9A%E5%BE%AE%E4%BF%A1%E6%88%AA%E5%9B%BE_17579302171090 | [image](https://source.windoent.com/OnePiecePc/Picture/1757930221207%E4%BC%81%E4%B8%9A%E5%BE%AE%E4%BF%A1%E6%88%AA%E5%9B%BE_17579302171090.png) |
| P-092     | Koby                                                              | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1776824441475P-092_01.png)                                                              |
| P-099     | Monkey.D.Luffy                                                    | 5b720b48d60c4464a9668603ffcadcd7                                      | [image](https://source.windoent.com/OnePiecePc/Picture/5b720b48d60c4464a9668603ffcadcd7.png)                                                   |
| P-100     | Marshall.D.Teach                                                  | e16ce84509664824bbc7914a81bc2035                                      | [image](https://source.windoent.com/OnePiecePc/Picture/e16ce84509664824bbc7914a81bc2035.png)                                                   |
| P-107     | Gol.D.Roger                                                       | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1776824441484P-107_01.png)                                                              |
| P-108     | —                                                                 | —                                                                     | [image](https://source.windoent.com/OnePiecePc/Picture/1760937413553P-108.png)                                                                 |
| P-108     | —                                                                 | _1                                                                    | [image](https://source.windoent.com/OnePiecePc/Picture/bf673ace39a74f4e82a2a128bc9c5dfe/P-108_1.png)                                           |
| P-108     | —                                                                 | _2                                                                    | [image](https://source.windoent.com/OnePiecePc/Picture/10d64317c5d649f3b1566f257cc92957/P-108_2.png)                                           |
| P-111     | Nico Robin                                                        | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1776824441486P-111_01.png)                                                              |
| P-111     | Nico Robin                                                        | _02                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/82a2cd7c4ee244aebc627355994560b9/P-111_02.png)                                          |
| P-112     | Nami                                                              | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1776824441486P-112_01.png)                                                              |
| P-113     | Jewelry Bonney                                                    | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1776824441487P-113_01.png)                                                              |
| P-115     | Boa Hancock                                                       | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1782872145824P-115_01.png)                                                              |
| P-116     | —                                                                 | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1782872145825P-116_01.png)                                                              |
| P-118     | —                                                                 | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1782872145825P-118_01.png)                                                              |
| P-119     | Portgas.D.Ace                                                     | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1782872145826P-119_01.png)                                                              |
| P-155     | Trafalgar Law                                                     | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/58605c19c5454b45a5fbeca8d63374ee/P-155_01.png)                                          |
| P-158     | —                                                                 | —                                                                     | [image](https://source.windoent.com/OnePiecePc/Picture/1406b96b69bf4278af5979d4cfa34f65/P-158.png)                                             |
| P-161     | —                                                                 | —                                                                     | [image](https://source.windoent.com/OnePiecePc/Picture/7648a18104a648e0b36bd6f010f20919/P-161.png)                                             |
| PRB02-005 | Monkey.D.Luffy                                                    | 448276249c304139910755269d96460d                                      | [image](https://source.windoent.com/OnePiecePc/Picture/448276249c304139910755269d96460d.png)                                                   |
| ST03-007  | Sentomaru                                                         | _d                                                                    | [image](https://source.windoent.com/OnePiecePc/Picture/1711006740547ST03-007_d.png)                                                            |
| ST04-003  | Kaido                                                             | _06                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1722421644297ST04-003_06.png)                                                           |
| ST04-008  | Jack                                                              | _03                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1716795925110ST04-008_03.png)                                                           |
| ST06-002  | Koby                                                              | SP                                                                    | [image](https://source.windoent.com/OnePiecePc/Picture/1695091492136ST06-002SP.png)                                                            |
| ST06-006  | Tashigi                                                           | _03                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1716796060725ST06-006_03.png)                                                           |
| ST06-012  | Monkey.D.Garp                                                     | _03                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1722421427441ST06-012_03.png)                                                           |
| ST21-004  | Jewelry Bonney                                                    | _02                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1758521550740ST21-004_02.png)                                                           |
| ST21-004  | Jewelry Bonney                                                    | _02                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1764216566380ST21-004_02.png)                                                           |
| ST21-014  | Monkey.D.Luffy                                                    | _03                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1758521442720ST21-014_03.png)                                                           |
| ST21-014  | Monkey.D.Luffy                                                    | _03                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1764216566380ST21-014_03.png)                                                           |
| ST21-014  | Monkey.D.Luffy                                                    | _04                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1758691514640ST21-014_04.png)                                                           |
| ST21-014  | Monkey.D.Luffy                                                    | _06                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1765186035379ST21-014_06.png)                                                           |
| ST21-014  | Monkey.D.Luffy                                                    | _07                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1765186035380ST21-014_07.png)                                                           |
| ST21-015  | Roronoa Zoro                                                      | _02                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1756087711917ST21-015_02.png)                                                           |
| ST22-010  | Portgas.D.Ace                                                     | _02                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1752456502783ST22-010_02.png)                                                           |
| ST29-009  | Nico Robin                                                        | _03                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1780380979354ST29-009_03.png)                                                           |
| ST31-003  | Brook                                                             | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1783303652613ST31-003_01.png)                                                           |
| ST32-005  | Roronoa Zoro                                                      | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1783303652617ST32-005_01.png)                                                           |
| ST33-002  | Sakazuki                                                          | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1783303652618ST33-002_01.png)                                                           |
| ST34-003  | Charlotte Brulee                                                  | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1783303652619ST34-003_01.png)                                                           |
| ST35-003  | Karasu                                                            | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1783303652619ST35-003_01.png)                                                           |
| ST36-004  | Bartolomeo                                                        | _01                                                                   | [image](https://source.windoent.com/OnePiecePc/Picture/1783303652620ST36-004_01.png)                                                           |

</details>

<details><summary><strong>Carte de produit limité (限定商品收录卡牌)</strong> (45)</summary>

| Numéro   | Carte                          | Variante | Image                                                                                                    |
| -------- | ------------------------------ | -------- | -------------------------------------------------------------------------------------------------------- |
| EB02-006 | Yamato                         | _03      | [image](https://source.windoent.com/OnePiecePc/Picture/1764216566369EB02-006_03.png)                     |
| EB03-013 | Carrot                         | _02      | [image](https://source.windoent.com/OnePiecePc/Picture/aea818097a544afebae824f1d13f8b42/EB03-013_02.png) |
| EB03-040 | Kalifa                         | _01      | [image](https://source.windoent.com/OnePiecePc/Picture/9766587aabad4120a46f6b50fdf15481/EB03-040_01.png) |
| EB04-022 | Issho                          | _03      | [image](https://source.windoent.com/OnePiecePc/Picture/ac7fe3eeace543149beb4bdc035c4050/EB04-022_03.png) |
| OP01-013 | Sanji                          | _05      | [image](https://source.windoent.com/OnePiecePc/Picture/1717554788254OP01-013_05.png)                     |
| OP01-016 | Nami                           | P_07     | [image](https://source.windoent.com/OnePiecePc/Picture/1717554901811OP01-016P_07.png)                    |
| OP01-025 | Roronoa Zoro                   | _05      | [image](https://source.windoent.com/OnePiecePc/Picture/1717555011722OP01-025_05.png)                     |
| OP05-086 | Nefeltari Vivi                 | _03      | [image](https://source.windoent.com/OnePiecePc/Picture/1763021593195OP05-086_03.png)                     |
| OP06-086 | Gecko Moria                    | _d       | [image](https://source.windoent.com/OnePiecePc/Picture/1734596796808OP06-086_d.jpg)                      |
| OP07-045 | Jinbe                          | _d       | [image](https://source.windoent.com/OnePiecePc/Picture/1734596849209OP07-045_d.jpg)                      |
| OP09-027 | Sabo                           | _04      | [image](https://source.windoent.com/OnePiecePc/Picture/1766390943024OP09-027_04.png)                     |
| OP09-034 | Perona                         | _03      | [image](https://source.windoent.com/OnePiecePc/Picture/1766390943024OP09-034_03.png)                     |
| OP09-107 | Nico Robin                     | _02      | [image](https://source.windoent.com/OnePiecePc/Picture/1763021593206OP09-107_02.png)                     |
| OP10-045 | Cavendish                      | _03      | [image](https://source.windoent.com/OnePiecePc/Picture/6e8178ff5c0042249efc75fb851a731a/OP10-045_03.png) |
| OP10-056 | Mansherry                      | _01      | [image](https://source.windoent.com/OnePiecePc/Picture/e9ff16432b134bd6a67cd2adbc3c3966/OP10-056_01.png) |
| OP10-057 | Leo                            | _01      | [image](https://source.windoent.com/OnePiecePc/Picture/1764216566373OP10-057_01.png)                     |
| OP10-076 | Baby 5                         | _01      | [image](https://source.windoent.com/OnePiecePc/Picture/1763021593209OP10-076_01.png)                     |
| OP10-111 | Monkey.D.Luffy                 | _02      | [image](https://source.windoent.com/OnePiecePc/Picture/1764216566373OP10-111_02.png)                     |
| OP11-041 | Nami                           | _02      | [image](https://source.windoent.com/OnePiecePc/Picture/1764216566374OP11-041_02.png)                     |
| OP11-054 | Nami                           | _03      | [image](https://source.windoent.com/OnePiecePc/Picture/1763021593211OP11-054_03.png)                     |
| OP11-073 | Charlotte Linlin               | _02      | [image](https://source.windoent.com/OnePiecePc/Picture/1764216566374OP11-073_02.png)                     |
| OP11-106 | Zeus                           | _02      | [image](https://source.windoent.com/OnePiecePc/Picture/1744352236100OP11-106_02.png)                     |
| OP12-018 | Color of the Supreme King Haki | _01      | [image](https://source.windoent.com/OnePiecePc/Picture/1764216566375OP12-018_01.png)                     |
| OP12-022 | Inuarashi                      | _01      | [image](https://source.windoent.com/OnePiecePc/Picture/df98c150d13b46c098bd286672b39c69/OP12-022_01.png) |
| OP12-031 | Tashigi                        | _03      | [image](https://source.windoent.com/OnePiecePc/Picture/1763021593212OP12-031_03.png)                     |
| OP12-071 | Charlotte Pudding              | _01      | [image](https://source.windoent.com/OnePiecePc/Picture/1763021593214OP12-071_01.png)                     |
| OP14-112 | Boa Hancock                    | _04      | [image](https://source.windoent.com/OnePiecePc/Picture/b717fd35d71b48caac1acccce61de3d7/OP14-112_04.png) |
| OP16-085 | Kouzuki Momonosuke             | _02      | [image](https://source.windoent.com/OnePiecePc/Picture/1fb6bed3e842419f9008321794346a0c/OP16-085_02.png) |
| OP17-015 | Marco                          | _01      | [image](https://source.windoent.com/OnePiecePc/Picture/8db032b6571b432f86a8e21381e3088a/OP17-015_01.png) |
| OP17-093 | Monkey.D.Luffy                 | _02      | [image](https://source.windoent.com/OnePiecePc/Picture/7838242f08c84ab08d55e28b9630e5af/OP17-093_02.png) |
| OP17-093 | Monkey.D.Luffy                 | _03      | [image](https://source.windoent.com/OnePiecePc/Picture/d03d6b2b61e644b69e0a3dfd2660a9bf/OP17-093_03.png) |
| P-066    | —                              | _02      | [image](https://source.windoent.com/OnePiecePc/Picture/1763021593216P-066_02.png)                        |
| P-069    | Koala                          | _04      | [image](https://source.windoent.com/OnePiecePc/Picture/1763021593217P-069_04.png)                        |
| P-158    | —                              | _01      | [image](https://source.windoent.com/OnePiecePc/Picture/985ddec87222499bb4b6c68a517b9cc5/P-158_01.png)    |
| ST03-001 | Crocodile                      | —        | [image](https://source.windoent.com/OnePiecePc/Picture/1734597502914ST03-001.jpg)                        |
| ST04-001 | Kaido                          | —        | [image](https://source.windoent.com/OnePiecePc/Picture/1734597493620ST04-001.jpg)                        |
| ST10-006 | Monkey.D.Luffy                 | _03      | [image](https://source.windoent.com/OnePiecePc/Picture/1717555160909ST10-006_03.png)                     |
| ST13-001 | Sabo                           | —        | [image](https://source.windoent.com/OnePiecePc/Picture/1734597483758ST13-001.jpg)                        |
| ST13-001 | Sabo                           | _03      | [image](https://source.windoent.com/OnePiecePc/Picture/1743132482756ST13-001_03.png)                     |
| ST13-002 | Portgas.D.Ace                  | —        | [image](https://source.windoent.com/OnePiecePc/Picture/1734597469329ST13-002.jpg)                        |
| ST13-002 | Portgas.D.Ace                  | _03      | [image](https://source.windoent.com/OnePiecePc/Picture/1743132552645ST13-002_03.png)                     |
| ST13-003 | Monkey.D.Luffy                 | —        | [image](https://source.windoent.com/OnePiecePc/Picture/1734597547757ST13-003.jpg)                        |
| ST13-003 | Monkey.D.Luffy                 | _03      | [image](https://source.windoent.com/OnePiecePc/Picture/1743132607512ST13-003_03.png)                     |
| ST22-003 | Edward.Newgate                 | _02      | [image](https://source.windoent.com/OnePiecePc/Picture/1764216566380ST22-003_02.png)                     |
| ST34-004 | Charlotte Linlin               | _02      | [image](https://source.windoent.com/OnePiecePc/Picture/e8453b9088d84d02a04819f453505e85/ST34-004_02.png) |

</details>

<details><summary><strong>Coffret d’entraînement deluxe (豪华训练套装)</strong> (4)</summary>

| Numéro   | Carte            | Variante | Image                                                                             |
| -------- | ---------------- | -------- | --------------------------------------------------------------------------------- |
| ST15-002 | Edward.Newgate   | —        | [image](https://source.windoent.com/OnePiecePc/Picture/1732685887396ST15-002.png) |
| ST15-004 | Thatch           | —        | [image](https://source.windoent.com/OnePiecePc/Picture/1732685887398ST15-004.png) |
| ST16-005 | Monkey.D.Luffy   | —        | [image](https://source.windoent.com/OnePiecePc/Picture/1732685887408ST16-005.png) |
| ST20-005 | Charlotte Linlin | —        | [image](https://source.windoent.com/OnePiecePc/Picture/1732685887439ST20-005.png) |

</details>

<details><summary><strong>补充包 500年后的未来【OPC-07】</strong> (1)</summary>

| Numéro   | Carte   | Variante | Image                                                                                |
| -------- | ------- | -------- | ------------------------------------------------------------------------------------ |
| OP04-092 | Rebecca | _01      | [image](https://source.windoent.com/OnePiecePc/Picture/1713754293220OP04-092_01.png) |

</details>

<details><summary><strong>补充包 传说的强者【OPC-08】</strong> (1)</summary>

| Numéro   | Carte | Variante | Image                                                                                |
| -------- | ----- | -------- | ------------------------------------------------------------------------------------ |
| OP01-013 | Sanji | _04      | [image](https://source.windoent.com/OnePiecePc/Picture/1720666299237OP01-013_04.png) |

</details>

<details><summary><strong>补充包 最强斗士【OP-17】</strong> (1)</summary>

| Numéro   | Carte | Variante                         | Image                                                                                        |
| -------- | ----- | -------------------------------- | -------------------------------------------------------------------------------------------- |
| OP17-082 | Sanji | a4f88ca68e8740529e54c58b48e7e143 | [image](https://source.windoent.com/OnePiecePc/Picture/a4f88ca68e8740529e54c58b48e7e143.png) |

</details>

<details><summary><strong>补充包 决战之时【OPC-16】</strong> (1)</summary>

| Numéro    | Carte | Variante | Image                                                                                 |
| --------- | ----- | -------- | ------------------------------------------------------------------------------------- |
| PRB02-012 | Nami  | _02      | [image](https://source.windoent.com/OnePiecePc/Picture/1780077899044PRB02-012_02.png) |

</details>

<details><summary><strong>补充包 双璧的霸者【OPC-06】</strong> (1)</summary>

| Numéro   | Carte       | Variante | Image                                                                               |
| -------- | ----------- | -------- | ----------------------------------------------------------------------------------- |
| ST03-013 | Boa Hancock | TR       | [image](https://source.windoent.com/OnePiecePc/Picture/1705891765204ST03-013TR.png) |

</details>

<details><summary><strong>补充包 师徒之绊【OPC-12】</strong> (1)</summary>

| Numéro   | Carte        | Variante | Image                                                                                |
| -------- | ------------ | -------- | ------------------------------------------------------------------------------------ |
| OP10-095 | Roronoa Zoro | _01      | [image](https://source.windoent.com/OnePiecePc/Picture/1752456502677OP10-095_01.png) |

</details>

<details><summary><strong>补充包 新帝降临【OPC-09】</strong> (1)</summary>

| Numéro   | Carte      | Variante | Image                                                                                |
| -------- | ---------- | -------- | ------------------------------------------------------------------------------------ |
| OP04-089 | Bartolomeo | _07      | [image](https://source.windoent.com/OnePiecePc/Picture/1728699687676OP04-089_07.png) |

</details>

<details><summary><strong>补充包 王之血脉【OPC-10】</strong> (1)</summary>

| Numéro   | Carte   | Variante | Image                                                                                |
| -------- | ------- | -------- | ------------------------------------------------------------------------------------ |
| OP07-046 | Sengoku | _02      | [image](https://source.windoent.com/OnePiecePc/Picture/1735798276387OP07-046_02.png) |

</details>

<details><summary><strong>补充包 神之岛的冒险【OPC-15】</strong> (1)</summary>

| Numéro   | Carte         | Variante | Image                                                                             |
| -------- | ------------- | -------- | --------------------------------------------------------------------------------- |
| OP13-067 | Scopper Gaban | —        | [image](https://source.windoent.com/OnePiecePc/Picture/1774257359764OP13-067.png) |

</details>

<details><summary><strong>补充包 神之支配【OP-18】</strong> (1)</summary>

| Numéro   | Carte        | Variante | Image                                                                                                    |
| -------- | ------------ | -------- | -------------------------------------------------------------------------------------------------------- |
| OP18-092 | Roronoa Zoro | _01      | [image](https://source.windoent.com/OnePiecePc/Picture/b043f7fe98534921952a2c55a4630d17/OP18-092_01.png) |

</details>

<details><summary><strong>补充包 继承的意志【OPC-13】</strong> (1)</summary>

| Numéro   | Carte          | Variante | Image                                                                                |
| -------- | -------------- | -------- | ------------------------------------------------------------------------------------ |
| EB02-026 | Nefeltari Vivi | _02      | [image](https://source.windoent.com/OnePiecePc/Picture/1757929283584EB02-026_02.png) |

</details>

<details><summary><strong>补充包 苍海七杰【OPC-14】</strong> (1)</summary>

| Numéro   | Carte      | Variante | Image                                                                                |
| -------- | ---------- | -------- | ------------------------------------------------------------------------------------ |
| OP11-030 | Shirahoshi | _01      | [image](https://source.windoent.com/OnePiecePc/Picture/1764307019908OP11-030_01.png) |

</details>
