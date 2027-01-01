import { expect, type Page, test } from '@playwright/test'

/* Les gestes d'un visiteur, d'une page à l'autre */
const canonical = (page: Page) => page.locator('link[rel=canonical]')

test('trouver un composant, le régler et copier son code', async ({ page, browserName }) => {
  await page.goto('/fr')
  await page.getByRole('link', { name: 'Parcourir les composants' }).click()
  await page
    .getByRole('main')
    .getByRole('link', { name: /^BaseButton/ })
    .click()
  await expect(page).toHaveTitle('BaseButton, composant Vue | KokoDesign')
  await expect(canonical(page)).toHaveAttribute('href', /\/fr\/composants\/base-button$/)

  const demo = page.frameLocator('iframe')
  await page.getByLabel('Texte', { exact: true }).fill('Salut <b>')
  await page.getByLabel('Compact').check()
  await expect(demo.getByText('Salut <b>')).toBeVisible()
  await page.getByRole('button', { name: 'Lime' }).click()
  await expect(demo.locator('.demo.fond-lime')).toBeVisible()

  await page.getByRole('tab', { name: 'Aperçu' }).press('ArrowRight')
  await expect(page.getByRole('tab', { name: 'Code' })).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByLabel('Utilisation', { exact: true })).toContainText('Salut &lt;b>')
  // Seul Chromium laisse un test lire le presse-papiers
  if (browserName !== 'chromium') return
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.getByRole('button', { name: /Copier Source/ }).click()
  await expect(page.getByRole('button', { name: /Copié Source/ })).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('defineProps<')
})

test('changer de langue garde la page', async ({ page }) => {
  await page.goto('/fr/composants/base-button')
  await page.getByRole('link', { name: 'EN, English' }).click()
  await expect(page).toHaveURL('/en/components/base-button')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(canonical(page)).toHaveAttribute('href', /\/en\/components\/base-button$/)
})

test('le menu mobile s’ouvre, se ferme et rend le focus', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 })
  await page.goto('/fr/composants/letter-reveal')
  const button = page.getByRole('button', { name: 'Composants' })
  const menu = page.getByRole('dialog')
  await expect(async () => {
    await button.click()
    await expect(menu).toBeVisible({ timeout: 500 })
  }).toPass()
  await page.keyboard.press('Escape')
  await expect(menu).toBeHidden()
  await expect(button).toBeFocused()
  await button.click()
  await menu.getByRole('link', { name: 'BaseTag' }).click()
  await expect(page).toHaveURL('/fr/composants/base-tag')
  await expect(menu).toBeHidden()
})

test('les animations réduites du système s’appliquent à la démo', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/fr/composants/letter-reveal')
  const toggle = page.getByLabel('Animations réduites')
  await expect(toggle).toBeChecked()
  await expect(page.locator('iframe')).toHaveAttribute('src', /motion=reduced/)
  await toggle.uncheck()
  await expect(page.locator('iframe')).toHaveAttribute('src', /motion=full/)
})

test('la modale se ferme avec Échap et rend le focus', async ({ page }) => {
  await page.goto('/apercu/fr/base-modal')
  const button = page.getByRole('button').first()
  await button.click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toBeHidden()
  await expect(button).toBeFocused()
})

test('le bandeau défilant s’arrête avec son bouton', async ({ page }) => {
  await page.goto('/apercu/fr/infinite-marquee')
  const position = () =>
    page.locator('.track').evaluate((e) => new DOMMatrix(getComputedStyle(e).transform).e)
  const start = await position()
  await expect.poll(position).not.toBe(start)
  await page.getByRole('button', { name: 'Arrêter le défilement' }).click()
  // Loin du bandeau, que le survol arrête aussi
  await page.mouse.move(1, 1)
  await expect(page.getByRole('button', { name: 'Relancer le défilement' })).toBeVisible()
  const stopped = await position()
  await page.waitForTimeout(500)
  expect(await position()).toBe(stopped)
})

