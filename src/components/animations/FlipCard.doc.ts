import { l, type Fiche } from '../../docs/fiche'
import { attrValue } from '../../docs/usage'

export default {
  name: 'FlipCard',
  family: 'animations',
  order: 10,
  usage: l('Une carte qu’un bouton retourne.', 'A card that a button turns over.'),
  fond: 'nuit',
  frame: 'max-width: 20rem; margin-inline: auto',
  demo: () => import('../../docs/demos/FlipCardDemo.vue'),
  code: (v, lang) => ({
    template: `<FlipCard flip-label="${attrValue(v.flipLabel)}" back-label="${attrValue(v.backLabel)}">\n  <template #front>\n    <PosterCard fond="lime" :lift="false">${lang === 'fr' ? 'La face' : 'The front'}</PosterCard>\n  </template>\n  <template #back>\n    <PosterCard fond="rose" :lift="false">${lang === 'fr' ? 'Le dos' : 'The back'}</PosterCard>\n  </template>\n</FlipCard>`,
  }),
  props: [
    {
      name: 'modelValue',
      type: 'boolean',
      default: 'false',
      description: l(
        'Le dos est visible (`v-model`, facultatif)',
        'The back is showing (`v-model`, optional)',
      ),
    },
    {
      name: 'flipLabel',
      type: 'string',
      default: 'Retourner',
      description: l('Nom du bouton, côté face', 'Button name, front side'),
    },
    {
      name: 'backLabel',
      type: 'string',
      default: 'Revenir',
      description: l('Nom du bouton, côté dos', 'Button name, back side'),
    },
  ],
  slots: [
    { name: 'front', description: l('La face', 'The front') },
    { name: 'back', description: l('Le dos', 'The back') },
  ],
  events: [
    {
      name: 'update:modelValue',
      description: l(
        'Le nouveau côté ; `v-model` l’écoute pour toi',
        'The new side; `v-model` listens to it for you',
      ),
    },
  ],
  controls: [
    {
      key: 'flipLabel',
      label: l('Bouton, face', 'Button, front'),
      type: 'text',
      initial: l('Retourner', 'Turn over'),
    },
    {
      key: 'backLabel',
      label: l('Bouton, dos', 'Button, back'),
      type: 'text',
      initial: l('Revenir', 'Turn back'),
    },
  ],
  a11y: l(
    'Un vrai bouton ; la face cachée n’est ni lue ni atteinte au clavier.',
    'A real button; the hidden side is neither read nor reached with the keyboard.',
  ),
  reduced: l('Les deux faces se remplacent en fondu.', 'The two sides cross-fade.'),
  limits: l(
    'Ne cache pas au dos une information indispensable : beaucoup ne la retourneront pas.',
    'Hide nothing essential on the back: many will never turn it.',
  ),
} satisfies Fiche
