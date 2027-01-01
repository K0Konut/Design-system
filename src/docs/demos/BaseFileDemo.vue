<script setup lang="ts">
import { ref } from 'vue'
import BaseFile from '../../components/formulaires/BaseFile.vue'
import type { Lang } from '../fiche'

defineProps<{
  label: string
  text?: string
  hint?: string
  error?: string
  multiple?: boolean
  disabled?: boolean
  lang: Lang
}>()
const files = ref<File[]>([])
</script>

<template>
  <BaseFile
    v-model="files"
    v-bind="{ label, text, hint, error, multiple, disabled }"
    accept="image/*,.pdf"
  />
</template>
