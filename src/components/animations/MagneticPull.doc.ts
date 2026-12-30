import { l, type Fiche } from '../../docs/fiche'

export default {
  name: 'MagneticPull',
  family: 'animations',
  order: 5,
  usage: l(
    'Un bouton attiré par la souris qui s’approche.',
    'A button pulled towards the approaching mouse.',
  ),
  fond: 'violet',
  frame: 'display: grid; place-items: center; min-height: 16rem',
  demo: () => import('../../docs/demos/MagneticPullDemo.vue'),
  inner: (lang) =>
    `<BaseButton variant="primary">${lang === 'fr' ? 'Approche' : 'Come closer'}</BaseButton>`,
  slots: [{ name: 'default', description: l('L’élément attiré', 'The pulled element') }],
  props: [
    {
      name: 'strength',
      type: 'number',
      default: '0.35',
      description: l(
        'Part du chemin faite vers la souris, de 0 à 1',
        'Share of the way covered towards the mouse, 0 to 1',
      ),
    },
    {
      name: 'reach',
      type: 'number',
      default: '60',
      description: l('Distance d’attraction, en px', 'Pull distance, in px'),
    },
  ],
  controls: [
    {
      key: 'strength',
      label: l('Force', 'Strength'),
      type: 'number',
      initial: 0.35,
      min: 0,
      max: 1,
      step: 0.05,
    },
    {
      key: 'reach',
      label: l('Portée (px)', 'Reach (px)'),
      type: 'number',
      initial: 60,
      min: 0,
      max: 200,
      step: 10,
    },
  ],
  a11y: l(
    'Rien ne change au clavier : le contenu garde son rôle et son focus.',
    'Nothing changes for the keyboard: the content keeps its role and focus.',
  ),
  reduced: l('Le contenu ne bouge plus.', 'The content no longer moves.'),
  limits: l(
    'Pour l’action principale seulement : si tout bouge, plus rien n’attire. Sans effet au doigt.',
    'For the main action only: if everything moves, nothing stands out. No effect on touch.',
  ),
} satisfies Fiche
