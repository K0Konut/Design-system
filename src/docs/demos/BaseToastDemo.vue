<script setup lang="ts">
import { nextTick, ref } from 'vue'
import BaseButton from '../../components/ui/BaseButton.vue'
import BaseToast from '../../components/ui/BaseToast.vue'
import type { Lang } from '../fiche'

const props = defineProps<{ message: string; duration?: number; closeLabel?: string; lang: Lang }>()
const shown = ref('')
// Vidé d'abord : le même message, deux fois de suite, s'annonce deux fois
async function save() {
  shown.value = ''
  await nextTick()
  shown.value = props.message
}
</script>

<template>
  <BaseButton variant="primary" @click="save">{{
    lang === 'fr' ? 'Enregistrer' : 'Save'
  }}</BaseButton>
  <BaseToast v-model="shown" :duration="duration" :close-label="closeLabel" />
</template>
