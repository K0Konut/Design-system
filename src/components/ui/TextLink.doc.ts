import { l, type Fiche } from '../../docs/fiche'
import { ICONS } from './icons'

const CENTER = 'display: grid; place-items: center; min-height: 10rem'

export default {
  name: 'TextLink',
  family: 'composants',
  order: 2,
  usage: l(
    'Un lien souligné, dans un texte ou tout seul.',
    'An underlined link, inside a text or on its own.',
  ),
  fond: 'nuit',
  frame: CENTER,
  props: [
    {
      name: 'variant',
      type: "'inline' | 'standalone'",
      default: 'inline',
      description: l('Dans un paragraphe, ou isolé', 'Inside a paragraph, or on its own'),
    },
    {
      name: 'icon',
      type: 'IconName',
      description: l(
        'Icône ; un lien externe a toujours `arrow-up-right`',
        'Icon; external links always get `arrow-up-right`',
      ),
    },
    {
      name: 'iconStart',
      type: 'boolean',
      default: 'false',
      description: l('Icône avant le texte', 'Icon before the text'),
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
  slots: [{ name: 'default', description: l('Le texte du lien', 'The link text') }],
  controls: [
    {
      key: 'slot',
      label: l('Texte', 'Text'),
      type: 'text',
      initial: l('Voir le code sur GitHub', 'See the code on GitHub'),
    },
    {
      key: 'variant',
      label: l('Variante', 'Variant'),
      type: 'select',
      initial: 'standalone',
      options: ['inline', 'standalone'],
    },
    {
      key: 'icon',
      label: l('Icône', 'Icon'),
      type: 'select',
      initial: '',
      options: ['', ...Object.keys(ICONS)],
    },
    { key: 'iconStart', label: l('Icône avant', 'Icon first'), type: 'boolean', initial: false },
    {
      key: 'href',
      label: l('Lien', 'Link'),
      type: 'text',
      initial: 'https://github.com/K0Konut/Design-system',
    },
  ],
  // La mention par défaut est en français
  bind: (v, lang) =>
    lang === 'en' && String(v.href).startsWith('http') ? { ...v, newTabLabel: '(new tab)' } : v,
  a11y: l(
    'Toujours souligné : on le reconnaît sans la couleur. Un lien externe annonce le nouvel onglet.',
    'Always underlined, so colour is not the only cue. External links announce the new tab.',
  ),
  reduced: l(
    'Le trait épais apparaît d’un coup au lieu de se tracer.',
    'The thick underline appears at once instead of being drawn.',
  ),
  limits: l(
    'Pour une action sur la page, prends `BaseButton` : un lien doit mener quelque part.',
    'For an action on the page, use `BaseButton`: a link has to lead somewhere.',
  ),
} satisfies Fiche
