import { createWebHistory } from 'vue-router'
import { createSite } from './app'
import { followRoute } from './router/head'

const root = document.getElementById('app')!
const { app, router } = createSite(createWebHistory(), !!root.firstElementChild)
followRoute(router)
// La page et ses données d'abord : le premier rendu doit être celui du HTML
router.isReady().then(() => app.mount(root))
