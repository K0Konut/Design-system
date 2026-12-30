import { l, type Fiche } from '../../docs/fiche'

const FRAME = 'max-width: 24rem; margin-inline: auto'

export default {
  name: 'BaseSlider',
  family: 'formulaires',
  order: 5,
  usage: l('Un curseur dont la poignée est une brique.', 'A slider whose handle is a brick.'),
  fond: 'vif',
  frame: FRAME,
  props: [
    {
      name: 'modelValue',
      type: 'number',
      required: true,
      description: l('La valeur (`v-model`)', 'The value (`v-model`)'),
    },
    {
      name: 'label',
      type: 'string',
      required: true,
      description: l('Nom du champ, toujours visible', 'Field name, always visible'),
    },
    {
      name: 'min',
      type: 'number',
      default: '0',
      description: l('Plus petite valeur', 'Smallest value'),
    },
    {
      name: 'max',
      type: 'number',
      default: '100',
      description: l('Plus grande valeur', 'Largest value'),
    },
    {
      name: 'step',
      type: 'number',
      default: '1',
      description: l('Écart entre deux valeurs', 'Gap between two values'),
    },
    {
      name: 'unit',
      type: 'string',
      description: l(
        'Écrite après la valeur, et lue avec elle',
        'Written after the value, and read with it',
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
      initial: l('Hauteur du mur', 'Wall height'),
    },
    {
      key: 'modelValue',
      label: l('Valeur', 'Value'),
      type: 'number',
      initial: 40,
      min: 0,
      max: 100,
    },
    { key: 'step', label: l('Pas', 'Step'), type: 'number', initial: 1, min: 1, max: 25 },
    { key: 'unit', label: l('Unité', 'Unit'), type: 'text', initial: 'cm' },
    { key: 'disabled', label: l('Désactivé', 'Disabled'), type: 'boolean', initial: false },
  ],
  a11y: l(
    'Un vrai `<input type="range">` : flèches, Page haut et bas, Début et Fin. L’unité est lue avec la valeur.',
    'A real `<input type="range">`: arrows, Page Up and Down, Home and End. The unit is read with the value.',
  ),
  reduced: l(
    'La poignée ne grossit plus quand on la tient.',
    'The handle no longer grows while held.',
  ),
  limits: l(
    'Pour une valeur exacte, un champ est plus rapide. Une seule poignée : pas de plage « de… à… ».',
    'For an exact value, a text field is faster. One handle only: no “from… to…” range.',
  ),
} satisfies Fiche
