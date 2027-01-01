import { l, type Fiche } from '../../docs/fiche'

const CENTER = 'display: grid; place-items: center; min-height: 10rem'

export default {
  name: 'CopyButton',
  family: 'composants',
  order: 5,
  usage: l(
    'Un texte à copier en un clic, avec confirmation.',
    'Text to copy in one click, with a confirmation.',
  ),
  fond: 'violet',
  frame: CENTER,
  props: [
    {
      name: 'value',
      type: 'string',
      required: true,
      description: l('Le texte affiché et copié', 'The text shown and copied'),
    },
    {
      name: 'small',
      type: 'boolean',
      default: 'false',
      description: l('Texte en taille courante', 'Text in body size'),
    },
    {
      name: 'labels',
      type: '{ idle: string; copied: string; selected: string }',
      default: 'Copier, Copié…',
      description: l(
        'Textes du bouton : au repos, copié, sélectionné',
        'Button texts: idle, copied, selected',
      ),
    },
  ],
  controls: [
    { key: 'value', label: l('Texte', 'Text'), type: 'text', initial: 'bonjour@exemple.fr' },
    { key: 'small', label: l('Petit', 'Small'), type: 'boolean', initial: false },
  ],
  // Les textes par défaut sont en français
  bind: (v, lang) =>
    lang === 'en'
      ? { ...v, labels: { idle: 'Copy', copied: 'Copied', selected: 'Selected: Ctrl + C' } }
      : v,
  a11y: l(
    'La confirmation est annoncée aux lecteurs d’écran. Si le navigateur refuse la copie, le texte est sélectionné.',
    'The confirmation is announced to screen readers. If the browser blocks copying, the text gets selected.',
  ),
  reduced: l(
    'La coche remplace l’icône sans rebond.',
    'The tick replaces the icon without a bounce.',
  ),
  limits: l(
    'Pour une valeur courte (adresse, commande). La copie demande une page en HTTPS ou en local.',
    'For a short value (address, command). Copying needs an HTTPS or local page.',
  ),
} satisfies Fiche