test('le menu se parcourt au clavier, et un clic à côté le ferme', async ({ page }) => {
  await page.goto('/apercu/fr/base-menu')
  const button = page.getByRole('button', { name: 'Actions' })
  await button.focus()
  await page.keyboard.press('ArrowDown')
  await expect(page.getByRole('menuitem', { name: 'Renommer' })).toBeFocused()
  await page.keyboard.press('End')
  await expect(page.getByRole('menuitem', { name: 'Supprimer' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('menu')).toBeHidden()
  await expect(button).toBeFocused()
  await button.click()
  await expect(page.getByRole('menu')).toBeVisible()
  await page.mouse.click(5, 300)
  await expect(page.getByRole('menu')).toBeHidden()
})

test('un fichier choisi s’affiche à la place de la consigne', async ({ page }) => {
  await page.goto('/apercu/fr/base-file')
  await page
    .getByLabel('Plan du mur')
    .setInputFiles({ name: 'mur.pdf', mimeType: 'application/pdf', buffer: Buffer.from('x') })
  await expect(page.getByText('mur.pdf')).toBeVisible()
  await expect(page.getByText('Dépose un fichier ici')).toBeHidden()
})

test('chercher un composant, l’ouvrir et retrouver sa recherche', async ({ page }) => {
  await page.goto('/fr/composants')
  const list = page.getByRole('main').getByRole('listitem')
  const total = await list.count()
  await page.getByLabel('Chercher un composant').fill('carte')
  await page.getByLabel('Animations', { exact: true }).check()
  await expect(page.getByRole('status')).toHaveText(/^\d briques trouvées$/)
  expect(await list.count()).toBeLessThan(10)
  await expect(page).toHaveURL('/fr/composants?q=carte&family=animations')

  await page.getByRole('link', { name: /^FlipCard/ }).click()
  await expect(page).toHaveURL('/fr/composants/flip-card')
  await page.goBack()
  await expect(page.getByLabel('Chercher un composant')).toHaveValue('carte')
  await expect(page.getByLabel('Animations', { exact: true })).toBeChecked()

  await page.getByLabel('Chercher un composant').fill('zzz')
  await expect(page.getByRole('status')).toContainText('Aucune brique')
  await page.getByRole('button', { name: 'Tout afficher' }).click()
  await expect(page.getByLabel('Chercher un composant')).toBeFocused()
  await expect(list).toHaveCount(total)
  await expect(page).toHaveURL('/fr/composants')

  // Une adresse partagée garde sa recherche
  await page.goto('/en/components?q=loader')
  await expect(page.getByRole('status')).toHaveText('2 bricks found')
})

test('une recherche ouverte aussitôt tapée n’est pas perdue', async ({ page }) => {
  await page.goto('/fr/composants', { waitUntil: 'networkidle' })
  // Une fiche lente à charger
  await page.route('**/assets/ComponentPage*.js', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 800))
    await route.continue()
  })
  await page.getByLabel('Chercher un composant').fill('flip')
  await page.getByRole('link', { name: /^FlipCard/ }).click()
  await expect(page).toHaveURL('/fr/composants/flip-card')
  await page.goBack()
  await expect(page.getByLabel('Chercher un composant')).toHaveValue('flip')
  await expect(page.getByRole('status')).toHaveText('1 brique trouvée')
})

test('un texte tapé avant l’arrivée du JavaScript est gardé', async ({ page }) => {
  let release = () => {}
  const ready = new Promise<void>((resolve) => (release = resolve))
  await page.route('**/assets/*.js', async (route) => {
    await ready
    await route.continue()
  })
  await page.goto('/fr/composants', { waitUntil: 'commit' })
  await page.getByLabel('Chercher un composant').fill('flip')
  release()
  await expect(page.getByRole('status')).toHaveText('1 brique trouvée')
  await expect(page.getByLabel('Chercher un composant')).toHaveValue('flip')
})

test('le lien de la page en cours ramène en haut', async ({ page }) => {
  await page.goto('/fr/composants', { waitUntil: 'networkidle' })
  await page.evaluate(() => scrollTo(0, 1500))
  await page.getByRole('banner').getByRole('link', { name: 'Composants' }).click()
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
})
