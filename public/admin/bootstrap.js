const { document, location, fetch, localStorage } = globalThis
const root = document.documentElement
const mode = root.dataset.localCms
const production = !mode && location.origin === 'https://nirwan-personal-digital-cv.vercel.app'
const status = document.getElementById('editor-status')
const message = document.getElementById('editor-message')
const form = document.getElementById('editor-pin-form')
const pin = document.getElementById('editor-pin')
const unlock = document.getElementById('editor-unlock')
const lock = document.getElementById('editor-lock')
const languageButton = document.getElementById('editor-language')
const feedback = document.getElementById('editor-feedback')

const translations = {
  en: {
    title: 'Portfolio editor',
    locked: 'Enter the PIN to open the local editor.',
    loading: 'Opening the local editor…',
    productionLoading: 'Opening the portfolio editor…',
    productionError: 'The portfolio editor could not load. Reload the page to try again.',
    pending: 'Production editing is available on the portfolio site.',
    label: 'Development PIN',
    unlock: 'Unlock editor',
    lock: 'Lock editor',
    back: 'Back to portfolio',
    incorrect: 'Incorrect PIN. Try again.',
    unavailable: 'Could not unlock the editor. Try again.',
    proxy: 'Run the local CMS proxy with npm run cms:proxy, then reload this page.',
    switchLanguage: 'Switch language to Bahasa Indonesia',
  },
  id: {
    title: 'Editor konten portofolio',
    locked: 'Masukkan PIN untuk membuka editor lokal.',
    loading: 'Membuka editor lokal…',
    productionLoading: 'Membuka editor portofolio…',
    productionError: 'Editor portofolio tidak dapat dimuat. Muat ulang halaman untuk mencoba lagi.',
    pending: 'Editor produksi tersedia di situs portofolio.',
    label: 'PIN pengembangan',
    unlock: 'Buka editor',
    lock: 'Kunci editor',
    back: 'Kembali ke portofolio',
    incorrect: 'PIN salah. Coba lagi.',
    unavailable: 'Editor tidak dapat dibuka. Coba lagi.',
    proxy: 'Jalankan proxy CMS lokal dengan npm run cms:proxy, lalu muat ulang halaman ini.',
    switchLanguage: 'Ganti bahasa ke English',
  },
}

let language = 'en'
let messageKey = { locked: 'locked', unlocked: 'loading' }[mode] ?? (production ? 'productionLoading' : 'pending')
let feedbackKey = ''
try {
  if (localStorage.getItem('portfolio-language') === 'id') language = 'id'
  if (localStorage.getItem('portfolio-theme') === 'light') root.dataset.theme = 'light'
} catch { /* Preferences are optional. */ }

function render() {
  const copy = translations[language]
  root.lang = language
  document.title = copy.title
  document.getElementById('editor-title').textContent = copy.title
  message.textContent = copy[messageKey]
  form.querySelector('label').textContent = copy.label
  unlock.textContent = copy.unlock
  lock.textContent = copy.lock
  document.getElementById('editor-back').textContent = copy.back
  feedback.textContent = copy[feedbackKey] ?? ''
  languageButton.textContent = language === 'en' ? 'ID' : 'EN'
  languageButton.setAttribute('aria-label', copy.switchLanguage)
}

languageButton.hidden = false
languageButton.addEventListener('click', () => {
  language = language === 'en' ? 'id' : 'en'
  try { localStorage.setItem('portfolio-language', language) } catch { /* Preferences are optional. */ }
  render()
})

function showProxyMessage() {
  messageKey = 'proxy'
  status.hidden = false
  render()
}

async function startLocalEditor() {
  const probe = await fetch('/admin/local-api/api/v1', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'info' }),
  })
  const proxy = probe.ok ? await probe.json() : {}
  if (typeof proxy.repo !== 'string' || !Array.isArray(proxy.publish_modes) || typeof proxy.type !== 'string') {
    showProxyMessage()
    return
  }
  await startEditor({
    config: {
      backend: { name: 'git-gateway' },
      local_backend: { url: location.origin + '/admin/local-api/api/v1' },
    },
  }, '/src/data/validation.js')
}

