import { onBeforeUnmount, ref } from 'vue'
import { seconds } from './motion'

/** Copie dans le presse-papiers ; l'état revient au repos après --feedback-hold, sauf un échec, qui reste lisible */
export function useCopy() {
  const status = ref<'idle' | 'copied' | 'failed'>('idle')
  let timer: ReturnType<typeof setTimeout> | undefined
  async function copy(text: string) {
    clearTimeout(timer)
    try {
      await navigator.clipboard.writeText(text)
      status.value = 'copied'
      timer = setTimeout(() => (status.value = 'idle'), seconds('--feedback-hold') * 1000)
    } catch {
      status.value = 'failed'
    }
  }
  onBeforeUnmount(() => clearTimeout(timer))
  return { status, copy }
}
