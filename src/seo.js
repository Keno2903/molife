import { email, instagramUrl, location, mapUrl, media } from './content.js'
import { siteName, siteOrigin } from './routes.js'

const logo = siteOrigin + media + 'logo.svg'
const defaultImage = siteOrigin + media + 'gallery-explorado.jpg'
const businessId = siteOrigin + '/#molife'
const publisher = { '@type': 'Organization', name: siteName, url: siteOrigin + '/', logo }

function structuredData(route) {
  const context = { '@context': 'https://schema.org' }

  if (route.page === 'home') {
    return {
      ...context,
      '@graph': [
        { '@type': 'WebSite', '@id': siteOrigin + '/#website', url: siteOrigin + '/', name: siteName, inLanguage: 'de-DE' },
        {
          '@type': 'LocalBusiness',
          '@id': businessId,
          name: siteName,
          url: siteOrigin + '/',
          description: route.description,
          image: defaultImage,
          logo,
          email,
          address: {
            '@type': 'PostalAddress',
            streetAddress: location.street,
            postalCode: location.postalCode,
            addressLocality: location.city,
            addressCountry: 'DE',
          },
          openingHoursSpecification: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            opens: location.opens,
            closes: location.closes,
          },
          hasMap: mapUrl,
          sameAs: [instagramUrl],
        },
      ],
    }
  }

  if (route.post) {
    const { title, date, summary, photo } = route.post
    return {
      ...context,
      '@type': 'BlogPosting',
      headline: title,
      description: summary,
      mainEntityOfPage: siteOrigin + route.path,
      datePublished: date,
      inLanguage: 'de-DE',
      publisher,
      author: publisher,
      ...(photo && { image: [siteOrigin + media + photo.file] }),
    }
  }

  return null
}

function meta(attribute, key, content) {
  return { tag: 'meta', attrs: { [attribute]: key, content }, injectTo: 'head' }
}

export function headTags(route) {
  const tags = [
    { tag: 'title', children: route.title.replaceAll('&', '&amp;').replaceAll('<', '&lt;'), injectTo: 'head' },
    meta('name', 'description', route.description),
  ]

  if (route.noindex) return [...tags, meta('name', 'robots', 'noindex')]

  const url = siteOrigin + route.path
  const image = route.post?.photo ? siteOrigin + media + route.post.photo.file : defaultImage
  tags.push(
    { tag: 'link', attrs: { rel: 'canonical', href: url }, injectTo: 'head' },
    meta('name', 'robots', 'max-image-preview:large'),
    meta('property', 'og:type', route.post ? 'article' : 'website'),
    meta('property', 'og:locale', 'de_DE'),
    meta('property', 'og:site_name', siteName),
    meta('property', 'og:title', route.title),
    meta('property', 'og:description', route.description),
    meta('property', 'og:url', url),
    meta('property', 'og:image', image),
    meta('name', 'twitter:card', 'summary_large_image'),
  )

  const data = structuredData(route)
  if (data) {
    tags.push({
      tag: 'script',
      attrs: { type: 'application/ld+json' },
      children: JSON.stringify(data).replaceAll('<', '\\u003c'),
      injectTo: 'head',
    })
  }

  return tags
}
