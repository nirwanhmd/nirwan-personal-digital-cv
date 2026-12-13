import { expect, test } from '@playwright/test'
import { Buffer } from 'node:buffer'
import { URL } from 'node:url'

const featuredTitle = 'AIGENTA — AIoT Smart Irrigation System'
const secondaryTitle = 'AI Case Challenge — Machine Learning Project'

const image = {
  name: 'fixture-credential.png', mimeType: 'image/png',
  buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=', 'base64'),
}

function fixturePdf() {
  const content = 'BT /F1 18 Tf 18 80 Td (Milestone 2 test fixture) Tj ET'
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 280 140] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
    '<< /Length ' + content.length + ' >>\nstream\n' + content + '\nendstream',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  ]
  let pdf = '%PDF-1.4\n'
  const offsets = []
  for (const [index, object] of objects.entries()) {
    offsets.push(pdf.length)
    pdf += index + 1 + ' 0 obj\n' + object + '\nendobj\n'
  }
  const start = pdf.length
  pdf += 'xref\n0 6\n0000000000 65535 f \n' + offsets.map(offset => String(offset).padStart(10, '0') + ' 00000 n \n').join('')
  pdf += 'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + start + '\n%%EOF\n'
  return { name: 'fixture-cv.pdf', mimeType: 'application/pdf', buffer: Buffer.from(pdf) }
}

async function openEditor(page) {
  const configuration = page.waitForResponse(response => new URL(response.url()).pathname === '/admin/config.yml')
  await page.goto('/admin')
  const pin = page.getByLabel('Development PIN')
  await pin.fill('00000')
  await pin.press('Enter')
  const response = await configuration
  expect(response.ok()).toBe(true)
  expect(response.headers()['content-type']).toContain('text/yaml')
  expect(await response.text()).toContain('media_folder: public/uploads')
  const login = page.getByRole('button', { name: /login/i })
  const projects = page.getByRole('link', { name: 'Proyek', exact: true })
  await expect(login.or(projects).first()).toBeVisible({ timeout: 20_000 })
  if (await login.isVisible()) await login.click()
  await expect(projects).toBeVisible()
}

async function openCollection(page, key, label, slug) {
  const adminPath = new URL(page.url()).pathname
  await page.goto(adminPath + '#/collections/' + key + (slug ? '/entries/' + slug : ''))
  if (slug) {
    await expect(page.getByRole('link', { name: /writing in .* collection/i })).toBeVisible()
  } else {
    await expect(page.getByRole('link', { name: 'Create entry of type ' + label })).toBeVisible()
  }
}

async function publish(page) {
  const creating = page.url().endsWith('/new')
  const saved = page.waitForResponse(response => response.url().includes('/admin/local-api/api/v1')
    && response.request().method() === 'POST'
    && response.request().postDataJSON()?.action === 'persistEntry')
  await page.getByRole('button', { name: 'Publish', exact: true }).click()
  await page.getByRole('menuitem', { name: 'Publish now', exact: true }).click()
  expect((await saved).ok()).toBe(true)
  await expect(page.getByRole('link', { name: /changes saved/i })).toBeVisible()
  if (creating) await expect(page).toHaveURL(/\/entries\/[^/]+$/)
}

async function toggle(page, label) {
  await page.getByRole('switch', { name: label }).click()
}

async function upload(page, buttonName, fixture) {
  await page.getByRole('button', { name: buttonName }).click()
  await page.locator('input[type=file]').last().setInputFiles(fixture)
  const select = page.getByRole('button', { name: /^(choose selected|insert selected|select|insert)( file| image)?$/i })
  await expect(select.first()).toBeVisible()
  await select.first().click()
}

