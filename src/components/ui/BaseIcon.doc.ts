import { l, type Fiche } from '../../docs/fiche'
import { ICONS } from './icons'

const CENTER = 'display: grid; place-items: center; min-height: 10rem'

export default {
  name: 'BaseIcon',
  family: 'composants',
  order: 4,
  usage: l(
    'Une icône Lucide au trait épais, dessinée en SVG.',
    'A Lucide icon with a thick stroke, drawn in SVG.',
  ),
  fond: 'creme',
  frame: CENTER,
  props: [
    { name: 'name', type: 'IconName', required: true, description: l('L’icône', 'The icon') },
    {
      name: 'size',
      type: "'sm' | 'md'",
      default: 'sm',
      description: l('18 ou 24 px', '18 or 24 px'),
    },
  ],
  controls: [
    {
      key: 'name',
      label: l('Icône', 'Icon'),
      type: 'select',
      initial: 'github',
      options: Object.keys(ICONS),
    },
    {
      key: 'size',
      label: l('Taille', 'Size'),
      type: 'select',
      initial: 'md',
      options: ['sm', 'md'],
    },
  ],
  a11y: l(
    'Toujours cachée aux lecteurs d’écran : le nom se met sur le bouton ou le lien qui la contient.',
    'Always hidden from screen readers: put the name on the button or link around it.',
  ),
  reduced: l('Rien ne change : l’icône ne bouge pas.', 'Nothing changes: the icon never moves.'),
  limits: l(
    'Seules les icônes de `icons.ts` existent ; pour une autre, ajoute son tracé Lucide dans ce fichier.',
    'Only the icons in `icons.ts` exist; to add one, paste its Lucide path there.',
  ),
} satisfies Fiche
