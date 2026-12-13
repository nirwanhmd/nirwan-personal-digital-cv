import translations from './id.json'

export function translator(language) {
  return (message = '', values = {}) => {
    const template = language === 'id' && Object.hasOwn(translations, message) ? translations[message] : message
    return template.replace(/\{(\w+)\}/g, (token, key) => values[key] ?? token)
  }
}

const dateFormats = Object.fromEntries(['en', 'id'].map(language => {
  const locale = language === 'id' ? 'id-ID' : 'en-GB'
  const options = { month: 'short', year: 'numeric', timeZone: 'UTC' }
  return [language, {
    month: new Intl.DateTimeFormat(locale, options),
    day: new Intl.DateTimeFormat(locale, { ...options, day: 'numeric' }),
  }]
}))

export function formatDate(value, language, keepEnglishIso = false) {
  if (!value || value.length === 4 || (language === 'en' && keepEnglishIso)) return value
  const monthOnly = value.length === 7
  const date = new Date((monthOnly ? value + '-01' : value) + 'T00:00:00Z')
  return dateFormats[language][monthOnly ? 'month' : 'day'].format(date)
}
