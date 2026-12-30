<script setup lang="ts">
import { onMounted, ref, useId, watch } from 'vue'
import BaseIcon from './BaseIcon.vue'

/* Fenêtre modale : un vrai <dialog>. Le navigateur garde le focus dedans, ferme à Échap et rend le focus. */
withDefaults(
  defineProps<{
    title: string
    /** Nom accessible de la croix */
    closeLabel?: string
  }>(),
  { closeLabel: 'Fermer' },
)
const open = defineModel<boolean>({ required: true })
const dialog = ref<HTMLDialogElement>()
const id = useId()

function sync() {
  if (open.value && !dialog.value?.open) dialog.value?.showModal()
  else if (!open.value) dialog.value?.close()
}
onMounted(sync)
watch(open, sync, { flush: 'post' })

// « close » arrive en différé : la fenêtre a pu être rouverte entre-temps
function onClose() {
  if (!dialog.value?.open) open.value = false
}

// Clic commencé et fini sur le voile : sélectionner du texte, dans un sens ou dans l'autre, ne ferme pas
let pressed: EventTarget | null = null
let released: EventTarget | null = null
function onDown(event: PointerEvent) {
  pressed = event.target
}
function onUp(event: PointerEvent) {
  released = event.target
}
function onClick() {
  if (pressed === dialog.value && released === dialog.value) open.value = false
}
</script>

<template>
  <dialog
    ref="dialog"
    class="modal"
    :aria-labelledby="id"
    @close="onClose"
    @pointerdown="onDown"
    @pointerup="onUp"
    @click.self="onClick"
  >
    <div class="panel">
      <header>
        <h2 :id="id" class="display">{{ title }}</h2>
        <button type="button" :aria-label="closeLabel" @click="open = false">
          <BaseIcon name="x" size="md" />
        </button>
      </header>
      <slot />
      <footer v-if="$slots.actions"><slot name="actions" /></footer>
    </div>
  </dialog>
</template>

<style scoped>
.modal {
  width: min(var(--dialog-width), 100% - 2 * var(--gutter));
  max-height: calc(100dvh - 2 * var(--space-5));
  padding: 0;
  border: var(--border-strong) solid var(--color-text);
  border-radius: var(--radius-lg);
  background: var(--color-bg);
  color: var(--color-text);
  opacity: 0;
  translate: 0 var(--reveal-distance);
  /* allow-discrete : la fenêtre reste affichée le temps de sortir */
  transition:
    opacity var(--duration-fast) var(--ease-out),
    translate var(--duration-fast) var(--ease-out),
    overlay var(--duration-fast) allow-discrete,
    display var(--duration-fast) allow-discrete;
}
.modal::backdrop {
  background: var(--backdrop);
  opacity: 0;
  transition:
    opacity var(--duration-fast) var(--ease-out),
    overlay var(--duration-fast) allow-discrete,
    display var(--duration-fast) allow-discrete;
}
.modal[open],
.modal[open]::backdrop {
  opacity: 1;
  translate: 0 0;
}
@starting-style {
  .modal[open],
  .modal[open]::backdrop {
    opacity: 0;
  }
  .modal[open] {
    translate: 0 var(--reveal-distance);
  }
}
/* La page ne défile pas derrière */
:global(html:has(.modal[open])) {
  overflow: hidden;
}
.panel {
  display: grid;
  gap: var(--space-5);
  padding: var(--space-5);
}
header {
  display: flex;
  align-items: start;
  justify-content: space-between;
  gap: var(--space-4);
}
h2 {
  align-self: center;
  min-width: 0;
  overflow-wrap: anywhere;
  font-size: var(--text-h3);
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
  transition: background-color var(--duration-fast) var(--ease-out);
}
button:hover {
  background: var(--color-text);
  color: var(--color-bg);
}
footer {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}
</style>
