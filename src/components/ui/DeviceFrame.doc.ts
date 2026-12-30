import { l, type Fiche } from '../../docs/fiche'

export default {
  name: 'DeviceFrame',
  family: 'composants',
  order: 7,
  usage: l(
    'Une capture d’écran dans un navigateur ou un téléphone.',
    'A screenshot inside a browser or a phone.',
  ),
  fond: 'nuit',
  frame: 'max-width: 32rem; margin-inline: auto',
  props: [
    {
      name: 'device',
      type: "'browser' | 'phone'",
      required: true,
      description: l('L’appareil', 'The device'),
    },
    {
      name: 'src',
      type: 'string',
      description: l('Capture (1440 × 900 ou 390 × 844)', 'Screenshot (1440 × 900 or 390 × 844)'),
    },
    {
      name: 'srcset',
      type: 'string',
      description: l('Variantes de la capture', 'Screenshot variants'),
    },
    {
      name: 'sizes',
      type: 'string',
      default: '100vw',
      description: l('Largeur affichée, avec `srcset`', 'Displayed width, with `srcset`'),
    },
    {
      name: 'alt',
      type: 'string',
      description: l('Description de l’écran', 'Description of the screen'),
    },
    {
      name: 'label',
      type: 'string',
      description: l('Texte affiché sans capture', 'Text shown without a screenshot'),
    },
    {
      name: 'stage',
      type: 'string',
      default: '--color-section',
      description: l('Couleur derrière l’appareil', 'Colour behind the device'),
    },
    {
      name: 'eager',
      type: 'boolean',
      default: 'false',
      description: l('Charge la capture tout de suite', 'Loads the screenshot right away'),
    },
  ],
  controls: [
    {
      key: 'device',
      label: l('Appareil', 'Device'),
      type: 'select',
      initial: 'browser',
      options: ['browser', 'phone'],
    },
    {
      key: 'label',
      label: l('Écran provisoire', 'Placeholder'),
      type: 'text',
      initial: l('Bientôt', 'Soon'),
    },
    {
      key: 'stage',
      label: l('Couleur du fond', 'Backdrop'),
      type: 'select',
      initial: 'var(--lime-500)',
      options: [
        '',
        'var(--lime-500)',
        'var(--pink-500)',
        'var(--violet-700)',
        'var(--neutral-700)',
      ],
    },
  ],
  a11y: l(
    'Décris l’écran dans `alt`, ou laisse-le vide si le titre voisin suffit. L’écran provisoire est décoratif.',
    'Describe the screen in `alt`, or leave it empty when a nearby title is enough. The placeholder is decorative.',
  ),
  reduced: l('Rien ne change : le cadre ne bouge pas.', 'Nothing changes: the frame never moves.'),
  limits: l(
    'Le bas de la capture est coupé, de 15 à 25 % : ne montre rien d’important à cet endroit.',
    'The bottom 15 to 25% of the screenshot is cropped: keep nothing important there.',
  ),
} satisfies Fiche
