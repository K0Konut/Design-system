import { readFileSync } from 'node:fs'
import { AxeBuilder } from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

/* Ce que le pré-rendu promet (docs/07-architecture-technique.md § 3 à 5) */
const sitemap = readFileSync(new URL('../../dist/sitemap.xml', import.meta.url), 'utf8')
const PAGES = [...sitemap.matchAll(/<loc>https:\/\/[^/]+([^<]*)/g)].map((match) => match[1]!)

for (const lang of ['fr', 'en'])
  test(`chaque page ${lang} est reprise sans erreur par le navigateur`, async ({ page }) => {
    test.setTimeout(120_000)
    const paths = PAGES.filter((path) => path.startsWith(`/${lang}`))
    expect(paths.length).toBeGreaterThan(50)
    // Les démos ont leurs tests ; quitter la page pendant leur chargement ferait de fausses erreurs
    await page.route('**/apercu/**', (route) => route.abort())
    let current = ''
    const errors: string[] = []
    page.on('pageerror', (error) => {
      // WebKit le signale quand une mesure est reportée à l'image suivante : sans effet
      if (!error.message.startsWith('ResizeObserver loop'))
        errors.push(`${current} ${error.message}`)
    })
    page.on('console', (message) => {
      // Un écart entre le HTML et le premier rendu, ou un blocage par la CSP
      if (/hydrat|Content.Security.Policy/i.test(message.text()))
        errors.push(`${current} ${message.text()}`)
    })
    for (current of paths) {
      const html = await (await page.goto(current))!.text()
      expect(html, current).toContain('<h1')
      await page.waitForFunction(() => '_vnode' in document.getElementById('app')!)
    }
    expect(errors).toEqual([])
  })

test('chaque démo s’affiche sans erreur', async ({ page }) => {
  test.setTimeout(120_000)
  const slugs = PAGES.flatMap((path) => /^\/fr\/composants\/(.+)$/.exec(path)?.[1] ?? [])
  expect(slugs.length).toBeGreaterThan(60)
  let current = ''
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(`${current} ${error.message}`))
  page.on('console', (message) => {
    if (/Content.Security.Policy/i.test(message.text())) errors.push(`${current} ${message.text()}`)
  })
  for (current of slugs) {
    await page.goto(`/apercu/fr/${current}`)
    await expect(page.locator('.demo > div > *').first(), current).toBeAttached()
  }
  expect(errors).toEqual([])
})

for (const path of [
  '/fr',
  '/fr/composants',
  '/fr/introduction',
  '/fr/utiliser',
  '/fr/design-system',
  '/fr/composants/base-button',
  '/fr/composants/bento-grid',
  '/en/components/stat-block',
])
  test(`accessibilité de ${path}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto(path, { waitUntil: 'networkidle' })
    // Un bloc v-reveal apparaît en fondu au défilement : invisible, axe l'ignore ; en plein fondu, son contraste
    // mesuré est faux. On les fait tous apparaître, puis on attend la fin des fondus.
    for (const block of await page.locator('.reveal').all()) await block.scrollIntoViewIfNeeded()
    await expect(page.locator('.is-pending')).toHaveCount(0)
    await expect
      .poll(() =>
        page
          .locator('.reveal')
          .evaluateAll((blocks) =>
            blocks.every((block) => getComputedStyle(block).opacity === '1'),
          ),
      )
      .toBe(true)
    const { violations } = await new AxeBuilder({ page }).analyze()
    expect(violations.map((v) => `${v.id} : ${v.nodes[0]?.target}`)).toEqual([])
  })

test('la racine suit la langue du navigateur', async ({ request }) => {
  for (const [language, path] of [
    ['fr-CA,fr', '/fr'],
    ['en-US,en', '/en'],
    ['de', '/en'],
  ] as const) {
    const response = await request.get('/', {
      headers: { 'Accept-Language': language },
      maxRedirects: 0,
    })
    expect(response.headers().location).toBe(path)
  }
})

test('une adresse inconnue répond 404 dans sa langue', async ({ page }) => {
  expect((await page.goto('/en/components/nope'))!.status()).toBe(404)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('This page does not exist.')
  expect((await page.goto('/fr/composants/nope'))!.status()).toBe(404)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Cette page n’existe pas.')
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex')
})

test.describe('sans JavaScript', () => {
  test.use({ javaScriptEnabled: false })
  test('le code, les tableaux et les tokens se lisent', async ({ page }) => {
    await page.goto('/fr/composants/base-button')
    await expect(page.getByText('L’aperçu et les réglages ont besoin de JavaScript')).toBeVisible()
    await expect(page.locator('pre').nth(1)).toContainText('<script setup')
    await expect(page.locator('pre').nth(1)).toBeVisible()
    await expect(page.getByRole('table').first()).toBeVisible()
    await page.goto('/fr/design-system')
    await expect(page.getByText('--space-4')).toBeVisible()
  })
})

test('chaque fiche donne une commande dont le fichier existe', async ({ page, request }) => {
  const slugs = PAGES.flatMap((path) => /^\/fr\/composants\/(.+)$/.exec(path)?.[1] ?? [])
  for (const slug of slugs) {
    const response = await request.get(`/r/${slug}.json`)
    expect(response.headers()['content-type'], slug).toContain('application/json')
    expect((await response.json()).name).toBe(slug)
  }
  await page.goto('/fr/composants/base-menu')
  await page.getByRole('tab', { name: 'Code' }).click()
  await expect(page.getByText(/^npx shadcn-vue@latest add .+\/r\/base-menu\.json$/)).toBeVisible()
})