test('The local PIN gates Decap and can lock the editor again', async ({ page }) => {
  await page.goto('/admin/')
  const pin = page.getByLabel('Development PIN')
  await expect(pin).toHaveAttribute('type', 'password')
  expect((await page.request.get('/admin/vendor/decap-cms.js')).status()).toBe(401)
  expect((await page.request.post('/admin/local-api/api/v1', { data: { action: 'info' } })).status()).toBe(401)
  await pin.fill('12345')
  await pin.press('Enter')
  await expect(page.getByRole('alert')).toHaveText('Incorrect PIN. Try again.')
  await page.getByRole('button', { name: 'Switch language to Bahasa Indonesia' }).click()
  await expect(page.getByRole('alert')).toHaveText('PIN salah. Coba lagi.')
  await page.getByLabel('PIN pengembangan').fill('00000')
  await page.getByRole('button', { name: 'Buka editor' }).click()
  const projects = page.getByRole('link', { name: 'Proyek', exact: true })
  const login = page.getByRole('button', { name: /login/i })
  await expect(login.or(projects).first()).toBeVisible({ timeout: 20_000 })
  if (await login.isVisible()) await login.click()
  await expect(projects).toBeVisible()
  await page.getByRole('button', { name: 'Kunci editor' }).click()
  await expect(page.getByLabel('PIN pengembangan')).toBeVisible()
  await expect(projects).toHaveCount(0)
  expect((await page.request.post('/admin/local-api/api/v1', { data: { action: 'info' } })).status()).toBe(401)
})

test('Decap CRUD, category, order and visibility flow into the public site', async ({ page, context }, testInfo) => {
  await openEditor(page)
  await page.screenshot({ path: testInfo.outputPath('cms-editor.png'), fullPage: true, animations: 'disabled' })
  const website = await context.newPage()
  await openCollection(page, 'projects', 'Proyek')
  await page.getByRole('link', { name: 'Create entry of type Proyek' }).click()
  await page.getByLabel('Judul proyek (EN)', { exact: true }).fill('CMS Fixture Project')
  await page.getByRole('textbox', { name: /^Deskripsi singkat \(EN\)/ }).fill('Created in the isolated editor.')
  const categories = page.getByLabel('Kategori proyek (EN)', { exact: true })
  if (await categories.count()) {
    await categories.fill('Field Automation')
    await categories.press('Enter')
  } else {
    await page.getByRole('button', { name: /add kategori proyek \(en\)/i }).click()
    await page.getByLabel('Butir', { exact: true }).fill('Field Automation')
  }
  await page.getByRole('spinbutton', { name: /^Urutan tampil/ }).fill('1')
  const translation = page.locator('[aria-label="object field"]').filter({ hasText: 'Terjemahan Bahasa Indonesia (ID)' })
  await translation.getByRole('button', { name: 'Expand', exact: true }).click()
  await translation.getByRole('textbox', { name: /^Judul proyek \(ID\)/ }).fill('Proyek Uji CMS')
  await translation.getByRole('textbox', { name: /^Deskripsi singkat \(ID\)/ }).fill('Dibuat melalui editor terisolasi.')
  await translation.getByRole('button', { name: /^Add kategori proyek \(id\)$/i }).click()
  await translation.getByLabel('Kategori sumber (EN)', { exact: true }).fill('Field Automation')
  await translation.getByLabel('Label kategori (ID)', { exact: true }).fill('Otomasi Lapangan')
  await publish(page)
  await website.goto('/#projects')
  const projects = website.locator('#projects')
  await expect(projects.getByRole('button', { name: 'Field Automation' })).toBeVisible()
  await projects.getByRole('button', { name: 'Field Automation' }).click()
  await expect(projects.getByRole('heading', { name: 'CMS Fixture Project' })).toBeVisible()
  await expect(projects.getByRole('heading', { name: 'AIGENTA' })).toHaveCount(0)
  await website.getByRole('button', { name: 'Switch language to Bahasa Indonesia' }).click()
  await expect(projects.getByRole('button', { name: 'Otomasi Lapangan' })).toHaveAttribute('aria-pressed', 'true')
  await expect(projects.getByRole('heading', { name: 'Proyek Uji CMS' })).toBeVisible()
  await expect(projects.getByText('Dibuat melalui editor terisolasi.')).toBeVisible()
  await website.getByRole('button', { name: 'Ganti bahasa ke English' }).click()
  await projects.getByRole('button', { name: 'All projects' }).click()
  await expect(projects.getByRole('group', { name: 'Choose a project' }).getByRole('button')).toHaveText([featuredTitle, 'CMS Fixture Project', secondaryTitle])

  await openCollection(page, 'projects', 'Proyek', 'cms-fixture-project')
  await page.getByLabel('Judul proyek (EN)', { exact: true }).fill('CMS Fixture Updated')
  await page.getByRole('spinbutton', { name: /^Urutan tampil/ }).fill('99')
  await publish(page)
  await website.reload()
  await expect(projects.getByRole('group', { name: 'Choose a project' }).getByRole('button')).toHaveText([featuredTitle, secondaryTitle, 'CMS Fixture Updated'])

  await expect(page).toHaveURL(/entries\/cms-fixture-project$/)
  await toggle(page, 'Tampilkan di portofolio')
  await publish(page)
  await website.reload()
  await expect(projects.getByRole('button', { name: 'CMS Fixture Updated' })).toHaveCount(0)
  await expect(projects.getByRole('button', { name: 'Field Automation' })).toHaveCount(0)

  await expect(page).toHaveURL(/entries\/cms-fixture-project$/)
  page.once('dialog', dialog => dialog.accept())
  const deleted = page.waitForResponse(response => response.url().includes('/admin/local-api/api/v1')
    && response.request().method() === 'POST'
    && ['deleteFile', 'deleteFiles'].includes(response.request().postDataJSON()?.action))
  await page.getByRole('button', { name: /delete entry/i }).click()
  expect((await deleted).ok()).toBe(true)
  await expect(page).toHaveURL(/collections\/projects$/)
  await expect(page.locator('a[href$="/entries/cms-fixture-project"]')).toHaveCount(0)
  await website.reload()
  await expect(projects.getByRole('button', { name: 'CMS Fixture Updated' })).toHaveCount(0)
})

