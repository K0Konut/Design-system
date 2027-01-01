import { l, type Fiche } from '../../docs/fiche'

export default {
  name: 'WaveText',
  family: 'textes',
  order: 7,
  usage: l('Une vague passe dans les lettres.', 'A wave runs through the letters.'),
  fond: 'rose',
  replay: true,
  frame:
    'display: grid; place-items: center; min-height: 14rem; text-align: center; font-family: var(--font-display); font-size: var(--text-h1); line-height: 1.1',
  props: [
    { name: 'text', type: 'string', required: true, description: l('Le texte', 'The text') },
    {
      name: 'as',
      type: 'string',
      default: 'span',
      description: l('Balise rendue (`h1`, `p`…)', 'Rendered tag (`h1`, `p`…)'),
    },
    {
      name: 'height',
      type: 'number',
      default: '0.25',
      description: l('Hauteur de la vague, en em', 'Height of the wave, in em'),
    },
  ],
  controls: [
    {
      key: 'text',
      label: l('Texte', 'Text'),
      type: 'text',
      initial: l('Passe la souris', 'Hover over me'),
    },
    {
      key: 'height',
      label: l('Hauteur (em)', 'Height (em)'),
      type: 'number',
      initial: 0.25,
      min: 0.1,
      max: 1,
      step: 0.05,
    },
  ],
  a11y: l(
    'Le texte est lu entier, pas lettre par lettre.',
    'The text is read whole, not letter by letter.',
  ),
  reduced: l('Aucune vague : le texte reste fixe.', 'No wave: the text stays still.'),
  limits: l(
    'Pour un titre court. Le survol n’apporte rien d’autre que le jeu : ne cache pas d’information derrière.',
    'For a short title. Hovering only adds play: hide no information behind it.',
  ),
} satisfies Fiche
