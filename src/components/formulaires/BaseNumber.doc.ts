import { l, type Fiche } from '../../docs/fiche'

export default {
  name: 'BaseNumber',
  family: 'formulaires',
  order: 8,
  usage: l(
    'Un nombre exact, tapé ou réglé avec deux boutons.',
    'An exact number, typed or set with two buttons.',
  ),
  fond: 'lime',
  frame: 'max-width: 24rem; margin-inline: auto',
  bind: (v, lang) => ({ ...v, ...(lang === 'en' && { lessLabel: 'Remove', moreLabel: 'Add' }) }),
  props: [
    {
      name: 'modelValue',
      type: 'number',
      required: true,
      description: l('Le nombre (`v-model`)', 'The number (`v-model`)'),
    },
    {
      name: 'label',
      type: 'string',
      required: true,
      description: l('Nom du champ, toujours visible', 'Field name, always visible'),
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
      name: 'min',
      type: 'number',
      default: '-Infinity',
      description: l('Valeur la plus basse', 'Lowest value'),
    },
    {
      name: 'max',
      type: 'number',
      default: 'Infinity',
      description: l('Valeur la plus haute', 'Highest value'),
    },
    {
      name: 'step',
      type: 'number',
      default: '1',
      description: l('Écart d’un clic à l’autre', 'Gap between two clicks'),
    },
    {
      name: 'lessLabel',
      type: 'string',
      default: 'Enlever',
      description: l(
        'Nom du bouton moins, suivi du nom du champ',
        'Name of the minus button, followed by the field name',
      ),
    },
    {
      name: 'moreLabel',
      type: 'string',
      default: 'Ajouter',
      description: l(
        'Nom du bouton plus, suivi du nom du champ',
        'Name of the plus button, followed by the field name',
      ),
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
      initial: l('Briques à commander', 'Bricks to order'),
    },
    {
      key: 'modelValue',
      label: l('Valeur', 'Value'),
      type: 'number',
      initial: 12,
      min: 0,
      max: 100,
      step: 1,
    },
    {
      key: 'min',
      label: l('Minimum', 'Minimum'),
      type: 'number',
      initial: 0,
      min: 0,
      max: 50,
      step: 1,
    },
    {
      key: 'max',
      label: l('Maximum', 'Maximum'),
      type: 'number',
      initial: 50,
      min: 1,
      max: 100,
      step: 1,
    },
    { key: 'step', label: l('Pas', 'Step'), type: 'number', initial: 1, min: 1, max: 10, step: 1 },
    { key: 'hint', label: l('Aide', 'Hint'), type: 'text', initial: '' },
    { key: 'error', label: l('Erreur', 'Error'), type: 'text', initial: '' },
    { key: 'disabled', label: l('Désactivé', 'Disabled'), type: 'boolean', initial: false },
  ],
  a11y: l(
    'Un vrai champ nombre : flèches haut et bas, saisie directe. Les boutons portent le nom du champ.',
    'A real number field: up and down arrows, direct typing. The buttons carry the field name.',
  ),
  reduced: l(
    'Rien ne se déplace ; seules les couleurs changent.',
    'Nothing moves; only colours change.',
  ),
  limits: l(
    'Pour une valeur approximative, BaseSlider va plus vite. Un code postal ou un téléphone n’est pas un nombre : prends BaseInput.',
    'For a rough value, BaseSlider is faster. A postcode or a phone number is not a number: use BaseInput.',
  ),
} satisfies Fiche
