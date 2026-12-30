<script setup lang="ts">
import { ref } from 'vue'
import BaseButton from '../../components/ui/BaseButton.vue'
import BaseModal from '../../components/ui/BaseModal.vue'
import type { Lang } from '../fiche'
import { MODAL } from '../samples'

defineProps<{ title: string; closeLabel?: string; lang: Lang }>()
const open = ref(false)
</script>

<template>
  <BaseButton variant="primary" @click="open = true">{{ MODAL[lang].open }}</BaseButton>
  <BaseModal v-model="open" :title="title" :close-label="closeLabel">
    <p>{{ MODAL[lang].text }}</p>
    <template #actions>
      <BaseButton variant="primary" @click="open = false">{{ MODAL[lang].confirm }}</BaseButton>
      <BaseButton @click="open = false">{{ MODAL[lang].cancel }}</BaseButton>
    </template>
  </BaseModal>
</template>

<style scoped>
p {
  margin: 0;
}
</style>
