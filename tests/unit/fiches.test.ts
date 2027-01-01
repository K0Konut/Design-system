// @vitest-environment happy-dom
import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { compileTemplate, parse } from 'vue/compiler-sfc'
import { ENTRIES, initialValues, loadDemo, propsOf } from '../../src/docs/catalogue'
import type { Lang, Localized } from '../../src/docs/fiche'
import { list } from '../../src/docs/samples'
import { registryItem } from '../../src/docs/registry'
import { dependencies, parseImports, source } from '../../src/docs/sources'
import { literal, usageCode } from '../../src/docs/usage'
import { vReveal } from '../../src/directives/reveal'

const LANGS: Lang[] = ['fr', 'en']
const files = Object.keys(
  import.meta.glob(['../../src/components/**/*.vue', '!../../src/components/site/**']),
)
const components = import.meta.glob('../../src/components/**/*.vue', { import: 'default' })

interface Runtime {
  props?: Record<string, { type?: unknown; required?: boolean; default?: unknown }>
  emits?: string[]
}

afterEach(() => vi.restoreAllMocks())

it('donne une fiche à chaque composant, et une adresse unique', () => {
  const documented = ENTRIES.map((e) => `../../src/${e.file}`)
  expect(files.filter((f) => !documented.includes(f))).toEqual([])
  expect(new Set(ENTRIES.map((e) => e.slug)).size).toBe(ENTRIES.length)
})

describe.each(ENTRIES.map((e) => [e.name, e] as const))('%s', (_, entry) => {
  // La directive n'a ni options ni slots à comparer
  it.skipIf(entry.file.startsWith('directives/'))(
    'documente les options, slots et événements du code',
    async () => {
      const { props = {}, emits = [] } = (await components[`../../src/${entry.file}`]!()) as Runtime
      expect(entry.props.map((p) => p.name).sort()).toEqual(
        Object.keys(props)
          .filter((name) => name !== 'modelModifiers')
          .sort(),
      )
      for (const doc of entry.props) {
        const real = props[doc.name]!
        expect(!!doc.required, `${doc.name} : requis`).toBe(!!real.required)
        // Une valeur par défaut calculée (fonction, « ?? » dans le gabarit) ne se compare pas
        if (real.default !== undefined && real.default !== '' && typeof real.default !== 'function')
          expect(doc.default, `${doc.name} : défaut`).toBe(String(real.default))
      }
      expect((entry.events ?? []).map((e) => e.name).sort()).toEqual([...emits].sort())
      const slots = [...(await source(entry.file)).matchAll(/<slot(?:\s+:?name="([^"]+)")?/g)]
      expect((entry.slots ?? []).map((s) => s.name).sort()).toEqual(
        [...new Set(slots.map(([, name = 'default']) => name))]
          // Un slot lu par le script (defineSlots) n'a pas de balise
          .concat((await source(entry.file)).includes('slots.default?.()') ? ['default'] : [])
          .sort(),
      )
    },
  )

  it('tient sa phrase d’usage en moins de 15 mots, et parle les deux langues', () => {
    const texts: Localized[] = [
      entry.usage,
      entry.a11y,
      entry.reduced,
      entry.limits,
      ...[...entry.props, ...(entry.slots ?? []), ...(entry.events ?? [])].map(
        (d) => d.description,
      ),
      ...entry.controls.map((c) => c.label),
    ]
    for (const lang of LANGS) {
      const words = entry.usage[lang].match(/[\p{L}\d]+(?:[’-][\p{L}\d]+)*/gu) ?? []
      expect(words.length).toBeLessThan(15)
      for (const text of texts) expect(text[lang]).not.toBe('')
    }
  })

  it('part de réglages valides', () => {
    for (const c of entry.controls) {
      if (c.type === 'select') expect(c.options).toContain(c.initial)
      if (c.type === 'number') {
        expect(c.initial).toBeGreaterThanOrEqual(c.min)
        expect(c.initial).toBeLessThanOrEqual(c.max)
      }
    }
  })

  it.each(LANGS)('donne un code d’utilisation qui compile (%s)', (lang) => {
    const { descriptor, errors } = parse(usageCode(entry, initialValues(entry, lang), lang))
    expect(errors).toEqual([])
    const { errors: inTemplate } = compileTemplate({
      source: descriptor.template!.content,
      filename: 'Usage.vue',
      id: 'usage',
    })
    expect(inTemplate).toEqual([])
  })

  it.each(LANGS)('s’affiche avec ses réglages de départ, sans avertissement (%s)', async (lang) => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const { default: demo } = await loadDemo(entry)
    const values = initialValues(entry, lang)
    const wrapper = mount(demo, {
      props: { ...propsOf(entry, values, lang), ...(entry.demo ? { lang } : {}) },
      slots: values.slot ? { default: () => String(values.slot) } : {},
      global: { directives: { reveal: vReveal } },
    })
    await flushPromises()
    expect(wrapper.html()).not.toBe('')
    expect(warn).not.toHaveBeenCalled()
    wrapper.unmount()
  })
})

