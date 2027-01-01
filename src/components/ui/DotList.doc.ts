import { l, type Fiche } from '../../docs/fiche'
import { list } from '../../docs/samples'

const CENTER = 'display: grid; place-items: center; min-height: 10rem'

export default {
  name: 'DotList',
  family: 'composants',
  order: 8,
  usage: l(
    'Une liste courte à pastilles, avec des lignes mises en avant.',
    'A short dotted list with highlighted lines.',
  ),
  fond: 'nuit',
  frame: CENTER,
  props: [
    {
      name: 'items',
      type: '{ name: string; highlight?: boolean }[]',
      required: true,
      description: l('Les lignes', 'The lines'),
    },
  ],
  controls: [
    {
      key: 'names',
      label: l('Lignes (virgules)', 'Lines (commas)'),
      type: 'text',
      initial: 'Vue, Nuxt, TypeScript, Docker',
    },
    {
      key: 'highlight',
      label: l('Mises en avant (virgules)', 'Highlighted (commas)'),
      type: 'text',
      initial: 'Vue, TypeScript',
    },
  ],
  bind: (v) => {
    const on = list(v.highlight)
    return {
      items: list(v.names).map((name) =>
        on.includes(name) ? { name, highlight: true } : { name },
      ),
    }
  },
  a11y: l(
    'Une vraie liste. La pastille n’est pas annoncée : explique-la dans une légende.',
    'A real list. The dot is not announced: explain it in a caption.',
  ),
  reduced: l('Rien ne change : la liste ne bouge pas.', 'Nothing changes: the list never moves.'),
  limits: l(
    'Les noms doivent être uniques. Si la mise en avant compte vraiment, écris-la aussi en toutes lettres.',
    'Names must be unique. If the highlight really matters, spell it out too.',
  ),
} satisfies Fiche
