import { l, type Fiche } from '../../docs/fiche'
import { options } from '../../docs/samples'

const FRAME = 'max-width: 24rem; margin-inline: auto'

export default {
  name: 'BaseSelect',
  family: 'formulaires',
  order: 2,
  usage: l(
    'Une liste déroulante, avec le menu du système.',
    'A dropdown that opens the system menu.',
  ),
  fond: 'violet',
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
      name: 'placeholder',
      type: 'string',
      description: l(
        'Première ligne, tant que rien n’est choisi',
        'First line, until something is chosen',
      ),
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
      initial: l('Ton projet', 'Your project'),
    },
    {
      key: 'names',
      label: l('Choix (virgules)', 'Choices (commas)'),
      type: 'text',
      initial: l('Un site, Une application, Une refonte', 'A website, An app, A redesign'),
    },
    { key: 'modelValue', label: l('Valeur choisie', 'Chosen value'), type: 'text', initial: '' },
    {
      key: 'placeholder',
      label: l('Invite', 'Placeholder'),
      type: 'text',
      initial: l('Choisis dans la liste', 'Pick from the list'),
    },
    { key: 'hint', label: l('Aide', 'Hint'), type: 'text', initial: '' },
    { key: 'error', label: l('Erreur', 'Error'), type: 'text', initial: '' },
    { key: 'disabled', label: l('Désactivé', 'Disabled'), type: 'boolean', initial: false },
  ],
  a11y: l(
    'Un vrai `<select>` : clavier, recherche à la frappe et roue du téléphone viennent avec. Les attributs natifs (`name`, `required`, `autocomplete`…) vont au champ.',
    'A real `<select>`: keyboard, type-ahead and the phone picker come with it. Native attributes (`name`, `required`, `autocomplete`…) go to the field.',
  ),
  reduced: l(
    'Rien ne se déplace ; seule la couleur du contour change au survol.',
    'Nothing moves; only the outline colour changes on hover.',
  ),
  limits: l(
    'Le menu ouvert garde l’allure du système. Jusqu’à cinq choix, BaseRadio les montre tous d’un coup.',
    'The open menu keeps the system look. Up to five choices, BaseRadio shows them all at once.',
  ),
} satisfies Fiche
