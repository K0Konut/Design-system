<script setup lang="ts">
import { onBeforeUnmount, onMounted, watch } from 'vue'
import BaseIcon from './BaseIcon.vue'

/* Notification : le message s'affiche tant que v-model n'est pas vide. Le compte à rebours s'arrête au survol
   et au focus, pour laisser le temps de lire ou d'agir. */
const props = withDefaults(
  defineProps<{
    /** Durée d'affichage en ms ; 0 : jusqu'à la fermeture */
    duration?: number
    /** Nom accessible de la croix */
    closeLabel?: string
  }>(),
  { duration: 6000, closeLabel: 'Fermer' },
)
const message = defineModel<string>({ required: true })

let timer: ReturnType<typeof setTimeout> | undefined
const pause = () => clearTimeout(timer)
function start() {
  pause()
  if (message.value && props.duration) timer = setTimeout(close, props.duration)
}
function close() {
  message.value = ''
}
onMounted(start)
watch([message, () => props.duration], start)
onBeforeUnmount(pause)
</script>

<template>
  <!-- La zone existe avant le message : c'est ce qui le fait annoncer -->
  <div class="zone" role="status">
    <Transition name="toast">
      <div
        v-if="message"
        class="toast"
        @mouseenter="pause"
        @mouseleave="start"
        @focusin="pause"
        @focusout="start"
      >
        <p>{{ message }}</p>
        <slot />
        <button type="button" :aria-label="closeLabel" @click="close">
          <BaseIcon name="x" />
        </button>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.zone {
  position: fixed;
  z-index: 10;
  inset: auto var(--gutter) var(--space-5);
  display: grid;
  justify-items: center;
  pointer-events: none;
}
.toast {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  max-width: min(var(--dialog-width), 100%);
  padding: var(--space-2) var(--space-2) var(--space-2) var(--space-5);
  border-radius: var(--radius-lg);
  background: var(--color-text);
  color: var(--color-bg);
  pointer-events: auto;
}
p {
  min-width: 0;
  margin: 0;
  overflow-wrap: anywhere;
  font-size: var(--text-ui);
  font-weight: var(--weight-bold);
  line-height: var(--leading-snug);
}
button {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--target-min);
  height: var(--target-min);
  padding: 0;
  border: 0;
  border-radius: var(--radius-pill);
  background: none;
  color: inherit;
  cursor: pointer;
}
/* Le focus se pose sur la notification, aux couleurs inversées */
.toast :deep(:focus-visible) {
  outline-color: currentColor;
}
.toast-enter-active,
.toast-leave-active {
  transition:
    opacity var(--duration-fast) var(--ease-out),
    translate var(--duration-fast) var(--ease-out);
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  translate: 0 var(--reveal-distance);
}
</style>
