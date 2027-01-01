import { l, type Fiche } from '../../docs/fiche'
import { STEPS } from '../../docs/samples'
import { attrValue, literal } from '../../docs/usage'

export default {
  name: 'CardStack',
  family: 'animations',
  order: 12,
  usage: l(
    'Une pile de cartes à faire défiler une à une.',
    'A pile of cards to go through one by one.',
  ),
  fond: 'violet',
  frame: 'max-width: 22rem; margin-inline: auto; padding-block: 1rem',
  demo: () => import('../../docs/demos/CardStackDemo.vue'),
  code: (v, lang) => ({
    script: `const items = ${literal(STEPS[lang].slice(0, 3))}`,
    template: `<CardStack v-slot="{ item }" :items="items"${v.nextLabel === 'Suivante' ? '' : ` next-label="${attrValue(v.nextLabel)}"`}>\n  <PosterCard fond="lime" :lift="false">\n    <h3>{{ item.title }}</h3>\n    <p>{{ item.text }}</p>\n  </PosterCard>\n</CardStack>`,
  }),
  props: [
    {
      name: 'items',
      type: 'T[]',
      required: true,
      description: l(
        'Une entrée par carte, de n’importe quelle forme',
        'One entry per card, of any shape',
      ),
    },
    {
      name: 'nextLabel',
      type: 'string',
      default: 'Suivante',
      description: l('Nom du bouton', 'Button name'),
    },
  ],
  slots: [
    {
      name: 'default',
      description: l('Une carte ; reçoit `item` et `index`', 'A card; receives `item` and `index`'),
    },
  ],
  controls: [
    {
      key: 'nextLabel',
      label: l('Bouton', 'Button'),
      type: 'text',
      initial: l('Suivante', 'Next'),
    },
  ],
  a11y: l(
    'Seule la carte du dessus est lue et accessible au clavier. « 2 / 6 » est annoncé à chaque passage.',
    'Only the top card is read and reachable. “2 / 6” is announced at each step.',
  ),
  reduced: l(
    'Les cartes sont droites et se remplacent en fondu.',
    'Cards are straight and cross-fade.',
  ),
  limits: l(
    'On ne voit qu’une carte à la fois : pour comparer, prends PosterGrid.',
    'Only one card shows at a time: to compare, use PosterGrid.',
  ),
} satisfies Fiche
