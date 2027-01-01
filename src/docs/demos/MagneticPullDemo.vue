<script setup lang="ts">
import MagneticPull from '../../components/animations/MagneticPull.vue'
import BaseButton from '../../components/ui/BaseButton.vue'
import type { Lang } from '../fiche'

defineProps<{ strength?: number; reach?: number; lang: Lang }>()
</script>

<template>
  <MagneticPull :strength="strength" :reach="reach">
    <BaseButton variant="primary">{{ lang === 'fr' ? 'Approche' : 'Come closer' }}</BaseButton>
  </MagneticPull>
</template>
