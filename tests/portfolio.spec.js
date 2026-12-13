import { expect, test } from '@playwright/test'
import { resolveConfig } from 'vite'

const featuredTitle = 'AIGENTA — AIoT Smart Irrigation System'

test('production preview keeps the Decap filesystem proxy limited to dev', async () => {
  const config = await resolveConfig({}, 'serve', 'production', 'production', true)
  expect(config.server.proxy).toHaveProperty('/admin/local-api/')
  expect(config.preview.proxy).toEqual({})
})

test('desktop navigation, theme, filters, project modal and focus', async ({ page }, testInfo) => {
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.setViewportSize({ width: 1440, height: 1050 })
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1, name: 'Fixture Portfolio Owner' })).toBeVisible()
  await page.keyboard.press('Tab')
  const skip = page.getByRole('link', { name: 'Skip to content' })
  await expect(skip).toBeFocused()
  expect(await skip.evaluate(link => {
    const { left, top, width, height } = link.getBoundingClientRect()
    const hit = link.ownerDocument.elementFromPoint(left + width / 2, top + height / 2)
    return top > 4 && link.contains(hit)
  })).toBe(true)
  await skip.evaluate(link => link.blur())

  for (const id of ['home', 'about', 'education', 'skills', 'experience', 'projects', 'certificates', 'contact']) {
    await expect(page.locator('section#' + id)).toBeAttached()
  }
  await expect(page.locator('section#achievements')).toHaveCount(0)
  await expect(page.getByRole('link', { name: 'Download CV' })).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Copy email' })).toHaveCount(0)
  await page.evaluate(() => globalThis.document.fonts.ready)
  await page.screenshot({ path: testInfo.outputPath('desktop-dark.png'), fullPage: true, animations: 'disabled' })
  await page.getByRole('button', { name: 'Switch to light theme' }).click()
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await page.screenshot({ path: testInfo.outputPath('desktop-light.png'), fullPage: true, animations: 'disabled' })
  await page.getByRole('link', { name: 'Explore My Work' }).click()
  await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'location')
  const selected = page.locator('#projects')
  await expect(selected.getByText('In Development')).toBeVisible()
  await selected.getByRole('button', { name: 'IoT', exact: true }).click()
  await expect(selected.getByRole('heading', { name: 'AI Case Challenge' })).toHaveCount(0)
  const projectButton = selected.getByRole('button', { name: 'View details for ' + featuredTitle })
  await projectButton.click()
  const dialog = page.getByRole('dialog', { name: featuredTitle })
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole('button', { name: 'Close dialog' })).toBeFocused()
  await expect(dialog.getByText('Objectives', { exact: true })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(projectButton).toBeFocused()
  await selected.getByRole('button', { name: 'All projects' }).click()
  await selected.getByRole('button', { name: /AI Case Challenge/ }).click()
  await expect(selected.getByRole('heading', { name: /AI Case Challenge/ })).toBeVisible()
  await page.getByRole('link', { name: 'Back to top' }).click()
  await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'location')
  expect(errors).toEqual([])
})

