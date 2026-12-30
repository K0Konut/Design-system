import { l, type Fiche } from '../../docs/fiche'

export default {
  name: 'StatBlock',
  family: 'composants',
  order: 10,
  usage: l(
    'Un résultat chiffré, avec une comparaison avant / après.',
    'A key figure, with a before / after comparison.',
  ),
  fond: 'violet',
  frame: 'max-width: 20rem; margin-inline: auto',
  props: [
    { name: 'value', type: 'string', required: true, description: l('Le chiffre', 'The figure') },
    { name: 'label', type: 'string', required: true, description: l('Son libellé', 'Its label') },
    {
      name: 'before',
      type: 'number',
      description: l(
        'Valeur avant ; avec `after`, affiche les barres',
        'Value before; with `after`, shows the bars',
      ),
    },
    { name: 'after', type: 'number', description: l('Valeur après', 'Value after') },
    {
      name: 'index',
      type: 'number',
      description: l('Rang, pour décaler l’apparition', 'Rank, to stagger the entrance'),
    },
    {
      name: 'beforeLabel',
      type: 'string',
      default: 'avant',
      description: l('Libellé de la première barre', 'Label of the first bar'),
    },
    {
      name: 'afterLabel',
      type: 'string',
      default: 'après',
      description: l('Libellé de la seconde barre', 'Label of the second bar'),
    },
  ],
  controls: [
    { key: 'value', label: l('Chiffre', 'Figure'), type: 'text', initial: '38' },
    {
      key: 'label',
      label: l('Libellé', 'Label'),
      type: 'text',
      initial: l('briques à copier, contre dix prévues', 'bricks to copy, ten planned at first'),
    },
    { key: 'compare', label: l('Avant / après', 'Before / after'), type: 'boolean', initial: true },
    { key: 'before', label: l('Avant', 'Before'), type: 'number', initial: 10, min: 0, max: 100 },
    { key: 'after', label: l('Après', 'After'), type: 'number', initial: 38, min: 0, max: 100 },
  ],
  bind: ({ value, label, compare, before, after }, lang) => ({
    value,
    label,
    ...(compare
      ? { before, after, ...(lang === 'en' ? { beforeLabel: 'before', afterLabel: 'after' } : {}) }
      : {}),
  }),
  a11y: l(
    'Les barres sont décoratives : leurs valeurs sont écrites à côté.',
    'The bars are decorative: their values are written next to them.',
  ),
  reduced: l('Les barres sont remplies d’emblée.', 'The bars are full from the start.'),
  limits: l(
    'Deux valeurs de même unité, positives. Pour une série, prends un vrai graphique.',
    'Two positive values in the same unit. For a series, use a real chart.',
  ),
} satisfies Fiche
