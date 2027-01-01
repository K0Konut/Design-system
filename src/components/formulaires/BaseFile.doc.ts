import { l, type Fiche } from '../../docs/fiche'
import { attrValue } from '../../docs/usage'

export default {
  name: 'BaseFile',
  family: 'formulaires',
  order: 10,
  usage: l('Une zone où choisir un fichier, ou le déposer.', 'A zone to pick a file, or drop it.'),
  fond: 'nuit',
  frame: 'max-width: 24rem; margin-inline: auto',
  demo: () => import('../../docs/demos/BaseFileDemo.vue'),
  code: (v) => ({
    script: "import { ref } from 'vue'\n\nconst files = ref<File[]>([])",
    template: `<BaseFile\n  v-model="files"\n  label="${attrValue(v.label)}"\n  text="${attrValue(v.text)}"\n${v.hint ? `  hint="${attrValue(v.hint)}"\n` : ''}${v.error ? `  error="${attrValue(v.error)}"\n` : ''}${v.multiple ? '  multiple\n' : ''}${v.disabled ? '  disabled\n' : ''}  accept="image/*,.pdf"\n/>`,
  }),
  props: [
    {
      name: 'modelValue',
      type: 'File[]',
      required: true,
      description: l('Les fichiers choisis (`v-model`)', 'The chosen files (`v-model`)'),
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
      name: 'text',
      type: 'string',
      default: 'Dépose un fichier ici, ou choisis-le',
      description: l('Consigne, tant que la zone est vide', 'Prompt, while the zone is empty'),
    },
    {
      name: 'multiple',
      type: 'boolean',
      default: 'false',
      description: l('Plusieurs fichiers à la fois', 'Several files at once'),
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
      initial: l('Plan du mur', 'Wall plan'),
    },
    {
      key: 'text',
      label: l('Consigne', 'Prompt'),
      type: 'text',
      initial: l('Dépose un fichier ici, ou choisis-le', 'Drop a file here, or pick one'),
    },
    { key: 'multiple', label: l('Plusieurs', 'Several'), type: 'boolean', initial: false },
    {
      key: 'hint',
      label: l('Aide', 'Hint'),
      type: 'text',
      initial: l('PDF ou image, 5 Mo au plus.', 'PDF or image, 5 MB at most.'),
    },
    { key: 'error', label: l('Erreur', 'Error'), type: 'text', initial: '' },
    { key: 'disabled', label: l('Désactivé', 'Disabled'), type: 'boolean', initial: false },
  ],
  a11y: l(
    'Le vrai champ fichier couvre la zone : Entrée ou Espace l’ouvre, et son nom est lu.',
    'The real file field covers the zone: Enter or Space opens it, and its name is read.',
  ),
  reduced: l(
    'L’icône ne se soulève plus ; le contour change toujours.',
    'The icon no longer lifts; the outline still changes.',
  ),
  limits: l(
    'Il n’envoie rien et ne vérifie rien : un fichier déposé peut ignorer `accept`. Contrôle la taille et le type, sur le serveur aussi.',
    'It sends and checks nothing: a dropped file can bypass `accept`. Check size and type, on the server too.',
  ),
} satisfies Fiche
