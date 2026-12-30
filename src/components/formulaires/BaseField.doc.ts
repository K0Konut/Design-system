import { l, type Fiche } from '../../docs/fiche'
import { attrValue } from '../../docs/usage'

const FRAME = 'max-width: 24rem; margin-inline: auto'

export default {
  name: 'BaseField',
  family: 'formulaires',
  order: 7,
  usage: l(
    'Le tour d’un champ : nom, aide et erreur.',
    'What surrounds a field: label, hint and error.',
  ),
  fond: 'rose',
  frame: FRAME,
  demo: () => import('../../docs/demos/BaseFieldDemo.vue'),
  code: (v) => ({
    template: `<BaseField\n  v-slot="field"\n${['label', 'hint', 'error']
      .filter((key) => v[key])
      .map((key) => `  ${key}="${attrValue(v[key])}"\n`)
      .join('')}>\n  <input v-bind="field" class="control" type="date" />\n</BaseField>`,
  }),
  props: [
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
      name: 'group',
      type: 'boolean',
      default: 'false',
      description: l(
        'Plusieurs contrôles sous un même nom (`<fieldset>`)',
        'Several controls under one name (`<fieldset>`)',
      ),
    },
    {
      name: 'id',
      type: 'string',
      description: l(
        'Identifiant du contrôle, généré sinon',
        'Id of the control, generated otherwise',
      ),
    },
    {
      name: 'describedby',
      type: 'string',
      description: l(
        'Autres textes qui décrivent le contrôle (identifiants)',
        'Other texts that describe the control (ids)',
      ),
    },
  ],
  slots: [
    {
      name: 'default',
      description: l('Le contrôle ; reçoit ses attributs', 'The control; receives its attributes'),
    },
  ],
  controls: [
    {
      key: 'label',
      label: l('Nom', 'Label'),
      type: 'text',
      initial: l('Date de livraison', 'Delivery date'),
    },
    {
      key: 'hint',
      label: l('Aide', 'Hint'),
      type: 'text',
      initial: l('Un jour de semaine.', 'A weekday.'),
    },
    { key: 'error', label: l('Erreur', 'Error'), type: 'text', initial: '' },
  ],
  a11y: l(
    'Le slot reçoit `id`, `aria-describedby` et `aria-invalid` : pose-les sur ton contrôle avec `v-bind`.',
    'The slot receives `id`, `aria-describedby` and `aria-invalid`: put them on your control with `v-bind`.',
  ),
  reduced: l('Rien ne change : le bloc ne bouge pas.', 'Nothing changes: the block never moves.'),
  limits: l(
    'Inutile autour de BaseInput, BaseSelect et BaseRadio, qui l’ont déjà. Avec `group`, le slot ne reçoit rien.',
    'Not needed around BaseInput, BaseSelect and BaseRadio, which already have it. With `group`, the slot receives nothing.',
  ),
} satisfies Fiche
