<script setup lang="ts">
import BaseButton from '../../components/ui/BaseButton.vue'
import BaseTooltip from '../../components/ui/BaseTooltip.vue'
import type { Lang } from '../fiche'

defineProps<{ text: string; lang: Lang }>()
</script>

<template>
  <BaseTooltip v-slot="tip" :text="text">
    <BaseButton v-bind="tip">{{ lang === 'fr' ? 'Publier' : 'Publish' }}</BaseButton>
  </BaseTooltip>
</template>
