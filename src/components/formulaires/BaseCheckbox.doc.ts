import { l, type Fiche } from '../../docs/fiche'

const FRAME = 'display: grid; place-items: center; min-height: 10rem'

export default {
  name: 'BaseCheckbox',
  family: 'formulaires',
  order: 3,
  usage: l('Une case à cocher, pour un oui ou un non.', 'A checkbox, for a yes or a no.'),
  fond: 'creme',
  frame: FRAME,
  props: [
    {
      name: 'modelValue',
      type: 'boolean',
      required: true,
      description: l('Cochée ou non (`v-model`)', 'Checked or not (`v-model`)'),
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: l('Désactivé : ni focus ni saisie', 'Disabled: no focus, no input'),
    },
  ],
  slots: [{ name: 'default', description: l('Le texte de la case', 'The checkbox text') }],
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
      initial: l('Je relis avant d’envoyer', 'I proofread before sending'),
    },
    { key: 'modelValue', label: l('Cochée', 'Checked'), type: 'boolean', initial: true },
    { key: 'disabled', label: l('Désactivé', 'Disabled'), type: 'boolean', initial: false },
  ],
  a11y: l(
    'Une vraie case : Espace la coche, et tout le texte est cliquable. Les attributs natifs (`name`, `required`…) vont à la case.',
    'A real checkbox: Space toggles it, and the whole text is clickable. Native attributes (`name`, `required`…) go to the box.',
  ),
  reduced: l('La coche apparaît en fondu, sans grandir.', 'The tick fades in without growing.'),
  limits: l(
    'Pour un effet immédiat, prends BaseSwitch. Pas d’état « en partie cochée ».',
    'For an immediate effect, use BaseSwitch. There is no “partly checked” state.',
  ),
} satisfies Fiche
