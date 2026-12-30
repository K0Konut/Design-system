import { reducedMotion } from './motion'

/* À part de motion.ts : une brique sans animation au scroll se copie sans installer GSAP. */

type Scroll = {
  gsap: typeof import('gsap').gsap
  ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger
}
let scroll: Promise<Scroll | undefined> | undefined

/** GSAP et ScrollTrigger, téléchargés une seule fois et enregistrés ; rien côté serveur, en mouvement réduit,
    ou si le téléchargement échoue (le contenu reste alors tel quel) */
export function loadScrollTrigger(): Promise<Scroll | undefined> {
  if (import.meta.env.SSR || reducedMotion().matches) return Promise.resolve(undefined)
  scroll ??= Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
    ([{ gsap }, { ScrollTrigger }]) => {
      gsap.registerPlugin(ScrollTrigger)
      return { gsap, ScrollTrigger }
    },
    () => undefined,
  )
  return scroll
}
