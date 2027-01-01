import { l, type Fiche } from '../../docs/fiche'
import { STEPS } from '../../docs/samples'
import { literal } from '../../docs/usage'

export default {
  name: 'PosterGrid',
  family: 'mise-en-page',
  order: 3,
  usage: l(
    'Une grille de cartes collées de travers, comme des affiches.',
    'A grid of cards pasted askew, like posters.',
  ),
  fond: 'violet',
  wide: true,
  demo: () => import('../../docs/demos/PosterGridDemo.vue'),
  props: [
    {
      name: 'columns',
      type: '3 | 5',
      default: '3',
      description: l('Colonnes à partir de 1024 px', 'Columns from 1024 px up'),
    },
  ],
  slots: [
    {
      name: 'default',
      description: l('Les cartes, une racine chacune', 'The cards, one root element each'),
    },
  ],
  controls: [
    {
      key: 'columns',
      label: l('Colonnes', 'Columns'),
      type: 'select',
      initial: '3',
      options: ['3', '5'],
    },
    { key: 'count', label: l('Cartes', 'Cards'), type: 'number', initial: 3, min: 1, max: 5 },
  ],
  bind: (v) => ({ columns: Number(v.columns), count: v.count }),
  code: (v, lang) => ({
    script: `const cards = ${literal(STEPS[lang].slice(0, Number(v.count)))}`,
    template: `<PosterGrid${v.columns === '5' ? ' :columns="5"' : ''}>\n  <PosterCard v-for="card in cards" :key="card.title" as="article">\n    <h3>{{ card.title }}</h3>\n    <p>{{ card.text }}</p>\n  </PosterCard>\n</PosterGrid>`,
  }),
  a11y: l(
    'Une vraie liste : le nombre de cartes est annoncé. L’ordre de lecture suit celui du code.',
    'A real list: the number of cards is announced. Reading order follows the code.',
  ),
  reduced: l(
    'Les cartes sont droites, immobiles, et apparaissent en fondu.',
    'Cards are straight, still, and fade in.',
  ),
  limits: l(
    'Pour trois à dix cartes de hauteurs proches. Sous 1024 px, elles sont droites.',
    'For three to ten cards of similar heights. Below 1024 px, they are straight.',
  ),
} satisfies Fiche
