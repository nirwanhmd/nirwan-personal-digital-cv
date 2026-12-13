import { createReadStream, closeSync, existsSync, openSync, readdirSync, readFileSync, readSync } from 'node:fs'
import { createRequire } from 'node:module'
import { randomBytes } from 'node:crypto'
import { dirname, join, relative, sep } from 'node:path'
import process from 'node:process'
import { URL } from 'node:url'
import { Buffer } from 'node:buffer'
import { assetPath, record, secureUrl, text } from '../src/data/validation.js'

const require = createRequire(import.meta.url)
const assetModule = '\0portfolio-assets'
const assetDirectories = ['uploads', 'images', 'documents']
export const cmsProxyPort = process.env.PORTFOLIO_CMS_PROXY_PORT || '8081'

function hasPdfHeader(file) {
  const handle = openSync(file, 'r')
  try {
    const bytes = Buffer.alloc(5)
    return readSync(handle, bytes) === 5 && bytes.toString('ascii') === '%PDF-'
  } finally {
    closeSync(handle)
  }
}

function assets(publicDir) {
  const output = []
  function readDirectory(directory) {
    if (!existsSync(directory)) return
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const file = join(directory, entry.name)
      if (entry.isDirectory()) readDirectory(file)
      if (!entry.isFile()) continue
      const url = '/' + relative(publicDir, file).split(sep).map(encodeURIComponent).join('/')
      const image = assetPath(url, 'image')
      const pdf = assetPath(url, 'pdf')
      if (image) output.push(image)
      if (pdf && hasPdfHeader(file)) output.push(pdf)
    }
  }
  for (const directory of assetDirectories) readDirectory(join(publicDir, directory))
  return output.sort()
}

function readRecord(root, name) {
  return record(JSON.parse(readFileSync(join(root, 'src', 'content', name + '.json'), 'utf8')))
}

