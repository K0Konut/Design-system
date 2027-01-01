<script setup lang="ts">
/* Case à cocher : une vraie case, redessinée ; le slot porte son nom. */
defineOptions({ inheritAttrs: false })
defineProps<{ disabled?: boolean }>()
const checked = defineModel<boolean>({ required: true })
</script>

<template>
  <label :class="['check', $attrs.class, { disabled }]">
    <input
      v-model="checked"
      v-bind="{ ...$attrs, class: undefined }"
      type="checkbox"
      :disabled="disabled"
    />
    <span><slot /></span>
  </label>
</template>

<style scoped>
.check {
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
  display: grid;
  place-items: center;
  width: var(--space-5);
  height: var(--space-5);
  margin: 0;
  border: var(--underline) solid var(--color-text-subtle);
  border-radius: var(--radius-sm);
  cursor: inherit;
  transition: background-color var(--duration-fast) var(--ease-out);
}
/* La coche : deux côtés d'un rectangle, tourné */
input::after {
  content: '';
  width: 35%;
  height: 65%;
  margin-top: -15%;
  border: solid var(--color-on-action);
  border-width: 0 3px 3px 0;
  opacity: 0;
  transform: rotate(45deg) scale(var(--pop-scale));
  transition:
    opacity var(--duration-fast) var(--ease-out),
    transform var(--duration-move) var(--ease-out);
}
.check:not(.disabled):hover input {
  border-color: var(--color-text);
}
input:checked {
  border-color: var(--color-action);
  background: var(--color-action);
}
input:checked::after {
  opacity: 1;
  transform: rotate(45deg);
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
