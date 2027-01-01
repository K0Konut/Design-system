<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useOnScreen } from '../../composables/useOnScreen'
import BaseIcon from '../ui/BaseIcon.vue'

/* Bandeau qui défile sans fin. Il s'arrête au survol, au focus et avec son bouton : un mouvement de plus de cinq
   secondes doit pouvoir être mis en pause (WCAG 2.2.2). */
const props = withDefaults(
  defineProps<{
    /** Vitesse (px par seconde) */
    speed?: number
    /** De gauche à droite */
    reverse?: boolean
    pauseLabel?: string
    playLabel?: string
  }>(),
  { speed: 60, pauseLabel: 'Arrêter le défilement', playLabel: 'Relancer le défilement' },
)

/** Distance gardée avec le bord (px) : la place de l'anneau de focus */
const EDGE = 8

const root = ref<HTMLElement>()
const frame = ref<HTMLElement>()
const track = ref<HTMLElement>()
const groups = ref<HTMLElement[]>([])
const width = ref(0)
/** Assez d'exemplaires pour couvrir le bandeau pendant que le premier en sort */
const copies = ref(2)
const paused = ref(false)
const visible = ref(true)

let observer: ResizeObserver | undefined
function measure() {
  width.value = groups.value[0]?.offsetWidth ?? 0
  if (width.value) copies.value = Math.ceil((root.value?.offsetWidth ?? 0) / width.value) + 1
}
onMounted(() => {
  observer = new ResizeObserver(measure)
  if (root.value) observer.observe(root.value)
  if (groups.value[0]) observer.observe(groups.value[0])
})
onBeforeUnmount(() => observer?.disconnect())
/** Au clavier, l'élément visé peut être sorti du bandeau : on avance le défilement jusqu'à lui */
function onFocus(event: FocusEvent) {
  const item = (event.target as HTMLElement).getBoundingClientRect()
  const view = frame.value?.getBoundingClientRect()
  const start = track.value?.getBoundingClientRect().left
  const animation = track.value?.getAnimations()[0]
  if (!view || start === undefined || !animation || !width.value) return
  if (item.left >= view.left && item.right <= view.right) return
  const progress = Math.max(0, item.left - start - EDGE) / width.value
  const duration = Number(animation.effect?.getComputedTiming().duration)
  animation.currentTime = (props.reverse ? 1 - progress : progress) * duration
}
useOnScreen(root, (on) => (visible.value = on))
</script>

<template>
  <div ref="root" :class="['marquee', { reverse, paused: paused || !visible }]">
    <div ref="frame" class="window" @focusin="onFocus">
      <div ref="track" class="track" :style="{ '--time': `${width / (speed || 1)}s` }">
        <!-- Les copies ne servent qu'à l'œil : ni lues, ni au clavier -->
        <div
          v-for="n in copies"
          :key="n"
          ref="groups"
          class="group"
          :style="n > 1 ? { left: `${(n - 1) * 100}%` } : undefined"
          :aria-hidden="n > 1 ? true : undefined"
          :inert="n > 1"
        >
          <slot />
        </div>
      </div>
    </div>
    <button type="button" :aria-label="paused ? playLabel : pauseLabel" @click="paused = !paused">
      <BaseIcon :name="paused ? 'play' : 'pause'" />
    </button>
  </div>
</template>

<style scoped>
.marquee {
  --gap: var(--space-6);
  position: relative;
  width: 100%;
  min-width: 0;
}
.window {
  /* clip : le focus ne peut pas le faire défiler. inline-size : les copies n'élargissent pas le bandeau,
     qui sinon en ajouterait sans fin */
  overflow: clip;
  contain: inline-size;
  mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
}
/* Large comme le premier groupe, les copies à sa suite : avancer de 100 % suffit. Une distance en variable dans
   @keyframes resterait à sa première valeur dans Safari */
.track {
  position: relative;
  width: max-content;
  animation: marquee var(--time) linear infinite;
}
.reverse .track {
  animation-direction: reverse;
}
.paused .track,
.window:hover .track,
.window:focus-within .track {
  animation-play-state: paused;
}
.group {
  display: flex;
  align-items: center;
  gap: var(--gap);
  padding: var(--space-2) var(--gap) var(--space-2) 0;
}
.group[aria-hidden] {
  position: absolute;
  top: 0;
  width: 100%;
}
@keyframes marquee {
  to {
    transform: translateX(-100%);
  }
}
button {
  display: grid;
  place-items: center;
  width: var(--target-min);
  height: var(--target-min);
  margin: var(--space-2) auto 0;
  padding: 0;
  border: 0;
  border-radius: var(--radius-pill);
  background: none;
  color: var(--color-text-subtle);
  cursor: pointer;
  transition: color var(--duration-fast) var(--ease-out);
}
button:hover {
  color: var(--color-text);
}
/* L'élément visé au clavier peut être au bord : pas d'estompe sur lui */
.window:focus-within {
  mask-image: none;
}
/* Animations réduites : une liste ordinaire, à la ligne */
@media (prefers-reduced-motion: reduce) {
  .window {
    mask-image: none;
  }
  .track {
    width: auto;
    animation: none;
  }
  .group {
    flex-wrap: wrap;
    justify-content: center;
    padding-right: 0;
  }
  .group[aria-hidden],
  button {
    display: none;
  }
}
</style>
