import { l, type Fiche } from '../../docs/fiche'

export default {
  name: 'DefinitionList',
  family: 'composants',
  order: 9,
  usage: l(
    'Une fiche d’informations : un libellé, une valeur, une précision.',
    'A fact sheet: a label, a value, a note.',
  ),
  fond: 'nuit',
  frame: 'max-width: 32rem; margin-inline: auto',
  props: [
    {
      name: 'items',
      type: '{ label: string; value: string; note?: string }[]',
      required: true,
      description: l('Les lignes', 'The lines'),
    },
  ],
  controls: [
    {
      key: 'value',
      label: l('Valeur de la dernière ligne', 'Last value'),
      type: 'text',
      initial: 'MIT',
    },
    {
      key: 'note',
      label: l('Précision', 'Note'),
      type: 'text',
      initial: l('Tu peux copier, modifier et publier.', 'You can copy, change and publish it.'),
    },
  ],
  bind: (v, lang) => ({
    items: [
      lang === 'fr'
        ? { label: 'Type', value: 'Bibliothèque' }
        : { label: 'Type', value: 'Library' },
      { label: 'Stack', value: 'Vue 3, TypeScript' },
      {
        label: lang === 'fr' ? 'Licence' : 'License',
        value: String(v.value),
        note: v.note ? String(v.note) : undefined,
      },
    ],
  }),
  a11y: l(
    'Balises `dl`, `dt` et `dd` : le libellé est lu avec sa valeur.',
    '`dl`, `dt` and `dd` tags: each label is read with its value.',
  ),
  reduced: l('Rien ne change : la fiche ne bouge pas.', 'Nothing changes: the sheet never moves.'),
  limits: l(
    'Les libellés doivent être uniques. Pour comparer plusieurs objets, prends un tableau.',
    'Labels must be unique. To compare several items, use a table.',
  ),
} satisfies Fiche
