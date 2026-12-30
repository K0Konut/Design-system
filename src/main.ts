import { createApp } from 'vue'
import './styles/tokens.css'
import './styles/base.css'
import './styles/site.css'
import App from './App.vue'
import { vReveal } from './directives/reveal'
import { router } from './router'

createApp(App).use(router).directive('reveal', vReveal).mount('#app')
