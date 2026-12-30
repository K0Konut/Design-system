import { l, type Fiche } from '../../docs/fiche'
import { STEPS } from '../../docs/samples'

export default {
  name: 'BaseAccordion',
  family: 'composants',
  order: 19,
  usage: l('Des blocs repliés, à ouvrir un par un.', 'Folded blocks, opened one at a time.'),
  fond: 'lime',
  frame: 'max-width: 36rem; margin-inline: auto',
  bind: (v, lang) => ({ ...v, items: STEPS[lang].slice(0, Number(v.count)) }),
  slots: [
    {
      name: 'default',
      description: l(
        'Contenu d’un bloc, à la place de son texte ; reçoit `item`',
        'Content of a block, instead of its text; receives `item`',
      ),
    },
  ],
  props: [
    {
      name: 'items',
      type: '{ title: string; text?: string }[]',
      required: true,
      description: l('Les blocs ; titres uniques', 'The blocks; unique titles'),
    },
    {
      name: 'single',
      type: 'boolean',
      default: 'false',
      description: l('Ouvrir un bloc ferme les autres', 'Opening a block closes the others'),
    },
  ],
  controls: [
    { key: 'count', label: l('Blocs', 'Blocks'), type: 'number', initial: 3, min: 1, max: 6 },
    { key: 'single', label: l('Un seul ouvert', 'Only one open'), type: 'boolean', initial: true },
  ],
  a11y: l(
    'De vrais `<details>` : Tab passe d’un titre à l’autre, Entrée ou Espace ouvre, l’état est annoncé.',
    'Real `<details>`: Tab moves between titles, Enter or Space opens, and the state is announced.',
  ),
  reduced: l(
    'Le bloc s’ouvre d’un coup et le chevron ne tourne plus.',
    'The block opens at once and the chevron no longer spins.',
  ),
  limits: l(
    'Ne cache pas ce que tout le monde doit lire. L’ouverture n’est animée que dans les navigateurs récents.',
    'Do not hide what everyone must read. Opening is only animated in recent browsers.',
  ),
} satisfies Fiche
