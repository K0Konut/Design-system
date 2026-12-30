import { l, type Fiche } from '../../docs/fiche'
import { TONES } from '../../docs/samples'

export default {
  name: 'BrickWall',
  family: 'fonds',
  order: 4,
  usage: l(
    'Un mur dont les briques s’allument sous la souris.',
    'A wall whose bricks light up under the mouse.',
  ),
  fond: 'nuit',
  bleed: true,
  frame: 'position: relative; height: 22rem',
  props: [
    {
      name: 'tone',
      type: 'string',
      default: 'color-highlight',
      description: l('Token de couleur d’une brique allumée', 'Colour token of a lit brick'),
    },
    {
      name: 'size',
      type: 'number',
      default: '64',
      description: l('Largeur d’une brique, en px', 'Width of a brick, in px'),
    },
    {
      name: 'reach',
      type: 'number',
      default: '90',
      description: l(
        'Rayon éclairé autour de la souris, en px',
        'Lit radius around the mouse, in px',
      ),
    },
  ],
  controls: [
    {
      key: 'tone',
      label: l('Couleur', 'Colour'),
      type: 'select',
      initial: 'color-highlight',
      options: TONES,
    },
    {
      key: 'size',
      label: l('Largeur (px)', 'Width (px)'),
      type: 'number',
      initial: 64,
      min: 24,
      max: 160,
      step: 8,
    },
    {
      key: 'reach',
      label: l('Portée (px)', 'Reach (px)'),
      type: 'number',
      initial: 90,
      min: 40,
      max: 300,
      step: 10,
    },
  ],
  a11y: l(
    'Décoratif : ignoré des lecteurs d’écran, il laisse passer les clics.',
    'Decorative: ignored by screen readers, and clicks go through it.',
  ),
  reduced: l(
    'Un mur fixe, avec quelques briques allumées.',
    'A still wall, with a few bricks lit.',
  ),
  limits: l(
    'Le parent doit être en `position: relative`. Derrière un texte, garde une couleur discrète : une brique allumée est très claire.',
    'The parent needs `position: relative`. Behind text, keep the colour quiet: a lit brick is very bright.',
  ),
} satisfies Fiche
