import { l, type Fiche } from '../../docs/fiche'

export default {
  name: 'BasePagination',
  family: 'composants',
  order: 22,
  usage: l(
    'Passer d’une page de résultats à l’autre.',
    'Move from one page of results to another.',
  ),
  fond: 'nuit',
  frame: 'display: grid; place-items: center; min-height: 14rem',
  bind: (v, lang) => ({
    ...v,
    ...(lang === 'en' && { previousLabel: 'Previous page', nextLabel: 'Next page' }),
  }),
  props: [
    {
      name: 'modelValue',
      type: 'number',
      required: true,
      description: l(
        'La page en cours, à partir de 1 (`v-model`)',
        'The current page, from 1 (`v-model`)',
      ),
    },
    {
      name: 'total',
      type: 'number',
      required: true,
      description: l('Nombre de pages', 'Number of pages'),
    },
    {
      name: 'label',
      type: 'string',
      default: 'Pagination',
      description: l('Nom de la navigation', 'Name of the navigation'),
    },
    {
      name: 'pageLabel',
      type: 'string',
      default: 'Page',
      description: l('Mot lu avant le numéro', 'Word read before the number'),
    },
    {
      name: 'previousLabel',
      type: 'string',
      default: 'Page précédente',
      description: l('Nom du bouton précédent', 'Name of the previous button'),
    },
    {
      name: 'nextLabel',
      type: 'string',
      default: 'Page suivante',
      description: l('Nom du bouton suivant', 'Name of the next button'),
    },
  ],
  events: [
    {
      name: 'update:modelValue',
      description: l(
        'La nouvelle valeur ; `v-model` l’écoute pour toi',
        'The new value; `v-model` listens to it for you',
      ),
    },
  ],
  controls: [
    {
      key: 'modelValue',
      label: l('Page', 'Page'),
      type: 'number',
      initial: 5,
      min: 1,
      max: 20,
      step: 1,
    },
    {
      key: 'total',
      label: l('Nombre de pages', 'Number of pages'),
      type: 'number',
      initial: 12,
      min: 1,
      max: 20,
      step: 1,
    },
  ],
  a11y: l(
    'Une navigation nommée ; la page en cours est annoncée et chaque numéro est lu « Page 5 ».',
    'A named navigation; the current page is announced and each number reads “Page 5”.',
  ),
  reduced: l(
    'Rien ne se déplace ; seules les couleurs changent.',
    'Nothing moves; only colours change.',
  ),
  limits: l(
    'Des boutons, pas des liens : si chaque page a son adresse, mets-la à jour toi-même. Pour peu de résultats, montre tout.',
    'Buttons, not links: if each page has its address, update it yourself. With few results, show everything.',
  ),
} satisfies Fiche
