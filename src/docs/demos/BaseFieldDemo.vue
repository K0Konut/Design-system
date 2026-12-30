<script setup lang="ts">
import BaseField from '../../components/formulaires/BaseField.vue'
import type { FieldProps } from '../../components/formulaires/field'

// Un contrôle natif sans brique à lui : le choix d'une date
defineProps<FieldProps>()
</script>

<template>
  <BaseField v-slot="field" v-bind="{ label, hint, error }">
    <input v-bind="field" class="control" type="date" />
  </BaseField>
</template>
