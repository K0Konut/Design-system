# 05 — Design system & composants · KokoDesign

> Statut : lot 1 validé, lots 2 et 3 à valider · Date : 2026-12-30

S'appuie sur le PRD (§ 5 bis : 26 composants génériques), la DA (thème du code, barre latérale, « le cadre obéit, la scène est libre ») et l'architecture UX (page d'un composant, bloc Dépendances, ajout d'un composant par simple dossier).

Le design system du Portfolio (`~/Projects/Portfolio/docs/05-design-system.md`, v1.2) **fait foi** pour les principes (§ 1), les tokens (§ 2) et les spécifications détaillées de chaque composant (§ 4). Ce document ne note que ce que KokoDesign reprend, change ou ajoute.

La phase se fait en trois lots, un par PR :

| Lot | Contenu | État |
|---|---|---|
| 1. Socle | Outillage, tokens, 26 composants copiés et découplés, tests | Mergé (PR #5) |
| 2. Fiches | Format de la fiche de documentation d'un composant, puis les 26 fiches FR / EN (§ 8) | À valider |
| 3. Composants du site | Barre latérale, onglets, aperçu, Personnaliser, tableau des props, bloc de code, interrupteur ; page vitrine (§ 9) | À valider |

---

## 1. Principes

Ceux du Portfolio (tokens uniquement, deux niveaux de couleurs, plat, accessible par défaut, des briques et pas des sections, réglables, démontrables), plus un :

8. **Copiable seul** : un composant ne dépend que de `vue`, des fichiers de base (§ 3) et des briques listées dans sa fiche. Aucun texte en dur dans une langue sans prop pour le changer ; aucune dépendance au contenu ou aux traductions d'un site.

---

## 2. Tokens

`src/styles/tokens.css` : copie de celui du Portfolio, avec ces ajouts.

| Token | Valeur | Usage |
|---|---|---|
| `--code-text` | neutral-50 | Texte du code (15,3:1 sur la surface) |
| `--code-keyword` | lime-500 | Mots-clés (14,5:1) |
| `--code-string` | pink-500 | Chaînes, valeurs (6,8:1) |
| `--code-tag` | neutral-100 | Balises, attributs, ponctuation (13,2:1) |
| `--code-comment` | neutral-400 | Commentaires (6,5:1) |
| `--sidebar-width` | `15rem` | Barre latérale de la documentation |

Rien n'est retiré : les tokens propres aux sections du Portfolio (`--text-hero`, `--hero-parallax`…) servent aussi aux briques qui en viennent (`LetterReveal`, `ScrollParallax`).

---

## 3. Fichiers de base

Tout projet qui copie un composant copie d'abord ces fichiers une fois (page « Utiliser un composant », UX § 4) :

| Fichier | Contenu |
|---|---|
| `src/styles/tokens.css` | Variables, polices (`@font-face`) |
| `src/styles/base.css` | Remise à zéro, focus, `.sr-only`, six fonds de section (`.fond-*`), classes partagées par les briques (`.display`, `.lead`, `.container`, `.poster`, `.reveal`, `.skill-dot`, `.trace`, `.link-inline`, `.hl`) |
| `public/fonts/` | Bagel Fat One, Fraunces italique, Manrope, JetBrains Mono (woff2, licences OFL) |

`base.css` perd les styles `.prose` du Portfolio, qui ne servaient qu'à son contenu Markdown.

---

## 4. Inventaire des composants

Les 26 briques, rangées par famille. « Briques » : autres fichiers de `src/` à copier avec le composant. « Utilisé dans KokoDesign » : pages de l'architecture UX où le site s'en sert lui-même.

### Fonds

| Composant | Briques | Bibliothèque | Utilisé dans KokoDesign |
|---|---|---|---|
| `TopoBackground` | `useTopography`, `motion` | — (WebGL natif) | Accueil |
| `SectionWave` | `useViewportWidth`, `fonds`, `wave` | — | — |
| `AuroraBackground` | `useOnScreen` | — | — |
| `BrickWall` | `motion`, `useOnScreen` | — (canvas 2D) | — |

### Textes animés

| Composant | Briques | Bibliothèque | Utilisé dans KokoDesign |
|---|---|---|---|
| `LetterReveal` | `motion` | — | Accueil (le nom) |
| `ScrambleText`, `TypeText`, `CountUp` | `motion`, `useOnScreen` | — | — |

### Animations

| Composant | Briques | Bibliothèque | Utilisé dans KokoDesign |
|---|---|---|---|
| `v-reveal` (directive) | — | — | — |
| `ScrollParallax` | `motion`, `scroll` | GSAP (ScrollTrigger, chargé à la demande) | — |
| `ScrollHint` | — | — | — |
| `DragToSnap` | — | — | — |
| `MagneticPull`, `TiltCard`, `ClickSpark` | `motion` | — | — |
| `SpotlightCard` | — | — | — |
| `InfiniteMarquee` | `useOnScreen`, `BaseIcon`, `icons` | — | — |

### Composants

| Composant | Briques | Bibliothèque | Utilisé dans KokoDesign |
|---|---|---|---|
| `BaseButton` | `useLink`, `BaseIcon`, `icons` | vue-router (facultatif) | Accueil, Personnaliser (Rejouer) |
| `TextLink` | `useLink`, `BaseIcon`, `icons` | vue-router (facultatif) | Textes, pied de page |
| `BaseTag` | — | — | — |
| `BaseIcon` | `icons` | — | Partout |
| `CopyButton` | `BaseButton`, `BaseIcon`, `useLink`, `icons` | — | Design system (noms des tokens) |
| `PosterCard` | `fonds` | — | — |
| `DeviceFrame` | — | — | — |
| `DotList` | — | — | — |
| `DefinitionList` | — | — | — |
| `StatBlock` | `v-reveal` | — | — |
| `BaseTimeline` | `scroll`, `motion`, `BaseTag`, `TextLink` (+ ses briques) | GSAP (ScrollTrigger), vue-router (facultatif) | — |
| `CycleSteps` | `v-reveal` | — | — |
| `NumberedSteps` | `v-reveal` | — | — |
| `StickyToc` | — | — | — |
| `NextLink` | `useLink`, `BaseIcon`, `icons` | vue-router (facultatif) | Page d'un composant (précédent / suivant) |
| `BaseTabs` | — | — | Page d'un composant (Aperçu / Code) |
| `BaseModal` | `BaseIcon`, `icons` | — | — |
| `BaseTooltip` | — | — | — |
| `BaseAccordion` | `BaseIcon`, `icons` | — | — |
| `BaseToast` | `BaseIcon`, `icons` | — | — |

### Formulaires

Ajout de KokoDesign (§ 10).

| Composant | Briques | Bibliothèque | Utilisé dans KokoDesign |
|---|---|---|---|
| `BaseInput` | `BaseField`, `field` | — | Personnaliser |
| `BaseSelect` | `BaseField`, `field`, `BaseIcon`, `icons` | — | Personnaliser |
| `BaseCheckbox` | — | — | — |
| `BaseRadio` | `BaseField`, `field` | — | — |
| `BaseSlider` | — | — | Personnaliser |
| `BaseSwitch` | — | — | Personnaliser |
| `BaseField` | `field` | — | — |

### Mise en page

| Composant | Briques | Bibliothèque | Utilisé dans KokoDesign |
|---|---|---|---|
| `PageSection` | `fonds`, `v-reveal` | — | Accueil, Design system |
| `PageIntro` | `fonds`, `v-reveal` | — | Index, Introduction, 404 |
| `PosterGrid` | `slotChildren`, `v-reveal` | — | — |
| `BentoGrid` | `motion`, `slotChildren`, `v-reveal` | — | — |

**vue-router facultatif** : avec le routeur installé, `to` donne un `RouterLink` ; sans lui, un simple `<a href>`. Le type `RouteLocationRaw` vient de vue-router : sans lui, TypeScript demandera d'installer ses types ou de passer `to` en chaîne.

---

## 5. Découplage fait au lot 1

| Fichier | Avant (Portfolio) | Après |
|---|---|---|
| `useLink` | `vue-i18n` pour « (nouvel onglet) », `RouterLink` importé | Prop `newTabLabel` (« (nouvel onglet) » par défaut) ; `RouterLink` pris dans l'application s'il y est déclaré, sinon `<a>` (sans routeur, `to` doit être une chaîne) |
| `NextLink` | `<RouterLink>` en dur | Passe par `useLink` |
| `CopyButton` | `vue-i18n` | Prop `labels` (`idle`, `copied`, `selected`), en français par défaut |
| `StatBlock` | `vue-i18n` | Props `beforeLabel`, `afterLabel` (« avant », « après » par défaut) |
| `StickyToc` | `vue-i18n` | Prop `label` existante, « Sommaire » par défaut |
| `DeviceFrame` | Type `Device` importé du contenu du Portfolio | Type écrit dans le composant (`'browser' \| 'phone'`) |

**Langue par défaut : le français.** Les textes par défaut sont en français, comme dans le Portfolio ; la version anglaise du site passe les textes anglais en props.

---

### Corrections faites à la revue de code

Ces défauts existent aussi dans le Portfolio : à reporter là-bas.

| Fichier | Défaut | Correction |
|---|---|---|
| `TopoBackground` | Au démontage, `clearTimeout` recevait un numéro d'idle et pouvait annuler le minuteur d'un autre composant | N'annule que l'API qui a servi |
| `LetterReveal` | En démarrage `manual`, les lettres apparaissaient d'office au bout de 3 s, avant `play()` | Le secours des 3 s ne vaut que pour `load` |
| `DragToSnap` | Sans cible, l'élément était « proche » dès le début d'un glisser et ne revenait pas à sa place | Jamais « proche » sans cible |
| `useTopography` | Un shader qui ne compile pas laissait un contexte WebGL ouvert à chaque essai | Le contexte est libéré |
| `CopyButton` | `--feedback-hold` écrit en ms durait 1 000 fois trop longtemps | Lit les s et les ms |
| `wave.ts` | Quand la largeur ne tombe pas sur un pas, la vague finissait avant le bord droit | Toujours un dernier point au bord droit |

## 6. Composants du site (lot 3)

Déduits de l'architecture UX (§ 3 et § 4) et de la planche de la DA. Spécifiés en détail au lot 3.

| Composant | Rôle | Pages |
|---|---|---|
| `SiteHeader` | Logo B, Composants, Design system, langue, GitHub ; bouton « Composants » sur mobile | Toutes |
| `DocSidebar` | Démarrer + cinq familles, composant en cours en lime | Pages de doc et de composant |
| `DocTabs` | Onglets Aperçu / Code (rôle `tablist`, flèches du clavier) | Page d'un composant |
| `DemoPreview` | Barre des six fonds + Rejouer, scène sur le fond choisi, pause hors de l'écran, repli WebGL | Page d'un composant |
| `DemoControls` | Un contrôle par option (texte, nombre, booléen, liste) + « Animations réduites » | Page d'un composant |
| `PropsTable` | Props, slots, événements | Page d'un composant |
| `CodeBlock` | Code coloré avec les tokens `--code-*`, bouton Copier, message si la copie échoue | Page d'un composant, Utiliser |
| `BaseSwitch` | Interrupteur accessible (`role="switch"`) | Personnaliser |
| `SiteFooter` | Portfolio, GitHub, MIT, mentions légales | Toutes |
| `SiteLogo` | Symbole Kokonut + « Koko » Bagel + « Design » Fraunces | En-tête |

---

## 7. Vérifications du lot 1

- `npm run type-check`, `npm run lint`, `npm run format:check` : OK.
- `npm run test` : 34 tests, repris du Portfolio (briques, composants de base, vague) et complétés pour le découplage (lien sans routeur, textes en props) et les corrections de la revue.

---

## 8. Fiches de documentation (lot 2)

Une fiche par composant, à côté de lui : `LetterReveal.vue` et `LetterReveal.doc.ts` (`src/directives/reveal.doc.ts` pour `v-reveal`). Format : `src/docs/fiche.ts`.

| Champ | Sert à |
|---|---|
| `name`, `family`, `order` | Navigation, index, adresse (le slug est le nom en kebab-case) |
| `usage` | Phrase d'usage, moins de 15 mots |
| `fond`, `frame`, `screen` | Aperçu : fond de départ, cadre, hauteur d'un écran |
| `props`, `slots`, `events` | Tableaux de référence |
| `controls` | « Personnaliser » : texte, nombre borné, booléen, liste |
| `a11y`, `reduced`, `limits` | Encadré « Accessibilité et limites » |
| `demo`, `bind`, `code` | Facultatifs : démo dédiée, réglages transformés, code d'appel écrit à la main |

Tous les textes sont en français et en anglais (`l('…', '…')`).

**Ce qui n'est pas dans la fiche, parce que lu dans le code** (`src/docs/sources.ts`) : les fichiers à copier avec le composant et les bibliothèques à installer. Le code d'utilisation est lui aussi généré à partir des réglages (`src/docs/usage.ts`).

**Ajouter un composant** : créer `MonComposant.vue` et `MonComposant.doc.ts` dans le dossier de sa famille. `tests/unit/fiches.test.ts` échoue si la fiche manque, si une option, un slot ou un événement diffère du code, si une valeur par défaut est fausse, ou si le code d'utilisation ne compile pas.

**Correction du socle** : `loadScrollTrigger` passe de `motion.ts` à `scroll.ts`. Avant, `LetterReveal`, `TopoBackground` et `BentoGrid` copiés seuls ne compilaient pas sans GSAP, à cause de l'import dans `motion.ts`.

### Corrections de la revue du lot 2

Ces défauts viennent du Portfolio : à reporter là-bas aussi.

| Fichier | Défaut | Correction |
|---|---|---|
| `useTopography` | Changer la vitesse faisait sauter les courbes ; une boîte de 300 × 150 px restait vide | Le temps avance au rythme de la vitesse ; première mesure toujours faite |
| `v-reveal` | Un bloc dans les derniers 10 % d'une page qui ne défile plus restait caché | Plus de marge : il apparaît dès son arrivée à l'écran |
| `BaseTimeline` | En bas de page, le fil et les derniers repères ne se terminaient pas | Ils se terminent au plus tard à la fin du défilement |
| `NumberedSteps` | Chiffres invisibles sur le fond violet vif | `--color-highlight`, qui suit le fond (lime sur les fonds sombres) |
| `DragToSnap` | Logé, l'élément se décalait de sa cible au redimensionnement | Il suit sa cible |

---

## 9. Composants du site (lot 3)

Dans `src/components/site/`, sans fiche : ils ne sont pas faits pour être copiés. Leurs textes sont dans `src/docs/ui.ts`.

| Composant | Précisions par rapport au § 6 |
|---|---|
| `SiteHeader` | Porte aussi le menu mobile (`<dialog>` natif : Échap ferme, le focus revient au bouton) |
| `DocSidebar` | La même liste sur bureau et dans le menu mobile ; lignes de 32 px à la souris, 44 px au doigt |
| `DocTabs` | Devenu `BaseTabs`, une brique à copier (§ 10) ; l'aperçu reste monté quand on passe au code |
| `DemoPreview` | Iframe sur `/apercu/:lang/:slug` : points de rupture, défilement et animations réduites propres à la démo. Une fiche `wide` garde 1040 px de large, réduits à la colonne, pour montrer sa version bureau |
| `DemoControls` | Les briques de formulaire (§ 10) ; champs de 80 caractères au plus |
| `CodeBlock` | Coloration maison (`src/docs/highlight.ts`), sans dépendance ; un échec de copie est dit à l'écran |
| `SourceFile` | Ajout : un fichier à copier, replié, chargé à l'ouverture (Dépendances, Utiliser un composant) |
| `TokenName` | Ajout : nom d'un token, un clic copie `var(--nom)` |
| `DocText` | Ajout : texte d'une fiche, le code entre accents graves |

La page vitrine est la page Design system du site : noms et valeurs lus dans `tokens.css`, contrastes mesurés dans la page.

Ajouts au socle : `--font-mono` et la police JetBrains Mono, `--doc-width`, l'icône `replay`.

---

## 10. Formulaires

Sept briques de plus et `BaseTabs` : le catalogue passe de 26 à 34. `BaseSwitch` et `BaseTabs` étaient des composants du site ; ils deviennent copiables, et le site les utilise.

| Règle | Détail |
|---|---|
| Natif d'abord | De vrais `input`, `select`, `textarea` et `fieldset`, redessinés : clavier, envoi et vérification du navigateur viennent avec |
| `v-model` partout | Valeur requise ; les attributs natifs vont au contrôle, `class` va au bloc (`BaseRadio` et `BaseField` : tout va au bloc) |
| Nom, aide, erreur | `BaseField` les relie au contrôle (`aria-describedby`, `aria-invalid`). L'erreur est un texte ; la couleur `--color-detail` la double |
| Boîte des champs | Classe `.control` dans `base.css`, à poser aussi sur un contrôle natif (une date, par exemple) |
| États | Repos, survol, focus, erreur, désactivé (`--disabled-opacity`) ; contrastes forcés de Windows gérés |
| Mouvement | La poignée du curseur grossit quand on la tient (`--grab-scale`), la coche et le point apparaissent ; fondus seuls en animations réduites |

Ajouts au socle : tokens `--disabled-opacity` et `--grab-scale`, icône `chevron-down`, `color-scheme` selon le fond (le calendrier du navigateur reste visible sur les fonds clairs).

---

## 11. Modale, infobulle, accordéon, notification

Quatre briques de plus dans la famille Composants : le catalogue passe à 38.

| Composant | Choix |
|---|---|
| `BaseModal` | `<dialog>` natif : focus gardé dedans puis rendu, Échap, voile. `v-model` porte l'ouverture |
| `BaseTooltip` | Survol et focus ; passe dessous si la place manque au-dessus, et reste dans la fenêtre |
| `BaseAccordion` | `<details>` natifs ; `single` les rend exclusifs (attribut `name`) |
| `BaseToast` | Un message à la fois, porté par `v-model` ; pas de file d'attente ni de service global |

Ajouts aux tokens : `--dialog-width` et `--backdrop`.

---

## 12. Effets

Dix effets dans l'esprit de react-bits et vue-bits, écrits pour KokoDesign (aucun code repris, aucune dépendance). Le catalogue passe à 48.

| Règle | Détail |
|---|---|
| Rien ne bouge autour | Les textes animés réservent leur place : la page ne saute pas |
| Lu une fois | Le texte complet est donné aux lecteurs d'écran ; l'animation leur est cachée |
| Pas de mouvement sans fin imposé | `TypeText` s'arrête à sa dernière phrase ; `InfiniteMarquee` a son bouton d'arrêt |
| À l'arrêt hors de l'écran | `useOnScreen` met les boucles en pause |
| Animations réduites | Chaque effet a un état fixe et complet |

Ajouts au socle : `useOnScreen`, icônes `play` et `pause`. Fiches : `inner`, le gabarit placé dans le composant dans le code d'appel.

---

## 13. Vingt briques de plus

Le catalogue passe à 68. Aucune dépendance ajoutée.

| Famille | Ajouts |
|---|---|
| Formulaires | `BaseNumber`, `BaseRating`, `BaseFile` |
| Composants | `BaseMenu`, `BasePagination`, `BaseBreadcrumb`, `BaseAvatar`, `BaseSpinner`, `BaseSkeleton`, `BaseProgress`, `BaseAlert` |
| Textes animés | `WordRotate`, `MarkerText`, `WaveText` |
| Animations | `FlipCard`, `BeforeAfter`, `CardStack`, `BrickReveal` |
| Fonds | `DotField`, `BrickRain` |

| Règle | Détail |
|---|---|
| Natif d'abord | La note est un groupe de boutons radio, le dépôt de fichier un vrai champ, « avant/après » un vrai curseur |
| Ce qui est caché ne se lit pas | `FlipCard` et `CardStack` rendent `inert` les faces et les cartes cachées |
| Une attente reste visible | En animations réduites, `BaseSpinner` et `BaseSkeleton` gardent un fondu sans déplacement |
| Pas de variable changeante dans `@keyframes` | Safari garde la première valeur lue (défaut trouvé dans `InfiniteMarquee`) |

Ajouts au socle : `useCanvasLoop` (boucle de dessin des deux nouveaux fonds ; `BrickWall` garde la sienne), icônes `plus`, `minus`, `star`, `upload`, `info` et `alert`.
