import { l, type Fiche } from '../../docs/fiche'
import { TONES } from '../../docs/samples'

export default {
  name: 'BrickReveal',
  family: 'animations',
  order: 13,
  usage: l(
    'Un mur tombe brique par brique et découvre le contenu.',
    'A wall falls brick by brick and reveals the content.',
  ),
  fond: 'nuit',
  replay: true,
  frame: 'max-width: 30rem; margin-inline: auto',
  demo: () => import('../../docs/demos/BrickRevealDemo.vue'),
  inner: (lang) =>
    `<PosterCard fond="rose" :lift="false">${lang === 'fr' ? 'Le mur est ouvert.' : 'The wall is open.'}</PosterCard>`,
  props: [
    {
      name: 'columns',
      type: 'number',
      default: '6',
      description: l('Briques par rang', 'Bricks per row'),
    },
    {
      name: 'rows',
      type: 'number',
      default: '6',
      description: l('Nombre de rangs', 'Number of rows'),
    },
    {
      name: 'duration',
      type: 'number',
      default: '900',
      description: l('Temps pour démonter le mur, en ms', 'Time to take the wall down, in ms'),
    },
    {
      name: 'tone',
      type: 'string',
      default: 'color-highlight',
      description: l('Token de couleur', 'Colour token'),
    },
  ],
  slots: [{ name: 'default', description: l('Le contenu à découvrir', 'The content to reveal') }],
  controls: [
    {
      key: 'columns',
      label: l('Colonnes', 'Columns'),
      type: 'number',
      initial: 6,
      min: 2,
      max: 12,
      step: 1,
    },
    {
      key: 'rows',
      label: l('Rangs', 'Rows'),
      type: 'number',
      initial: 6,
      min: 2,
      max: 12,
      step: 1,
    },
    {
      key: 'duration',
      label: l('Durée (ms)', 'Duration (ms)'),
      type: 'number',
      initial: 900,
      min: 200,
      max: 3000,
      step: 100,
    },
    {
      key: 'tone',
      label: l('Couleur', 'Colour'),
      type: 'select',
      initial: 'color-highlight',
      options: TONES,
    },
  ],
  a11y: l(
    'Le mur est décoratif : le contenu est lu et atteint tout de suite.',
    'The wall is decorative: the content is read and reached right away.',
  ),
  reduced: l(
    'Le mur s’efface d’un bloc, sans chute.',
    'The wall fades out in one piece, without falling.',
  ),
  limits: l(
    'Une fois par page : chaque brique est un élément, et l’attente lasse vite.',
    'Once per page: each brick is an element, and the wait soon gets old.',
  ),
} satisfies Fiche