test('Decap uploads a certificate image and a PDF that resolve on the site', async ({ page, context }) => {
  await openEditor(page)
  const title = 'CMS Fixture Certificate for Switching, Routing, and Wireless Network Configuration'
  const description = 'Full certificate description visible in the preview.'
  await openCollection(page, 'certificates', 'Sertifikat')
  await page.getByRole('link', { name: 'Create entry of type Sertifikat' }).click()
  await page.getByLabel('Judul resmi sertifikat', { exact: true }).fill(title)
  await page.getByLabel('Organisasi penerbit', { exact: true }).fill('Local QA fixture')
  await page.getByRole('textbox', { name: /^Deskripsi \(EN\)/ }).fill(description)
  await page.getByRole('textbox', { name: /^Tanggal terbit/ }).fill('2026-10-01')
  await page.getByRole('textbox', { name: /^Tanggal kedaluwarsa/ }).fill('2028-10')
  await upload(page, /choose an image|choose image/i, image)
  await page.getByRole('textbox', { name: /^Teks alternatif gambar \(EN\)/ }).fill('Certificate test fixture')
  await publish(page)

  await openCollection(page, 'portfolio', '', 'cv')
  await upload(page, /choose a file|choose file/i, fixturePdf())
  await toggle(page, 'Tampilkan tombol unduh')
  await publish(page)

  const website = await context.newPage()
  await website.goto('/')
  const download = website.getByRole('link', { name: 'Download CV', exact: true })
  await expect(download).toHaveAttribute('href', '/uploads/fixture-cv.pdf')
  const file = await website.request.get('/uploads/fixture-cv.pdf')
  expect(file.ok()).toBe(true)
  expect((await file.body()).subarray(0, 5).toString()).toBe('%PDF-')
  await website.setViewportSize({ width: 320, height: 800 })
  const certificate = website.locator('#certificates')
  const heading = certificate.getByRole('heading', { name: title })
  await expect(heading).toBeVisible()
  expect(await heading.evaluate(element => element.scrollHeight <= element.clientHeight)).toBe(true)
  await expect(certificate.getByText(description)).toHaveCount(0)
  const thumbnail = certificate.getByRole('img', { name: 'Certificate test fixture' })
  await thumbnail.scrollIntoViewIfNeeded()
  await expect.poll(() => thumbnail.evaluate(element => element.naturalWidth)).toBeGreaterThan(0)

  const trigger = certificate.getByRole('button', { name: 'Preview ' + title })
  await trigger.click()
  const preview = website.getByRole('dialog', { name: title })
  await expect(preview.getByText(description)).toBeVisible()
  await expect(preview.getByText('Local QA fixture')).toBeVisible()
  await expect(preview.locator('time')).toHaveText(['2026-10-01', '2028-10'])
  await expect(preview.getByRole('img', { name: 'Certificate test fixture' })).toBeVisible()
  await expect.poll(() => preview.locator('img').evaluate(element => element.naturalWidth)).toBeGreaterThan(0)
  await website.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
})

