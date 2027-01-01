import { l, type Fiche } from '../../docs/fiche'
import { list } from '../../docs/samples'
import { literal } from '../../docs/usage'

export default {
  name: 'WordRotate',
  family: 'textes',
  order: 5,
  usage: l(
    'Des mots se remplacent au milieu d’une phrase.',
    'Words replace each other inside a sentence.',
  ),
  fond: 'nuit',
  replay: true,
  frame:
    'display: grid; place-items: center; min-height: 14rem; text-align: center; font-family: var(--font-display); font-size: var(--text-h1); line-height: 1.1',
  demo: () => import('../../docs/demos/WordRotateDemo.vue'),
  bind: ({ list: text, ...v }) => ({ ...v, words: list(text) }),
  code: (v, lang) => ({
    script: `const words = ${literal(list(v.list))}`,
    template: `<p>\n  ${lang === 'fr' ? 'Des briques' : 'Bricks that are'}\n  <WordRotate :words="words"${v.hold === 1600 ? '' : ` :hold="${v.hold}"`}${v.rounds === 2 ? '' : ` :rounds="${v.rounds}"`} />\n</p>`,
  }),
  props: [
    {
      name: 'words',
      type: 'string[]',
      required: true,
      description: l(
        'Les mots, tous différents ; le dernier reste',
        'The words, all different; the last one stays',
      ),
    },
    {
      name: 'hold',
      type: 'number',
      default: '1600',
      description: l('Temps passé sur un mot, en ms', 'Time spent on a word, in ms'),
    },
    {
      name: 'rounds',
      type: 'number',
      default: '2',
      description: l('Nombre de tours avant l’arrêt', 'Number of rounds before stopping'),
    },
  ],
  controls: [
    {
      key: 'list',
      label: l('Mots (virgules)', 'Words (commas)'),
      type: 'text',
      initial: l('solides, vives, à toi', 'solid, bright, yours'),
    },
    {
      key: 'hold',
      label: l('Temps par mot (ms)', 'Time per word (ms)'),
      type: 'number',
      initial: 1600,
      min: 600,
      max: 4000,
      step: 200,
    },
    {
      key: 'rounds',
      label: l('Tours', 'Rounds'),
      type: 'number',
      initial: 2,
      min: 1,
      max: 5,
      step: 1,
    },
  ],
  a11y: l(
    'Tous les mots sont lus d’un coup, à leur place dans la phrase.',
    'All the words are read at once, in their place in the sentence.',
  ),
  reduced: l(
    'Le dernier mot s’affiche tout de suite, fixe.',
    'The last word shows at once, still.',
  ),
  limits: l(
    'Mets en dernier le mot qui compte : c’est lui qui reste. Trois ou quatre mots suffisent.',
    'Put the word that matters last: it is the one that stays. Three or four words are enough.',
  ),
} satisfies Fiche
