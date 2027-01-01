import { l, type Fiche } from '../../docs/fiche'
import { list } from '../../docs/samples'

export default {
  name: 'BaseMenu',
  family: 'composants',
  order: 21,
  usage: l('Un bouton qui ouvre une liste d’actions.', 'A button that opens a list of actions.'),
  fond: 'creme',
  frame: 'display: grid; justify-items: center; min-height: 20rem; align-content: start',
  bind: ({ list: text, ...v }) => ({
    ...v,
    items: list(text).map((label, i) => ({ id: `action-${i + 1}`, label })),
  }),
  props: [
    {
      name: 'label',
      type: 'string',
      required: true,
      description: l('Nom du bouton', 'Button name'),
    },
    {
      name: 'items',
      type: '{ id: string; label: string; icon?: IconName; disabled?: boolean }[]',
      required: true,
      description: l('Les actions, dans l’ordre', 'The actions, in order'),
    },
  ],
  events: [
    {
      name: 'select',
      description: l('L’identifiant de l’action choisie', 'The id of the chosen action'),
    },
  ],
  controls: [
    { key: 'label', label: l('Nom', 'Label'), type: 'text', initial: l('Actions', 'Actions') },
    {
      key: 'list',
      label: l('Actions (virgules)', 'Actions (commas)'),
      type: 'text',
      initial: l('Renommer, Dupliquer, Archiver, Supprimer', 'Rename, Duplicate, Archive, Delete'),
    },
  ],
  a11y: l(
    'Flèches, Origine, Fin ou première lettre pour se déplacer, Échap pour fermer ; le focus revient au bouton.',
    'Arrows, Home, End or first letter to move, Escape to close; focus returns to the button.',
  ),
  reduced: l(
    'La liste apparaît en fondu et la flèche ne tourne plus.',
    'The list fades in and the arrow no longer turns.',
  ),
  limits: l(
    'Pour des actions, pas pour naviguer ni pour choisir une valeur : prends des liens, ou BaseSelect. Un parent en `overflow: hidden` la coupe.',
    'For actions, not for navigation or picking a value: use links, or BaseSelect. A parent with `overflow: hidden` clips it.',
  ),
} satisfies Fiche
