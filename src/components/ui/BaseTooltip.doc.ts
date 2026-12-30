import { l, type Fiche } from '../../docs/fiche'
import { attrValue } from '../../docs/usage'

export default {
  name: 'BaseTooltip',
  family: 'composants',
  order: 18,
  usage: l('Une précision courte, au survol et au focus.', 'A short note, on hover and on focus.'),
  fond: 'creme',
  frame: 'display: grid; place-items: center; min-height: 10rem',
  demo: () => import('../../docs/demos/BaseTooltipDemo.vue'),
  code: (v, lang) => ({
    template: `<BaseTooltip v-slot="tip" text="${attrValue(v.text)}">\n  <BaseButton v-bind="tip">${lang === 'fr' ? 'Publier' : 'Publish'}</BaseButton>\n</BaseTooltip>`,
  }),
  slots: [
    {
      name: 'default',
      description: l(
        'L’élément décrit ; pose ses attributs avec `v-bind`',
        'The described element; apply its attributes with `v-bind`',
      ),
    },
  ],
  props: [
    { name: 'text', type: 'string', required: true, description: l('La précision', 'The note') },
  ],
  controls: [
    {
      key: 'text',
      label: l('Texte', 'Text'),
      type: 'text',
      initial: l('Le site sera en ligne dans une minute', 'The site goes live within a minute'),
    },
  ],
  a11y: l(
    'Le slot doit pouvoir recevoir le focus. La précision est lue après son nom, et Échap la ferme.',
    'The slot must be focusable. The note is read after its name, and Escape closes it.',
  ),
  reduced: l(
    'Rien ne change : elle apparaît en fondu, sans se déplacer.',
    'Nothing changes: it fades in without moving.',
  ),
  limits: l(
    'Jamais pour une information indispensable : au doigt, on ne la voit qu’après avoir touché. Un parent en `overflow: hidden` la coupe.',
    'Never for essential information: on touch it only shows after a tap. A parent with `overflow: hidden` clips it.',
  ),
} satisfies Fiche
