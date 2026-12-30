import { l, type Fiche } from '../../docs/fiche'

const CENTER = 'display: grid; place-items: center; min-height: 10rem'

export default {
  name: 'NextLink',
  family: 'composants',
  order: 15,
  usage: l('Un grand lien vers la page suivante.', 'A large link to the next page.'),
  fond: 'rose',
  frame: CENTER,
  props: [
    {
      name: 'label',
      type: 'string',
      required: true,
      description: l('Le libellé, au-dessus', 'The label above'),
    },
    {
      name: 'title',
      type: 'string',
      required: true,
      description: l('Le titre de la page', 'The page title'),
    },
    { name: 'to', type: 'RouteLocationRaw', required: true, description: l('La page', 'The page') },
  ],
  controls: [
    {
      key: 'label',
      label: l('Libellé', 'Label'),
      type: 'text',
      initial: l('Composant suivant', 'Next component'),
    },
    { key: 'title', label: l('Titre', 'Title'), type: 'text', initial: 'LetterReveal' },
  ],
  bind: (v, lang) => ({
    ...v,
    to: lang === 'fr' ? '/fr/composants/letter-reveal' : '/en/components/letter-reveal',
  }),
  a11y: l(
    'Un seul lien : le libellé et le titre sont lus ensemble.',
    'A single link: label and title are read together.',
  ),
  reduced: l(
    'Le titre se souligne d’un coup, la flèche ne bouge pas.',
    'The title is underlined at once, the arrow stays still.',
  ),
  limits: l(
    'Un seul par page, à la fin. La flèche pointe toujours vers la suite : pas de lien « précédent ».',
    'One per page, at the end. The arrow always points forward: no “previous” link.',
  ),
} satisfies Fiche
