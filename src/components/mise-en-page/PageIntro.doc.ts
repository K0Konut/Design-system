import { l, type Fiche } from '../../docs/fiche'
import { FONDS } from '../../docs/samples'

const FOND = FONDS.map((f) => `'${f}'`).join(' | ')

export default {
  name: 'PageIntro',
  family: 'mise-en-page',
  order: 2,
  usage: l(
    'Le haut d’une page : un titre, une phrase, des boutons.',
    'The top of a page: a title, a sentence, buttons.',
  ),
  fond: 'nuit',
  bleed: true,
  screen: true,
  props: [
    {
      name: 'title',
      type: 'string',
      required: true,
      description: l('Le titre (`h1`)', 'The title (`h1`)'),
    },
    { name: 'fond', type: FOND, default: 'violet', description: l('Le fond', 'The background') },
    {
      name: 'center',
      type: 'boolean',
      default: 'false',
      description: l('Contenu centré', 'Centred content'),
    },
    {
      name: 'full',
      type: 'boolean',
      default: 'false',
      description: l('Toute la hauteur de l’écran', 'Full screen height'),
    },
  ],
  slots: [
    { name: 'default', description: l('La phrase', 'The sentence') },
    { name: 'before', description: l('Au-dessus du titre', 'Above the title') },
    { name: 'actions', description: l('Les boutons', 'The buttons') },
    { name: 'after', description: l('Sous les boutons', 'Below the buttons') },
  ],
  controls: [
    {
      key: 'title',
      label: l('Titre', 'Title'),
      type: 'text',
      initial: l('Les composants', 'Components'),
    },
    {
      key: 'slot',
      label: l('Phrase', 'Sentence'),
      type: 'text',
      initial: l('34 briques Vue, prêtes à copier.', '34 Vue bricks, ready to copy.'),
    },
    { key: 'fond', label: l('Fond', 'Background'), type: 'select', initial: 'vif', options: FONDS },
    { key: 'center', label: l('Centré', 'Centred'), type: 'boolean', initial: false },
    { key: 'full', label: l('Plein écran', 'Full screen'), type: 'boolean', initial: false },
  ],
  a11y: l('Le titre est le `h1` : un seul par page.', 'The title is the `h1`: one per page.'),
  reduced: l(
    'Titre, phrase et boutons apparaissent en fondu.',
    'Title, sentence and buttons fade in.',
  ),
  limits: l(
    'La marge du haut réserve la place d’un en-tête fixe (`--header-height`).',
    'The top padding leaves room for a fixed header (`--header-height`).',
  ),
} satisfies Fiche
