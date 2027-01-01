import { l, type Fiche } from '../../docs/fiche'

const TONES = ['violet-500', 'topo-via', 'pink-500', 'lime-500', 'violet-700', 'neutral-50']

export default {
  name: 'TopoBackground',
  family: 'fonds',
  order: 1,
  usage: l(
    'Des courbes de niveau ondulent lentement derrière une section.',
    'Contour lines drift slowly behind a section.',
  ),
  fond: 'violet',
  bleed: true,
  webgl: true,
  frame: 'position: relative; height: 22rem',
  props: [
    {
      name: 'from',
      type: 'string',
      default: 'violet-500',
      description: l('Token de couleur des creux', 'Colour token for the lows'),
    },
    {
      name: 'via',
      type: 'string',
      default: 'topo-via',
      description: l('Token de couleur des pentes', 'Colour token for the slopes'),
    },
    {
      name: 'to',
      type: 'string',
      default: 'pink-500',
      description: l('Token de couleur des hauteurs', 'Colour token for the heights'),
    },
    {
      name: 'speed',
      type: 'number',
      default: '1',
      description: l('Vitesse de l’ondulation', 'Drift speed'),
    },
    {
      name: 'density',
      type: 'number',
      default: '1.4',
      description: l('Nombre de courbes', 'Number of lines'),
    },
    {
      name: 'fade',
      type: 'boolean',
      default: 'true',
      description: l(
        'Lignes estompées au centre, derrière le contenu',
        'Fades the lines in the centre, behind the content',
      ),
    },
  ],
  controls: [
    {
      key: 'from',
      label: l('Creux', 'Lows'),
      type: 'select',
      initial: 'violet-500',
      options: TONES,
    },
    {
      key: 'via',
      label: l('Pentes', 'Slopes'),
      type: 'select',
      initial: 'topo-via',
      options: TONES,
    },
    {
      key: 'to',
      label: l('Hauteurs', 'Heights'),
      type: 'select',
      initial: 'pink-500',
      options: TONES,
    },
    {
      key: 'speed',
      label: l('Vitesse', 'Speed'),
      type: 'number',
      initial: 1,
      min: 0,
      max: 6,
      step: 0.25,
    },
    {
      key: 'density',
      label: l('Densité', 'Density'),
      type: 'number',
      initial: 1.4,
      min: 0.4,
      max: 5,
      step: 0.2,
    },
    { key: 'fade', label: l('Estompé au centre', 'Faded centre'), type: 'boolean', initial: true },
  ],
  a11y: l(
    'Décoratif : ignoré des lecteurs d’écran, il laisse passer les clics.',
    'Decorative: ignored by screen readers, and clicks go through it.',
  ),
  reduced: l('Une image fixe, sans ondulation.', 'A still image, no drift.'),
  limits: l(
    'Un seul par page : chacun ouvre un contexte WebGL. Le parent doit être en `position: relative`. Sans WebGL 2, seul le fond de la section reste. Les tokens de couleur doivent être en hexadécimal.',
    'One per page: each opens a WebGL context. The parent needs `position: relative`. Without WebGL 2, only the section background remains. Colour tokens must be hex values.',
  ),
} satisfies Fiche
