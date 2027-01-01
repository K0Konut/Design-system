import { l, type Fiche } from '../../docs/fiche'
import { TONES } from '../../docs/samples'

export default {
  name: 'DotField',
  family: 'fonds',
  order: 5,
  usage: l(
    'Une grille de points qui s’écartent de la souris.',
    'A grid of dots that move away from the mouse.',
  ),
  fond: 'violet',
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
      name: 'gap',
      type: 'number',
      default: '28',
      description: l('Distance entre deux points, en px', 'Distance between two dots, in px'),
    },
    {
      name: 'reach',
      type: 'number',
      default: '120',
      description: l('Rayon d’action de la souris, en px', 'Radius of the mouse, in px'),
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
      key: 'gap',
      label: l('Écart (px)', 'Gap (px)'),
      type: 'number',
      initial: 28,
      min: 12,
      max: 80,
      step: 2,
    },
    {
      key: 'reach',
      label: l('Portée (px)', 'Reach (px)'),
      type: 'number',
      initial: 120,
      min: 40,
      max: 300,
      step: 10,
    },
  ],
  a11y: l(
    'Décoratif : ignoré des lecteurs d’écran, il laisse passer les clics.',
    'Decorative: ignored by screen readers, and clicks go through it.',
  ),
  reduced: l(
    'Une grille fixe, que la souris ne dérange plus.',
    'A still grid that the mouse no longer disturbs.',
  ),
  limits: l(
    'Le parent doit être en `position: relative`. Sous 16 px d’écart, les points deviennent nombreux et pèsent sur les petites machines.',
    'The parent needs `position: relative`. Under a 16 px gap, the dots get numerous and weigh on small machines.',
  ),
} satisfies Fiche
