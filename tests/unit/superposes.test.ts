// @vitest-environment happy-dom
import { mount } from '@vue/test-utils'
import { afterEach, expect, it, vi } from 'vitest'
import BaseAccordion from '../../src/components/ui/BaseAccordion.vue'
import BaseModal from '../../src/components/ui/BaseModal.vue'
import BaseToast from '../../src/components/ui/BaseToast.vue'
import BaseTooltip from '../../src/components/ui/BaseTooltip.vue'

afterEach(() => vi.useRealTimers())

it('BaseModal suit v-model, et le prévient quand le navigateur la ferme', async () => {
  const w = mount(BaseModal, {
    props: { modelValue: true, title: 'Sûr ?' },
    attachTo: document.body,
  })
  const dialog = w.get('dialog').element
  expect(dialog.open).toBe(true)
  await w.setProps({ modelValue: false })
  expect(dialog.open).toBe(false)
  await w.setProps({ modelValue: true })
  dialog.close()
  expect(w.emitted('update:modelValue')!.at(-1)).toEqual([false])
  w.unmount()
})

it('BaseTooltip décrit son élément, s’ouvre au focus et se ferme à Échap', async () => {
  const w = mount(BaseTooltip, {
    props: { text: 'En ligne dans une minute' },
    slots: { default: '<template #default="tip"><button v-bind="tip">Publier</button></template>' },
  })
  const id = w.get('button').attributes('aria-describedby')
  expect(w.get(`[id="${id}"]`).text()).toBe('En ligne dans une minute')
  await w.get('.tip').trigger('focusin')
  expect(w.find('.bubble.open').exists()).toBe(true)
  await w.get('.tip').trigger('mouseenter')
  await w.get('.tip').trigger('mouseleave')
  expect(w.find('.bubble.open').exists()).toBe(true)
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
  await w.vm.$nextTick()
  expect(w.find('.bubble.open').exists()).toBe(false)
})

it('BaseAccordion ne lie ses blocs que si un seul doit rester ouvert', async () => {
  const items = [{ title: 'Un', text: 'A' }, { title: 'Deux' }]
  const w = mount(BaseAccordion, { props: { items, single: true } })
  const names = () => w.findAll('details').map((d) => d.attributes('name'))
  expect(names()[0]).toBeTruthy()
  expect(new Set(names()).size).toBe(1)
  await w.setProps({ single: false })
  expect(names()).toEqual([undefined, undefined])
})

it('BaseToast se ferme seule, sauf pendant le survol ou à durée nulle', async () => {
  vi.useFakeTimers()
  const w = mount(BaseToast, { props: { modelValue: '', duration: 1000 } })
  const closed = () => w.emitted('update:modelValue')?.length ?? 0
  expect(w.get('[role=status]').text()).toBe('')
  await w.setProps({ modelValue: 'Enregistré.' })
  await w.get('.toast').trigger('mouseenter')
  vi.advanceTimersByTime(5000)
  expect(closed()).toBe(0)
  await w.get('.toast').trigger('focusin')
  await w.get('.toast').trigger('mouseleave')
  vi.advanceTimersByTime(5000)
  expect(closed()).toBe(0)
  await w.get('.toast').trigger('focusout')
  vi.advanceTimersByTime(1000)
  expect(closed()).toBe(1)
  await w.setProps({ modelValue: 'Encore.', duration: 0 })
  vi.advanceTimersByTime(60_000)
  expect(closed()).toBe(1)
})
