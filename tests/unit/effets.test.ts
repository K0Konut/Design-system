// @vitest-environment happy-dom
import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import ClickSpark from '../../src/components/animations/ClickSpark.vue'
import CountUp from '../../src/components/textes/CountUp.vue'
import ScrambleText from '../../src/components/textes/ScrambleText.vue'
import TypeText from '../../src/components/textes/TypeText.vue'

let reduced = false
beforeEach(() => {
  vi.useFakeTimers()
  vi.stubGlobal('matchMedia', () => ({ matches: reduced }))
  // Sans IntersectionObserver, les effets jouent dès le montage
  // @ts-expect-error : retiré exprès
  delete window.IntersectionObserver
})
afterEach(() => {
  reduced = false
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

it('TypeText tape chaque phrase et s’arrête sur la dernière', async () => {
  const w = mount(TypeText, { props: { phrases: ['Un', 'Deux'], speed: 10, hold: 100 } })
  const typed = () => w.get('.typed').text()
  expect(w.get('.sr-only').text()).toBe('Un, Deux')
  await vi.advanceTimersByTimeAsync(0)
  expect(typed()).toBe('U')
  await vi.advanceTimersByTimeAsync(25)
  expect(typed()).toBe('Un')
  await vi.advanceTimersByTimeAsync(10_000)
  expect(typed()).toBe('Deux')
  expect(w.find('.caret.typing').exists()).toBe(false)
  expect(vi.getTimerCount()).toBe(0)
})

it('ScrambleText finit sur le vrai texte, sans minuteur oublié', async () => {
  const w = mount(ScrambleText, { props: { text: 'Mur', duration: 300 } })
  await vi.advanceTimersByTimeAsync(0)
  expect(w.findAll('.hidden').length).toBeGreaterThan(0)
  await vi.advanceTimersByTimeAsync(400)
  expect(w.findAll('.hidden')).toHaveLength(0)
  expect(vi.getTimerCount()).toBe(0)
})

it('CountUp arrive à la valeur exacte et donne toujours la valeur finale à lire', async () => {
  const w = mount(CountUp, { props: { value: 1234.5, decimals: 1, locale: 'en', duration: 200 } })
  await vi.advanceTimersByTimeAsync(0)
  expect(w.get('.final').text()).toBe('1,234.5')
  expect(w.get('.now').text()).not.toBe('1,234.5')
  await vi.advanceTimersByTimeAsync(400)
  expect(w.get('.now').text()).toBe('1,234.5')
  expect(w.find('.begun').exists()).toBe(false)
})

it('en animations réduites, montre l’état final et ne lance rien', async () => {
  reduced = true
  const type = mount(TypeText, { props: { phrases: ['Un', 'Deux'] } })
  const count = mount(CountUp, { props: { value: 42 } })
  const scramble = mount(ScrambleText, { props: { text: 'Mur' } })
  const spark = mount(ClickSpark, { slots: { default: '<button>Ok</button>' } })
  await spark.get('button').trigger('click')
  await vi.advanceTimersByTimeAsync(0)
  expect(type.get('.typed').text()).toBe('Deux')
  expect(count.get('.now').text()).toBe('42')
  expect(scramble.findAll('.hidden')).toHaveLength(0)
  expect(spark.find('.burst').exists()).toBe(false)
  expect(vi.getTimerCount()).toBe(0)
})

it('ClickSpark lance ses éclats puis les retire', async () => {
  const w = mount(ClickSpark, { props: { count: 5 }, slots: { default: '<button>Ok</button>' } })
  await w.get('button').trigger('click')
  expect(w.findAll('.burst i')).toHaveLength(5)
  await vi.advanceTimersByTimeAsync(1000)
  expect(w.find('.burst').exists()).toBe(false)
})
