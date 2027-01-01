import { l, type Fiche } from '../../docs/fiche'

const CENTER = 'display: grid; place-items: center; min-height: 10rem'

export default {
  name: 'BaseButton',
  family: 'composants',
  order: 1,
  usage: l(
    'Un bouton, ou un lien qui a l’air d’un bouton.',
    'A button, or a link that looks like one.',
  ),
  fond: 'violet',
  frame: CENTER,
  props: [
    {
      name: 'variant',
      type: "'primary' | 'outline'",
      default: 'outline',
      description: l('Plein ou au contour', 'Filled or outlined'),
    },
    {
      name: 'icon',
      type: "'arrow-right' | 'download' | 'arrow-up-right' | 'github'",
      description: l(
        'Icône à droite ; une flèche avance au survol',
        'Icon on the right; an arrow moves on hover',
      ),
    },
    {
      name: 'compact',
      type: 'boolean',
      default: 'false',
      description: l('Plus petit, toujours 44 px de haut', 'Smaller, still 44 px tall'),
    },
    {
      name: 'to',
      type: 'RouteLocationRaw',
      description: l('Page du site (lien du routeur)', 'Page of the site (router link)'),
    },
    {
      name: 'href',
      type: 'string',
      description: l('Fichier ou site externe', 'File or external site'),
    },
    {
      name: 'download',
      type: 'boolean',
      default: 'false',
      description: l('Télécharge le fichier de `href`', 'Downloads the `href` file'),
    },
    {
      name: 'newTabLabel',
      type: 'string',
      default: '(nouvel onglet)',
      description: l('Mention lue après un lien externe', 'Read out after an external link'),
    },
  ],
  slots: [{ name: 'default', description: l('Le texte du bouton', 'The button text') }],
  controls: [
    {
      key: 'slot',
      label: l('Texte', 'Text'),
      type: 'text',
      initial: l('Parcourir les composants', 'Browse components'),
    },
    {
      key: 'variant',
      label: l('Variante', 'Variant'),
      type: 'select',
      initial: 'primary',
      options: ['primary', 'outline'],
    },
    {
      key: 'icon',
      label: l('Icône', 'Icon'),
      type: 'select',
      initial: 'arrow-right',
      options: ['', 'arrow-right', 'download', 'arrow-up-right', 'github'],
    },
    { key: 'href', label: l('Lien', 'Link'), type: 'text', initial: '' },
    { key: 'compact', label: l('Compact', 'Compact'), type: 'boolean', initial: false },
  ],
  // La mention par défaut est en français
  bind: (v, lang) =>
    lang === 'en' && String(v.href).startsWith('http') ? { ...v, newTabLabel: '(new tab)' } : v,
  a11y: l(
    'Un `<a>` quand il mène quelque part, un `<button>` quand il agit sur la page. Un lien externe annonce le nouvel onglet.',
    'An `<a>` when it leads somewhere, a `<button>` when it acts on the page. External links announce the new tab.',
  ),
  reduced: l(
    'Le bouton change de couleur au survol, sans se soulever.',
    'The button changes colour on hover, without lifting.',
  ),
  limits: l(
    'Un seul `primary` par écran. Il n’a ni état de chargement ni variante « danger ».',
    'One `primary` per screen. There is no loading state and no “danger” variant.',
  ),
} satisfies Fiche
