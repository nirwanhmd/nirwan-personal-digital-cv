export function text(value) {
  return typeof value === 'string' ? value.trim() : ''
}

export function record(value) {
  return value && typeof value === 'object' && !Array.isArray(value) ? value : {}
}

export function list(value) {
  return Array.isArray(value) ? value : []
}

export function labels(value) {
  const unique = new Map()
  for (const item of list(value)) {
    const label = text(item).replace(/\s+/g, ' ')
    if (label && !unique.has(label.toLowerCase())) unique.set(label.toLowerCase(), label)
  }
  return [...unique.values()]
}

function hasControlCharacters(value) {
  return [...value].some(character => character.charCodeAt(0) < 32 || character.charCodeAt(0) === 127)
}

export function secureUrl(value) {
  const input = text(value)
  if (!/^https:\/\//i.test(input) || (/[\s\\]/.test(input) || hasControlCharacters(input))) return ''
  try {
    const url = new URL(input)
    return url.hostname && !url.username && !url.password ? url.href : ''
  } catch {
    return ''
  }
}

export function emailAddress(value) {
  const email = text(value)
  return /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email) ? email : ''
}

const extensions = {
  image: /\.(avif|webp|png|jpe?g|gif)$/i,
  pdf: /\.pdf$/i,
}

export function assetPath(value, kind) {
  const input = text(value)
  if (!/^\/(uploads|images|documents)\//.test(input)) return ''
  try {
    const segments = input.slice(1).split('/').map(decodeURIComponent)
    if (segments.some(part => !part || part === '.' || part === '..' || (/[<>:"/\\|?*#%]/.test(part) || hasControlCharacters(part)))) return ''
    if (!extensions[kind]?.test(segments.at(-1))) return ''
    return '/' + segments.map(encodeURIComponent).join('/')
  } catch {
    return ''
  }
}

export function dateValue(value) {
  const date = text(value)
  if (!/^\d{4}(?:-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12]\d|3[01]))?)?$/.test(date)) return ''
  const full = date.split('-').concat('01', '01').slice(0, 3).join('-')
  const parsed = new Date(full + 'T00:00:00Z')
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().startsWith(full) ? date : ''
}
