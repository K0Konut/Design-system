import { l, type Fiche } from '../../docs/fiche'

export default {
  name: 'ScrollHint',
  family: 'animations',
  order: 3,
  usage: l(
    'Un trait discret indique que la page continue plus bas.',
    'A quiet line shows that the page goes on below.',
  ),
  fond: 'violet',
  bleed: true,
  replay: true,
  frame: 'position: relative; height: 14rem',
  props: [
    {
      name: 'delay',
      type: 'number',
      default: '1.5',
      description: l(
        'Délai avant l’apparition, en secondes',
        'Delay before it appears, in seconds',
      ),
    },
    {
      name: 'passes',
      type: 'number',
      default: '2',
      description: l('Nombre d’allers du repère', 'How many times the marker runs down'),
    },
  ],
  controls: [
    {
      key: 'delay',
      label: l('Délai (s)', 'Delay (s)'),
      type: 'number',
      initial: 0.5,
      min: 0,
      max: 3,
      step: 0.1,
    },
    { key: 'passes', label: l('Allers', 'Passes'), type: 'number', initial: 2, min: 1, max: 4 },
  ],
  a11y: l(
    'Décoratif : ignoré des lecteurs d’écran. Le repère s’arrête toujours, il ne boucle pas.',
    'Decorative: ignored by screen readers. The marker always stops, it never loops.',
  ),
  reduced: l(
    'Le trait apparaît en fondu, le repère ne bouge pas.',
    'The line fades in, the marker stays still.',
  ),
  limits: l(
    'Pose-le en bas d’une section qui remplit l’écran, en `position: relative`. Il s’efface au premier défilement.',
    'Place it at the bottom of a full-screen section with `position: relative`. It fades out on the first scroll.',
  ),
} satisfies Fiche