function escapeHtml(value) {
  const escaped = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
  return value.replace(/[&<>"']/g, character => escaped[character])
}

function siteMetadata(config, html) {
  const settings = readRecord(config.root, 'settings')
  const profile = readRecord(config.root, 'profile')
  const title = text(settings.siteTitle) || (text(profile.name) || 'Personal Digital CV') + ' | Personal Portfolio'
  const description = text(settings.metaDescription) || 'An engineering portfolio exploring the Internet of Things, artificial intelligence, and telecommunications.'
  const configured = secureUrl(process.env.PORTFOLIO_SITE_ORIGIN)
  const origin = configured ? new URL(configured).origin : ''
  const image = assetPath(settings.socialImage, 'image')
  const tags = [
    '<meta name="description" content="' + escapeHtml(description) + '">',
    '<meta property="og:title" content="' + escapeHtml(title) + '">',
    '<meta property="og:description" content="' + escapeHtml(description) + '">',
    '<meta property="og:type" content="website">',
  ]
  if (origin) {
    tags.push('<meta property="og:url" content="' + escapeHtml(origin + '/') + '">')
    tags.push('<link rel="canonical" href="' + escapeHtml(origin + '/') + '">')
    if (image && assets(config.publicDir).includes(image)) {
      tags.push('<meta property="og:image" content="' + escapeHtml(new URL(image, origin).href) + '">')
    }
  }
  return html.replace(/<title>[^<]*<\/title>/, () => '<title>' + escapeHtml(title) + '</title>')
    .replace('</head>', () => '  ' + tags.join('\n    ') + '\n  </head>')
}

function allowLocalRequest(request) {
  return ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(request.socket.remoteAddress)
    && /^(?:localhost|127\.0\.0\.1)(?::\d+)?$/.test(request.headers.host ?? '')
    && (!request.headers.origin || request.headers.origin === 'http://' + request.headers.host)
}

export function portfolioPlugin() {
  let config
  return {
    name: 'portfolio-content',
    configResolved(resolved) { config = resolved },
    resolveId(id) { if (id === 'virtual:portfolio-assets') return assetModule },
    load(id) { if (id === assetModule) return 'export default ' + JSON.stringify(assets(config.publicDir)) },
    transformIndexHtml(html, context) {
      return context.path === '/index.html' || context.path === '/' ? siteMetadata(config, html) : html
    },
    generateBundle() {
      const vendorDirectory = join(dirname(require.resolve('decap-cms/package.json')), 'dist')
      for (const filename of readdirSync(vendorDirectory)) {
        if (!/(?:^|\.)decap-cms\.js$|\.wasm$|^cms\.css$/.test(filename)) continue
        this.emitFile({
          type: 'asset',
          fileName: 'admin/vendor/' + filename,
          source: readFileSync(join(vendorDirectory, filename)),
        })
      }
      this.emitFile({
        type: 'asset',
        fileName: 'admin/vendor/validation.js',
        source: readFileSync(new URL('../src/data/validation.js', import.meta.url)),
      })
    },
    configureServer(server) {
      const vendorDirectory = dirname(require.resolve('decap-cms/package.json'))
      const sessions = new Set()
      server.middlewares.use((request, response, next) => {
        const path = request.url.split('?')[0]
        const local = allowLocalRequest(request)
        const session = request.headers.cookie?.match(/(?:^|;\s*)portfolio-cms=([a-f0-9]{64})(?:;|$)/)?.[1]
        const unlocked = local && sessions.has(session)
        if (path === '/admin/local-unlock' || path === '/admin/local-lock') {
          response.setHeader('Cache-Control', 'no-store')
          if (!local || request.method !== 'POST') return response.writeHead(403).end()
          const cookieOptions = '; Path=/admin; HttpOnly; SameSite=Strict'
          if (path === '/admin/local-lock') {
            sessions.delete(session)
            response.setHeader('Set-Cookie', 'portfolio-cms=; Max-Age=0' + cookieOptions)
          } else {
            if (request.headers['x-portfolio-dev-pin'] !== '00000') return response.writeHead(401).end()
            sessions.delete(session)
            const token = randomBytes(32).toString('hex')
            sessions.add(token)
            response.setHeader('Set-Cookie', 'portfolio-cms=' + token + cookieOptions)
          }
          return response.writeHead(204).end()
        }
        if (path === '/admin' || path === '/admin/' || path === '/admin/index.html') {
          response.setHeader('Content-Type', 'text/html; charset=utf-8')
          response.setHeader('Cache-Control', 'no-store')
          const html = readFileSync(join(config.publicDir, 'admin', 'index.html'), 'utf8')
          const mode = unlocked ? 'unlocked' : 'locked'
          response.end(local ? html.replace('<html lang="en">', '<html lang="en" data-local-cms="' + mode + '">') : html)
          return
        }
        const vendor = path.startsWith('/admin/vendor/')
        const proxy = path.startsWith('/admin/local-api/')
        if (!vendor && !proxy) return next()
        if (!local) {
          response.writeHead(403).end('The local CMS accepts loopback requests only.')
          return
        }
        if (!unlocked) return response.writeHead(401).end()
        if (proxy) return next()
        const filename = path.slice('/admin/vendor/'.length)
        if (!/^(?:[\w-]+\.)*[\w-]+\.(js|css|wasm)$/.test(filename)) return response.writeHead(404).end()
        const file = join(vendorDirectory, 'dist', filename)
        if (!existsSync(file)) return response.writeHead(404).end()
        const mime = filename.endsWith('.wasm') ? 'application/wasm' : filename.endsWith('.css') ? 'text/css' : 'text/javascript'
        response.setHeader('Content-Type', mime)
        createReadStream(file).pipe(response)
      })

      function refreshAssets(path) {
        const [folder] = relative(config.publicDir, path).split(sep)
        if (!assetDirectories.includes(folder)) return
        const module = server.moduleGraph.getModuleById(assetModule)
        if (module) server.moduleGraph.invalidateModule(module)
        server.ws.send({ type: 'full-reload', path: '*' })
      }
      for (const event of ['add', 'unlink', 'change']) server.watcher.on(event, refreshAssets)
    },
  }
}
