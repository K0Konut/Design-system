import { l, type Fiche } from '../../docs/fiche'
import { FONDS } from '../../docs/samples'

const FOND = FONDS.map((f) => `'${f}'`).join(' | ')

export default {
  name: 'PageSection',
  family: 'mise-en-page',
  order: 1,
  usage: l(
    'Une section de page, son fond, son titre et son introduction.',
    'A page section with its background, title and introduction.',
  ),
  fond: 'nuit',
  bleed: true,
  props: [
    {
      name: 'fond',
      type: FOND,
      default: 'nuit',
      description: l(
        'Fond de la section ; il change aussi les couleurs du contenu',
        'Section background; it also changes the content colours',
      ),
    },
    { name: 'title', type: 'string', description: l('Le titre (`h2`)', 'The title (`h2`)') },
    {
      name: 'labelledby',
      type: 'string',
      description: l(
        '`id` du titre, s’il est dans le contenu',
        '`id` of the title, when it sits in the content',
      ),
    },
  ],
  slots: [
    { name: 'default', description: l('Le contenu', 'The content') },
    { name: 'intro', description: l('La phrase sous le titre', 'The sentence under the title') },
  ],
  controls: [
    {
      key: 'fond',
      label: l('Fond', 'Background'),
      type: 'select',
      initial: 'creme',
      options: FONDS,
    },
    {
      key: 'title',
      label: l('Titre', 'Title'),
      type: 'text',
      initial: l('D’où viennent ces briques', 'Where these bricks come from'),
    },
    {
      key: 'slot',
      label: l('Contenu', 'Content'),
      type: 'text',
      initial: l('Le contenu de la section.', 'The section content.'),
    },
  ],
  a11y: l(
    'La section porte le nom de son titre : on la retrouve dans la liste des régions.',
    'The section is named after its title, so it shows up in the list of regions.',
  ),
  reduced: l('Le titre apparaît en fondu, sans monter.', 'The title fades in without rising.'),
  limits: l(
    'Deux sections voisines ne prennent pas le même fond. Le titre est toujours un `h2`.',
    'Two neighbouring sections never share a background. The title is always an `h2`.',
  ),
} satisfies Fiche
