import { l, type Fiche } from '../../docs/fiche'

const FRAME = 'display: grid; place-items: center; min-height: 10rem'

export default {
  name: 'BaseSwitch',
  family: 'formulaires',
  order: 6,
  usage: l('Un interrupteur, qui agit tout de suite.', 'A switch that acts right away.'),
  fond: 'nuit',
  frame: FRAME,
  props: [
    {
      name: 'modelValue',
      type: 'boolean',
      required: true,
      description: l('Allumé ou non (`v-model`)', 'On or off (`v-model`)'),
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: l('Désactivé : ni focus ni saisie', 'Disabled: no focus, no input'),
    },
  ],
  slots: [{ name: 'default', description: l('Le nom de l’interrupteur', 'The switch name') }],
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
      key: 'slot',
      label: l('Texte', 'Text'),
      type: 'text',
      initial: l('Lumière du chantier', 'Work lights'),
    },
    { key: 'modelValue', label: l('Allumé', 'On'), type: 'boolean', initial: true },
    { key: 'disabled', label: l('Désactivé', 'Disabled'), type: 'boolean', initial: false },
  ],
  a11y: l(
    'Une vraie case à cocher, annoncée « interrupteur » : Espace la bascule. Les attributs natifs vont à la case.',
    'A real checkbox announced as a “switch”: Space toggles it. Native attributes go to the box.',
  ),
  reduced: l(
    'Le bouton change de côté d’un coup ; la couleur garde son fondu.',
    'The knob switches sides at once; the colour still fades.',
  ),
  limits: l(
    'Dans un formulaire à envoyer, prends BaseCheckbox : un interrupteur promet un effet immédiat.',
    'In a form to submit, use BaseCheckbox: a switch promises an immediate effect.',
  ),
} satisfies Fiche
