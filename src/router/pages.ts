import type { Lang, Localized } from '../docs/fiche'
import type { Sources } from '../docs/sources'

/* Les adresses du site (docs/04-architecture-contenu-ux.md § 2) : une langue par préfixe. */

export const LANGS: Lang[] = ['fr', 'en']

export const PATHS = {
  accueil: { fr: '', en: '' },
  introduction: { fr: '/introduction', en: '/introduction' },
  utiliser: { fr: '/utiliser', en: '/usage' },
  'design-system': { fr: '/design-system', en: '/design-system' },
  composants: { fr: '/composants', en: '/components' },
} satisfies Record<string, Localized>
export type PageName = keyof typeof PATHS

export const langOf = (path: string): Lang => (/^\/(apercu\/)?en(\/|$)/.test(path) ? 'en' : 'fr')

/** Adresse d'une page ; avec un slug, celle d'un composant */
export const pathTo = (page: PageName, lang: Lang, slug?: string) =>
  `/${lang}${PATHS[page][lang]}${slug ? `/${slug}` : ''}`

declare module 'vue-router' {
  interface RouteMeta {
    page?: PageName
    /** Avec la barre latérale */
    sidebar?: boolean
    /** Sans en-tête ni pied de page (démo dans l'aperçu) */
    bare?: boolean
    /** Code et dépendances du composant ; null : ils n'ont pas pu être chargés */
    sources?: Sources | null
  }
}
