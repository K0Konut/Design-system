<script setup lang="ts">
import CycleSteps from '../../components/ui/CycleSteps.vue'
import type { Lang } from '../fiche'

// Les réglages ne remplissent que le slot par défaut : la démo remplit le slot center
defineProps<{ steps: { title: string; text: string }[]; center?: string; lang: Lang }>()
</script>

<template>
  <CycleSteps :steps="steps">
    <template v-if="center" #center>{{ center }}</template>
  </CycleSteps>
</template>