test('Decap settings, new skills, and contact details render from content', async ({ page, context }) => {
  await openEditor(page)
  await openCollection(page, 'skills', 'Keahlian')
  await page.getByRole('link', { name: 'Create entry of type Keahlian' }).click()
  await page.getByRole('textbox', { name: 'Nama keahlian (EN)', exact: true }).fill('Fixture instrumentation')
  await page.getByRole('textbox', { name: 'Kategori keahlian (EN)', exact: true }).fill('Instrumentation')
  await publish(page)

  await openCollection(page, 'portfolio', '', 'settings')
  await page.getByRole('textbox', { name: /^Judul situs \(EN\)/ }).fill('Portfolio <QA> & edition')
  await page.getByRole('textbox', { name: /^Deskripsi meta \(EN\)/ }).fill('Generated test description')
  await toggle(page, 'Tampilkan pencapaian')
  await publish(page)

  await openCollection(page, 'portfolio', '', 'contact')
  await page.getByRole('textbox', { name: /^Email profesional/ }).fill('qa@example.test')
  await publish(page)

  const website = await context.newPage()
  const html = await website.request.get('/')
  expect(await html.text()).toContain('<title>Portfolio &lt;QA&gt; &amp; edition</title>')
  await website.goto('/')
  await expect(website).toHaveTitle('Portfolio <QA> & edition')
  await expect(website.locator('meta[name=description]')).toHaveAttribute('content', 'Generated test description')
  await expect(website.locator('#skills').getByRole('heading', { name: 'Instrumentation' })).toBeVisible()
  const journey = website.getByRole('navigation', { name: 'Section journey map' })
  const achievement = journey.getByRole('link', { name: 'Achievements' })
  await achievement.click()
  await expect(website.locator('#achievements').getByText('Fixture Achievement')).toBeVisible()
  await expect(achievement).toHaveAttribute('aria-current', 'location')
  const certificates = journey.getByRole('link', { name: 'Certificates' })
  await certificates.click()
  await expect(certificates).toHaveAttribute('aria-current', 'location')
  await website.goBack()
  await expect(achievement).toHaveAttribute('aria-current', 'location')
  await expect(website.locator('#skills').getByText('Fixture instrumentation')).toBeVisible()
  await expect(website.getByRole('link', { name: 'qa@example.test' })).toHaveAttribute('href', 'mailto:qa@example.test')
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await website.getByRole('button', { name: 'Copy email' }).click()
  await expect(website.getByText('Email address copied.')).toBeVisible()
  expect(await website.evaluate(() => globalThis.navigator.clipboard.readText())).toBe('qa@example.test')
})

