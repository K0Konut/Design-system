<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { reducedMotion } from '../../composables/motion'

/* Des éclats de brique jaillissent sous le clic, puis retombent. Le contenu garde ses clics. */
const props = withDefaults(
  defineProps<{
    /** Nombre d'éclats */
    count?: number
    /** Distance parcourue (px) */
    reach?: number
  }>(),
  { count: 10, reach: 70 },
)

const TONES = ['highlight', 'detail', 'text']
const root = ref<HTMLElement>()
const bursts = ref<{ id: number; x: number; y: number; bits: Record<string, string>[] }[]>([])
let id = 0
/** Un peu plus que l'animation. Pas « animationend » : il ne vient pas si le contenu est caché entre-temps */
const LIFE = 700
const timers = new Set<ReturnType<typeof setTimeout>>()

function onClick(event: MouseEvent) {
  if (!root.value || props.count < 1 || reducedMotion().matches) return
  const box = root.value.getBoundingClientRect()
  // Au clavier, le clic n'a pas de position : les éclats partent du centre de l'élément activé
  const on = (event.target as Element).getBoundingClientRect()
  const keyboard = event.detail === 0
  const burst = id++
  bursts.value.push({
    id: burst,
    x: (keyboard ? on.left + on.width / 2 : event.clientX) - box.left,
    y: (keyboard ? on.top + on.height / 2 : event.clientY) - box.top,
    bits: Array.from({ length: props.count }, (_, i) => {
      const angle = ((i + Math.random() * 0.6) / props.count) * 2 * Math.PI
      const far = props.reach * (0.6 + Math.random() * 0.4)
      return {
        '--dx': `${Math.cos(angle) * far}px`,
        '--dy': `${Math.sin(angle) * far}px`,
        '--turn': `${Math.random() * 360 - 180}deg`,
        '--tone': `var(--color-${TONES[i % TONES.length]})`,
      }
    }),
  })
  const timer = setTimeout(() => {
    timers.delete(timer)
    bursts.value = bursts.value.filter((b) => b.id !== burst)
  }, LIFE)
  timers.add(timer)
}
onBeforeUnmount(() => timers.forEach(clearTimeout))
</script>

<template>
  <div ref="root" class="spark" @click="onClick">
    <slot />
    <span
      v-for="burst in bursts"
      :key="burst.id"
      class="burst"
      :style="{ left: `${burst.x}px`, top: `${burst.y}px` }"
      aria-hidden="true"
    >
      <i v-for="(bit, i) in burst.bits" :key="i" :style="bit" />
    </span>
  </div>
</template>

<style scoped>
.spark {
  position: relative;
}
.burst {
  position: absolute;
  z-index: 1;
  pointer-events: none;
}
i {
  position: absolute;
  width: 12px;
  height: 6px;
  margin: -3px 0 0 -6px;
  border-radius: 2px;
  background: var(--tone);
  animation: spark 600ms var(--ease-out) forwards;
}
/* Partir vite, ralentir, retomber un peu : le poids d'un éclat */
@keyframes spark {
  0% {
    transform: none;
  }
  70% {
    opacity: 1;
    transform: translate(var(--dx), var(--dy)) rotate(var(--turn));
  }
  100% {
    opacity: 0;
    transform: translate(var(--dx), calc(var(--dy) + 14px)) rotate(var(--turn)) scale(0.6);
  }
}
</style>
