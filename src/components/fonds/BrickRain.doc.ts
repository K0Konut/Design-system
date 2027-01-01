import { l, type Fiche } from '../../docs/fiche'
import { TONES } from '../../docs/samples'

export default {
  name: 'BrickRain',
  family: 'fonds',
  order: 6,
  usage: l(
    'Des briques tombent doucement derrière une section.',
    'Bricks fall gently behind a section.',
  ),
  fond: 'nuit',
  bleed: true,
  frame: 'position: relative; height: 22rem',
  props: [
    {
      name: 'tone',
      type: 'string',
      default: 'color-highlight',
      description: l('Token de couleur', 'Colour token'),
    },
    {
      name: 'count',
      type: 'number',
      default: '40',
      description: l(
        'Nombre de briques, pour un écran de bureau',
        'Number of bricks, for a desktop screen',
      ),
    },
    {
      name: 'speed',
      type: 'number',
      default: '70',
      description: l(
        'Vitesse des plus proches, en px par seconde',
        'Speed of the nearest, in px per second',
      ),
    },
  ],
  controls: [
    {
      key: 'tone',
      label: l('Couleur', 'Colour'),
      type: 'select',
      initial: 'color-highlight',
      options: TONES,
    },
    {
      key: 'count',
      label: l('Briques', 'Bricks'),
      type: 'number',
      initial: 40,
      min: 5,
      max: 150,
      step: 5,
    },
    {
      key: 'speed',
      label: l('Vitesse (px/s)', 'Speed (px/s)'),
      type: 'number',
      initial: 70,
      min: 10,
      max: 300,
      step: 10,
    },
  ],
  a11y: l(
    'Décoratif : ignoré des lecteurs d’écran, il laisse passer les clics.',
    'Decorative: ignored by screen readers, and clicks go through it.',
  ),
  reduced: l('Les briques restent en l’air, immobiles.', 'The bricks hang in the air, still.'),
  limits: l(
    'Le parent doit être en `position: relative`. Derrière un texte long, réduis leur nombre ou choisis une couleur discrète.',
    'The parent needs `position: relative`. Behind long text, use fewer bricks or a quiet colour.',
  ),
} satisfies Fiche
