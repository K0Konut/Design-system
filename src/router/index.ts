import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { findEntry } from '../docs/catalogue'
import { UI } from '../docs/ui'
import { LANGS, langOf, type PageName, PATHS, pathTo } from './pages'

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

export const router = createRouter({
  history: createWebHistory(),
  routes,
  // Vers une ancre : sous l'en-tête fixe (scroll-padding-top, base.css), que le routeur ignore sinon
  scrollBehavior: (to, _from, saved) =>
    saved ??
    (to.hash
      ? {
          el: to.hash,
          top: parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0,
        }
      : { top: 0 }),
})

router.afterEach((to, from) => {
  const lang = langOf(to.path)
  const entry = findEntry(to.params.slug)
  const name = !to.meta.page ? UI.notFound : entry ? undefined : UI[to.meta.page]
  document.documentElement.lang = lang
  document.title = entry
    ? `${entry.name}, ${UI.vueComponent[lang]} | KokoDesign`
    : to.meta.page === 'accueil'
      ? `KokoDesign, ${UI.promise[lang]}`
      : `${name?.[lang]} | KokoDesign`
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', (entry?.usage ?? UI.promise)[lang])
  // Au changement de page, le clavier et le lecteur d'écran repartent du contenu
  if (from.matched.length && to.path !== from.path && !to.meta.bare)
    requestAnimationFrame(() => document.getElementById('contenu')?.focus({ preventScroll: true }))
})
