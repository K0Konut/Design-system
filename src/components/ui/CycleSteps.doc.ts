import { l, type Fiche } from '../../docs/fiche'
import { STEPS } from '../../docs/samples'
import { escapeText, literal } from '../../docs/usage'

export default {
  name: 'CycleSteps',
  family: 'composants',
  order: 12,
  usage: l(
    'Les étapes d’un cycle, sur un anneau qui revient au début.',
    'The steps of a cycle, on a ring that loops back.',
  ),
  fond: 'vif',
  wide: true,
  demo: () => import('../../docs/demos/CycleStepsDemo.vue'),
  props: [
    {
      name: 'steps',
      type: '{ title: string; text: string }[]',
      required: true,
      description: l('Les étapes, dans l’ordre', 'The steps, in order'),
    },
  ],
  slots: [
    {
      name: 'center',
      description: l(
        'La phrase du retour, au centre de l’anneau',
        'The loop-back sentence, in the centre of the ring',
      ),
    },
  ],
  controls: [
    {
      key: 'count',
      label: l('Étapes', 'Steps'),
      type: 'number',
      initial: 6,
      min: 2,
      max: 6,
      step: 2,
    },
    {
      key: 'center',
      label: l('Phrase du retour', 'Loop-back sentence'),
      type: 'text',
      initial: l('Et on recommence.', 'Then start again.'),
    },
  ],
  bind: (v, lang) => ({ steps: STEPS[lang].slice(0, Number(v.count)), center: v.center }),
  code: (v, lang) => ({
    script: `const steps = ${literal(STEPS[lang].slice(0, Number(v.count)))}`,
    template: v.center
      ? `<CycleSteps :steps="steps">\n  <template #center>${escapeText(v.center)}</template>\n</CycleSteps>`
      : '<CycleSteps :steps="steps" />',
  }),
  a11y: l(
    'Une liste ordonnée ; l’anneau est décoratif.',
    'An ordered list; the ring is decorative.',
  ),
  reduced: l('Les étapes apparaissent en fondu, sans décalage.', 'Steps fade in together.'),
  limits: l(
    'Un nombre pair d’étapes : avec un nombre impair, l’une n’aurait pas de place pour son texte. Si rien ne revient au début, prends `NumberedSteps`.',
    'Use an even number of steps: with an odd one, a step has no room for its text. If nothing loops back, use `NumberedSteps`.',
  ),
} satisfies Fiche
