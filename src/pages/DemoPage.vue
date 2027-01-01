<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, shallowRef, watch, type Component } from 'vue'
import { useRoute } from 'vue-router'
import { findEntry, initialValues, loadDemo, propsOf } from '../docs/catalogue'
import type { Lang } from '../docs/fiche'
import { forceMatchMedia, forceStyles } from '../docs/forceMotion'
import type { PreviewMessage } from '../docs/preview'

/* La démo d'un composant, seule dans l'iframe de DemoPreview, qui lui envoie les réglages et le fond ; elle
   renvoie sa hauteur. */
const route = useRoute()
const lang: Lang = route.params.lang === 'en' ? 'en' : 'fr'
const entry = findEntry(route.params.slug)
const motion = route.query.motion
const values = ref(entry ? initialValues(entry, lang) : {})
const fond = ref(entry?.fond ?? 'nuit')
const run = ref(0)
const demo = shallowRef<Component>()
const root = ref<HTMLElement>()

if (motion) forceMatchMedia(motion === 'reduced')

const send = (message: PreviewMessage) => parent.postMessage(message, location.origin)

function onMessage({ origin, source, data }: MessageEvent<PreviewMessage>) {
  if (origin !== location.origin || source !== parent) return
  if (data.type === 'replay') run.value++
  if (data.type !== 'values') return
  const changed = JSON.stringify(values.value) !== JSON.stringify(data.values)
  values.value = data.values
  fond.value = data.fond
  if (changed && entry?.replay) run.value++
}

/* Rejouer : v-reveal ne cache que ce qui est sous l'écran, donc rien ici. On cache les blocs recréés avant leur
   premier affichage ; l'observateur de la directive révèle ensuite ceux qui sont à l'écran. */
watch(
  run,
  async () => {
    // La directive pose sa classe .reveal au montage, après cet appel
    await nextTick()
    for (const el of root.value?.querySelectorAll('.reveal') ?? []) el.classList.add('is-pending')
    scrollTo({ top: 0, behavior: 'instant' })
  },
  { flush: 'post' },
)

// Un lien de démo ne sort pas de l'aperçu ; les ancres et les nouveaux onglets restent libres
function onClick(event: MouseEvent) {
  const link = (event.target as Element).closest('a')
  if (link && link.target !== '_blank' && !link.getAttribute('href')?.startsWith('#')) {
    event.preventDefault()
    event.stopPropagation()
  }
}

let observer: ResizeObserver | undefined
watch(root, (el) => {
  if (!el) return
  observer = new ResizeObserver(() => send({ type: 'height', height: el.offsetHeight }))
  observer.observe(el)
})
onMounted(async () => {
  if (!entry) return
  addEventListener('message', onMessage)
  const loaded = (await loadDemo(entry)).default
  // Les styles du composant arrivent avec lui
  if (motion) forceStyles(motion === 'reduced')
  demo.value = loaded
  send({ type: 'ready' })
})
onBeforeUnmount(() => {
  removeEventListener('message', onMessage)
  observer?.disconnect()
})
</script>

<template>
  <!-- Pas un <main> : la page qui contient l'aperçu a déjà le sien -->
  <div
    v-if="entry && demo"
    ref="root"
    :class="['demo', `fond-${fond}`, { screen: entry.screen, bleed: entry.bleed }]"
    @click.capture="onClick"
  >
    <div :style="entry.frame">
      <component
        :is="demo"
        :key="run"
        v-bind="{ ...propsOf(entry, values, lang), ...(entry.demo ? { lang } : {}) }"
      >
        <template v-if="values.slot" #default>{{ values.slot }}</template>
      </component>
    </div>
  </div>
</template>

<style scoped>
.demo {
  /* La hauteur minimale de l'aperçu (DemoPreview) */
  min-height: 14rem;
  display: grid;
  align-content: center;
  grid-template-columns: minmax(0, 1fr);
  transition: background-color var(--duration-fast) var(--ease-out);
}
.demo:not(.bleed) {
  padding: var(--space-7) var(--gutter);
}
.demo > div {
  width: 100%;
}
.screen {
  min-height: 100vh;
  align-content: start;
}
</style>
