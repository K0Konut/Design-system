import { l, type Fiche } from '../../docs/fiche'

const CENTER = 'display: grid; place-items: center; min-height: 10rem'

export default {
  name: 'BaseTag',
  family: 'composants',
  order: 3,
  usage: l(
    'Une étiquette courte pour ranger une carte ou une étape.',
    'A short label to sort a card or a step.',
  ),
  fond: 'nuit',
  frame: CENTER,
  props: [],
  slots: [{ name: 'default', description: l('Le texte, en minuscules', 'The text, in lowercase') }],
  controls: [
    {
      key: 'slot',
      label: l('Texte', 'Text'),
      type: 'text',
      initial: l('projet perso', 'side project'),
    },
  ],
  a11y: l(
    'Un simple texte : rien à atteindre au clavier.',
    'Plain text: nothing to reach with the keyboard.',
  ),
  reduced: l('Rien ne change : l’étiquette ne bouge pas.', 'Nothing changes: the tag never moves.'),
  limits: l(
    'Une ou deux par carte. Jamais cliquable : ce n’est pas un filtre.',
    'One or two per card. Never clickable: it is not a filter.',
  ),
} satisfies Fiche
