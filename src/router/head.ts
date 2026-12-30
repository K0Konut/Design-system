import type { RouteLocationNormalized, Router } from 'vue-router'
import { findEntry } from '../docs/catalogue'
import { SITE, UI } from '../docs/ui'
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

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')

/** Balises de référencement et de partage ; `data-page` les fait remplacer au changement de page */
export function tagsOf({ lang, title, description, versions }: ReturnType<typeof headOf>) {
  if (!versions) return ['<meta data-page name="robots" content="noindex" />']
  const url = (l: string) => SITE.url + versions.find((v) => v.lang === l)!.path
  const og = {
    site_name: 'KokoDesign',
    type: 'website',
    title,
    description,
    url: url(lang),
    image: `${SITE.url}/og.png`,
    locale: lang === 'fr' ? 'fr_FR' : 'en_US',
  }
  return [
    `<link data-page rel="canonical" href="${url(lang)}" />`,
    ...LANGS.map((l) => `<link data-page rel="alternate" hreflang="${l}" href="${url(l)}" />`),
    `<link data-page rel="alternate" hreflang="x-default" href="${url('en')}" />`,
    ...Object.entries(og).map(
      ([key, value]) => `<meta data-page property="og:${key}" content="${escape(value)}" />`,
    ),
    '<meta data-page name="twitter:card" content="summary_large_image" />',
  ]
}

export function followRoute(router: Router) {
  router.afterEach((to, from) => {
    const head = headOf(to)
    const { lang, title, description } = head
    document.documentElement.lang = lang
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelectorAll('head [data-page]').forEach((tag) => tag.remove())
    document.head.insertAdjacentHTML('beforeend', tagsOf(head).join(''))
    // Au changement de page, le clavier et le lecteur d'écran repartent du contenu
    if (from.matched.length && to.path !== from.path && !to.meta.bare)
      requestAnimationFrame(() =>
        document.getElementById('contenu')?.focus({ preventScroll: true }),
      )
  })
}
