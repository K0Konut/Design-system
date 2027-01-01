import { l, type Fiche } from '../../docs/fiche'

export default {
  name: 'CountUp',
  family: 'textes',
  order: 4,
  usage: l('Un nombre défile jusqu’à sa valeur.', 'A number runs up to its value.'),
  fond: 'lime',
  frame:
    'display: grid; place-items: center; min-height: 16rem; text-align: center; font-family: var(--font-display); font-size: var(--text-h1); line-height: 1.1',
  replay: true,
  bind: (v, lang) => ({ ...v, locale: lang }),
  props: [
    {
      name: 'value',
      type: 'number',
      required: true,
      description: l('La valeur finale', 'The final value'),
    },
    {
      name: 'from',
      type: 'number',
      default: '0',
      description: l('Point de départ', 'Starting point'),
    },
    {
      name: 'duration',
      type: 'number',
      default: '1600',
      description: l('Durée, en ms', 'Duration, in ms'),
    },
    {
      name: 'decimals',
      type: 'number',
      default: '0',
      description: l('Chiffres après la virgule', 'Digits after the decimal point'),
    },
    {
      name: 'locale',
      type: 'string',
      default: 'fr',
      description: l('Écriture du nombre : `fr`, `en`…', 'Number format: `fr`, `en`…'),
    },
  ],
  controls: [
    {
      key: 'value',
      label: l('Valeur', 'Value'),
      type: 'number',
      initial: 12480,
      min: 0,
      max: 50000,
      step: 10,
    },
    {
      key: 'from',
      label: l('Départ', 'Start'),
      type: 'number',
      initial: 0,
      min: 0,
      max: 50000,
      step: 10,
    },
    {
      key: 'duration',
      label: l('Durée (ms)', 'Duration (ms)'),
      type: 'number',
      initial: 1600,
      min: 200,
      max: 5000,
      step: 100,
    },
    {
      key: 'decimals',
      label: l('Décimales', 'Decimals'),
      type: 'number',
      initial: 0,
      min: 0,
      max: 2,
      step: 1,
    },
  ],
  a11y: l(
    'Seule la valeur finale est lue, jamais le défilement.',
    'Only the final value is read, never the run-up.',
  ),
  reduced: l('La valeur finale s’affiche tout de suite.', 'The final value shows at once.'),
  limits: l(
    'Pour un chiffre qui compte vraiment, un ou deux par écran. Il part quand il arrive à l’écran, une seule fois.',
    'For a figure that really matters, one or two per screen. It starts when it enters the screen, once.',
  ),
} satisfies Fiche
