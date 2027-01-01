import { l, type Fiche } from '../../docs/fiche'

export default {
  name: 'BaseSpinner',
  family: 'composants',
  order: 25,
  usage: l(
    'Une attente : quatre briques se posent en boucle.',
    'A wait: four bricks get laid in a loop.',
  ),
  fond: 'violet',
  frame: 'display: grid; place-items: center; min-height: 14rem; font-size: var(--text-h3)',
  props: [
    {
      name: 'label',
      type: 'string',
      default: 'Chargement…',
      description: l('Texte lu pendant l’attente', 'Text read during the wait'),
    },
    {
      name: 'showLabel',
      type: 'boolean',
      default: 'false',
      description: l('Montrer aussi le texte', 'Show the text too'),
    },
  ],
  controls: [
    {
      key: 'label',
      label: l('Texte', 'Text'),
      type: 'text',
      initial: l('On pose les briques…', 'Laying the bricks…'),
    },
    { key: 'showLabel', label: l('Texte visible', 'Visible text'), type: 'boolean', initial: true },
  ],
  a11y: l(
    'Le texte est annoncé sans couper la lecture en cours. Retire la brique quand c’est prêt.',
    'The text is announced without interrupting. Remove the brick once ready.',
  ),
  reduced: l(
    'Les briques respirent en fondu, sans tomber : l’attente reste visible.',
    'The bricks fade gently instead of falling: the wait stays visible.',
  ),
  limits: l(
    'Sous une seconde, n’affiche rien. Quand tu connais l’avancement, prends BaseProgress.',
    'Under a second, show nothing. When you know the progress, use BaseProgress.',
  ),
} satisfies Fiche
