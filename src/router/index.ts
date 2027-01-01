import { createRouter, type RouteRecordRaw, type RouterHistory } from 'vue-router'
import { findEntry } from '../docs/catalogue'
import { sourcesOf } from '../docs/sources'
import { LANGS, type PageName, PATHS, pathTo } from './pages'

const PAGES: Record<PageName, RouteRecordRaw['component']> = {
  accueil: () => import('../pages/HomePage.vue'),
  introduction: () => import('../pages/IntroductionPage.vue'),
  utiliser: () => import('../pages/UsagePage.vue'),
  'design-system': () => import('../pages/DesignSystemPage.vue'),
  composants: () => import('../pages/ComponentsPage.vue'),
}
const NotFound = () => import('../pages/NotFoundPage.vue')

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: () => pathTo('accueil', navigator.language.startsWith('fr') ? 'fr' : 'en'),
  },
  ...LANGS.flatMap((lang): RouteRecordRaw[] => [
    ...(Object.keys(PATHS) as PageName[]).map((page) => ({
      path: pathTo(page, lang),
      component: PAGES[page]!,
      meta: { page, sidebar: page !== 'accueil' && page !== 'composants' },
    })),
    {
      path: `${pathTo('composants', lang)}/:slug`,
      component: () => import('../pages/ComponentPage.vue'),
      meta: { page: 'composants', sidebar: true },
      // Un composant inconnu garde son adresse et affiche la 404
      beforeEnter: (to) =>
        findEntry(to.params.slug)
          ? true
          : { name: '404', params: { path: to.path.slice(1).split('/') }, replace: true },
    },
  ]),
  {
    path: '/apercu/:lang/:slug',
    component: () => import('../pages/DemoPage.vue'),
    meta: { bare: true },
  },
  { path: '/:path(.*)*', name: '404', component: NotFound },
]

export function createSiteRouter(history: RouterHistory) {
  const router = createRouter({
    history,
    routes,
    // Vers une ancre : sous l'en-tête fixe (scroll-padding-top, base.css), que le routeur ignore sinon
    scrollBehavior: (to, from, saved) => {
      if (saved) return saved
      // Page pré-rendue déjà défilée, par le visiteur ou par son ancre, avant l'arrivée du JavaScript
      if (!from.matched.length && scrollY) return false
      // Seule la recherche a changé dans l'adresse
      if (to.fullPath !== from.fullPath && to.path === from.path && to.hash === from.hash)
        return false
      if (!to.hash) return { top: 0 }
      const { scrollPaddingTop } = getComputedStyle(document.documentElement)
      return { el: to.hash, top: parseFloat(scrollPaddingTop) || 0 }
    },
  })
  // Le code d'un composant est prêt avant sa page : le HTML pré-rendu le contient, le navigateur part du même
  router.beforeResolve(async (to) => {
    const entry = to.meta.page === 'composants' && findEntry(to.params.slug)
    if (entry) to.meta.sources = await sourcesOf(entry.file).catch(() => null)
  })
  return router
}
