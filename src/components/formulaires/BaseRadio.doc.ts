import { l, type Fiche } from '../../docs/fiche'
import { options } from '../../docs/samples'

const FRAME = 'max-width: 24rem; margin-inline: auto'

export default {
  name: 'BaseRadio',
  family: 'formulaires',
  order: 4,
  usage: l(
    'Un seul choix parmi quelques-uns, tous visibles.',
    'One choice among a few, all in sight.',
  ),
  fond: 'lime',
  frame: FRAME,
  bind: ({ names, ...v }) => ({ ...v, options: options(names) }),
  props: [
    {
      name: 'modelValue',
      type: 'string',
      required: true,
      description: l('La valeur choisie (`v-model`)', 'The chosen value (`v-model`)'),
    },
    {
      name: 'label',
      type: 'string',
      required: true,
      description: l('Nom du champ, toujours visible', 'Field name, always visible'),
    },
    {
      name: 'options',
      type: '{ value: string; label: string }[]',
      required: true,
      description: l('Les choix', 'The choices'),
    },
    {
      name: 'inline',
      type: 'boolean',
      default: 'false',
      description: l('Sur une ligne, tant que la place suffit', 'On one line while there is room'),
    },
    { name: 'hint', type: 'string', description: l('Aide sous le champ', 'Help under the field') },
    {
      name: 'error',
      type: 'string',
      description: l(
        'Message d’erreur ; le champ est annoncé invalide',
        'Error message; the field is announced as invalid',
      ),
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: l('Désactivé : ni focus ni saisie', 'Disabled: no focus, no input'),
    },
    {
      name: 'name',
      type: 'string',
      description: l(
        'Nom envoyé par un formulaire natif, généré sinon',
        'Name sent by a native form, generated otherwise',
      ),
    },
    {
      name: 'required',
      type: 'boolean',
      default: 'false',
      description: l('Un choix est obligatoire pour envoyer', 'A choice is needed to submit'),
    },
  ],
  events: [
    {
      name: 'update:modelValue',
      description: l(
        'La nouvelle valeur ; `v-model` l’écoute pour toi',
        'The new value; `v-model` listens to it for you',
      ),
    },
  ],
  controls: [
    {
      key: 'label',
      label: l('Nom', 'Label'),
      type: 'text',
      initial: l('Quand commencer ?', 'When to start?'),
    },
    {
      key: 'names',
      label: l('Choix (virgules)', 'Choices (commas)'),
      type: 'text',
      initial: l('Ce mois-ci, Ce trimestre, Plus tard', 'This month, This quarter, Later'),
    },
    {
      key: 'modelValue',
      label: l('Valeur choisie', 'Chosen value'),
      type: 'text',
      initial: l('Ce mois-ci', 'This month'),
    },
    { key: 'inline', label: l('Sur une ligne', 'On one line'), type: 'boolean', initial: false },
    { key: 'hint', label: l('Aide', 'Hint'), type: 'text', initial: '' },
    { key: 'error', label: l('Erreur', 'Error'), type: 'text', initial: '' },
    { key: 'disabled', label: l('Désactivé', 'Disabled'), type: 'boolean', initial: false },
  ],
  a11y: l(
    'Un `<fieldset>` et de vrais boutons radio : Tab entre dans le groupe, les flèches changent de choix.',
    'A `<fieldset>` and real radio buttons: Tab enters the group, arrows change the choice.',
  ),
  reduced: l('Le point apparaît en fondu, sans grandir.', 'The dot fades in without growing.'),
  limits: l(
    'Au-delà de cinq choix, prends BaseSelect. On ne peut pas revenir à « rien ».',
    'Beyond five choices, use BaseSelect. There is no way back to “none”.',
  ),
} satisfies Fiche
