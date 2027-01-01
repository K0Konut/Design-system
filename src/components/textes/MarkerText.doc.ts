import { l, type Fiche } from '../../docs/fiche'

export default {
  name: 'MarkerText',
  family: 'textes',
  order: 6,
  usage: l(
    'Quelques mots passés au surligneur, sous tes yeux.',
    'A few words run through a highlighter, as you watch.',
  ),
  fond: 'nuit',
  replay: true,
  frame:
    'max-width: 30rem; margin-inline: auto; padding-block: 3rem; text-align: center; font-family: var(--font-display); font-size: var(--text-h2); line-height: 1.5',
  props: [
    {
      name: 'duration',
      type: 'number',
      default: '700',
      description: l('Durée du trait, en ms', 'Duration of the stroke, in ms'),
    },
    {
      name: 'delay',
      type: 'number',
      default: '0',
      description: l('Attente avant le trait, en ms', 'Wait before the stroke, in ms'),
    },
  ],
  slots: [{ name: 'default', description: l('Les mots à surligner', 'The words to highlight') }],
  controls: [
    {
      key: 'slot',
      label: l('Texte', 'Text'),
      type: 'text',
      initial: l('Testé en vrai, pas sur une maquette.', 'Tested for real, not on a mock-up.'),
    },
    {
      key: 'duration',
      label: l('Durée (ms)', 'Duration (ms)'),
      type: 'number',
      initial: 700,
      min: 200,
      max: 3000,
      step: 100,
    },
    {
      key: 'delay',
      label: l('Attente (ms)', 'Wait (ms)'),
      type: 'number',
      initial: 0,
      min: 0,
      max: 2000,
      step: 100,
    },
  ],
  a11y: l(
    'Une balise `mark` : certains lecteurs d’écran annoncent la mise en valeur.',
    'A `mark` tag: some screen readers announce the highlight.',
  ),
  reduced: l(
    'Le surlignage est là d’emblée, sans se tracer.',
    'The highlight is there from the start, without being drawn.',
  ),
  limits: l(
    'Quelques mots par écran, pas un paragraphe : tout surligner revient à ne rien surligner.',
    'A few words per screen, not a paragraph: highlighting everything highlights nothing.',
  ),
} satisfies Fiche
