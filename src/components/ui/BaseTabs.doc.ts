import { l, type Fiche } from '../../docs/fiche'
import { TABS } from '../../docs/samples'
import { attrValue, literal } from '../../docs/usage'

const FRAME = 'max-width: 32rem; margin-inline: auto'

export default {
  name: 'BaseTabs',
  family: 'composants',
  order: 16,
  usage: l('Des onglets, pour montrer une vue à la fois.', 'Tabs, to show one view at a time.'),
  fond: 'violet',
  frame: FRAME,
  demo: () => import('../../docs/demos/BaseTabsDemo.vue'),
  code: (v, lang) => ({
    script: `import { ref } from 'vue'\n\nconst tabs = ${literal(TABS[lang].map(({ id, label }) => ({ id, label })))}\nconst current = ref('plan')`,
    template: `<BaseTabs v-model="current" label="${attrValue(v.label)}" :tabs="tabs">\n${TABS[lang]
      .map((tab) => `  <template #${tab.id}>${tab.text}</template>\n`)
      .join('')}</BaseTabs>`,
  }),
  props: [
    {
      name: 'modelValue',
      type: 'string',
      required: true,
      description: l('L’onglet ouvert (`v-model`)', 'The open tab (`v-model`)'),
    },
    {
      name: 'tabs',
      type: '{ id: string; label: string }[]',
      required: true,
      description: l('Les onglets, dans l’ordre', 'The tabs, in order'),
    },
    {
      name: 'label',
      type: 'string',
      required: true,
      description: l('Nom accessible du groupe', 'Accessible name of the group'),
    },
  ],
  slots: [
    {
      name: 'tab.id',
      description: l(
        'Un slot par onglet, au nom de son `id`',
        'One slot per tab, named after its `id`',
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
      initial: l('Étapes du projet', 'Project steps'),
    },
  ],
  a11y: l(
    'Tab entre dans le groupe ; les flèches, Début et Fin changent d’onglet.',
    'Tab enters the group; arrows, Home and End change tabs.',
  ),
  reduced: l(
    'Le changement de couleur reste, rien ne se déplace.',
    'The colour change stays, nothing moves.',
  ),
  limits: l(
    'Chaque panneau reste monté, même caché. Pour changer de page, prends des liens.',
    'Every panel stays mounted, even hidden. To change pages, use links.',
  ),
} satisfies Fiche
