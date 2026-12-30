import { l, type Fiche } from '../../docs/fiche'
import { FONDS } from '../../docs/samples'

const FOND = FONDS.map((f) => `'${f}'`).join(' | ')

export default {
  name: 'PosterCard',
  family: 'composants',
  order: 6,
  usage: l(
    'Une carte collée comme une affiche, qui se redresse au survol.',
    'A card pasted like a poster that straightens on hover.',
  ),
  fond: 'lime',
  wide: true,
  frame: 'max-width: 24rem; margin-inline: auto; padding-block: var(--space-5)',
  props: [
    {
      name: 'fond',
      type: FOND,
      default: 'nuit',
      description: l('Fond de la carte', 'Card background'),
    },
    {
      name: 'tilt',
      type: 'number',
      default: '0',
      description: l(
        'Inclinaison, en multiple de `--poster-tilt` (dès 1024 px)',
        'Tilt, as a multiple of `--poster-tilt` (from 1024 px up)',
      ),
    },
    {
      name: 'lift',
      type: 'boolean',
      default: 'true',
      description: l('Se soulève au survol et au focus', 'Lifts on hover and focus'),
    },
    { name: 'as', type: 'string', default: 'div', description: l('Balise rendue', 'Rendered tag') },
  ],
  slots: [{ name: 'default', description: l('Le contenu', 'The content') }],
  controls: [
    {
      key: 'slot',
      label: l('Contenu', 'Content'),
      type: 'text',
      initial: l('Une affiche collée sur la section.', 'A poster pasted on the section.'),
    },
    { key: 'fond', label: l('Fond', 'Background'), type: 'select', initial: 'vif', options: FONDS },
    {
      key: 'tilt',
      label: l('Inclinaison', 'Tilt'),
      type: 'number',
      initial: 1,
      min: -2,
      max: 2,
      step: 0.25,
    },
    { key: 'lift', label: l('Se soulève', 'Lifts'), type: 'boolean', initial: true },
    {
      key: 'as',
      label: l('Balise', 'Tag'),
      type: 'select',
      initial: 'div',
      options: ['div', 'article'],
    },
  ],
  a11y: l(
    'Le focus d’un lien dans la carte la soulève comme la souris.',
    'Focusing a link inside the card lifts it, just like the mouse.',
  ),
  reduced: l(
    'La carte est droite et ne se soulève pas.',
    'The card is straight and does not lift.',
  ),
  limits: l(
    'Le mouvement laisse croire à un clic : si la carte ne mène nulle part, passe `:lift="false"`.',
    'Movement suggests a click: if the card leads nowhere, pass `:lift="false"`.',
  ),
} satisfies Fiche
