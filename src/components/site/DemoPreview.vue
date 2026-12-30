<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useSite } from '../../composables/useSite'
import type { Entry } from '../../docs/catalogue'
import type { Values } from '../../docs/fiche'
import type { PreviewMessage } from '../../docs/preview'
import { FONDS } from '../../docs/samples'
import { FOND_NAMES } from '../../docs/ui'
import BaseButton from '../ui/BaseButton.vue'
import BaseIcon from '../ui/BaseIcon.vue'

/* La scène d'un composant, dans une iframe : ses points de rupture suivent la largeur du cadre, son défilement
   est à elle, et « Animations réduites » n'agit que sur elle. Hors de l'écran, le navigateur la met en pause. */
const props = defineProps<{ entry: Entry; values: Values; reduced: boolean }>()
const { lang, t, tr } = useSite()

const fond = ref(props.entry.fond)
const frame = ref<HTMLIFrameElement>()
/** Hauteur de la démo ; 14rem au départ, le minimum que DemoPage lui donne */
const height = ref(224)

/* Une démo `wide` a une mise en page de bureau que la colonne, souvent plus étroite que 1024 px, ne montrerait
   jamais : l'iframe garde DESKTOP px et on la réduit. Sur un petit écran, elle montre la version mobile. */
const DESKTOP = 1040
const SMALL = 640
const stage = ref<HTMLElement>()
const width = ref(0)
const scale = computed(() =>
  props.entry.wide && width.value >= SMALL ? Math.min(1, width.value / DESKTOP) : 1,
)
/** Hauteur d'un aperçu `screen` */
const SCREEN = 576
const shown = computed(() => (props.entry.screen ? SCREEN : height.value * scale.value))
let observer: ResizeObserver | undefined
const src = computed(
  () => `/apercu/${lang.value}/${props.entry.slug}?motion=${props.reduced ? 'reduced' : 'full'}`,
)

const send = (message: PreviewMessage) =>
  frame.value?.contentWindow?.postMessage(message, location.origin)
const sync = () => send({ type: 'values', values: { ...props.values }, fond: fond.value })
watch([() => props.values, fond], sync)

function onMessage(event: MessageEvent<PreviewMessage>) {
  if (event.origin !== location.origin || event.source !== frame.value?.contentWindow) return
  if (event.data.type === 'ready') sync()
  else if (event.data.type === 'height') height.value = event.data.height
}

const noWebgl = ref(false)
onMounted(() => {
  addEventListener('message', onMessage)
  observer = new ResizeObserver(([e]) => {
    // 0 : l'onglet Code cache l'aperçu, qui doit rester en vie
    if (e?.contentRect.width) width.value = e.contentRect.width
  })
  if (stage.value) observer.observe(stage.value)
  if (!props.entry.webgl) return
  const gl = document.createElement('canvas').getContext('webgl2')
  noWebgl.value = !gl
  gl?.getExtension('WEBGL_lose_context')?.loseContext()
})
onBeforeUnmount(() => {
  removeEventListener('message', onMessage)
  observer?.disconnect()
})
</script>

<template>
  <p class="sans-js">{{ t('noScript') }}</p>
  <div class="preview avec-js">
    <div class="bar">
      <div class="fonds" role="group" :aria-label="t('background')">
        <button
          v-for="f in FONDS"
          :key="f"
          type="button"
          :aria-pressed="f === fond"
          :aria-label="tr(FOND_NAMES[f]!)"
          @click="fond = f"
        >
          <i :class="`fond-${f}`" />
        </button>
      </div>
      <BaseButton compact @click="send({ type: 'replay' })"
        ><BaseIcon name="replay" />{{ t('replay') }}</BaseButton
      >
    </div>
    <p v-if="noWebgl" class="note">{{ t('noWebgl') }}</p>
    <div ref="stage" class="stage" :style="{ height: `${shown}px` }">
      <!-- key : recréée plutôt que redirigée, sinon chaque bascule ajoute une étape au bouton Précédent -->
      <iframe
        v-if="width"
        :key="src"
        ref="frame"
        :class="`fond-${fond}`"
        :src="src"
        :title="`${t('demoOf')} ${entry.name}`"
        :style="{
          width: `${100 / scale}%`,
          height: `${100 / scale}%`,
          transform: scale === 1 ? undefined : `scale(${scale})`,
        }"
      />
    </div>
  </div>
</template>

<style scoped>
.preview {
  overflow: hidden;
  border: var(--border-thin) solid var(--color-border);
  border-radius: var(--radius-lg);
}
.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2) var(--space-3);
  padding: var(--space-2) var(--space-3);
  background: var(--color-surface);
}
.fonds {
  display: flex;
}
.fonds button {
  display: grid;
  place-items: center;
  width: var(--target-min);
  height: var(--target-min);
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}
.fonds i {
  width: 28px;
  height: 28px;
  border: var(--border-strong) solid var(--neutral-400);
  border-radius: var(--radius-pill);
}
/* Le fond choisi : un anneau crème détaché de la pastille, lisible sans distinguer les teintes */
.fonds [aria-pressed='true'] i {
  outline: var(--underline) solid var(--neutral-50);
  outline-offset: var(--underline);
}
.note {
  margin: 0;
  padding: var(--space-3) var(--space-5);
  font-size: var(--text-sm);
}
.stage {
  overflow: hidden;
}
iframe {
  display: block;
  border: 0;
  transform-origin: 0 0;
  transition: background-color var(--duration-fast) var(--ease-out);
}
</style>
