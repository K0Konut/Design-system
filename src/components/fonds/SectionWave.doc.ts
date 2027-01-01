import { l, type Fiche } from '../../docs/fiche'
import { FONDS } from '../../docs/samples'

const FOND = FONDS.map((f) => `'${f}'`).join(' | ')

export default {
  name: 'SectionWave',
  family: 'fonds',
  order: 2,
  usage: l(
    'Une vague organique sépare deux sections de fonds différents.',
    'An organic wave separates two sections with different backgrounds.',
  ),
  fond: 'nuit',
  bleed: true,
  demo: () => import('../../docs/demos/SectionWaveDemo.vue'),
  props: [
    {
      name: 'seed',
      type: 'number',
      required: true,
      description: l(
        'Graine du tirage : même graine, même vague',
        'Random seed: same seed, same wave',
      ),
    },
    {
      name: 'from',
      type: FOND,
      required: true,
      description: l('Fond de la section du dessus', 'Background of the section above'),
    },
    {
      name: 'to',
      type: FOND,
      required: true,
      description: l('Fond de la section du dessous', 'Background of the section below'),
    },
    {
      name: 'transparent',
      type: 'boolean',
      default: 'false',
      description: l(
        'Le dessus reste transparent : un fond animé s’y prolonge',
        'Keeps the top transparent, so an animated background shows through',
      ),
    },
  ],
  controls: [
    { key: 'seed', label: l('Graine', 'Seed'), type: 'number', initial: 3, min: 1, max: 40 },
    {
      key: 'from',
      label: l('Fond du dessus', 'Background above'),
      type: 'select',
      initial: 'vif',
      options: FONDS,
    },
    {
      key: 'to',
      label: l('Fond du dessous', 'Background below'),
      type: 'select',
      initial: 'lime',
      options: FONDS,
    },
    {
      key: 'transparent',
      label: l('Dessus transparent', 'Transparent top'),
      type: 'boolean',
      initial: false,
    },
  ],
  a11y: l('Décorative : ignorée des lecteurs d’écran.', 'Decorative: ignored by screen readers.'),
  reduced: l('Rien ne change : la vague est immobile.', 'Nothing changes: the wave never moves.'),
  limits: l(
    'Pose-la entre deux sections pleine largeur : elle est calculée à la largeur de l’écran, pas à celle d’une colonne.',
    'Place it between two full-width sections: it is computed from the screen width, not a column width.',
  ),
} satisfies Fiche