test('Decap updates profile and adds, reorders, and removes interests on the website', async ({ page, context }) => {
  await page.setViewportSize({ width: 1280, height: 1200 })
  await openEditor(page)
  await openCollection(page, 'portfolio', '', 'profile')
  await page.getByRole('textbox', { name: /^Tagline profesional \(EN\)/ }).fill('Edited through Decap')
  const translations = page.locator('[aria-label="object field"]').filter({ hasText: 'Terjemahan Bahasa Indonesia (ID)' })
  await translations.getByRole('button', { name: 'Expand', exact: true }).click()
  await translations.getByRole('textbox', { name: /^Tagline profesional \(ID\)/ }).fill('Disunting melalui Decap')
  await publish(page)

  const website = await context.newPage()
  await website.goto('/')
  await expect(website.getByText('Edited through Decap', { exact: true })).toBeVisible()
  await website.getByRole('button', { name: 'Switch language to Bahasa Indonesia' }).click()
  await expect(website.getByText('Disunting melalui Decap', { exact: true })).toBeVisible()
  await expect(website.getByText('Fixture introduction.', { exact: true })).toBeVisible()
  await website.getByRole('button', { name: 'Ganti bahasa ke English' }).click()
  const heroInterests = website.getByRole('list', { name: 'Areas of interest' }).getByRole('listitem')
  const aboutInterests = website.locator('#about .tags li')
  await expect(heroInterests).toHaveText(['First fixture interest', 'Second fixture interest', 'Third fixture interest'])

  await openCollection(page, 'portfolio', '', 'about')
  const addInterest = page.getByRole('button', { name: /^Add minat \(en\)$/i })
  const originalInterests = page.locator('[aria-label="list field"]').filter({ has: addInterest })
  await addInterest.click()
  await originalInterests.getByRole('textbox', { name: 'Butir', exact: true }).last().fill('Added through Decap')
  const dragHandles = originalInterests.locator('[aria-roledescription="sortable"]')
  await expect(dragHandles).toHaveCount(4)
  await dragHandles.last().scrollIntoViewIfNeeded()
  const source = await dragHandles.last().boundingBox()
  const target = await dragHandles.first().boundingBox()
  const center = box => ({ x: box.x + box.width / 2, y: box.y + box.height / 2 })
  const from = center(source)
  const to = center(target)
  await page.mouse.move(from.x, from.y)
  await page.mouse.down()
  await page.mouse.move(from.x, from.y - 8, { steps: 4 })
  await page.mouse.move(to.x, to.y, { steps: 20 })
  await page.mouse.up()
  await publish(page)
  await website.reload()
  const reordered = ['Added through Decap', 'First fixture interest', 'Second fixture interest', 'Third fixture interest']
  await expect(heroInterests).toHaveText(reordered)
  await expect(aboutInterests).toHaveText(reordered)

  await dragHandles.last().locator('..').locator('button').last().click()
  await expect(dragHandles).toHaveCount(3)
  await publish(page)
  await website.reload()
  await expect(heroInterests).toHaveText(reordered.slice(0, 3))
  await expect(aboutInterests).toHaveText(reordered.slice(0, 3))
})

