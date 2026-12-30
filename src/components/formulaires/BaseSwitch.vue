<script setup lang="ts">
/* Interrupteur : une vraie case à cocher, lue « interrupteur » ; le slot porte son nom. */
defineOptions({ inheritAttrs: false })
defineProps<{ disabled?: boolean }>()
const on = defineModel<boolean>({ required: true })
</script>

<template>
  <label :class="['switch', $attrs.class, { disabled }]">
    <input
      v-model="on"
      v-bind="{ ...$attrs, class: undefined }"
      type="checkbox"
      role="switch"
      :disabled="disabled"
    />
    <span><slot /></span>
  </label>
</template>

<style scoped>
.switch {
  --knob: 18px;
  --gap: 3px;
  --travel: 16px;
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  min-height: var(--target-min);
  line-height: var(--leading-snug);
  cursor: pointer;
}
.disabled {
  opacity: var(--disabled-opacity);
  cursor: not-allowed;
}
input {
  appearance: none;
  flex: none;
  width: calc(var(--knob) + var(--travel) + 2 * var(--gap));
  height: calc(var(--knob) + 2 * var(--gap));
  margin: 0;
  padding: var(--gap);
  border-radius: var(--radius-pill);
  /* text-subtle : la forme de l'interrupteur se voit à 3:1 sur chaque fond */
  background: var(--color-text-subtle);
  cursor: inherit;
  transition: background-color var(--duration-fast) var(--ease-out);
}
input::after {
  content: '';
  display: block;
  width: var(--knob);
  height: var(--knob);
  border-radius: var(--radius-pill);
  background: var(--color-bg);
  transition: transform var(--duration-move) var(--ease-out);
}
input:checked {
  background: var(--color-action);
}
input:checked::after {
  background: var(--color-on-action);
  transform: translateX(var(--travel));
}
/* Contrastes forcés (Windows) : les fonds disparaissent, la case du système revient */
@media (forced-colors: active) {
  input {
    appearance: auto;
  }
  input::after {
    content: none;
  }
}
</style>
