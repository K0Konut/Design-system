<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, useId } from 'vue'
import BaseButton from './BaseButton.vue'
import BaseIcon from './BaseIcon.vue'
import type { IconName } from './icons'

/* Un bouton qui ouvre une liste d'actions. Modèle « menu button » de l'ARIA : flèches, Origine, Fin, première
   lettre, Échap. La liste s'ouvre dessous, ou dessus si la place manque. */
const props = defineProps<{
  label: string
  items: { id: string; label: string; icon?: IconName; disabled?: boolean }[]
}>()
const emit = defineEmits<{ select: [id: string] }>()

const id = useId()
const root = ref<HTMLElement>()
const list = ref<HTMLElement>()
const open = ref(false)
const above = ref(false)
const end = ref(false)

const choices = () => [
  ...(list.value?.querySelectorAll<HTMLElement>('[role=menuitem]:not(:disabled)') ?? []),
]
// Aucune action possible : la liste elle-même, pour qu'Échap et Tab y répondent
const focusAt = (index: number) => (choices().at(index) ?? list.value)?.focus()

async function show(focus = 0) {
  open.value = true
  above.value = end.value = false
  document.addEventListener('pointerdown', onOutside)
  await nextTick()
  if (!root.value || !list.value) return
  const box = list.value.getBoundingClientRect()
  const button = root.value.getBoundingClientRect()
  const { clientWidth, clientHeight } = document.documentElement
  above.value = box.bottom > clientHeight && button.top > box.height
  end.value = box.right > clientWidth
  await nextTick()
  focusAt(focus)
}
function hide(giveFocusBack = true) {
  open.value = false
  document.removeEventListener('pointerdown', onOutside)
  if (giveFocusBack) root.value?.querySelector('button')?.focus()
}
function onOutside(event: Event) {
  if (!root.value?.contains(event.target as Node)) hide(false)
}
function choose(item: string) {
  hide()
  emit('select', item)
}
function onKey(event: KeyboardEvent) {
  if (!open.value) {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    event.preventDefault()
    return show(event.key === 'ArrowUp' ? -1 : 0)
  }
  const all = choices()
  const at = all.indexOf(document.activeElement as HTMLElement)
  if (event.key === 'ArrowDown') focusAt((at + 1) % all.length)
  else if (event.key === 'ArrowUp') focusAt(at < 0 ? -1 : at - 1)
  else if (event.key === 'Home') focusAt(0)
  else if (event.key === 'End') focusAt(-1)
  else if (event.key === 'Escape') hide()
  // Tab suit son cours, depuis le bouton
  else if (event.key === 'Tab') return hide()
  else if (/^\S$/.test(event.key) && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const after = [...all.slice(at + 1), ...all.slice(0, at + 1)]
    const letter = event.key.toLowerCase()
    after.find((el) => el.textContent!.trim().toLowerCase().startsWith(letter))?.focus()
  } else return
  event.preventDefault()
}
onBeforeUnmount(() => document.removeEventListener('pointerdown', onOutside))
</script>

<template>
  <div ref="root" class="menu" @keydown="onKey">
    <BaseButton
      :id="`${id}-button`"
      aria-haspopup="menu"
      :aria-expanded="open"
      :aria-controls="open ? id : undefined"
      @click="open ? hide() : show()"
      >{{ label }}<BaseIcon name="chevron-down" :class="{ turned: open }"
    /></BaseButton>
    <div
      v-if="open"
      :id="id"
      ref="list"
      :class="['list', { above, end }]"
      role="menu"
      tabindex="-1"
      :aria-labelledby="`${id}-button`"
    >
      <button
        v-for="item in props.items"
        :key="item.id"
        type="button"
        role="menuitem"
        tabindex="-1"
        :disabled="item.disabled"
        @click="choose(item.id)"
        @pointerenter="($event.currentTarget as HTMLElement).focus({ preventScroll: true })"
      >
        <BaseIcon v-if="item.icon" :name="item.icon" />{{ item.label }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.menu {
  position: relative;
  display: inline-block;
}
.icon {
  transition: rotate var(--duration-move) var(--ease-out);
}
.turned {
  rotate: 180deg;
}
.list {
  position: absolute;
  z-index: 1;
  top: calc(100% + var(--space-2));
  left: 0;
  display: grid;
  width: max-content;
  min-width: 100%;
  max-width: min(20rem, 100vw - 2 * var(--space-4));
  padding: var(--space-2);
  border: var(--border-strong) solid var(--color-text);
  border-radius: var(--radius-md);
  background: var(--color-bg);
  outline: none;
  animation: menu-in var(--duration-fast) var(--ease-out);
}
.above {
  top: auto;
  bottom: calc(100% + var(--space-2));
}
.end {
  right: 0;
  left: auto;
}
@keyframes menu-in {
  from {
    opacity: 0;
  }
}
[role='menuitem'] {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  min-height: var(--target-min);
  padding: var(--space-2) var(--space-3);
  border: 0;
  border-radius: var(--radius-sm);
  background: none;
  color: var(--color-text);
  font: var(--weight-medium) var(--text-ui) / var(--leading-snug) var(--font-body);
  text-align: left;
  cursor: pointer;
}
[role='menuitem']:focus {
  background: var(--color-action);
  color: var(--color-on-action);
  outline: none;
}
/* Contrastes forcés de Windows : le fond disparaît, le contour prend le relais */
@media (forced-colors: active) {
  [role='menuitem']:focus {
    outline: var(--focus-width) solid;
  }
}
[role='menuitem']:disabled {
  opacity: var(--disabled-opacity);
  cursor: not-allowed;
}
</style>
