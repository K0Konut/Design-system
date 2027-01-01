# KokoDesign

[![KokoDesign](public/og.png)](https://design.costamask.dev)

68 composants Vue prêts à copier, déjà testés en vrai. Chaque fiche montre une démo à régler en direct, le code complet et les limites du composant.

**[Voir le site](https://design.costamask.dev/fr)** · [In English](#in-english)

## Utiliser un composant

Dans un projet Vue avec TypeScript :

```bash
npx shadcn-vue@latest add https://design.costamask.dev/r/base-button.json
```

La commande ajoute le composant, ses dépendances et les styles. Elle est affichée sur chaque fiche, onglet Code. Tailwind n'est pas nécessaire.

La première fois, importe aussi les styles dans `src/main.ts` :

```ts
import './styles/tokens.css'
import './styles/base.css'
```

Le reste (polices, directive `v-reveal`, copie à la main, cas particuliers) est expliqué sur [Utiliser un composant](https://design.costamask.dev/fr/utiliser).

## Le catalogue

| Famille       | Nombre | Exemples                                     |
| ------------- | ------ | -------------------------------------------- |
| Fonds         | 6      | `TopoBackground`, `BrickWall`, `DotField`    |
| Textes animés | 7      | `LetterReveal`, `ScrambleText`, `WordRotate` |
| Animations    | 13     | `BrickReveal`, `BeforeAfter`, `CardStack`    |
| Composants    | 28     | `BaseButton`, `BaseModal`, `BaseMenu`        |
| Formulaires   | 10     | `BaseInput`, `BaseSelect`, `BaseFile`        |
| Mise en page  | 4      | `PageSection`, `BentoGrid`, `PosterGrid`     |

Les animations respectent le réglage « animations réduites » du système.

## Lancer le site en local

Il faut Node 24 ou plus récent.

```bash
npm ci
npm run dev
```

Le site s'ouvre sur http://localhost:5173.

| Commande           | Rôle                                                                              |
| ------------------ | --------------------------------------------------------------------------------- |
| `npm run build`    | Vérifie les types et écrit le site dans `dist/`                                   |
| `npm run preview`  | Sert `dist/` comme en production                                                  |
| `npm run lint`     | Vérifie le code                                                                   |
| `npm test`         | Lance les tests unitaires                                                         |
| `npm run test:e2e` | Teste le site construit dans trois navigateurs (avant : `npx playwright install`) |

## Organisation

| Dossier           | Contenu                                                          |
| ----------------- | ---------------------------------------------------------------- |
| `src/components/` | Les composants, chacun avec sa fiche `.doc.ts`                   |
| `src/styles/`     | Les tokens et les styles de base                                 |
| `src/docs/`       | Le catalogue, les démos et l'installation par commande           |
| `tests/`          | Les tests unitaires et les parcours                              |
| `docs/`           | Les choix du projet, du PRD à l'architecture, et leur historique |

## Support

C'est un projet personnel, partagé tel quel : pas de support promis, et pas de version React.

## Licence

Le code est sous [licence MIT](LICENSE) : tu peux l'utiliser, le modifier et le vendre, en gardant la mention de copyright.

Les polices de `public/fonts/` ont leur propre licence, la SIL Open Font License. Son texte est rangé à côté de chaque police.

## In English

68 Vue components, ready to copy and already tested for real. Each page has a live demo, the full source code and the known limits. [Visit the site](https://design.costamask.dev/en).

In a Vue project with TypeScript, this command adds a component with everything it needs:

```bash
npx shadcn-vue@latest add https://design.costamask.dev/r/base-button.json
```

Then follow [Use a component](https://design.costamask.dev/en/usage) for the one-time setup. The code is under the [MIT license](LICENSE); the fonts are under the SIL Open Font License.
