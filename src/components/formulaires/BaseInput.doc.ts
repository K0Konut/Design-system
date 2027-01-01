import { l, type Fiche } from '../../docs/fiche'

const FRAME = 'max-width: 24rem; margin-inline: auto'

export default {
  name: 'BaseInput',
  family: 'formulaires',
  order: 1,
  usage: l(
    'Un champ de texte, sur une ou plusieurs lignes.',
    'A text field, on one line or several.',
  ),
  fond: 'nuit',
  frame: FRAME,
  // 0 ligne : le champ simple
  bind: (v) => ({ ...v, rows: v.rows || undefined }),
  props: [
    {
      name: 'modelValue',
      type: 'string',
      required: true,
      description: l('Le texte (`v-model`)', 'The text (`v-model`)'),
    },
    {
      name: 'label',
      type: 'string',
      required: true,
      description: l('Nom du champ, toujours visible', 'Field name, always visible'),
    },
    {
      name: 'type',
      type: "'text' | 'email' | 'tel' | 'url' | 'password' | 'search'",
      default: 'text',
      description: l('Clavier et vérification du navigateur', 'Keyboard and browser validation'),
    },
    {
      name: 'rows',
      type: 'number',
      description: l('Plusieurs lignes, de cette hauteur', 'Several lines, of this height'),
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
      initial: l('Adresse e-mail', 'Email address'),
    },
    { key: 'modelValue', label: l('Texte', 'Text'), type: 'text', initial: '' },
    {
      key: 'hint',
      label: l('Aide', 'Hint'),
      type: 'text',
      initial: l('Pour te répondre, rien d’autre.', 'To reply to you, nothing else.'),
    },
    { key: 'error', label: l('Erreur', 'Error'), type: 'text', initial: '' },
    {
      key: 'type',
      label: l('Type', 'Type'),
      type: 'select',
      initial: 'email',
      options: ['text', 'email', 'tel', 'url', 'password', 'search'],
    },
    {
      key: 'rows',
      label: l('Lignes (0 : une seule)', 'Lines (0: just one)'),
      type: 'number',
      initial: 0,
      min: 0,
      max: 8,
    },
    { key: 'disabled', label: l('Désactivé', 'Disabled'), type: 'boolean', initial: false },
  ],
  a11y: l(
    'Le nom, l’aide et l’erreur sont reliés au champ et lus avec lui. Les attributs natifs (`name`, `required`, `autocomplete`…) vont au champ.',
    'The label, hint and error are tied to the field and read with it. Native attributes (`name`, `required`, `autocomplete`…) go to the field.',
  ),
  reduced: l(
    'Rien ne se déplace ; seule la couleur du contour change au survol.',
    'Nothing moves; only the outline colour changes on hover.',
  ),
  limits: l(
    'Il ne vérifie rien lui-même : à toi de fournir `error`. Pour un nombre dans une plage, prends BaseSlider.',
    'It validates nothing itself: you provide `error`. For a number in a range, use BaseSlider.',
  ),
} satisfies Fiche
