import { l, type Fiche } from '../../docs/fiche'
import { MODAL } from '../../docs/samples'
import { attrValue } from '../../docs/usage'

export default {
  name: 'BaseModal',
  family: 'composants',
  order: 17,
  usage: l(
    'Une fenêtre qui demande une réponse avant de continuer.',
    'A window that needs an answer before going on.',
  ),
  fond: 'violet',
  frame: 'display: grid; place-items: center; min-height: 28rem',
  screen: true,
  demo: () => import('../../docs/demos/BaseModalDemo.vue'),
  // Le nom par défaut est en français
  bind: (v, lang) => (lang === 'en' ? { ...v, closeLabel: 'Close' } : v),
  code: (v, lang) => {
    const { open, text, confirm, cancel } = MODAL[lang]
    return {
      script: `import { ref } from 'vue'\n\nconst open = ref(false)`,
      template: `<BaseButton variant="primary" @click="open = true">${open}</BaseButton>
<BaseModal v-model="open" title="${attrValue(v.title)}"${lang === 'en' ? ' close-label="Close"' : ''}>
  <p>${text}</p>
  <template #actions>
    <BaseButton variant="primary" @click="open = false">${confirm}</BaseButton>
    <BaseButton @click="open = false">${cancel}</BaseButton>
  </template>
</BaseModal>`,
    }
  },
  slots: [
    { name: 'default', description: l('Le contenu', 'The content') },
    { name: 'actions', description: l('Les boutons, en bas', 'The buttons, at the bottom') },
  ],
  events: [
    {
      name: 'update:modelValue',
      description: l(
        'Ouverte ou fermée ; `v-model` l’écoute pour toi',
        'Open or closed; `v-model` listens to it for you',
      ),
    },
  ],
  props: [
    {
      name: 'modelValue',
      type: 'boolean',
      required: true,
      description: l('Ouverte ou non (`v-model`)', 'Open or not (`v-model`)'),
    },
    {
      name: 'title',
      type: 'string',
      required: true,
      description: l('Titre, lu à l’ouverture', 'Title, read out on opening'),
    },
    {
      name: 'closeLabel',
      type: 'string',
      default: 'Fermer',
      description: l('Nom accessible de la croix', 'Accessible name of the close button'),
    },
  ],
  controls: [
    {
      key: 'title',
      label: l('Titre', 'Title'),
      type: 'text',
      initial: l('Retirer cette brique ?', 'Remove this brick?'),
    },
  ],
  a11y: l(
    'Un vrai `<dialog>` : le focus reste dedans, Échap ferme, puis le focus revient au bouton d’ouverture.',
    'A real `<dialog>`: focus stays inside, Escape closes it, then focus returns to the opening button.',
  ),
  reduced: l('La fenêtre apparaît en fondu, sans monter.', 'The window fades in without rising.'),
  limits: l(
    'Elle coupe la lecture : garde-la pour une vraie décision. Un clic sur le voile la ferme, donc pas de long formulaire dedans.',
    'It interrupts: keep it for a real decision. A click on the backdrop closes it, so no long form inside.',
  ),
} satisfies Fiche
