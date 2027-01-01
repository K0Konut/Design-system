<script setup lang="ts" generic="T">
import { computed, ref } from 'vue'
import BaseButton from '../ui/BaseButton.vue'

/* Une pile de cartes : celle du dessus passe dessous, la suivante apparaît. */
const props = withDefaults(
  defineProps<{
    items: T[]
    nextLabel?: string
  }>(),
  { nextLabel: 'Suivante' },
)
defineSlots<{ default(props: { item: T; index: number }): unknown }>()

/** Cartes visibles derrière celle du dessus */
const BEHIND = 2
const top = ref(0)
/** La carte qui vient de partir : elle s'écarte avant de passer dessous */
const leaving = ref<number>()
const count = computed(() => props.items.length)
const current = computed(() => (count.value ? top.value % count.value : 0))
const depth = (index: number) => (index - current.value + count.value) % count.value

function next() {
  leaving.value = current.value
  top.value = current.value + 1
}
</script>

<template>
  <div class="stack">
    <ol>
      <li
        v-for="(item, index) in items"
        :key="index"
        :class="{ leaving: index === leaving && count > 1, hidden: depth(index) > BEHIND }"
        :style="{ '--depth': Math.min(depth(index), BEHIND + 1), zIndex: count - depth(index) }"
        :inert="depth(index) > 0"
        @animationend.self="leaving = undefined"
      >
        <slot :item="item" :index="index" />
      </li>
    </ol>
    <div class="actions">
      <BaseButton compact @click="next">{{ nextLabel }}</BaseButton>
      <span role="status">{{ count ? current + 1 : 0 }} / {{ count }}</span>
    </div>
  </div>
</template>

<style scoped>
.stack {
  display: grid;
  gap: var(--space-6);
}
ol {
  display: grid;
  /* Les rangs des cartes ne comptent qu'entre elles, pas avec un en-tête ou un menu */
  isolation: isolate;
  margin: 0;
  padding: 0;
  list-style: none;
}
/* Chaque carte a la taille de la plus grande ; plus elle est profonde, plus elle dépasse et penche */
li {
  display: grid;
  grid-area: 1 / 1;
  min-width: 0;
  transform: translateY(calc(var(--depth) * 10px)) rotate(calc(var(--depth) * 2deg))
    scale(calc(1 - var(--depth) * 0.03));
  transition:
    transform var(--duration-base) var(--ease-out),
    opacity var(--duration-fast) var(--ease-out);
}
.hidden {
  opacity: 0;
}
.leaving {
  animation: leave var(--duration-base) var(--ease-out);
}
/* Elle part sur le côté, devant les autres, et disparaît avant de se ranger */
@keyframes leave {
  0% {
    z-index: 99;
    opacity: 1;
    transform: none;
  }
  60%,
  100% {
    z-index: 99;
    opacity: 0;
    transform: translateX(-60%) rotate(-12deg);
  }
}
.actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-4);
}
[role='status'] {
  font-variant-numeric: tabular-nums;
}
/* Des cartes droites, qui se remplacent en fondu */
@media (prefers-reduced-motion: reduce) {
  li {
    transform: none;
    transition: opacity var(--duration-reduced) var(--ease-out);
  }
  li[inert] {
    opacity: 0;
  }
  .leaving {
    animation: none;
  }
}
</style>
