# Site

Pages Nuxt dans [`app/`](../app/), stylées avec Tailwind CSS v4 (thème dans [`app/assets/css/main.css`](../app/assets/css/main.css)). Textes de l'interface en français, données des cartes en anglais.

| Page            | Contenu                                                            |
| --------------- | ------------------------------------------------------------------ |
| `/`             | Présentation, recherche, chiffres                                  |
| `/cards`        | Liste filtrable et paginée ; l'URL porte les filtres               |
| `/cards/[code]` | Fiche d'une impression (`?variant=p1`)                             |
| `/sets`         | Sets par famille de produits                                       |
| `/sets/[code]`  | Cartes d'un set, paginées                                          |
| `/api-docs`     | Documentation de l'API, générée depuis `/api/openapi.json`         |
| `/about`        | Non-affiliation, droits, conditions de l'API, données personnelles |

La recherche et les filtres sont des formulaires `GET` : ils fonctionnent aussi sans JavaScript.

## Accessibilité

Vérifié le 2026-11-29 sur ces pages, la page d'erreur et le panneau de filtres ouvert :

- **Contrastes** : chaque texte visible a été comparé à son fond réel (fonds semi-transparents compris) avec le ratio WCAG ; tous atteignent AA (4,5:1, ou 3:1 pour les grands textes). Le gris le plus clair utilisé pour du texte est `slate-400` ; `slate-500` est trop pâle sur ces fonds (3,7:1).
- **Clavier** : lien d'évitement « Aller au contenu », contour de focus visible (`:focus-visible`, cyan) sur liens, boutons et tuiles, bordure cyan sur les champs ; le bouton des filtres sur mobile porte `aria-expanded`.
- **Lecteurs d'écran** : `lang="fr"`, navigation et formulaires nommés, chaque champ a son libellé ; les images des tuiles ont un `alt` vide (le nom et le numéro suivent en texte), celle de la fiche est décrite.
- **Responsive** : aucun défilement horizontal à 320, 375, 768 px et sur ordinateur ; les filtres se replient derrière un bouton sous 768 px.
