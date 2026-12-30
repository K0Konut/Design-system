import { l, type Fiche } from '../../docs/fiche'

export default {
  name: 'ScrollParallax',
  family: 'animations',
  order: 2,
  usage: l(
    'Le contenu glisse plus lentement que la page et s’estompe.',
    'Content moves slower than the page and fades out.',
  ),
  fond: 'violet',
  bleed: true,
  screen: true,
  demo: () => import('../../docs/demos/ScrollParallaxDemo.vue'),
  props: [
    {
      name: 'speed',
      type: 'number',
      default: '--hero-parallax',
      description: l(
        'Glissement, en part de la hauteur de la section',
        'Travel, as a share of the section height',
      ),
    },
    {
      name: 'fade',
      type: 'boolean',
      default: 'true',
      description: l('S’estompe en même temps', 'Fades out as it moves'),
    },
    {
      name: 'until',
      type: 'number',
      default: '1',
      description: l(
        'Part du trajet sur laquelle l’effet se fait (0,5 : la première moitié)',
        'Share of the scroll the effect takes (0.5: the first half)',
      ),
    },
  ],
  slots: [{ name: 'default', description: l('Ce qui glisse', 'What moves') }],
  controls: [
    {
      key: 'speed',
      label: l('Vitesse', 'Speed'),
      type: 'number',
      initial: 0.35,
      min: 0,
      max: 1,
      step: 0.05,
    },
    {
      key: 'until',
      label: l('Part du trajet', 'Share of the scroll'),
      type: 'number',
      initial: 1,
      min: 0.2,
      max: 1,
      step: 0.1,
    },
    { key: 'fade', label: l('S’estompe', 'Fades out'), type: 'boolean', initial: true },
  ],
  code: (v, lang) => ({
    template: `<section>\n  <ScrollParallax :speed="${v.speed}"${v.until === 1 ? '' : ` :until="${v.until}"`}${v.fade ? '' : ' :fade="false"'}>\n    <h1>${lang === 'fr' ? 'Fais défiler' : 'Scroll down'}</h1>\n  </ScrollParallax>\n</section>`,
  }),
  a11y: l(
    'L’ordre de lecture et le focus ne changent pas : seuls `transform` et `opacity` bougent.',
    'Reading order and focus stay the same: only `transform` and `opacity` change.',
  ),
  reduced: l(
    'Aucun effet : le contenu défile normalement, et GSAP n’est pas téléchargé.',
    'No effect: content scrolls normally, and GSAP is not downloaded.',
  ),
  limits: l(
    'Fait pour une section en haut de page : l’effet se mesure sur la `section` parente. N’y mets rien d’interactif, le contenu devient invisible en sortant.',
    'Made for a section at the top of the page: the effect is measured on the parent `section`. Don’t put controls in it, content turns invisible on the way out.',
  ),
} satisfies Fiche
