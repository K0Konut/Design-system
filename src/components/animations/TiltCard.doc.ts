import { l, type Fiche } from '../../docs/fiche'

export default {
  name: 'TiltCard',
  family: 'animations',
  order: 7,
  usage: l('Une plaque bascule vers la souris.', 'A plate tilts towards the mouse.'),
  fond: 'rose',
  frame: 'display: grid; place-items: center; min-height: 18rem',
  demo: () => import('../../docs/demos/TiltCardDemo.vue'),
  inner: (lang) =>
    `<PosterCard fond="lime" :lift="false">\n  <p class="display">${lang === 'fr' ? 'Plaque de chantier' : 'Site plate'}</p>\n</PosterCard>`,
  slots: [{ name: 'default', description: l('La plaque', 'The plate') }],
  props: [
    {
      name: 'max',
      type: 'number',
      default: '12',
      description: l('Bascule la plus forte, en degrés', 'Strongest tilt, in degrees'),
    },
    {
      name: 'scale',
      type: 'number',
      default: '1.03',
      description: l('Grossissement au survol', 'Growth on hover'),
    },
  ],
  controls: [
    {
      key: 'max',
      label: l('Bascule (degrés)', 'Tilt (degrees)'),
      type: 'number',
      initial: 12,
      min: 0,
      max: 30,
      step: 1,
    },
    {
      key: 'scale',
      label: l('Grossissement', 'Growth'),
      type: 'number',
      initial: 1.03,
      min: 1,
      max: 1.2,
      step: 0.01,
    },
  ],
  a11y: l(
    'Purement visuel : le contenu garde son ordre, son rôle et son focus.',
    'Purely visual: the content keeps its order, role and focus.',
  ),
  reduced: l('La plaque reste à plat.', 'The plate stays flat.'),
  limits: l(
    'Évite-la autour d’un long texte ou d’un champ : ils bougeraient pendant qu’on s’en sert. Sans effet au doigt.',
    'Avoid it around long text or a field: they would move while in use. No effect on touch.',
  ),
} satisfies Fiche
