import { l, type Fiche } from '../../docs/fiche'

export default {
  name: 'BaseSkeleton',
  family: 'composants',
  order: 26,
  usage: l('La forme d’un contenu qui arrive.', 'The shape of content on its way.'),
  fond: 'vif',
  frame: 'max-width: 24rem; margin-inline: auto',
  props: [
    {
      name: 'lines',
      type: 'number',
      default: '3',
      description: l(
        'Lignes de texte ; la dernière est plus courte',
        'Lines of text; the last one is shorter',
      ),
    },
    {
      name: 'media',
      type: 'boolean',
      default: 'false',
      description: l('Une image au-dessus', 'An image on top'),
    },
  ],
  controls: [
    {
      key: 'lines',
      label: l('Lignes', 'Lines'),
      type: 'number',
      initial: 3,
      min: 1,
      max: 10,
      step: 1,
    },
    { key: 'media', label: l('Image', 'Image'), type: 'boolean', initial: true },
  ],
  a11y: l(
    'Ignoré des lecteurs d’écran : pose `aria-busy` sur la zone qui charge.',
    'Ignored by screen readers: put `aria-busy` on the loading area.',
  ),
  reduced: l('Le fondu lent reste : rien ne se déplace.', 'The slow fade stays: nothing moves.'),
  limits: l(
    'Donne-lui la forme du vrai contenu, sinon la page saute quand même à l’arrivée.',
    'Give it the shape of the real content, or the page will jump anyway.',
  ),
} satisfies Fiche
