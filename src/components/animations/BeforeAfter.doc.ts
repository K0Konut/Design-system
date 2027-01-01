import { l, type Fiche } from '../../docs/fiche'
import { attrValue } from '../../docs/usage'

export default {
  name: 'BeforeAfter',
  family: 'animations',
  order: 11,
  usage: l(
    'Deux états superposés, qu’une poignée découvre.',
    'Two states on top of each other, revealed by a handle.',
  ),
  fond: 'nuit',
  replay: true,
  frame: 'max-width: 34rem; margin-inline: auto',
  demo: () => import('../../docs/demos/BeforeAfterDemo.vue'),
  code: (v, lang) => ({
    template: `<BeforeAfter label="${attrValue(v.label)}"${v.start === 50 ? '' : ` :start="${v.start}"`}>\n  <template #before>\n    <img src="/${lang === 'fr' ? 'avant' : 'before'}.jpg" alt="${lang === 'fr' ? 'Le mur en chantier' : 'The wall under construction'}" />\n  </template>\n  <template #after>\n    <img src="/${lang === 'fr' ? 'apres' : 'after'}.jpg" alt="${lang === 'fr' ? 'Le mur terminé' : 'The finished wall'}" />\n  </template>\n</BeforeAfter>`,
  }),
  props: [
    {
      name: 'label',
      type: 'string',
      required: true,
      description: l('Ce que la poignée compare', 'What the handle compares'),
    },
    {
      name: 'start',
      type: 'number',
      default: '50',
      description: l('Position de départ, en %', 'Starting position, in %'),
    },
  ],
  slots: [
    { name: 'before', description: l('L’état d’avant, à gauche', 'The state before, on the left') },
    { name: 'after', description: l('L’état d’après, à droite', 'The state after, on the right') },
  ],
  controls: [
    {
      key: 'label',
      label: l('Nom', 'Label'),
      type: 'text',
      initial: l('Comparer avant et après', 'Compare before and after'),
    },
    {
      key: 'start',
      label: l('Départ (%)', 'Start (%)'),
      type: 'number',
      initial: 50,
      min: 0,
      max: 100,
      step: 5,
    },
  ],
  a11y: l(
    'Un vrai curseur : les flèches déplacent la poignée. Les deux états sont lus, l’un après l’autre.',
    'A real slider: arrows move the handle. Both states are read, one after the other.',
  ),
  reduced: l(
    'La poignée ne grossit plus ; elle suit toujours la main.',
    'The handle no longer grows; it still follows your hand.',
  ),
  limits: l(
    'Les deux côtés doivent avoir la même taille. Un lien ou un bouton dedans ne serait pas cliquable.',
    'Both sides must be the same size. A link or button inside would not be clickable.',
  ),
} satisfies Fiche
