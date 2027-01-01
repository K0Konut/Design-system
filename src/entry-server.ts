import { renderToString } from 'vue/server-renderer'
import { createMemoryHistory } from 'vue-router'
import { createSite } from './app'
import { ENTRIES } from './docs/catalogue'
import { registryItem } from './docs/registry'
import { SITE } from './docs/ui'
import { headOf, tagsOf } from './router/head'
import { LANGS, type PageName, PATHS, pathTo } from './router/pages'

/* Entrée du pré-rendu (scripts/prerender.ts) */
export { SITE }

/** Adresses à pré-rendre et à référencer */
export const PAGES = LANGS.flatMap((lang) => [
  ...(Object.keys(PATHS) as PageName[]).map((page) => pathTo(page, lang)),
  ...ENTRIES.map((entry) => pathTo('composants', lang, entry.slug)),
])
export const NOT_FOUND = LANGS.map((lang) => `/${lang}/404`)
/** Démos des iframes : rendues seulement dans le navigateur */
export const DEMOS = LANGS.flatMap((lang) =>
  ENTRIES.map((entry) => `/apercu/${lang}/${entry.slug}`),
)

/** Fichiers d'installation, un par brique */
export const registry = () => Promise.all(ENTRIES.map(registryItem))

export async function render(path: string) {
  const { app, router } = createSite(createMemoryHistory(), true)
  await router.push(path)
  const route = router.currentRoute.value
  if (route.meta.sources === null) throw new Error(`Code source introuvable : ${path}`)
  const context: { modules?: Set<string> } = {}
  const html = await renderToString(app, context)
  const head = headOf(route)
  return { html, head, tags: tagsOf(head), modules: [...(context.modules ?? [])] }
}
