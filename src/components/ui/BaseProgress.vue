<script setup lang="ts">
import { computed } from 'vue'

/* Un travail qui avance : des briques se remplissent. Pour une attente sans mesure, BaseSpinner. */
const props = withDefaults(
  defineProps<{
    value: number
    label: string
    max?: number
    /** Nombre de briques */
    bricks?: number
  }>(),
  { max: 100, bricks: 20 },
)
const share = computed(() =>
  props.max > 0 ? Math.min(1, Math.max(0, props.value / props.max)) : 0,
)
const percent = computed(() => Math.round(share.value * 100))
</script>

<template>
  <div class="progress">
    <!-- La barre porte déjà le nom et la valeur -->
    <p aria-hidden="true">
      <span>{{ label }}</span><b>{{ percent }} %</b>
    </p>
    <div
      class="track"
      role="progressbar"
      :aria-label="label"
      :aria-valuenow="percent"
      aria-valuemin="0"
      aria-valuemax="100"
      :style="{ '--share': share, '--bricks': bricks }"
    />
  </div>
</template>

<style scoped>
.progress {
  display: grid;
  gap: var(--space-2);
}
p {
  display: flex;
  justify-content: space-between;
  gap: var(--space-4);
  margin: 0;
  line-height: var(--leading-snug);
}
b {
  font-variant-numeric: tabular-nums;
}
.track {
  --brick: calc((100% + 4px) / var(--bricks));
  position: relative;
  height: var(--space-4);
  overflow: hidden;
  /* Le joint entre deux briques */
  mask: repeating-linear-gradient(
    to right,
    #000 0 calc(var(--brick) - 4px),
    transparent 0 var(--brick)
  );
  background: color-mix(in srgb, var(--color-text) 25%, transparent);
  border-radius: 4px;
}
.track::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--color-action);
  transform: scaleX(var(--share));
  transform-origin: left;
  transition: transform var(--duration-move) var(--ease-out);
}
@media (forced-colors: active) {
  .track {
    border: var(--border-thin) solid;
    mask: none;
  }
  .track::after {
    forced-color-adjust: none;
    background: Highlight;
  }
}
</style>
