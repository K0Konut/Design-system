import { l, type Fiche } from '../docs/fiche'

export default {
  name: 'v-reveal',
  family: 'animations',
  order: 1,
  usage: l(
    'Un bloc monte et apparaît quand il arrive à l’écran.',
    'A block rises and fades in when it enters the screen.',
  ),
  fond: 'nuit',
  demo: () => import('../docs/demos/RevealDemo.vue'),
  props: [
    {
      name: 'v-reveal',
      type: 'number',
      default: '0',
      description: l(
        'Rang du bloc : il part après `--stagger-block` × rang',
        'Rank of the block: it starts after `--stagger-block` × rank',
      ),
    },
  ],
  controls: [
    {
      key: 'count',
      label: l('Nombre de blocs', 'Number of blocks'),
      type: 'number',
      initial: 3,
      min: 1,
      max: 6,
    },
  ],
  code: (v, lang) => ({
    script: `// ${lang === 'fr' ? 'Dans main.ts, une seule fois :' : 'In main.ts, once:'}
// import { vReveal } from './directives/reveal'
// app.directive('reveal', vReveal)`,
    template: Array.from(
      { length: Number(v.count) },
      (_, i) =>
        `<div v-reveal${i ? `="${i}"` : ''}>${lang === 'fr' ? 'Bloc' : 'Block'} ${i + 1}</div>`,
    ).join('\n'),
  }),
  a11y: l(
    'Seuls les blocs sous la ligne de flottaison sont cachés, et seulement par le script : sans JavaScript, tout est visible.',
    'Only blocks below the fold are hidden, and only by the script: without JavaScript, everything is visible.',
  ),
  reduced: l('Un fondu court, sans montée ni décalage.', 'A short fade, no rise and no stagger.'),
  limits: l(
    'Ne l’applique pas à toute la page : réserve-le à quelques blocs. L’animation ne joue qu’une fois.',
    'Don’t apply it to the whole page: keep it for a few blocks. It only plays once.',
  ),
} satisfies Fiche
