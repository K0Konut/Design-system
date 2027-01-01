import { l, type Fiche } from '../../docs/fiche'
import { list } from '../../docs/samples'

export default {
  name: 'BaseBreadcrumb',
  family: 'composants',
  order: 23,
  usage: l('Le chemin qui mène à la page en cours.', 'The path that leads to the current page.'),
  fond: 'rose',
  frame: 'display: grid; place-items: center; min-height: 14rem',
  bind: ({ list: text }, lang) => ({
    items: list(text).map((label, i, all) =>
      i < all.length - 1 ? { label, href: '#' } : { label },
    ),
    ...(lang === 'en' && { label: 'Breadcrumb' }),
  }),
  props: [
    {
      name: 'items',
      type: '{ label: string; to?: RouteLocationRaw; href?: string }[]',
      required: true,
      description: l(
        'Les étapes ; la dernière est la page en cours, sans lien',
        'The steps; the last one is the current page, with no link',
      ),
    },
    {
      name: 'label',
      type: 'string',
      default: 'Fil d’Ariane',
      description: l('Nom de la navigation', 'Name of the navigation'),
    },
  ],
  controls: [
    {
      key: 'list',
      label: l('Étapes (virgules)', 'Steps (commas)'),
      type: 'text',
      initial: l('Accueil, Composants, BaseBreadcrumb', 'Home, Components, BaseBreadcrumb'),
    },
  ],
  a11y: l(
    'Une navigation nommée ; la page en cours est annoncée, et les briques entre les étapes ne sont pas lues.',
    'A named navigation; the current page is announced, and the bricks between steps are not read.',
  ),
  reduced: l(
    'Rien ne se déplace ; seules les couleurs changent.',
    'Nothing moves; only colours change.',
  ),
  limits: l(
    'Utile à partir de trois niveaux. Il ne remplace pas le menu.',
    'Useful from three levels up. It does not replace the menu.',
  ),
} satisfies Fiche
