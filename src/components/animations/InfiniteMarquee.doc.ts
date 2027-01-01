import { l, type Fiche } from '../../docs/fiche'
import { MARQUEE } from '../../docs/samples'

export default {
  name: 'InfiniteMarquee',
  family: 'animations',
  order: 8,
  usage: l(
    'Un bandeau de mots ou de logos qui défile sans fin.',
    'A strip of words or logos that scrolls forever.',
  ),
  fond: 'creme',
  bleed: true,
  frame: 'padding-block: var(--space-7)',
  demo: () => import('../../docs/demos/InfiniteMarqueeDemo.vue'),
  // Les noms par défaut sont en français
  bind: (v, lang) =>
    lang === 'en' ? { ...v, pauseLabel: 'Stop scrolling', playLabel: 'Resume scrolling' } : v,
  inner: (lang) => MARQUEE[lang].map((word) => `<span>${word}</span>`).join('\n'),
  slots: [{ name: 'default', description: l('Les éléments du bandeau', 'The items of the strip') }],
  props: [
    {
      name: 'speed',
      type: 'number',
      default: '60',
      description: l('Vitesse, en px par seconde', 'Speed, in px per second'),
    },
    {
      name: 'reverse',
      type: 'boolean',
      default: 'false',
      description: l('De gauche à droite', 'From left to right'),
    },
    {
      name: 'pauseLabel',
      type: 'string',
      default: 'Arrêter le défilement',
      description: l('Nom du bouton pendant le défilement', 'Button name while scrolling'),
    },
    {
      name: 'playLabel',
      type: 'string',
      default: 'Relancer le défilement',
      description: l('Nom du bouton à l’arrêt', 'Button name while stopped'),
    },
  ],
  controls: [
    {
      key: 'speed',
      label: l('Vitesse (px/s)', 'Speed (px/s)'),
      type: 'number',
      initial: 60,
      min: 10,
      max: 300,
      step: 10,
    },
    {
      key: 'reverse',
      label: l('De gauche à droite', 'Left to right'),
      type: 'boolean',
      initial: false,
    },
  ],
  a11y: l(
    'Un bouton l’arrête, comme le survol et le focus. Les copies qui bouclent ne sont ni lues ni au clavier.',
    'A button stops it, and so do hover and focus. The looping copies are neither read nor focusable.',
  ),
  reduced: l(
    'Plus de défilement : les éléments se rangent à la ligne.',
    'No scrolling: the items wrap onto lines.',
  ),
  limits: l(
    'Personne ne lit tout un bandeau : rien d’indispensable dedans. Un seul par page.',
    'Nobody reads a whole strip: put nothing essential in it. One per page.',
  ),
} satisfies Fiche
