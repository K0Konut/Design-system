import { l, type Fiche } from '../../docs/fiche'
import { timeline } from '../../docs/samples'

export default {
  name: 'BaseTimeline',
  family: 'composants',
  order: 11,
  usage: l(
    'Une frise d’étapes dont le fil se trace au défilement.',
    'A timeline whose thread is drawn as you scroll.',
  ),
  fond: 'nuit',
  wide: true,
  screen: true,
  props: [
    {
      name: 'items',
      type: 'TimelineItem[]',
      required: true,
      description: l(
        'Les étapes : `title`, puis `tag`, `date`, `subtitle`, `text` et `link` au choix',
        'The steps: `title`, plus optional `tag`, `date`, `subtitle`, `text` and `link`',
      ),
    },
    {
      name: 'alternate',
      type: 'boolean',
      default: 'true',
      description: l(
        'Étapes de part et d’autre du fil dès 1024 px',
        'Steps on both sides of the thread from 1024 px up',
      ),
    },
    {
      name: 'draw',
      type: 'boolean',
      default: 'true',
      description: l('Fil tracé au défilement', 'Draws the thread on scroll'),
    },
  ],
  slots: [
    {
      name: 'item',
      description: l(
        'Le contenu d’une étape ; reçoit `item` et `index`',
        'The content of a step; receives `item` and `index`',
      ),
    },
  ],
  controls: [
    { key: 'count', label: l('Étapes', 'Steps'), type: 'number', initial: 4, min: 1, max: 4 },
    {
      key: 'alternate',
      label: l('Alternée (bureau)', 'Alternate (desktop)'),
      type: 'boolean',
      initial: true,
    },
    {
      key: 'draw',
      label: l('Tracée au défilement', 'Drawn on scroll'),
      type: 'boolean',
      initial: true,
    },
  ],
  bind: ({ count, alternate, draw }, lang) => ({
    items: timeline(Number(count), lang),
    alternate,
    draw,
  }),
  a11y: l(
    'Une liste ordonnée ; le fil est décoratif.',
    'An ordered list; the thread is decorative.',
  ),
  reduced: l(
    'Le fil est tracé et les repères remplis d’emblée ; GSAP n’est pas téléchargé.',
    'The thread is drawn and the dots filled from the start; GSAP is not downloaded.',
  ),
  limits: l(
    'Pour moins de trois étapes, une liste suffit. Le fil suit le défilement de la page, pas celui d’un bloc.',
    'With fewer than three steps, a list is enough. The thread follows the page scroll, not a scrolling block.',
  ),
} satisfies Fiche
