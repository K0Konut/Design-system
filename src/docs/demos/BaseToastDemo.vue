<script setup lang="ts">
import { ref } from 'vue'
import BaseButton from '../../components/ui/BaseButton.vue'
import BaseToast from '../../components/ui/BaseToast.vue'
import type { Lang } from '../fiche'

defineProps<{ message: string; duration?: number; closeLabel?: string; lang: Lang }>()
const shown = ref('')
</script>

<template>
  <BaseButton variant="primary" @click="shown = message">{{
    lang === 'fr' ? 'Enregistrer' : 'Save'
  }}</BaseButton>
  <BaseToast v-model="shown" :duration="duration" :close-label="closeLabel" />
</template>
