import { l, type Fiche } from '../../docs/fiche'
import { STEPS } from '../../docs/samples'

export default {
  name: 'NumberedSteps',
  family: 'composants',
  order: 13,
  usage: l(
    'Des étapes numérotées en grand, reliées par un filet.',
    'Steps with large numbers, joined by a thin line.',
  ),
  fond: 'creme',
  frame: 'max-width: 40rem; margin-inline: auto',
  props: [
    {
      name: 'steps',
      type: '{ title: string; text: string }[]',
      required: true,
      description: l('Les étapes, dans l’ordre', 'The steps, in order'),
    },
  ],
  controls: [
    { key: 'count', label: l('Étapes', 'Steps'), type: 'number', initial: 3, min: 1, max: 6 },
  ],
  bind: (v, lang) => ({ steps: STEPS[lang].slice(0, Number(v.count)) }),
  a11y: l(
    'Une liste ordonnée : le rang est annoncé, le grand chiffre est décoratif.',
    'An ordered list: the rank is announced, the large number is decorative.',
  ),
  reduced: l('Les étapes apparaissent en fondu, sans décalage.', 'Steps fade in together.'),
  limits: l(
    'Seulement si l’ordre compte. Sinon, une liste simple dit la vérité.',
    'Only when order matters. Otherwise a plain list is more honest.',
  ),
} satisfies Fiche
