import { l, type Fiche } from '../../docs/fiche'
import { TONES } from '../../docs/samples'

export default {
  name: 'SpotlightCard',
  family: 'animations',
  order: 6,
  usage: l('Une carte éclairée là où passe la souris.', 'A card lit up where the mouse goes.'),
  fond: 'nuit',
  frame: 'max-width: 26rem; margin-inline: auto',
  slots: [{ name: 'default', description: l('Le contenu de la carte', 'The card content') }],
  props: [
    {
      name: 'tone',
      type: 'string',
      default: 'color-highlight',
      description: l('Token de couleur du halo', 'Colour token of the glow'),
    },
    {
      name: 'size',
      type: 'number',
      default: '260',
      description: l('Rayon du halo, en px', 'Glow radius, in px'),
    },
    {
      name: 'as',
      type: 'string',
      default: 'div',
      description: l('Balise rendue (`article`, `li`…)', 'Rendered tag (`article`, `li`…)'),
    },
  ],
  controls: [
    {
      key: 'slot',
      label: l('Contenu', 'Content'),
      type: 'text',
      initial: l(
        'Passe la souris : la lumière suit, le contour s’allume.',
        'Move the mouse: the light follows, the outline glows.',
      ),
    },
    {
      key: 'tone',
      label: l('Couleur', 'Colour'),
      type: 'select',
      initial: 'color-highlight',
      options: TONES,
    },
    {
      key: 'size',
      label: l('Rayon (px)', 'Radius (px)'),
      type: 'number',
      initial: 260,
      min: 80,
      max: 600,
      step: 20,
    },
  ],
  a11y: l(
    'La carte s’éclaire aussi quand un élément qu’elle contient a le focus.',
    'The card also lights up when an element inside has focus.',
  ),
  reduced: l(
    'Toute la carte s’éclaire, sans suivre la souris.',
    'The whole card lights up, without following the mouse.',
  ),
  limits: l(
    'La lumière est un plus, pas une information : au doigt, elle ne se voit presque pas.',
    'The light is a bonus, not information: it barely shows on touch.',
  ),
} satisfies Fiche
