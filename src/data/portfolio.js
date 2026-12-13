import aboutFile from '../content/about.json'
import contactFile from '../content/contact.json'
import cvFile from '../content/cv.json'
import profileFile from '../content/profile.json'
import settingsFile from '../content/settings.json'
import publicAssets from 'virtual:portfolio-assets'
import { translator } from '../i18n/messages.js'
import { assetPath, dateValue, emailAddress, labels, list, record, secureUrl, text } from './validation.js'

const collectionFiles = import.meta.glob('../content/*/*.json', { eager: true, import: 'default' })
const assetSet = new Set(publicAssets)

function media(value, kind = 'image') {
  const path = assetPath(value, kind)
  return assetSet.has(path) ? path : ''
}

function normalizedLinks(value, language) {
  const links = list(value).map(record).map(link => ({
    label: (language === 'id' && text(link.labelId)) || text(link.label), url: secureUrl(link.url),
  }))
    .filter(link => link.label && link.url)
  return [...new Map(links.map(link => [link.url, link])).values()]
}

function imageList(value, language) {
  return list(value).map(record).map(item => ({
    image: media(item.image), alt: (language === 'id' && text(item.altId)) || text(item.alt),
  }))
    .filter(item => item.image)
}

function loadCollection(folderName, encode) {
  const folder = '../content/' + folderName + '/'
  return Object.entries(collectionFiles)
    .filter(([path]) => path.startsWith(folder))
    .map(([path, value]) => [path, record(value)])
    .filter(([, entry]) => entry.visible === undefined || entry.visible === true)
    .map(([path, entry]) => ({
      ...encode(entry),
      id: path.slice(folder.length, -'.json'.length),
      order: Number.isSafeInteger(entry.order) && entry.order >= 0 ? entry.order : 1000,
    }))
    .filter(entry => entry.title)
    .sort((first, second) => first.order - second.order || first.id.localeCompare(second.id, 'en'))
}

function period(entry, active) {
  const start = dateValue(entry.startDate)
  const end = dateValue(entry.endDate)
  return {
    start,
    end: !active && (!start || end >= start || start.startsWith(end)) ? end : '',
    active,
  }
}

function translations(entry, language) {
  return language === 'id' ? record(entry.indonesian) : {}
}

function translatedText(entry, field, language) {
  return text(translations(entry, language)[field]) || text(entry[field])
}

function translatedList(entry, field, language) {
  const localized = labels(translations(entry, language)[field])
  return localized.length ? localized : labels(entry[field])
}

function projectCategories(entry, language) {
  const localized = new Map(list(translations(entry, language).categories).map(record).map(item => [
    labels([item.source])[0]?.toLowerCase(), text(item.label),
  ]))
  return labels(entry.categories).map(source => {
    const key = source.toLowerCase()
    const label = localized.get(key)
    return { key, label: label || source, localized: Boolean(label) }
  })
}

