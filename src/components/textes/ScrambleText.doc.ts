import { l, type Fiche } from '../../docs/fiche'

export default {
  name: 'ScrambleText',
  family: 'textes',
  order: 2,
  usage: l('Des signes au hasard se changent en ton texte.', 'Random signs turn into your text.'),
  fond: 'nuit',
  frame:
    'display: grid; place-items: center; min-height: 16rem; text-align: center; font-family: var(--font-display); font-size: var(--text-h1); line-height: 1.1',
  replay: true,
  props: [
    {
      name: 'text',
      type: 'string',
      required: true,
      description: l('Le texte à décoder', 'The text to decode'),
    },
    {
      name: 'as',
      type: 'string',
      default: 'span',
      description: l('Balise rendue (`h1`, `p`…)', 'Rendered tag (`h1`, `p`…)'),
    },
    {
      name: 'duration',
      type: 'number',
      default: '1000',
      description: l('Durée du décodage, en ms', 'Decoding time, in ms'),
    },
    {
      name: 'hover',
      type: 'boolean',
      default: 'false',
      description: l('Rejoue au survol', 'Plays again on hover'),
    },
  ],
  controls: [
    {
      key: 'text',
      label: l('Texte', 'Text'),
      type: 'text',
      initial: l('Accès au chantier', 'Site access granted'),
    },
    {
      key: 'duration',
      label: l('Durée (ms)', 'Duration (ms)'),
      type: 'number',
      initial: 1000,
      min: 200,
      max: 4000,
      step: 100,
    },
    {
      key: 'hover',
      label: l('Rejoue au survol', 'Replays on hover'),
      type: 'boolean',
      initial: true,
    },
    {
      key: 'as',
      label: l('Balise', 'Tag'),
      type: 'select',
      initial: 'p',
      options: ['h1', 'h2', 'p', 'span'],
    },
  ],
  a11y: l(
    'Le texte est lu d’un seul tenant ; les signes au hasard sont cachés aux lecteurs d’écran.',
    'The text is read as a whole; the random signs are hidden from screen readers.',
  ),
  reduced: l(
    'Le texte s’affiche tout de suite, sans décodage.',
    'The text shows at once, without decoding.',
  ),
  limits: l(
    'Pour quelques mots, pas pour une phrase : pendant le décodage, rien n’est lisible. Méthode `play()` pour le relancer.',
    'For a few words, not a sentence: nothing is readable while it decodes. Call `play()` to run it again.',
  ),
} satisfies Fiche
