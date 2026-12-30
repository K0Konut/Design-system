import { l, type Fiche } from '../../docs/fiche'

export default {
  name: 'LetterReveal',
  family: 'textes',
  order: 1,
  usage: l(
    'Les lettres montent une à une, puis se posent.',
    'Letters rise one by one, then settle.',
  ),
  fond: 'violet',
  replay: true,
  frame:
    'display: grid; place-items: center; min-height: 16rem; text-align: center; font-family: var(--font-display); font-size: var(--text-h1); line-height: var(--leading-display)',
  props: [
    {
      name: 'text',
      type: 'string',
      required: true,
      description: l('Le texte à révéler', 'The text to reveal'),
    },
    {
      name: 'as',
      type: 'string',
      default: 'span',
      description: l('Balise rendue (`h1`, `p`…)', 'Rendered tag (`h1`, `p`…)'),
    },
    {
      name: 'stagger',
      type: 'number',
      default: '--stagger-letter',
      description: l(
        'Écart entre deux lettres, en secondes',
        'Gap between two letters, in seconds',
      ),
    },
    {
      name: 'delay',
      type: 'number',
      default: '0',
      description: l(
        'Délai avant la première lettre, en secondes',
        'Delay before the first letter, in seconds',
      ),
    },
    {
      name: 'start',
      type: "'load' | 'visible' | 'manual'",
      default: 'load',
      description: l(
        'Démarre à l’ouverture, à l’arrivée à l’écran, ou par la méthode `play()`',
        'Starts on load, when it enters the screen, or through the `play()` method',
      ),
    },
    {
      name: 'stack',
      type: 'boolean',
      default: 'false',
      description: l('Un mot par ligne sous 768 px', 'One word per line below 768 px'),
    },
  ],
  controls: [
    {
      key: 'text',
      label: l('Texte', 'Text'),
      type: 'text',
      initial: l('Brique par brique', 'Brick by brick'),
    },
    {
      key: 'stagger',
      label: l('Écart entre les lettres (s)', 'Letter gap (s)'),
      type: 'number',
      initial: 0.04,
      min: 0.01,
      max: 0.2,
      step: 0.01,
    },
    {
      key: 'delay',
      label: l('Délai (s)', 'Delay (s)'),
      type: 'number',
      initial: 0,
      min: 0,
      max: 2,
      step: 0.1,
    },
    {
      key: 'as',
      label: l('Balise', 'Tag'),
      type: 'select',
      initial: 'p',
      options: ['h1', 'h2', 'p', 'span'],
    },
    {
      key: 'stack',
      label: l('Un mot par ligne (mobile)', 'One word per line (mobile)'),
      type: 'boolean',
      initial: false,
    },
  ],
  a11y: l(
    'Le texte est lu d’un seul tenant ; les lettres découpées sont cachées aux lecteurs d’écran.',
    'The text is read as a whole; the split letters are hidden from screen readers.',
  ),
  reduced: l('Le texte apparaît en fondu, sans déplacement.', 'The text fades in without moving.'),
  limits: l(
    'Ne l’utilise pas pour du texte courant : il ralentit la lecture. Garde-le pour un titre court. L’entrée ne joue que si `<html>` porte la classe `js` (page « Utiliser un composant »).',
    'Don’t use it for body text: it slows reading down. Keep it for a short heading. The entrance only plays when `<html>` has the `js` class (see “Use a component”).',
  ),
} satisfies Fiche
