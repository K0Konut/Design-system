import type { Fond } from '../components/fonds/fonds'
import type { Lang } from './fiche'

/* Contenu d'exemple partagé par les fiches et leurs démos */

export const FONDS: Fond[] = ['nuit', 'violet', 'vif', 'lime', 'rose', 'creme']

export const STEPS: Record<Lang, { title: string; text: string }[]> = {
  fr: [
    { title: 'Cadrer', text: 'Le besoin, le public et ce qui reste dehors.' },
    { title: 'Dessiner', text: 'Les parcours d’abord, les écrans ensuite.' },
    { title: 'Construire', text: 'Une brique à la fois, testée avant la suivante.' },
    { title: 'Relire', text: 'Le code, les textes et le clavier.' },
    { title: 'Livrer', text: 'Une petite version, vite en ligne.' },
    { title: 'Écouter', text: 'Les retours décident du tour suivant.' },
  ],
  en: [
    { title: 'Scope', text: 'The need, the audience and what stays out.' },
    { title: 'Design', text: 'Journeys first, screens second.' },
    { title: 'Build', text: 'One brick at a time, tested before the next.' },
    { title: 'Review', text: 'The code, the copy and the keyboard.' },
    { title: 'Ship', text: 'A small version, online early.' },
    { title: 'Listen', text: 'Feedback decides the next round.' },
  ],
}

const TIMELINE = {
  fr: [
    { tag: 'idée', date: 'janvier', title: 'Premier croquis', text: 'Une page, trois briques.' },
    { tag: 'dessin', date: 'mars', title: 'Direction artistique', text: 'L’affiche de nuit.' },
    { tag: 'code', date: 'juin', title: 'Mise en ligne', text: 'Le site tourne en production.' },
    { tag: 'suite', date: 'novembre', title: 'Extraction', text: 'Les briques prennent leur site.' },
  ],
  en: [
    { tag: 'idea', date: 'January', title: 'First sketch', text: 'One page, three bricks.' },
    { tag: 'design', date: 'March', title: 'Art direction', text: 'The night poster.' },
    { tag: 'code', date: 'June', title: 'Launch', text: 'The site runs in production.' },
    { tag: 'next', date: 'November', title: 'Extraction', text: 'The bricks get their own site.' },
  ],
}
// Une liste par nombre d'étapes : le même tableau d'un réglage à l'autre, la frise ne se reconstruit pas
const slices = (lang: Lang) => TIMELINE[lang].map((_, i) => TIMELINE[lang].slice(0, i + 1))
const TIMELINES = { fr: slices('fr'), en: slices('en') }
export const timeline = (count: number, lang: Lang) => TIMELINES[lang][count - 1] ?? TIMELINE[lang]

/** « a, b, a » → ['a', 'b'] : sans doublon, les noms servent de clés */
export const list = (text: unknown) => [
  ...new Set(
    String(text)
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
  ),
]
