// @vitest-environment happy-dom
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import BaseCheckbox from '../../src/components/formulaires/BaseCheckbox.vue'
import BaseInput from '../../src/components/formulaires/BaseInput.vue'
import BaseRadio from '../../src/components/formulaires/BaseRadio.vue'
import BaseSelect from '../../src/components/formulaires/BaseSelect.vue'
import BaseSlider from '../../src/components/formulaires/BaseSlider.vue'
import BaseSwitch from '../../src/components/formulaires/BaseSwitch.vue'
import BaseTabs from '../../src/components/ui/BaseTabs.vue'

const options = [
  { value: 'a', label: 'Un' },
  { value: 'b', label: 'Deux' },
]

describe('BaseInput', () => {
  it('relie nom, aide et erreur au champ, qui reçoit les attributs natifs', async () => {
    const w = mount(BaseInput, {
      props: { modelValue: '', label: 'E-mail', hint: 'Aide', error: 'Manque le @' },
      attrs: { name: 'email', required: true, class: 'dehors' },
    })
    const input = w.get('input')
    expect(w.get('label').attributes('for')).toBe(input.attributes('id'))
    const ids = input.attributes('aria-describedby')!.split(' ')
    expect(ids.map((id) => w.get(`[id="${id}"]`).text())).toEqual(['Aide', 'Manque le @'])
    expect(input.attributes()).toMatchObject({ 'aria-invalid': 'true', name: 'email' })
    expect(w.classes()).toContain('dehors')
    expect(input.classes()).toEqual(['control'])
    await input.setValue('a@b.fr')
    expect(w.emitted('update:modelValue')).toEqual([['a@b.fr']])
  })

  it('n’annonce rien sans aide ni erreur, et passe sur plusieurs lignes', () => {
    const w = mount(BaseInput, { props: { modelValue: 'Salut', label: 'Message', rows: 4 } })
    const area = w.get('textarea')
    expect(area.element.value).toBe('Salut')
    expect(area.attributes('aria-describedby')).toBeUndefined()
    expect(area.attributes('aria-invalid')).toBeUndefined()
  })
})

it('BaseSelect montre l’invite tant que rien n’est choisi, puis émet la valeur', async () => {
  const w = mount(BaseSelect, {
    props: { modelValue: '', label: 'Projet', options, placeholder: 'Choisis' },
  })
  expect(w.get('select').element.value).toBe('')
  expect(w.get('option').attributes('disabled')).toBeDefined()
  await w.get('select').setValue('b')
  expect(w.emitted('update:modelValue')).toEqual([['b']])
})

it('BaseRadio donne un nom propre à chaque groupe', async () => {
  const w = mount({
    components: { BaseRadio },
    data: () => ({ options, one: 'a', two: 'a' }),
    template:
      '<div><BaseRadio v-model="one" label="1" :options="options" /><BaseRadio v-model="two" label="2" :options="options" /></div>',
  })
  const radios = w.findAll('input')
  expect(new Set(radios.map((r) => r.attributes('name'))).size).toBe(2)
  await radios[1]!.setValue()
  expect(w.vm.$data).toMatchObject({ one: 'b', two: 'a' })
})

it.each([BaseCheckbox, BaseSwitch])('%# : bascule, et passe ses attributs à la case', async (C) => {
  const w = mount(C, {
    props: { modelValue: false },
    attrs: { name: 'ok', class: 'dehors' },
    slots: { default: 'Oui' },
  })
  expect(w.classes()).toContain('dehors')
  expect(w.get('input').attributes('name')).toBe('ok')
  await w.get('input').setValue(true)
  expect(w.emitted('update:modelValue')).toEqual([[true]])
})

it('BaseSlider émet un nombre et garde sa trace dans les bornes', async () => {
  const w = mount(BaseSlider, {
    props: { modelValue: 150, label: 'Hauteur', max: 100, unit: 'cm' },
  })
  expect(w.attributes('style')).toContain('--ratio: 1')
  expect(w.get('input').attributes('aria-valuetext')).toBe('100 cm')
  await w.get('input').setValue('40')
  expect(w.emitted('update:modelValue')).toEqual([[40]])
})

it('BaseTabs change d’onglet au clavier et garde les panneaux montés', async () => {
  const w = mount(BaseTabs, {
    props: {
      modelValue: 'a',
      label: 'Vues',
      tabs: [
        { id: 'a', label: 'A' },
        { id: 'b', label: 'B' },
      ],
    },
    slots: { a: 'Un', b: 'Deux' },
  })
  await w.get('[role=tab]').trigger('keydown', { key: 'ArrowLeft' })
  expect(w.emitted('update:modelValue')).toEqual([['b']])
  expect(w.findAll('[role=tabpanel]').map((p) => p.text())).toEqual(['Un', 'Deux'])
})

it('BaseSlider montre la valeur du navigateur : bornée et sur un pas', async () => {
  const w = mount(BaseSlider, { props: { modelValue: 40, label: 'Hauteur', step: 25 } })
  expect(w.get('.value').text()).toBe('50')
  await w.setProps({ modelValue: 0.3, step: 0.1, max: 1 })
  expect(w.get('.value').text()).toBe('0.3')
  await w.setProps({ modelValue: 150, step: 1, max: 200 })
  expect(w.get('input').element.value).toBe('150')
})

it('garde l’id et les descriptions donnés de l’extérieur', () => {
  const attrs = { id: 'champ', 'aria-describedby': 'regles' }
  const input = mount(BaseInput, { props: { modelValue: '', label: 'A', hint: 'B' }, attrs })
  expect(input.get('input').attributes()).toMatchObject({
    id: 'champ',
    'aria-describedby': 'regles champ-hint',
  })
  for (const w of [input, mount(BaseSlider, { props: { modelValue: 1, label: 'A' }, attrs })])
    expect(w.get('label').attributes('for')).toBe(w.get('input').attributes('id'))
})

it('BaseRadio s’envoie sous le nom donné', () => {
  const w = mount(BaseRadio, {
    props: { modelValue: '', label: 'Quand', options, name: 'quand', required: true },
  })
  for (const radio of w.findAll('input'))
    expect(radio.attributes()).toMatchObject({ name: 'quand', required: '' })
})
