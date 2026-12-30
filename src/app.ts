import { createApp, createSSRApp } from 'vue'
import type { RouterHistory } from 'vue-router'
import './styles/tokens.css'
import './styles/base.css'
import './styles/site.css'
import App from './App.vue'
import { vReveal } from './directives/reveal'
import { createSiteRouter } from './router'

/** L'application, pour le navigateur comme pour le pré-rendu ; `rendered` : son HTML est, ou sera, déjà écrit */
export function createSite(history: RouterHistory, rendered: boolean) {
  const app = (rendered ? createSSRApp : createApp)(App)
  const router = createSiteRouter(history)
  app.use(router).directive('reveal', vReveal)
  return { app, router }
}
