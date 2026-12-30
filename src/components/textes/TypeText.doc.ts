import { l, type Fiche } from '../../docs/fiche'
import { list } from '../../docs/samples'

export default {
  name: 'TypeText',
  family: 'textes',
  order: 3,
  usage: l(
    'Des phrases tapées l’une après l’autre ; la dernière reste.',
    'Phrases typed one after another; the last one stays.',
  ),
  fond: 'vif',
  frame:
    'display: grid; place-items: center; min-height: 16rem; text-align: center; font-family: var(--font-display); font-size: var(--text-h1); line-height: 1.1',
  replay: true,
  bind: ({ list: text, ...v }) => ({ ...v, phrases: list(text) }),
  props: [
    {
      name: 'phrases',
      type: 'string[]',
      required: true,
      description: l(
        'Les phrases, dans l’ordre ; toutes différentes',
        'The phrases, in order; all different',
      ),
    },
    {
      name: 'as',
      type: 'string',
      default: 'span',
      description: l('Balise rendue (`h1`, `p`…)', 'Rendered tag (`h1`, `p`…)'),
    },
    {
      name: 'speed',
      type: 'number',
      default: '60',
      description: l('Temps entre deux lettres, en ms', 'Time between two letters, in ms'),
    },
    {
      name: 'hold',
      type: 'number',
      default: '1400',
      description: l('Pause sur une phrase finie, en ms', 'Pause on a finished phrase, in ms'),
    },
  ],
  controls: [
    {
      key: 'list',
      label: l('Phrases (virgules)', 'Phrases (commas)'),
      type: 'text',
      initial: l('Une page, Un site, Un mur entier', 'A page, A site, A whole wall'),
    },
    {
      key: 'speed',
      label: l('Vitesse (ms par lettre)', 'Speed (ms per letter)'),
      type: 'number',
      initial: 60,
      min: 20,
      max: 200,
      step: 10,
    },
    {
      key: 'hold',
      label: l('Pause (ms)', 'Pause (ms)'),
      type: 'number',
      initial: 1400,
      min: 0,
      max: 4000,
      step: 200,
    },
  ],
  a11y: l(
    'Toutes les phrases sont lues d’un coup, sans attendre la frappe.',
    'All phrases are read at once, without waiting for the typing.',
  ),
  reduced: l(
    'La dernière phrase s’affiche tout de suite, sans curseur.',
    'The last phrase shows at once, with no caret.',
  ),
  limits: l(
    'Pas de boucle : un texte qui bouge sans fin gêne la lecture. La place de la plus longue phrase reste réservée.',
    'No loop: text that never stops moving gets in the way of reading. Room for the longest phrase is always kept.',
  ),
} satisfies Fiche
