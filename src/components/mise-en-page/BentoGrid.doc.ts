import { l, type Fiche } from '../../docs/fiche'
import { STEPS } from '../../docs/samples'
import { literal } from '../../docs/usage'

export default {
  name: 'BentoGrid',
  family: 'mise-en-page',
  order: 4,
  usage: l(
    'Une grille bento dont les cartes s’allument près du curseur.',
    'A bento grid whose cards light up near the cursor.',
  ),
  fond: 'nuit',
  wide: true,
  screen: true,
  demo: () => import('../../docs/demos/BentoGridDemo.vue'),
  props: [
    {
      name: 'glow',
      type: 'boolean',
      default: 'false',
      description: l('Lueur et inclinaison à la souris', 'Glow and tilt with the mouse'),
    },
    {
      name: 'reach',
      type: 'number',
      default: '320',
      description: l('Portée de la lueur, en pixels', 'Glow distance, in pixels'),
    },
    {
      name: 'tilt',
      type: 'number',
      default: '3',
      description: l('Inclinaison maximale, en degrés', 'Maximum tilt, in degrees'),
    },
  ],
  slots: [
    {
      name: 'default',
      description: l(
        'Les cartes : une racine chacune, le média en premier',
        'The cards: one root element each, media first',
      ),
    },
  ],
  controls: [
    { key: 'glow', label: l('Lueur à la souris', 'Mouse glow'), type: 'boolean', initial: true },
    {
      key: 'reach',
      label: l('Portée (px)', 'Reach (px)'),
      type: 'number',
      initial: 320,
      min: 80,
      max: 640,
      step: 20,
    },
    {
      key: 'tilt',
      label: l('Inclinaison (°)', 'Tilt (°)'),
      type: 'number',
      initial: 3,
      min: 0,
      max: 8,
      step: 0.5,
    },
    { key: 'count', label: l('Cartes', 'Cards'), type: 'number', initial: 5, min: 1, max: 6 },
  ],
  code: (v, lang) => ({
    script: `const cards = ${literal(STEPS[lang].slice(0, Number(v.count)))}`,
    template: `<BentoGrid${v.glow ? ' glow' : ''}${v.reach === 320 ? '' : ` :reach="${v.reach}"`}${v.tilt === 3 ? '' : ` :tilt="${v.tilt}"`}>\n  <article v-for="card in cards" :key="card.title" class="card">\n    <DeviceFrame device="browser" :label="card.title" />\n    <div>\n      <h3>{{ card.title }}</h3>\n      <p>{{ card.text }}</p>\n    </div>\n  </article>\n</BentoGrid>`,
    style: `.card {
  display: grid;
  gap: var(--space-4);
  align-content: start;
  padding: var(--space-5);
  border-radius: var(--radius-md);
  background: var(--color-surface);
}`,
  }),
  a11y: l(
    'Une vraie liste. La lueur est décorative et n’existe qu’à la souris.',
    'A real list. The glow is decorative and mouse-only.',
  ),
  reduced: l(
    'La lueur reste, l’inclinaison disparaît ; les cartes apparaissent en fondu.',
    'The glow stays, the tilt goes; cards fade in.',
  ),
  limits: l(
    'Dessinée pour cinq cartes. Chaque carte est une grille à toi : la première et la cinquième changent de forme, teste-les avec ton contenu.',
    'Designed for five cards. Each card is your own grid: the first and fifth change shape, so test them with your content.',
  ),
} satisfies Fiche