async function startEditor(options, validationUrl) {
  // Decap's standalone bundle includes its own editor runtime.
  globalThis.CMS_MANUAL_INIT = true
  const script = document.createElement('script')
  script.src = '/admin/vendor/decap-cms.js'
  await new Promise((resolve, reject) => {
    script.onload = resolve
    script.onerror = reject
    document.head.append(script)
  })
  const validation = await import(validationUrl)
  const cms = globalThis.CMS
  cms.registerEventListener({
    name: 'preSave',
    handler: ({ entry }) => {
      const data = entry.get('data')
      const record = data.toJS()
      for (const field of ['startDate', 'endDate', 'date', 'issueDate', 'expirationDate', 'updatedDate']) {
        if (record[field] && !validation.dateValue(record[field])) throw new Error('Masukkan tanggal kalender yang valid untuk ' + field + '.')
      }
      if (!record.current && !record.ongoing && record.startDate && record.endDate
        && record.endDate < record.startDate && !record.startDate.startsWith(record.endDate)) {
        throw new Error('Tanggal selesai harus sama dengan atau setelah tanggal mulai.')
      }
      const urls = ['github', 'linkedin', 'repositoryUrl', 'demoUrl', 'documentationUrl', 'credentialUrl', 'url']
      for (const field of urls) {
        if (record[field] && !validation.secureUrl(record[field])) throw new Error('Masukkan URL HTTPS yang valid untuk ' + field + '.')
      }
      for (const link of [...validation.list(record.links), ...validation.list(record.socialLinks)]) {
        if (link.url && !validation.secureUrl(link.url)) throw new Error('Gunakan URL HTTPS yang valid untuk setiap tautan profesional.')
      }
      for (const field of ['portrait', 'logo', 'cover', 'image', 'socialImage']) {
        if (record[field] && !validation.assetPath(record[field], 'image')) throw new Error('Pilih gambar lokal dengan format yang didukung untuk ' + field + '.')
      }
      for (const item of [...validation.list(record.gallery), ...validation.list(record.images)]) {
        if (item.image && !validation.assetPath(item.image, 'image')) throw new Error('Gunakan gambar lokal dengan format yang didukung di galeri.')
      }
      const cvPath = validation.text(record.file) || validation.text(record.file?.path)
      if (record.file && !validation.assetPath(cvPath, 'pdf')) throw new Error('Pilih berkas PDF lokal untuk CV.')
      if (record.showDownload && !record.file) throw new Error('Pilih berkas PDF sebelum mengaktifkan unduhan.')
      return data
    },
  })
  status.hidden = true
  cms.init(options)
}

render()
if (mode === 'locked') {
  form.hidden = false
  form.addEventListener('submit', async event => {
    event.preventDefault()
    unlock.disabled = true
    feedbackKey = ''
    pin.removeAttribute('aria-invalid')
    render()
    try {
      const response = await fetch('/admin/local-unlock', {
        method: 'POST',
        headers: { 'X-Portfolio-Dev-Pin': pin.value },
      })
      if (response.status === 204) {
        location.reload()
        return
      }
      feedbackKey = response.status === 401 ? 'incorrect' : 'unavailable'
    } catch {
      feedbackKey = 'unavailable'
    }
    unlock.disabled = false
    pin.setAttribute('aria-invalid', String(feedbackKey === 'incorrect'))
    pin.select()
    render()
  })
} else if (mode === 'unlocked') {
  lock.hidden = false
  lock.addEventListener('click', async () => {
    const response = await fetch('/admin/local-lock', { method: 'POST' })
    if (response.status === 204) location.replace('/admin/')
  })
  globalThis.addEventListener('pageshow', event => {
    if (event.persisted) location.reload()
  })
  startLocalEditor().catch(showProxyMessage)
} else if (production) {
  startEditor({}, '/admin/vendor/validation.js').catch(() => {
    messageKey = 'productionError'
    status.hidden = false
    render()
  })
}
