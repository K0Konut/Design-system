import { onBeforeUnmount, onMounted, type Ref } from 'vue'

/** Prévient quand `target` arrive à l'écran ou le quitte : pour démarrer un effet, ou mettre une boucle en pause */
export function useOnScreen(
  target: Ref<HTMLElement | undefined>,
  onChange: (visible: boolean) => void,
) {
  let observer: IntersectionObserver | undefined
  onMounted(() => {
    if (!target.value) return
    // Sans l'API, l'effet joue : il ne doit jamais rester en attente
    if (!('IntersectionObserver' in window)) return onChange(true)
    observer = new IntersectionObserver((entries) => onChange(!!entries.at(-1)?.isIntersecting))
    observer.observe(target.value)
  })
  onBeforeUnmount(() => observer?.disconnect())
}