describe('dépendances lues dans le code', () => {
  it('suit les imports de fichier en fichier', async () => {
    const { files, libraries } = await dependencies('components/ui/CopyButton.vue')
    expect(files.sort()).toEqual([
      'components/ui/BaseButton.vue',
      'components/ui/BaseIcon.vue',
      'components/ui/icons.ts',
      'composables/useLink.ts',
    ])
    expect(libraries).toEqual([{ name: 'vue-router', typesOnly: true }])
  })

  it('ne demande GSAP qu’aux animations liées au défilement', async () => {
    const needsGsap = []
    for (const e of ENTRIES)
      if ((await dependencies(e.file)).libraries.some((lib) => lib.name === 'gsap'))
        needsGsap.push(e.name)
    expect(needsGsap).toEqual(['ScrollParallax', 'BaseTimeline'])
  })

  it('compte v-reveal, que le composant n’importe pas', () => {
    expect(parseImports('components/ui/A.vue', '<div v-reveal="1" />').files).toEqual([
      'directives/reveal.ts',
    ])
  })
})

describe('code d’utilisation', () => {
  const button = ENTRIES.find((e) => e.name === 'BaseButton')!
  const values = initialValues(button, 'fr')

  it('n’écrit que les options qui changent la valeur par défaut', () => {
    expect(usageCode(button, { ...values, variant: 'outline', compact: true }, 'fr')).toContain(
      '<BaseButton icon="arrow-right" compact>Parcourir les composants</BaseButton>',
    )
  })

  it('écrit v-model et sa valeur de départ, imports groupés', () => {
    const sheet = ENTRIES.find((e) => e.name === 'BaseSwitch')!
    expect(usageCode(sheet, initialValues(sheet, 'fr'), 'fr')).toBe(`<script setup lang="ts">
import BaseSwitch from './components/formulaires/BaseSwitch.vue'
import { ref } from 'vue'

const value = ref(true)
</script>

<template>
  <BaseSwitch v-model="value">Lumière du chantier</BaseSwitch>
</template>
`)
  })

  it('échappe ce que le visiteur a tapé', () => {
    const code = usageCode(button, { ...values, slot: '<b>{{ x }}', href: 'a"b' }, 'fr')
    expect(code).toContain('href="a&quot;b"')
    expect(code).toContain('&lt;b>&#123;&#123; x }}')
    expect(literal("l'été")).toBe("'l\\'été'")
  })

  it('garde un fichier valide quand un texte contient une balise script fermante', () => {
    const sheet = ENTRIES.find((e) => e.name === 'DefinitionList')!
    const code = usageCode(sheet, { ...initialValues(sheet, 'fr'), note: '</script>' }, 'fr')
    const { descriptor, errors } = parse(code)
    expect(errors).toEqual([])
    expect(descriptor.scriptSetup!.content).toContain('<\\/script>')
  })
})

it('retire les noms en double d’une liste : ils servent de clés', () => {
  expect(list('Vue, Nuxt, , Vue')).toEqual(['Vue', 'Nuxt'])
})

it('l’installation apporte la brique, ses fichiers, les styles et les seules bibliothèques utiles', async () => {
  const item = async (slug: string) => registryItem(ENTRIES.find((entry) => entry.slug === slug)!)
  const menu = await item('base-button')
  expect(menu.files.map((file) => file.target)).toEqual(
    expect.arrayContaining([
      '~/src/styles/tokens.css',
      '~/src/styles/base.css',
      '~/src/components/ui/BaseButton.vue',
      '~/src/components/ui/icons.ts',
    ]),
  )
  // vue-router : types seulement
  expect(menu.dependencies).toEqual([])
  expect((await item('scroll-parallax')).dependencies).toEqual(['gsap'])
})
