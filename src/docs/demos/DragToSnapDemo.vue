<script setup lang="ts">
import { computed, ref } from 'vue'
import DragToSnap from '../../components/animations/DragToSnap.vue'
import type { Lang } from '../fiche'

// Une cible et un élément à y glisser ; la phrase suit les événements near et snap
const props = defineProps<{ reach?: number; lang: Lang }>()
const target = ref<HTMLElement>()
const near = ref(false)
const snapped = ref(false)

const TEXT = {
  fr: ['Glisse la brique dans son trou.', 'À portée : lâche-la.', 'Logée.', 'Glisser vers la cible'],
  en: ['Drag the brick into its slot.', 'Within reach: let go.', 'Snapped in.', 'Drag to the target'],
}
const state = computed(() => TEXT[props.lang][snapped.value ? 2 : near.value ? 1 : 0])
</script>

<template>
  <div class="demo">
    <div ref="target" :class="['target', { near, snapped }]" />
    <DragToSnap
      v-slot="{ placed }"
      :target="target"
      :reach="reach"
      :label="TEXT[lang][3]!"
      @near="near = $event"
      @snap="snapped = true"
    >
      <span :class="['chip', { placed }]" />
    </DragToSnap>
    <p aria-live="polite">{{ state }}</p>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  justify-items: center;
  gap: var(--space-7);
}
.target,
.chip {
  display: block;
  width: var(--space-9);
  height: var(--space-8);
  border-radius: var(--radius-md);
}
.target {
  border: var(--border-strong) dashed var(--color-text);
}
.target.near {
  border-style: solid;
}
.chip {
  background: var(--color-text);
  transition: background-color var(--duration-fast) var(--ease-out);
}
.chip.placed {
  background: var(--color-action);
}
p {
  margin: 0;
  font-weight: var(--weight-bold);
}
</style>