test('Decap manages personal interests and hides the section without visible entries', async ({ page, context }, testInfo) => {
  test.setTimeout(105_000)
  page.setDefaultTimeout(15_000)
  await page.setViewportSize({ width: 1280, height: 1080 })
  const website = await context.newPage({ viewport: { width: 1280, height: 960 } })
  await website.goto('/')
  const section = website.locator('#hobbies')
  const navLink = website.getByRole('navigation', { name: 'Main navigation' })
    .getByRole('link', { name: 'Beyond Engineering' })
  const journey = website.getByRole('navigation', { name: 'Section journey map' })
  const journeyLink = journey.getByRole('link', { name: 'Beyond Engineering' })
  await expect(section).toHaveCount(0)
  await expect(navLink).toHaveCount(0)
  await expect(journeyLink).toHaveCount(0)

  await openEditor(page)
  const collection = page.getByRole('link', { name: 'Hobi dan Minat', exact: true })
  await expect(collection).toBeVisible()
  await collection.click()

  async function startEntry(name, order) {
    await page.getByRole('link', { name: 'Create entry of type Hobi atau minat' }).click()
    await page.getByLabel('Nama hobi (EN)', { exact: true }).fill(name)
    await page.getByRole('textbox', { name: /^Deskripsi singkat \(EN\)/ }).fill('A synthetic description used in the isolated editor.')
    await page.getByRole('spinbutton', { name: /^Urutan tampil/ }).fill(String(order))
  }

  await startEntry('Fixture Personal Interest', 70)
  await page.getByRole('textbox', { name: /^Deskripsi lengkap \(EN\)/ }).fill('Long-form gallery detail from Decap.')
  await page.getByRole('textbox', { name: /^Kategori \(EN\)/ }).fill('Fixture category')
  await page.getByRole('combobox', { name: /^Ikon/ }).click()
  await page.getByRole('option', { name: 'Fotografi', exact: true }).click()
  await upload(page, /choose an image|choose image/i, { ...image, name: 'fixture-interest-cover.png' })
  await page.getByRole('textbox', { name: /^Teks alternatif sampul \(EN\)/ }).fill('Synthetic hobby cover')
  await page.getByRole('button', { name: /^Add galeri gambar$/i }).click()
  await upload(page, /choose an image|choose image/i, {
    name: 'fixture-interest-gallery.gif', mimeType: 'image/gif',
    buffer: Buffer.from('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', 'base64'),
  })
  await page.getByLabel('Teks alternatif (EN)', { exact: true }).fill('Synthetic hobby gallery image')
  await publish(page)

  await openCollection(page, 'hobbies', 'Hobi atau minat')
  const longTitle = 'Fixture Interest Without Media ' + 'UnbrokenTitle'.repeat(6)
  await startEntry(longTitle, 25)
  await publish(page)

  // A fresh visit verifies the saved collection without depending on Vite HMR timing.
  await website.reload()
  await expect(navLink).toBeVisible()
  await journeyLink.click()
  await expect(journeyLink).toHaveAttribute('aria-current', 'location')
  await expect(navLink).toHaveAttribute('aria-current', 'location')
  await expect(section.getByText('The interests and activities that keep me creative, balanced, and inspired beyond academics.')).toBeVisible()
  await website.getByRole('button', { name: 'Switch language to Bahasa Indonesia' }).click()
  await expect(section.getByText('Minat dan kegiatan yang membantu saya tetap kreatif, seimbang, dan terinspirasi di luar kegiatan akademik.')).toBeVisible()
  await website.getByRole('button', { name: 'Ganti bahasa ke English' }).click()
  await expect(section.locator('article h3')).toHaveText([longTitle, 'Fixture Personal Interest'])
  await expect(section.getByText('Fixture category')).toBeVisible()
  await expect(section.locator('.hobby-meta .lucide-camera')).toBeAttached()
  const cover = section.getByRole('img', { name: 'Synthetic hobby cover' })
  await expect(cover).toBeVisible()
  await expect.poll(() => cover.evaluate(element => element.naturalWidth)).toBeGreaterThan(0)
  await section.screenshot({ path: testInfo.outputPath('hobbies-fixture-desktop.png'), animations: 'disabled' })

  const open = section.getByRole('button', { name: 'Explore Fixture Personal Interest' })
  await open.click()
  const dialog = website.getByRole('dialog', { name: 'Fixture Personal Interest' })
  await expect(dialog.getByText('Long-form gallery detail from Decap.')).toBeVisible()
  const gallery = dialog.getByRole('img', { name: 'Synthetic hobby gallery image' })
  await expect.poll(() => gallery.evaluate(element => element.naturalWidth)).toBeGreaterThan(0)
  await website.keyboard.press('Escape')
  await expect(open).toBeFocused()

  await website.setViewportSize({ width: 320, height: 820 })
  await website.getByRole('button', { name: 'Switch to light theme' }).click()
  expect(await website.evaluate(() => globalThis.document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
  await section.screenshot({ path: testInfo.outputPath('hobbies-fixture-mobile.png'), animations: 'disabled' })

  await openCollection(page, 'hobbies', 'Hobi atau minat', 'fixture-personal-interest')
  await page.getByLabel('Nama hobi (EN)', { exact: true }).fill('Updated Personal Interest')
  await page.getByRole('spinbutton', { name: /^Urutan tampil/ }).fill('1')
  await publish(page)
  await expect(page).toHaveURL(/entries\/fixture-personal-interest$/)
  await expect(section.locator('article h3')).toHaveText(['Updated Personal Interest', longTitle])

  page.once('dialog', dialog => dialog.accept())
  const deleted = page.waitForResponse(response => response.url().includes('/admin/local-api/api/v1')
    && ['deleteFile', 'deleteFiles'].includes(response.request().postDataJSON()?.action))
  await page.getByRole('button', { name: /delete entry/i }).click()
  expect((await deleted).ok()).toBe(true)
  await expect(page).toHaveURL(/collections\/hobbies$/)
  await expect(section.locator('article h3')).toHaveText([longTitle])

  await page.locator('a[href*="/entries/fixture-interest-without-media"]').click()
  await toggle(page, 'Tampilkan di portofolio')
  await publish(page)
  await expect(section).toHaveCount(0)
  await website.getByRole('button', { name: 'Open menu' }).click()
  await expect(navLink).toHaveCount(0)
  await expect(website.getByRole('navigation', { name: 'Footer navigation' })
    .getByRole('link', { name: 'Beyond Engineering' })).toHaveCount(0)
  await website.getByRole('button', { name: 'Close menu' }).click()
  await journey.getByRole('button', { name: /^Section map/ }).click()
  await expect(journeyLink).toHaveCount(0)
})