test('the journey map shares destinations and active state with the navbar', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto('/')
  const journey = page.getByRole('navigation', { name: 'Section journey map' })
  const navbar = page.getByRole('navigation', { name: 'Main navigation' })
  const destinations = ['home', 'about', 'education', 'skills', 'experience', 'projects', 'certificates', 'contact']
  await expect(journey.getByRole('link')).toHaveCount(destinations.length)
  expect(await journey.getByRole('link').evaluateAll(links => links.map(link => link.hash))).toEqual(destinations.map(id => '#' + id))

  const about = journey.getByRole('link', { name: 'About', exact: true })
  await about.hover()
  await expect(about.locator('.journey-label')).toHaveCSS('opacity', '1')
  await about.click()
  await expect(page.locator('#about')).toBeFocused()
  await expect(about).toHaveAttribute('aria-current', 'location')
  await expect(navbar.getByRole('link', { name: 'About', exact: true })).toHaveAttribute('aria-current', 'location')

  await journey.getByRole('link', { name: 'Contact' }).click()
  await expect(journey.getByRole('link', { name: 'Contact' })).toHaveAttribute('aria-current', 'location')
  await page.goBack()
  await expect(about).toHaveAttribute('aria-current', 'location')

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 320, height: 800 })
  const toggle = journey.getByRole('button', { name: /^Section map/ })
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await expect(journey.getByRole('link')).toHaveCount(0)
  await toggle.focus()
  await page.keyboard.press('Enter')
  await page.keyboard.press('Tab')
  await expect(journey.getByRole('link', { name: 'Home' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(toggle).toBeFocused()

  await toggle.click()
  const certificates = journey.getByRole('link', { name: 'Certificates' })
  expect((await certificates.boundingBox()).height).toBeGreaterThanOrEqual(44)
  await certificates.click()
  await expect(page).toHaveURL(/#certificates$/)
  await expect(page.locator('#certificates')).toBeFocused()
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await expect(toggle).toContainText('Certificates')
})

test('switches language without losing scroll, theme or the active project filter', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await page.getByRole('button', { name: 'Switch to light theme' }).click()

  const projects = page.locator('#projects')
  await projects.getByRole('button', { name: 'AI / ML', exact: true }).click()
  const switcher = page.getByRole('button', { name: 'Switch language to Bahasa Indonesia' })
  await expect(switcher).toBeInViewport({ ratio: 1 })
  const { x, y, width, height } = await switcher.boundingBox()
  const scroll = await page.evaluate(() => globalThis.scrollY)
  expect(scroll).toBeGreaterThan(0)
  // Click the already visible sticky control without Playwright scrolling it into view.
  await page.mouse.click(x + width / 2, y + height / 2)
  await expect(page.locator('html')).toHaveAttribute('lang', 'id')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  expect(await page.evaluate(() => globalThis.scrollY)).toBe(scroll)
  await expect(projects.getByRole('button', { name: 'Kecerdasan Buatan dan Pembelajaran Mesin' })).toHaveAttribute('aria-pressed', 'true')
  await expect(projects.getByText('Ringkasan proyek unggulan untuk pengujian.')).toBeVisible()
  await expect(page.locator('.typed')).toHaveText('Minat uji pertama')

  await projects.getByRole('button', { name: 'Lihat detail ' + featuredTitle }).click()
  const dialog = page.getByRole('dialog', { name: featuredTitle })
  await expect(dialog.getByRole('heading', { name: 'Tujuan' })).toBeVisible()
  await expect(dialog.getByText('Fixture objective', { exact: true })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)

  await page.setViewportSize({ width: 320, height: 800 })
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('lang', 'id')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await page.getByRole('button', { name: 'Buka menu' }).click()
  await page.getByRole('navigation', { name: 'Navigasi utama' })
    .getByRole('link', { name: 'Kontak', exact: true }).click()
  await expect(page).toHaveURL(/#contact$/)
  await expect(page.getByRole('heading', { name: 'Hubungi Saya' })).toBeVisible()
  await page.getByRole('button', { name: 'Ganti bahasa ke English' }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
})

test('mobile menu, keyboard controls, reduced motion, and no horizontal overflow', async ({ page }, testInfo) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const menu = page.getByRole('button', { name: 'Open menu' })
  await expect(menu).toBeVisible()
  const navigation = page.getByRole('navigation', { name: 'Main navigation' })
  await menu.focus()
  await page.keyboard.press('Enter')
  await expect(navigation.getByRole('link', { name: 'Home' })).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(navigation.getByRole('link', { name: 'About' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await menu.click()
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Certificates' }).click()
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeHidden()
  await expect(page).toHaveURL(/#certificates$/)
  await expect(page.locator('#certificates')).toBeFocused()
  await expect(page.getByRole('heading', { name: 'Certificates pending' })).toBeVisible()

  const projectButton = page.getByRole('button', { name: 'View details for ' + featuredTitle })
  await projectButton.click()
  const dialog = page.getByRole('dialog', { name: featuredTitle })
  await expect(dialog).toBeVisible()
  const dialogLayout = await dialog.evaluate(element => {
    element.scrollTop = element.scrollHeight
    const bounds = element.getBoundingClientRect()
    const close = element.querySelector('button').getBoundingClientRect()
    return {
      scrollable: element.scrollHeight > element.clientHeight,
      fitsWidth: element.scrollWidth <= element.clientWidth,
      closeInView: close.top >= bounds.top && close.bottom <= bounds.bottom,
    }
  })
  expect(dialogLayout).toEqual({ scrollable: true, fitsWidth: true, closeInView: true })
  await page.keyboard.press('Escape')
  await expect(projectButton).toBeFocused()

  await page.goto('/')
  await page.setViewportSize({ width: 320, height: 850 })
  const picker = page.locator('.project-picker')
  const pickerOverflow = await picker.evaluate(el => el.scrollWidth > el.clientWidth)
  expect(pickerOverflow).toBe(true)
  await picker.locator('button').first().focus()
  await page.keyboard.press('ArrowRight')
  const secondRect = await picker.evaluate(el => {
    const strip = el.getBoundingClientRect()
    const active = el.querySelector('[aria-pressed="true"]').getBoundingClientRect()
    return { activeTitle: el.querySelector('[aria-pressed="true"]').getAttribute('title'), visible: active.left >= strip.left && active.right <= strip.right, focused: el.ownerDocument.activeElement === el.querySelector('[aria-pressed="true"]') }
  })
  expect(secondRect.activeTitle).toContain('AI Case Challenge')
  expect(secondRect.visible).toBe(true)
  expect(secondRect.focused).toBe(true)
  await page.keyboard.press('ArrowRight')
  const wrappedRect = await picker.evaluate(el => {
    const strip = el.getBoundingClientRect()
    const active = el.querySelector('[aria-pressed="true"]').getBoundingClientRect()
    return { activeTitle: el.querySelector('[aria-pressed="true"]').getAttribute('title'), visible: active.left >= strip.left && active.right <= strip.right, focused: el.ownerDocument.activeElement === el.querySelector('[aria-pressed="true"]') }
  })
  expect(wrappedRect.activeTitle).toBe(featuredTitle)
  expect(wrappedRect.visible).toBe(true)
  expect(wrappedRect.focused).toBe(true)

  await page.setViewportSize({ width: 390, height: 844 })
  await page.screenshot({ path: testInfo.outputPath('mobile-dark.png'), fullPage: true, animations: 'disabled' })
  for (const width of [320, 360, 390, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 850 })
    await expect.poll(() => page.evaluate(() => {
      const root = globalThis.document.documentElement
      return root.scrollWidth <= root.clientWidth
    }), { message: 'Layout fits the viewport at ' + width + 'px' }).toBe(true)
  }
})
