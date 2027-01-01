// @vitest-environment happy-dom
import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import CardStack from '../../src/components/animations/CardStack.vue'
import FlipCard from '../../src/components/animations/FlipCard.vue'
import BaseNumber from '../../src/components/formulaires/BaseNumber.vue'
import WaveText from '../../src/components/textes/WaveText.vue'
import WordRotate from '../../src/components/textes/WordRotate.vue'
import BaseAvatar from '../../src/components/ui/BaseAvatar.vue'
import BaseBreadcrumb from '../../src/components/ui/BaseBreadcrumb.vue'
import BaseMenu from '../../src/components/ui/BaseMenu.vue'
import BasePagination from '../../src/components/ui/BasePagination.vue'

let reduced = false
beforeEach(() => {
  vi.stubGlobal('matchMedia', () => ({ matches: reduced }))
  // Sans IntersectionObserver, les effets jouent dès le montage
  // @ts-expect-error : retiré exprès
  delete window.IntersectionObserver
})
afterEach(() => {
  reduced = false
  vi.useRealTimers()
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

it('BaseNumber reste dans ses bornes, sans erreur de décimales', async () => {
  const w = mount(BaseNumber, {
    props: { label: 'Dose', modelValue: 0.2, min: 0, max: 0.3, step: 0.1 },
  })
  const last = () => w.emitted('update:modelValue')?.at(-1)?.[0]
  const [less, more] = w.findAll('button')
  await more!.trigger('click')
  expect(last()).toBe(0.3)
  expect(more!.attributes('disabled')).toBeDefined()
  await w.get('input').setValue('-4')
  await w.get('input').trigger('change')
  expect(last()).toBe(0)
  expect(less!.attributes('disabled')).toBeDefined()
  // Champ vidé : la valeur d'avant revient
  const input = w.get('input').element as HTMLInputElement
  input.value = ''
  await w.get('input').trigger('change')
  expect(input.value).toBe('0')
})

it('BasePagination abrège, sauf quand une seule page manquerait', () => {
  const shown = (modelValue: number, total: number) =>
    mount(BasePagination, { props: { modelValue, total } })
      .findAll('li')
      .map((li) => li.text())
      .join(' ')
  expect(shown(1, 1)).toBe('1')
  expect(shown(3, 5)).toBe('1 2 3 4 5')
  expect(shown(4, 7)).toBe('1 2 3 4 5 6 7')
  expect(shown(6, 12)).toBe('1 … 5 6 7 … 12')
  expect(shown(12, 12)).toBe('1 … 11 12')
})

it('BaseMenu se parcourt au clavier, saute les actions désactivées et rend le focus', async () => {
  const w = mount(BaseMenu, {
    attachTo: document.body,
    props: {
      label: 'Actions',
      items: [
        { id: 'a', label: 'Renommer' },
        { id: 'b', label: 'Archiver', disabled: true },
        { id: 'c', label: 'Supprimer' },
      ],
    },
  })
  const focused = () => document.activeElement?.textContent?.trim()
  const key = (name: string) => w.get('[role=menu]').trigger('keydown', { key: name })
  await w.get('button').trigger('keydown', { key: 'ArrowDown' })
  await vi.waitFor(() => expect(focused()).toBe('Renommer'))
  await key('ArrowDown')
  expect(focused()).toBe('Supprimer')
  await key('ArrowDown')
  expect(focused()).toBe('Renommer')
  await key('s')
  expect(focused()).toBe('Supprimer')
  await key('Escape')
  expect(w.find('[role=menu]').exists()).toBe(false)
  expect(focused()).toBe('Actions')
  await w.get('button').trigger('click')
  await w.findAll('[role=menuitem]')[2]!.trigger('click')
  expect(w.emitted('select')).toEqual([['c']])
  w.unmount()
})

it('BaseAvatar donne des initiales, et les reprend si la photo manque', async () => {
  const text = (name: string) => mount(BaseAvatar, { props: { name } }).text()
  expect(text('Ada Lovelace')).toBe('AL')
  expect(text('  Élodie ')).toBe('É')
  expect(text('Jean de la Tour')).toBe('JT')
  expect(text('')).toBe('')
  const w = mount(BaseAvatar, { props: { name: 'Ada', src: '/x.jpg' } })
  await w.get('img').trigger('error')
  expect(w.get('[role=img]').text()).toBe('A')
})

it('WordRotate s’arrête sur le dernier mot', async () => {
  vi.useFakeTimers()
  const w = mount(WordRotate, { props: { words: ['a', 'b', 'c'], hold: 100, rounds: 2 } })
  await vi.advanceTimersByTimeAsync(0)
  expect(w.get('.on').text()).toBe('a')
  await vi.advanceTimersByTimeAsync(310)
  expect(w.get('.on').text()).toBe('a')
  await vi.advanceTimersByTimeAsync(5000)
  expect(w.get('.on').text()).toBe('c')
  expect(vi.getTimerCount()).toBe(0)
  reduced = true
  const still = mount(WordRotate, { props: { words: ['a', 'b'] } })
  await vi.advanceTimersByTimeAsync(0)
  expect(still.get('.on').text()).toBe('b')
  expect(vi.getTimerCount()).toBe(0)
})

it('FlipCard et CardStack ne laissent lisible que ce qui se voit', async () => {
  const flip = mount(FlipCard, { slots: { front: 'Face', back: 'Dos' } })
  const inert = () => flip.findAll('.face').map((f) => f.attributes('inert') !== undefined)
  expect(inert()).toEqual([false, true])
  await flip.get('button').trigger('click')
  expect(inert()).toEqual([true, false])

  const stack = mount(CardStack, { props: { items: ['a', 'b', 'c'] } })
  const top = () => stack.findAll('li').findIndex((li) => li.attributes('inert') === undefined)
  for (const expected of [0, 1, 2, 0]) {
    expect(top()).toBe(expected)
    await stack.get('button').trigger('click')
  }
  expect(stack.get('[role=status]').text()).toBe('2 / 3')
})

it.each([
  ['borne plus fine que le pas', { max: 2.5, step: 1, modelValue: 2 }, 2],
  ['dernier cran avant la borne', { min: 0, max: 50, step: 7, modelValue: 49 }, 49],
  ['pas en notation scientifique', { step: 1e-7, modelValue: 0 }, 1e-7],
])('BaseNumber, %s', async (_, props, expected) => {
  const w = mount(BaseNumber, { props: { label: 'Dose', ...props } })
  await w.findAll('button')[1]!.trigger('click')
  expect(w.emitted('update:modelValue')?.at(-1)?.[0] ?? props.modelValue).toBe(expected)
})

it('BaseNumber ramène une saisie dans ses bornes, sans arrondir la borne', async () => {
  const w = mount(BaseNumber, { props: { label: 'Dose', modelValue: 1, min: 0.25, step: 0.25 } })
  await w.get('input').setValue('0')
  await w.get('input').trigger('change')
  expect(w.emitted('update:modelValue')?.at(-1)).toEqual([0.25])
})

it('BasePagination revient dans les bornes quand le total diminue', async () => {
  const w = mount(BasePagination, { props: { modelValue: 9, total: 3 } })
  expect(w.get('[aria-current]').text()).toBe('3')
  await w.findAll('button')[0]!.trigger('click')
  expect(w.emitted('update:modelValue')).toEqual([[2]])
})

it('BaseMenu se ferme avec Échap même sans action possible', async () => {
  const w = mount(BaseMenu, {
    attachTo: document.body,
    props: { label: 'Actions', items: [{ id: 'a', label: 'Renommer', disabled: true }] },
  })
  await w.get('button').trigger('click')
  await vi.waitFor(() => expect(document.activeElement).toBe(w.get('[role=menu]').element))
  await w.get('button').trigger('keydown', { key: 'Escape' })
  expect(w.find('[role=menu]').exists()).toBe(false)
  w.unmount()
})

it('BaseBreadcrumb écrit une étape sans adresse en simple texte', () => {
  const w = mount(BaseBreadcrumb, {
    props: { items: [{ label: 'Accueil', href: '/' }, { label: 'Rayon' }, { label: 'Page' }] },
  })
  expect(w.find('button').exists()).toBe(false)
  expect(w.findAll('[aria-current]').map((el) => el.text())).toEqual(['Page'])
})

it('WaveText peut repartir après un changement de texte en pleine vague', async () => {
  const w = mount(WaveText, { props: { text: 'Une longue vague' } })
  await vi.waitFor(() => expect(w.find('.waving').exists()).toBe(true))
  await w.setProps({ text: 'Mur' })
  expect(w.find('.waving').exists()).toBe(false)
  await w.trigger('pointerenter')
  expect(w.find('.waving').exists()).toBe(true)
})
