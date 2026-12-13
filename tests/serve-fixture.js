import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { cp, mkdir, mkdtemp, symlink, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { setTimeout as delay } from 'node:timers/promises'
import { join } from 'node:path'
import process from 'node:process'
import { createServer } from 'vite'

const workspace = process.cwd()
const fixture = await mkdtemp(join(tmpdir(), 'portfolio-cms-qa-'))
for (const name of ['src', 'public/admin', 'public/favicon.svg', 'index.html', 'package.json']) {
  await cp(join(workspace, name), join(fixture, name), {
    recursive: true,
    filter: path => path !== join(workspace, 'src', 'content'),
  })
}

for (const name of ['education', 'experience', 'skills', 'projects', 'certificates', 'achievements', 'hobbies']) {
  await mkdir(join(fixture, 'src', 'content', name), { recursive: true })
}
await mkdir(join(fixture, 'public', 'uploads'), { recursive: true })

const seed = {
  'profile.json': { name: 'Fixture Portfolio Owner', tagline: 'Fixture tagline', summary: 'Fixture introduction.' },
  'about.json': {
    interests: ['First fixture interest', 'Second fixture interest', 'Third fixture interest'],
    indonesian: { interests: ['Minat uji pertama', 'Minat uji kedua', 'Minat uji ketiga'] },
  },
  'contact.json': {},
  'cv.json': {},
  'settings.json': {},
  'achievements/fixture.json': { title: 'Fixture Achievement', issuer: 'Local QA fixture' },
  'projects/aigenta.json': {
    title: 'AIGENTA — AIoT Smart Irrigation System',
    status: 'In Development',
    summary: 'Featured project used for automated layout and CMS tests.',
    description: 'This synthetic project checks that longer descriptions are still readable at narrow widths. '.repeat(7),
    objectives: ['Fixture objective', 'Second fixture objective', 'Third fixture objective'],
    categories: ['IoT', 'AI / ML'],
    indonesian: {
      summary: 'Ringkasan proyek unggulan untuk pengujian.',
      categories: [{ source: 'AI / ML', label: 'Kecerdasan Buatan dan Pembelajaran Mesin' }],
    },
    featured: true,
    order: 10,
  },
  'projects/ai-case-challenge.json': {
    title: 'AI Case Challenge — Machine Learning Project',
    summary: 'Secondary project used for automated layout and CMS tests.',
    categories: ['AI / ML'],
    order: 20,
  },
}
for (const [file, data] of Object.entries(seed)) {
  await writeFile(join(fixture, 'src', 'content', file), JSON.stringify(data, null, 2))
}

await symlink(join(workspace, 'node_modules'), join(fixture, 'node_modules'), 'junction')

process.env.PORTFOLIO_CMS_PROXY_PORT = '8182'
const proxy = spawn(process.execPath, [join(workspace, 'scripts/cms-proxy.js')], {
  cwd: fixture, env: process.env, stdio: 'inherit', windowsHide: true,
})

const proxyUrl = 'http://127.0.0.1:8182/api/v1'
let ready = false
for (let attempt = 0; attempt < 100 && !ready; attempt++) {
  try {
    const response = await globalThis.fetch(proxyUrl, {
      method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action: 'info' }),
    })
    ready = response.ok && (await response.json()).type === 'local_fs'
  } catch { /* Wait for the child process to bind. */ }
  if (!ready) await delay(200)
}
if (!ready) {
  proxy.kill()
  throw new Error('The isolated Decap proxy did not start.')
}

const vite = await createServer({
  root: fixture,
  configFile: join(workspace, 'vite.config.js'),
  server: { host: '127.0.0.1', port: 5181, strictPort: true },
})
await vite.listen()
const cleanup = () => {
  proxy.kill()
  void vite.close()
}
process.on('SIGINT', cleanup)
process.on('SIGTERM', cleanup)
await once(proxy, 'exit')
await vite.close()
