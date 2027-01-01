import { type Entry, GROUPS } from './catalogue'
import { FAMILY_NAMES } from './ui'

/** Les mots que l'on tape pour une brique, et que ni son nom ni sa phrase ne contiennent */
export const SYNONYMS: Record<string, string> = {
  BaseAccordion: 'accordéon faq collapse',
  BaseAlert: 'alerte notification erreur warning',
  BaseBreadcrumb: 'fil d’ariane',
  BaseMenu: 'dropdown déroulant',
  BaseModal: 'modale popup dialog',
  BaseProgress: 'progression barre bar',
  BaseSelect: 'dropdown',
  BaseSkeleton: 'squelette chargement loading loader',
  BaseSpinner: 'chargement loading loader',
  BaseSwitch: 'toggle',
  BaseTag: 'badge chip',
  BaseToast: 'notification snackbar',
  BaseTooltip: 'infobulle bulle',
  BaseFile: 'upload',
  BaseTimeline: 'scroll',
  CardStack: 'carrousel carousel slider',
  DeviceFrame: 'mockup maquette',
  DragToSnap: 'glisser déposer',
  InfiniteMarquee: 'carrousel carousel ticker',
  PageIntro: 'hero',
  ScrollParallax: 'parallaxe',
  StickyToc: 'table des matières',
  TypeText: 'typewriter machine à écrire',
  'v-reveal': 'scroll défilement apparition',
}

/** Les mots d'un texte, sans majuscule, accent ni ponctuation */
const wordsOf = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)

// Les deux langues : on tape « button » aussi bien que « bouton »
const textOf = ({ name, slug, usage, family }: Entry) => {
  const { fr, en } = FAMILY_NAMES[family].name
  return wordsOf([name, slug, usage.fr, usage.en, fr, en, SYNONYMS[name]].join(' '))
}
const INDEX = new Map(GROUPS.flatMap((g) => g.entries).map((entry) => [entry, textOf(entry)]))

// Au début d'un mot : « carte » ne doit pas trouver « s'écartent »
const matches = (words: string[], text: string[]) =>
  words.every((word) => text.some((candidate) => candidate.startsWith(word)))

/** Les familles et leurs briques qui contiennent tous les mots cherchés ; une famille vide disparaît */
export function search(query: string, family = '') {
  const words = wordsOf(query)
  return GROUPS.filter((group) => !family || group.family === family)
    .map((group) => ({
      ...group,
      entries: group.entries.filter((entry) => matches(words, INDEX.get(entry)!)),
    }))
    .filter((group) => group.entries.length)
}
