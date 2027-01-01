import { l, type Fiche } from '../../docs/fiche'
import { attrValue, literal } from '../../docs/usage'

export default {
  name: 'BaseToast',
  family: 'composants',
  order: 20,
  usage: l(
    'Une confirmation brève, en bas de l’écran.',
    'A brief confirmation, at the bottom of the screen.',
  ),
  fond: 'nuit',
  frame: 'display: grid; place-items: center; min-height: 28rem',
  screen: true,
  demo: () => import('../../docs/demos/BaseToastDemo.vue'),
  // Le nom par défaut est en français
  bind: (v, lang) => (lang === 'en' ? { ...v, closeLabel: 'Close' } : v),
  code: (v, lang) => ({
    script: `import { ref } from 'vue'\n\nconst message = ref('')`,
    template: `<BaseButton variant="primary" @click="message = ${attrValue(literal(v.message))}">${lang === 'fr' ? 'Enregistrer' : 'Save'}</BaseButton>\n<BaseToast v-model="message"${v.duration === 6000 ? '' : ` :duration="${v.duration}"`}${lang === 'en' ? ' close-label="Close"' : ''} />`,
  }),
  slots: [
    {
      name: 'default',
      description: l('Une action, « Annuler » par exemple', 'An action, such as “Undo”'),
    },
  ],
  events: [
    {
      name: 'update:modelValue',
      description: l('Vide quand la notification se ferme', 'Empty when the notification closes'),
    },
  ],
  props: [
    {
      name: 'modelValue',
      type: 'string',
      required: true,
      description: l(
        'Le message (`v-model`) ; vide : rien ne s’affiche',
        'The message (`v-model`); empty: nothing shows',
      ),
    },
    {
      name: 'duration',
      type: 'number',
      default: '6000',
      description: l('Durée en ms ; 0 : jusqu’à la fermeture', 'Duration in ms; 0: until closed'),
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
      key: 'message',
      label: l('Message', 'Message'),
      type: 'text',
      initial: l('Brique enregistrée.', 'Brick saved.'),
    },
    {
      key: 'duration',
      label: l('Durée (ms, 0 : reste)', 'Duration (ms, 0: stays)'),
      type: 'number',
      initial: 6000,
      min: 0,
      max: 10000,
      step: 1000,
    },
  ],
  a11y: l(
    'Le message est annoncé sans déplacer le focus. Le compte à rebours s’arrête au survol et au focus.',
    'The message is announced without moving focus. The countdown stops on hover and on focus.',
  ),
  reduced: l('Elle apparaît en fondu, sans monter.', 'It fades in without rising.'),
  limits: l(
    'Un message à la fois. Pas pour une erreur : elle disparaîtrait avant d’être corrigée. Pour répéter le même texte, vide d’abord `v-model`. Pose-la à la racine de la page : une fenêtre modale la recouvre, un parent incliné ou transformé la déplace.',
    'One message at a time. Not for errors: they would vanish before being fixed. To repeat the same text, empty `v-model` first. Put it at the root of the page: a modal covers it, and a tilted or transformed parent moves it.',
  ),
} satisfies Fiche
