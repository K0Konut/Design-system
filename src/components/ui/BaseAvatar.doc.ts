import { l, type Fiche } from '../../docs/fiche'

export default {
  name: 'BaseAvatar',
  family: 'composants',
  order: 24,
  usage: l(
    'Une personne : sa photo, ou ses initiales en couleur.',
    'A person: their photo, or their initials in colour.',
  ),
  fond: 'nuit',
  frame: 'display: grid; place-items: center; min-height: 14rem',
  props: [
    {
      name: 'name',
      type: 'string',
      required: true,
      description: l(
        'Nom complet ; il donne les initiales et la couleur',
        'Full name; it gives the initials and the colour',
      ),
    },
    { name: 'src', type: 'string', description: l('Adresse de la photo', 'Photo address') },
    { name: 'size', type: 'number', default: '48', description: l('Côté, en px', 'Side, in px') },
  ],
  controls: [
    { key: 'name', label: l('Nom', 'Name'), type: 'text', initial: 'Ada Lovelace' },
    {
      key: 'src',
      label: l('Photo', 'Photo'),
      type: 'select',
      initial: '',
      options: ['', '/favicon.svg', '/og.png'],
    },
    {
      key: 'size',
      label: l('Taille (px)', 'Size (px)'),
      type: 'number',
      initial: 96,
      min: 24,
      max: 200,
      step: 4,
    },
  ],
  a11y: l(
    'Lu comme une image, avec le nom. Si le nom est écrit à côté, cache l’avatar avec `aria-hidden`.',
    'Read as an image, with the name. If the name is written next to it, hide the avatar with `aria-hidden`.',
  ),
  reduced: l('Rien ne bouge.', 'Nothing moves.'),
  limits: l(
    'Deux personnes peuvent avoir la même couleur : elle aide à repérer, pas à identifier.',
    'Two people can share a colour: it helps to spot, not to identify.',
  ),
} satisfies Fiche
