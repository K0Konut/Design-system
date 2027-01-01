import { l, type Fiche } from '../../docs/fiche'

export default {
  name: 'BaseProgress',
  family: 'composants',
  order: 27,
  usage: l('Un avancement, brique après brique.', 'Progress, brick after brick.'),
  fond: 'creme',
  frame: 'max-width: 24rem; margin-inline: auto',
  props: [
    {
      name: 'value',
      type: 'number',
      required: true,
      description: l('Où on en est', 'Where things stand'),
    },
    {
      name: 'label',
      type: 'string',
      required: true,
      description: l('Ce qui avance', 'What is moving forward'),
    },
    {
      name: 'max',
      type: 'number',
      default: '100',
      description: l('Valeur une fois fini', 'Value once done'),
    },
    {
      name: 'bricks',
      type: 'number',
      default: '20',
      description: l('Nombre de briques', 'Number of bricks'),
    },
  ],
  controls: [
    {
      key: 'label',
      label: l('Nom', 'Label'),
      type: 'text',
      initial: l('Montage du mur', 'Building the wall'),
    },
    {
      key: 'value',
      label: l('Valeur', 'Value'),
      type: 'number',
      initial: 65,
      min: 0,
      max: 100,
      step: 1,
    },
    {
      key: 'bricks',
      label: l('Briques', 'Bricks'),
      type: 'number',
      initial: 20,
      min: 4,
      max: 40,
      step: 1,
    },
  ],
  a11y: l(
    'Une vraie barre de progression : le nom et le pourcentage sont lus.',
    'A real progress bar: the name and the percentage are read.',
  ),
  reduced: l(
    'La barre passe d’une valeur à l’autre sans glisser.',
    'The bar jumps from one value to the next without sliding.',
  ),
  limits: l(
    'Sans mesure fiable, prends BaseSpinner : une barre qui ment agace plus qu’une attente.',
    'Without a reliable measure, use BaseSpinner: a lying bar annoys more than a wait.',
  ),
} satisfies Fiche
