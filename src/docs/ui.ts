import { type Family, l, type Localized } from './fiche'

/* Les textes du site, hors fiches et hors pages. */
export const UI = {
  promise: l(
    'des briques Vue prêtes à copier, déjà testées en vrai.',
    'Vue bricks ready to copy, already tested for real.',
  ),
  vueComponent: l('composant Vue', 'Vue component'),

  accueil: l('Accueil', 'Home'),
  introduction: l('Introduction', 'Introduction'),
  utiliser: l('Utiliser un composant', 'Use a component'),
  'design-system': l('Design system', 'Design system'),
  composants: l('Composants', 'Components'),
  notFound: l('Page introuvable', 'Page not found'),

  search: l('Chercher un composant', 'Search components'),
  searchExample: l('menu, carte, chargement…', 'menu, card, loading…'),
  family: l('Famille', 'Family'),
  allFamilies: l('Toutes', 'All'),
  brick: l('brique trouvée', 'brick found'),
  bricks: l('briques trouvées', 'bricks found'),
  noBrick: l('Aucune brique trouvée. Essaie un mot plus court.', 'No brick found. Try a shorter word.'),
  showAll: l('Tout afficher', 'Show all'),

  skip: l('Aller au contenu', 'Skip to content'),
  mainNav: l('Principale', 'Main'),
  docNav: l('Documentation', 'Documentation'),
  start: l('Démarrer', 'Get started'),
  close: l('Fermer', 'Close'),
  otherLang: l('EN, English', 'FR, Français'),
  github: l('Code sur GitHub', 'Code on GitHub'),
  newTab: l('(nouvel onglet)', '(new tab)'),

  display: l('Affichage', 'View'),
  preview: l('Aperçu', 'Preview'),
  code: l('Code', 'Code'),
  background: l('Fond de l’aperçu', 'Preview background'),
  replay: l('Rejouer', 'Replay'),
  demoOf: l('Démo de', 'Demo of'),
  noWebgl: l(
    'Ton navigateur ne gère pas WebGL : seul le fond de la section s’affiche.',
    'Your browser does not support WebGL: only the section background is shown.',
  ),
  noScript: l(
    'L’aperçu et les réglages ont besoin de JavaScript. Le code du composant est plus bas.',
    'The preview and its settings need JavaScript. The component code is further down.',
  ),
  noScriptFile: l(
    'Ce fichier a besoin de JavaScript pour s’afficher.',
    'This file needs JavaScript to show up.',
  ),
  customise: l('Personnaliser', 'Customise'),
  none: l('aucune', 'none'),
  reducedMotion: l('Animations réduites', 'Reduced motion'),
  systemReduced: l(
    'Ton système demande des animations réduites.',
    'Your system asks for reduced motion.',
  ),
  copy: l('Copier', 'Copy'),
  copied: l('Copié', 'Copied'),
  copyFailed: l(
    'Copie impossible : sélectionne le code et copie-le à la main.',
    'Copying failed: select the code and copy it by hand.',
  ),
  copyBlocked: l('Copie impossible', 'Copying failed'),
  loadFailed: l(
    'Ce fichier n’a pas pu être chargé. Recharge la page pour réessayer.',
    'This file could not be loaded. Reload the page to try again.',
  ),
  reload: l('Recharger', 'Reload'),
  install: l('Installation', 'Installation'),
  usage: l('Utilisation', 'Usage'),
  source: l('Source', 'Source'),

  props: l('Props', 'Props'),
  slots: l('Slots', 'Slots'),
  events: l('Événements', 'Events'),
  name: l('Nom', 'Name'),
  type: l('Type', 'Type'),
  default: l('Défaut', 'Default'),
  role: l('Rôle', 'Purpose'),
  required: l('requis', 'required'),

  dependencies: l('Dépendances', 'Dependencies'),
  limits: l('Accessibilité et limites', 'Accessibility and limits'),
  keyboard: l('Clavier et lecteurs d’écran', 'Keyboard and screen readers'),
  limit: l('Limites', 'Limits'),
  previous: l('Composant précédent', 'Previous component'),
  next: l('Composant suivant', 'Next component'),
} satisfies Record<string, Localized>
export type UiKey = keyof typeof UI

export const FAMILY_NAMES: Record<Family, { name: Localized; text: Localized; anchor: string }> = {
  fonds: {
    anchor: 'fonds',
    name: l('Fonds', 'Backgrounds'),
    text: l('Ce qui se passe derrière le contenu.', 'What happens behind the content.'),
  },
  textes: {
    anchor: 'textes-animes',
    name: l('Textes animés', 'Animated text'),
    text: l('Pour un titre, pas pour un paragraphe.', 'For a heading, not a paragraph.'),
  },
  animations: {
    anchor: 'animations',
    name: l('Animations', 'Animations'),
    text: l('Du mouvement à poser autour de ton contenu.', 'Movement to wrap around your content.'),
  },
  composants: {
    anchor: 'composants',
    name: l('Composants', 'Components'),
    text: l('Les briques de tous les jours.', 'The everyday bricks.'),
  },
  formulaires: {
    anchor: 'formulaires',
    name: l('Formulaires', 'Forms'),
    text: l('De vrais champs natifs, dessinés avec le reste.', 'Real native fields, drawn to match.'),
  },
  'mise-en-page': {
    anchor: 'mise-en-page',
    name: l('Mise en page', 'Layout'),
    text: l('De quoi assembler le reste.', 'What holds the rest together.'),
  },
}

export const SITE = {
  /** Adresse publique : liens canoniques, sitemap et partage */
  url: 'https://design.costamask.dev',
  portfolio: 'https://costamask.dev',
  /** Même éditeur et même serveur que le Portfolio : une seule page à tenir à jour */
  legal: {
    fr: 'https://www.costamask.dev/fr/mentions-legales',
    en: 'https://www.costamask.dev/en/legal-notice',
  },
  github: 'https://github.com/K0Konut/Design-system',
  licence: 'https://github.com/K0Konut/Design-system/blob/main/LICENSE',
}

export const FOND_NAMES: Record<string, Localized> = {
  nuit: l('Nuit', 'Night'),
  violet: l('Violet', 'Purple'),
  vif: l('Violet vif', 'Bright purple'),
  lime: l('Lime', 'Lime'),
  rose: l('Rose', 'Pink'),
  creme: l('Crème', 'Cream'),
}
