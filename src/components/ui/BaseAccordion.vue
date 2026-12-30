<script setup lang="ts" generic="T extends { title: string; text?: string }">
import { useId } from 'vue'
import BaseIcon from './BaseIcon.vue'

/* Accordéon : de vrais <details>. La recherche dans la page ouvre celui qui contient le mot (Chromium). */
defineProps<{
  items: T[]
  /** Ouvrir un bloc ferme les autres */
  single?: boolean
}>()
const name = useId()
</script>

<template>
  <div class="accordion">
    <details v-for="item in items" :key="item.title" :name="single ? name : undefined">
      <summary>
        {{ item.title }}
        <BaseIcon name="chevron-down" />
      </summary>
      <div class="content">
        <slot :item="item">{{ item.text }}</slot>
      </div>
    </details>
  </div>
</template>

<style scoped>
.accordion {
  /* Hauteur « auto » animée, là où le navigateur sait faire ; ailleurs, le bloc s'ouvre d'un coup */
  interpolate-size: allow-keywords;
  border-top: var(--border-strong) solid var(--color-text);
}
details {
  border-bottom: var(--border-strong) solid var(--color-text);
}
summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  min-height: var(--target-min);
  padding-block: var(--space-4);
  font-weight: var(--weight-bold);
  line-height: var(--leading-snug);
  list-style: none;
  cursor: pointer;
}
summary::-webkit-details-marker {
  display: none;
}
.icon {
  transition: transform var(--duration-move) var(--ease-out);
}
[open] > summary .icon {
  transform: rotate(180deg);
}
.content {
  max-width: var(--measure);
  padding-bottom: var(--space-5);
  color: var(--color-text-muted);
}
details::details-content {
  height: 0;
  overflow: clip;
  transition:
    height var(--duration-move) var(--ease-out),
    content-visibility var(--duration-move) allow-discrete;
}
details[open]::details-content {
  height: auto;
  /* Ouvert, le bloc ne coupe plus rien : l'anneau de focus d'un champ au bord resterait caché */
  overflow: visible;
  transition:
    height var(--duration-move) var(--ease-out),
    content-visibility var(--duration-move) allow-discrete,
    overflow 0s var(--duration-move) allow-discrete;
}
</style>
