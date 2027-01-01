<script setup lang="ts">
import BaseIcon from './BaseIcon.vue'
import type { IconName } from './icons'

/* Un message qui reste dans la page, à côté de ce qu'il concerne. */
withDefaults(
  defineProps<{
    title: string
    tone?: 'info' | 'success' | 'error'
    /** Nom du bouton de fermeture ; sans lui, pas de bouton */
    closeLabel?: string
  }>(),
  { tone: 'info', closeLabel: undefined },
)
defineEmits<{ close: [] }>()
const ICON: Record<string, IconName> = { info: 'info', success: 'check', error: 'alert' }
</script>

<template>
  <div :class="['alert', tone]">
    <BaseIcon :name="ICON[tone]!" size="md" />
    <div class="text">
      <p class="title">{{ title }}</p>
      <slot />
    </div>
    <button v-if="closeLabel" type="button" :aria-label="closeLabel" @click="$emit('close')">
      <BaseIcon name="x" />
    </button>
  </div>
</template>

<style scoped>
.alert {
  --tone: var(--color-text);
  display: flex;
  gap: var(--space-4);
  align-items: flex-start;
  padding: var(--space-4) var(--space-5);
  border: var(--border-strong) solid var(--tone);
  border-left-width: var(--space-2);
  border-radius: var(--radius-sm);
  background: color-mix(in srgb, var(--tone) var(--tag-tint), transparent);
  line-height: var(--leading-snug);
}
.success {
  --tone: var(--color-highlight);
}
.error {
  --tone: var(--color-detail);
}
.alert > .icon {
  color: var(--tone);
}
.text {
  display: grid;
  flex: 1;
  gap: var(--space-2);
  min-width: 0;
}
.title {
  margin: 0;
  font-weight: var(--weight-bold);
}
button {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--target-min);
  height: var(--target-min);
  /* La cible déborde dans la marge : le message garde sa hauteur */
  margin: calc(-1 * var(--space-3)) calc(-1 * var(--space-3)) calc(-1 * var(--space-3)) 0;
  padding: 0;
  border: 0;
  border-radius: var(--radius-sm);
  background: none;
  color: inherit;
  cursor: pointer;
}
</style>
