import { l, type Fiche } from '../../docs/fiche'
import { TONES } from '../../docs/samples'

export default {
  name: 'AuroraBackground',
  family: 'fonds',
  order: 3,
  usage: l(
    'Trois rideaux de lumière dérivent derrière une section.',
    'Three curtains of light drift behind a section.',
  ),
  fond: 'violet',
  bleed: true,
  frame: 'position: relative; height: 22rem',
  props: [
    {
      name: 'first',
      type: 'string',
      default: 'violet-500',
      description: l('Token de couleur du premier rideau', 'Colour token of the first curtain'),
    },
    {
      name: 'second',
      type: 'string',
      default: 'pink-500',
      description: l('Token de couleur du deuxième', 'Colour token of the second'),
    },
    {
      name: 'third',
      type: 'string',
      default: 'topo-via',
      description: l('Token de couleur du troisième', 'Colour token of the third'),
    },
    {
      name: 'speed',
      type: 'number',
      default: '1',
      description: l('Vitesse ; 0 : à l’arrêt', 'Speed; 0: still'),
    },
    {
      name: 'intensity',
      type: 'number',
      default: '0.7',
      description: l('Force de la lumière, de 0 à 1', 'Strength of the light, 0 to 1'),
    },
  ],
  controls: [
    {
      key: 'first',
      label: l('Premier', 'First'),
      type: 'select',
      initial: 'violet-500',
      options: TONES,
    },
    {
      key: 'second',
      label: l('Deuxième', 'Second'),
      type: 'select',
      initial: 'pink-500',
      options: TONES,
    },
    {
      key: 'third',
      label: l('Troisième', 'Third'),
      type: 'select',
      initial: 'topo-via',
      options: TONES,
    },
    {
      key: 'speed',
      label: l('Vitesse', 'Speed'),
      type: 'number',
      initial: 1,
      min: 0,
      max: 6,
      step: 0.5,
    },
    {
      key: 'intensity',
      label: l('Intensité', 'Intensity'),
      type: 'number',
      initial: 0.7,
      min: 0.1,
      max: 1,
      step: 0.05,
    },
  ],
  a11y: l(
    'Décoratif : ignoré des lecteurs d’écran, il laisse passer les clics.',
    'Decorative: ignored by screen readers, and clicks go through it.',
  ),
  reduced: l('Les rideaux restent en place, immobiles.', 'The curtains stay in place, still.'),
  limits: l(
    'Le parent doit être en `position: relative`. Vérifie le contraste du texte posé dessus : la lumière passe derrière lui.',
    'The parent needs `position: relative`. Check the contrast of text on top: the light moves behind it.',
  ),
} satisfies Fiche
