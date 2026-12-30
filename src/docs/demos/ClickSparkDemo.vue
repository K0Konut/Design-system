<script setup lang="ts">
import ClickSpark from '../../components/animations/ClickSpark.vue'
import BaseButton from '../../components/ui/BaseButton.vue'
import type { Lang } from '../fiche'

defineProps<{ count?: number; reach?: number; lang: Lang }>()
</script>

<template>
  <ClickSpark :count="count" :reach="reach">
    <BaseButton variant="primary">{{ lang === 'fr' ? 'Casser une brique' : 'Break a brick' }}</BaseButton>
  </ClickSpark>
</template>
