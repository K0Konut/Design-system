import type { RouteLocationNormalized, Router } from 'vue-router'
import { findEntry } from '../docs/catalogue'
import { UI } from '../docs/ui'
import { LANGS, langOf, pathTo } from './pages'

/* Titre, description et langue d'une page (docs/04-architecture-contenu-ux.md § 8) : écrits dans le HTML par le
   pré-rendu, puis tenus à jour dans le navigateur. */

export function headOf(to: Pick<RouteLocationNormalized, 'path' | 'params' | 'meta'>) {
  const lang = langOf(to.path)
  const entry = findEntry(to.params.slug)
  const { page } = to.meta
  return {
    lang,
    title: entry
      ? `${entry.name}, ${UI.vueComponent[lang]} | KokoDesign`
      : page === 'accueil'
        ? `KokoDesign, ${UI.promise[lang]}`
        : `${(page ? UI[page] : UI.notFound)[lang]} | KokoDesign`,
    description: (entry?.usage ?? UI.promise)[lang],
    /** La même page dans chaque langue ; absent d'une page à ne pas référencer */
    versions: page && LANGS.map((l) => ({ lang: l, path: pathTo(page, l, entry?.slug) })),
  }
}

export function followRoute(router: Router) {
  router.afterEach((to, from) => {
    const { lang, title, description } = headOf(to)
    document.documentElement.lang = lang
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    // Au changement de page, le clavier et le lecteur d'écran repartent du contenu
    if (from.matched.length && to.path !== from.path && !to.meta.bare)
      requestAnimationFrame(() =>
        document.getElementById('contenu')?.focus({ preventScroll: true }),
      )
  })
}
