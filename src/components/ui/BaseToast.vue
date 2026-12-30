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
// Survol et focus comptent chacun : le compte à rebours ne repart que si les deux ont cessé
const held = { hover: false, focus: false }
function hold(by: keyof typeof held, on: boolean) {
  held[by] = on
  start()
}
const stop = () => clearTimeout(timer)
function start() {
  stop()
  // Fermée sous la souris ou le focus : aucun événement ne dira qu'ils sont partis
  if (!message.value) held.hover = held.focus = false
  if (message.value && props.duration && !held.hover && !held.focus)
    timer = setTimeout(close, props.duration)
}
function close() {
  message.value = ''
}
onMounted(start)
watch([message, () => props.duration], start)
onBeforeUnmount(stop)
</script>

<template>
  <!-- La zone existe avant le message : c'est ce qui le fait annoncer -->
  <div class="zone" role="status">
    <Transition name="toast" mode="out-in">
      <div
        v-if="message"
        class="toast"
        @mouseenter="hold('hover', true)"
        @mouseleave="hold('hover', false)"
        @focusin="hold('focus', true)"
        @focusout="hold('focus', false)"
      >
        <div class="body">
          <p>{{ message }}</p>
          <slot />
          <button type="button" :aria-label="closeLabel" @click="close">
            <BaseIcon name="x" />
          </button>
        </div>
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
  --paper: var(--color-text);
  --ink: var(--color-bg);
  max-width: min(var(--dialog-width), 100%);
  border-radius: var(--radius-lg);
  background: var(--paper);
  pointer-events: auto;
}
/* Couleurs inversées, rôles compris : un bouton ou un lien posé dans le slot reste lisible */
.body {
  --color-bg: var(--paper);
  --color-text: var(--ink);
  --color-text-muted: var(--ink);
  --color-text-subtle: var(--ink);
  --color-action: var(--ink);
  --color-on-action: var(--paper);
  --color-highlight: var(--ink);
  --color-detail: var(--ink);
  --color-focus: var(--ink);
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-2) var(--space-2) var(--space-2) var(--space-5);
  color: var(--color-text);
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
