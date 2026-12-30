import { l, type Fiche } from '../../docs/fiche'
import { STEPS } from '../../docs/samples'
import { literal } from '../../docs/usage'

export default {
  name: 'StickyToc',
  family: 'composants',
  order: 14,
  usage: l(
    'Un sommaire qui suit la lecture d’une page longue.',
    'A table of contents that follows a long read.',
  ),
  fond: 'nuit',
  wide: true,
  screen: true,
  demo: () => import('../../docs/demos/StickyTocDemo.vue'),
  props: [
    {
      name: 'items',
      type: '{ id: string; label: string }[]',
      required: true,
      description: l('Les blocs de la page, par leur `id`', 'The page blocks, by `id`'),
    },
    {
      name: 'label',
      type: 'string',
      default: 'Sommaire',
      description: l('Nom accessible de la navigation', 'Accessible name of the navigation'),
    },
  ],
  controls: [
    { key: 'count', label: l('Blocs', 'Blocks'), type: 'number', initial: 4, min: 2, max: 6 },
  ],
  code: (v, lang) => ({
    script: `const blocks = ${literal(STEPS[lang].slice(0, Number(v.count)).map((s, i) => ({ id: `bloc-${i + 1}`, label: s.title })))}`,
    template: `<StickyToc :items="blocks"${lang === 'en' ? ' label="Contents"' : ''} />\n<section v-for="block in blocks" :id="block.id" :key="block.id">\n  <h2>{{ block.label }}</h2>\n</section>`,
  }),
  a11y: l(
    'Une navigation nommée ; le bloc en cours est signalé par `aria-current`.',
    'A named navigation; the current block is flagged with `aria-current`.',
  ),
  reduced: l('Le saut vers un bloc est immédiat.', 'Jumping to a block is instant.'),
  limits: l(
    'Visible à partir de 1024 px seulement. Sous quatre blocs, la page n’en a pas besoin.',
    'Only visible from 1024 px up. With fewer than four blocks, the page doesn’t need it.',
  ),
} satisfies Fiche