const profile = record(profileFile)
const about = record(aboutFile)
const contact = record(contactFile)
const cv = record(cvFile)
const settings = record(settingsFile)
export function getPortfolio(language) {
  const t = translator(language)
  const copy = (entry, field) => translatedText(entry, field, language)
  const items = (entry, field) => translatedList(entry, field, language)
  const professionalLinks = normalizedLinks([
    { label: 'GitHub', url: contact.github },
    { label: 'LinkedIn', url: contact.linkedin },
    ...list(contact.links),
  ], language)

  return {
    profile: {
      name: text(profile.name) || t('Personal Digital CV'), tagline: copy(profile, 'tagline'),
      summary: copy(profile, 'summary'), portrait: media(profile.portrait),
      portraitAlt: copy(profile, 'portraitAlt'), location: copy(profile, 'location'),
      links: normalizedLinks(profile.socialLinks, language),
    },
    about: {
      background: copy(about, 'background'), interests: items(about, 'interests'),
      characteristics: items(about, 'characteristics'), careerGoals: copy(about, 'careerGoals'),
    },
    education: loadCollection('education', entry => ({
      title: text(entry.institution), subtitle: copy(entry, 'program'), ...period(entry, entry.current === true),
      description: copy(entry, 'description'), image: media(entry.logo), imageAlt: copy(entry, 'logoAlt'),
    })),
    skills: loadCollection('skills', entry => ({
      title: copy(entry, 'name'), sourceTitle: text(entry.name),
      category: copy(entry, 'category').replace(/\s+/g, ' '),
      categoryKey: text(entry.category).replace(/\s+/g, ' ').toLowerCase(),
      description: copy(entry, 'description'), iconKey: text(entry.iconKey),
    })).filter(entry => entry.categoryKey),
    experience: loadCollection('experience', entry => ({
      title: text(entry.organization), subtitle: copy(entry, 'role'), category: copy(entry, 'category'),
      ...period(entry, entry.ongoing === true), responsibilities: items(entry, 'responsibilities'),
      contributions: items(entry, 'contributions'), images: imageList(entry.images, language),
    })),
    projects: loadCollection('projects', entry => {
      const categoryOptions = projectCategories(entry, language)
      return {
        title: copy(entry, 'title'), summary: copy(entry, 'summary'), description: copy(entry, 'description'),
        background: copy(entry, 'background'), objectives: items(entry, 'objectives'), contribution: copy(entry, 'contribution'),
        categories: labels(categoryOptions.map(item => item.label)), categoryOptions,
        stack: labels(entry.stack), cover: media(entry.cover), coverAlt: copy(entry, 'coverAlt'),
        gallery: imageList(entry.gallery, language), status: copy(entry, 'status'),
        date: dateValue(entry.date), featured: entry.featured === true,
        links: normalizedLinks([
          { label: t('Repository'), url: entry.repositoryUrl }, { label: t('Live demo'), url: entry.demoUrl },
          { label: t('Documentation'), url: entry.documentationUrl },
        ], language),
        results: copy(entry, 'results'),
      }
    }),
    certificates: loadCollection('certificates', entry => ({
      title: text(entry.title), issuer: text(entry.issuer), date: dateValue(entry.issueDate),
      expiration: dateValue(entry.expirationDate), image: media(entry.image), imageAlt: copy(entry, 'imageAlt'),
      url: secureUrl(entry.credentialUrl), category: copy(entry, 'category'), description: copy(entry, 'description'),
    })),
    achievements: loadCollection('achievements', entry => ({
      title: copy(entry, 'title'), issuer: text(entry.issuer), date: dateValue(entry.date), image: media(entry.image),
      imageAlt: copy(entry, 'imageAlt'), url: secureUrl(entry.url), category: copy(entry, 'category'),
      description: copy(entry, 'description'),
    })),
    hobbies: loadCollection('hobbies', entry => ({
      title: copy(entry, 'name'), summary: copy(entry, 'summary'), description: copy(entry, 'description'),
      category: copy(entry, 'category'), cover: media(entry.cover), coverAlt: copy(entry, 'coverAlt'),
      gallery: imageList(entry.gallery, language), iconKey: text(entry.iconKey),
    })),
    contact: { email: emailAddress(contact.email), description: copy(contact, 'description'), links: professionalLinks },
    cv: { url: cv.showDownload === true ? media(cv.file, 'pdf') : '', updatedDate: dateValue(cv.updatedDate) },
    settings: {
      footerText: copy(settings, 'footerText'), showAchievements: settings.showAchievements === true,
      siteTitle: copy(settings, 'siteTitle') || ((text(profile.name) || t('Personal Digital CV')) + ' | ' + t('Personal Portfolio')),
      metaDescription: copy(settings, 'metaDescription') || t('An engineering portfolio exploring the Internet of Things, artificial intelligence, and telecommunications.'),
    },
  }
}
