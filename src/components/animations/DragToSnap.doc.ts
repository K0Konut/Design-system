import { l, type Fiche } from '../../docs/fiche'

export default {
  name: 'DragToSnap',
  family: 'animations',
  order: 4,
  usage: l(
    'Un élément se glisse jusqu’à sa cible, où il se loge.',
    'Drag an element to its target, where it snaps in.',
  ),
  fond: 'vif',
  demo: () => import('../../docs/demos/DragToSnapDemo.vue'),
  props: [
    {
      name: 'label',
      type: 'string',
      required: true,
      description: l('Nom accessible du bouton', 'Accessible name of the button'),
    },
    {
      name: 'target',
      type: 'HTMLElement | null',
      default: 'null',
      description: l('L’élément cible', 'The target element'),
    },
    {
      name: 'reach',
      type: 'number',
      default: '40',
      description: l('Distance de capture, en pixels', 'Snap distance, in pixels'),
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: l('Bloque l’élément', 'Locks the element'),
    },
  ],
  slots: [
    {
      name: 'default',
      description: l(
        'L’apparence de l’élément ; reçoit `dragging` et `placed`',
        'What the element looks like; receives `dragging` and `placed`',
      ),
    },
  ],
  events: [
    {
      name: 'near',
      description: l(
        '`true` quand l’élément arrive à portée de la cible, `false` quand il s’en éloigne',
        '`true` when the element comes within reach of the target, `false` when it leaves',
      ),
    },
    { name: 'snap', description: l('L’élément est logé', 'The element has snapped in') },
  ],
  controls: [
    {
      key: 'reach',
      label: l('Portée (px)', 'Reach (px)'),
      type: 'number',
      initial: 40,
      min: 10,
      max: 160,
      step: 10,
    },
  ],
  code: (v, lang) => ({
    script: `import { ref } from 'vue'\n\nconst target = ref<HTMLElement>()\nconst near = ref(false)`,
    template: `<div ref="target" :class="['slot', { near }]" />\n<DragToSnap\n  v-slot="{ placed }"\n  :target="target"\n${v.reach === 40 ? '' : `  :reach="${v.reach}"\n`}  label="${lang === 'fr' ? 'Glisser vers la cible' : 'Drag to the target'}"\n  @near="near = $event"\n>\n  <span :class="['brick', { placed }]" />\n</DragToSnap>`,
    style: `.slot,
.brick {
  display: block;
  width: 6rem;
  height: 4rem;
  border-radius: var(--radius-md);
}
.slot {
  margin-bottom: var(--space-7);
  border: var(--border-strong) dashed var(--color-text);
}
.slot.near {
  border-style: solid;
}
.brick {
  background: var(--color-text);
}
.brick.placed {
  background: var(--color-action);
}`,
  }),
  a11y: l(
    'C’est un vrai bouton : Entrée, Espace ou un appui bref logent l’élément sans glisser.',
    'It is a real button: Enter, Space or a short tap snap it in without dragging.',
  ),
  reduced: l(
    'Le glisser suit toujours le doigt ; le retour et l’accroche sont immédiats.',
    'Dragging still follows your finger; the return and the snap are instant.',
  ),
  limits: l(
    'Une seule cible par élément, et pas de retour en arrière une fois logé. Le composant ne porte que le déplacement : l’apparence vient du slot.',
    'One target per element, and no way back once it has snapped. It only handles movement: the look comes from the slot.',
  ),
} satisfies Fiche
