# API

API publique en lecture seule, sous `/api` (sans numéro de version). Les champs d'une carte sont décrits dans [card-data.md](card-data.md).

## `GET /api/cards/:code`

Une impression par son numéro de carte : l'impression de base par défaut, ou une variante avec `?variant=`.

| Requête                          | Réponse                                |
| -------------------------------- | -------------------------------------- |
| `/api/cards/OP01-001`            | Impression de base `OP01-001`          |
| `/api/cards/OP01-001?variant=p1` | Illustration alternative `OP01-001_p1` |
| `/api/cards/OP01-006?variant=r1` | Réimpression `OP01-006_r1`             |
| `/api/cards/OP01-999`            | 404, carte inconnue                    |
| `/api/cards/OP01-001?variant=p9` | 404, variante inconnue                 |
| `/api/cards/op01-1`              | 400, numéro ou variante mal formé      |

La réponse reprend les champs de la carte (`set` est le code du set), avec en plus :

- `id` : identifiant officiel de l'impression (`OP01-001_p1`) ;
- `variants` : variantes du même numéro, sans l'impression de base (`["p1", "p2"]`).

Le type `CardResponse` est dans [`shared/schemas/card.ts`](../shared/schemas/card.ts).
