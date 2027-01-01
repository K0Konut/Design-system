import { l, type Fiche } from '../../docs/fiche'

export default {
  name: 'ClickSpark',
  family: 'animations',
  order: 9,
  usage: l(
    'Des éclats de brique jaillissent sous le clic.',
    'Brick chips burst out under the click.',
  ),
  fond: 'violet',
  frame: 'display: grid; place-items: center; min-height: 16rem',
  demo: () => import('../../docs/demos/ClickSparkDemo.vue'),
  inner: (lang) =>
    `<BaseButton variant="primary">${lang === 'fr' ? 'Casser une brique' : 'Break a brick'}</BaseButton>`,
  slots: [{ name: 'default', description: l('Le contenu cliquable', 'The clickable content') }],
  props: [
    {
      name: 'count',
      type: 'number',
      default: '10',
      description: l('Nombre d’éclats', 'Number of chips'),
    },
    {
      name: 'reach',
      type: 'number',
      default: '70',
      description: l('Distance parcourue, en px', 'Distance covered, in px'),
    },
  ],
  controls: [
    {
      key: 'count',
      label: l('Éclats', 'Chips'),
      type: 'number',
      initial: 10,
      min: 3,
      max: 30,
      step: 1,
    },
    {
      key: 'reach',
      label: l('Portée (px)', 'Reach (px)'),
      type: 'number',
      initial: 70,
      min: 20,
      max: 200,
      step: 10,
    },
  ],
  a11y: l(
    'Au clavier, les éclats partent du centre. Ils ne sont pas annoncés : dis le résultat du clic autrement.',
    'With the keyboard, chips start from the centre. They are not announced: tell the result of the click another way.',
  ),
  reduced: l(
    'Aucun éclat ; le clic marche comme d’habitude.',
    'No chips; the click works as usual.',
  ),
  limits: l(
    'Pour fêter quelque chose de réussi, pas pour chaque bouton.',
    'To celebrate a success, not for every button.',
  ),
} satisfies Fiche
