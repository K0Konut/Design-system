import { createMemoryHistory } from 'vue-router'
import { expect, test } from 'vitest'
import { createSiteRouter } from '../../src/router'
import { headOf, tagsOf } from '../../src/router/head'

const head = (path: string) => headOf(createSiteRouter(createMemoryHistory()).resolve(path))

test('une page renvoie vers la même page dans chaque langue', () => {
  expect(head('/en/components/base-button')).toMatchObject({
    lang: 'en',
    title: 'BaseButton, Vue component | KokoDesign',
    versions: [
      { lang: 'fr', path: '/fr/composants/base-button' },
      { lang: 'en', path: '/en/components/base-button' },
    ],
  })
})

test('une page introuvable ou une démo ne se référence pas', () => {
  expect(head('/fr/404').versions).toBeUndefined()
  expect(head('/apercu/fr/base-button').versions).toBeUndefined()
})

test('les balises suivent la page, et leurs textes sont échappés', () => {
  const tags = tagsOf({ ...head('/en/components/base-button'), title: 'a "b" <c>' }).join('\n')
  expect(tags).toContain(
    'rel="canonical" href="https://design.costamask.dev/en/components/base-button"',
  )
  expect(tags).toContain(
    'hreflang="fr" href="https://design.costamask.dev/fr/composants/base-button"',
  )
  expect(tags).toContain('content="a &quot;b&quot; &lt;c>"')
  expect(tagsOf(head('/fr/404')).join()).toMatch(/noindex/)
})
