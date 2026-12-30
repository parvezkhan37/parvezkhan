// Search and link-preview details. Page content itself lives in src/data.js.
import { awards, education, profile, skills } from './src/data.js'

const name = profile.name.join(' ')
const title = `${name} | Java Full Stack Developer, Thane`
const description =
  `${name} is a Java full stack developer in Thane, Maharashtra. Banking and payments software at TBX (formerly Transbnk) with Spring Boot, Angular and React.`

// Vercel supplies the production domain at build time. Set SITE_URL to override it.
const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || ''
export const siteUrl = host ? `${host.startsWith('http') ? host : `https://${host}`}`.replace(/\/+$/, '') + '/' : ''

const id = (hash) => `${siteUrl}#${hash}`
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': id('website'), ...(siteUrl && { url: siteUrl }), name, inLanguage: 'en-IN' },
    {
      '@type': 'ProfilePage', '@id': id('page'), ...(siteUrl && { url: siteUrl }), name: title, description,
      isPartOf: { '@id': id('website') }, mainEntity: { '@id': id('person') },
    },
    {
      '@type': 'Person', '@id': id('person'), name, ...(siteUrl && { url: siteUrl }),
      givenName: 'Parvez', familyName: 'Khan', alternateName: ['Parvez Khan', 'Parvez Musharraf'],
      jobTitle: 'Java Full Stack Developer', description,
      address: { '@type': 'PostalAddress', addressLocality: 'Thane', addressRegion: 'Maharashtra', addressCountry: 'IN' },
      worksFor: { '@type': 'Organization', name: 'TBX', alternateName: 'Transbnk' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: education[0].place.split(',')[0] },
      award: awards.map((a) => `${a.title} (${a.date})`),
      knowsAbout: skills.filter(([g]) => ['Languages', 'Backend', 'Concurrency', 'Frontend', 'Databases'].includes(g)).flatMap(([, s]) => s),
      sameAs: [profile.linkedin, profile.github],
    },
  ],
}

const meta = (attrs) => ({ tag: 'meta', attrs, injectTo: 'head' })

export default function seo() {
  return {
    name: 'portfolio-seo',
    transformIndexHtml: () => [
      { tag: 'title', children: title, injectTo: 'head' },
      meta({ name: 'description', content: description }),
      meta({ name: 'author', content: name }),
      meta({ name: 'robots', content: 'index, follow, max-snippet:-1, max-image-preview:large' }),
      ...(process.env.GOOGLE_SITE_VERIFICATION ? [meta({ name: 'google-site-verification', content: process.env.GOOGLE_SITE_VERIFICATION })] : []),
      ...(siteUrl ? [{ tag: 'link', attrs: { rel: 'canonical', href: siteUrl }, injectTo: 'head' }, meta({ property: 'og:url', content: siteUrl })] : []),
      meta({ property: 'og:type', content: 'profile' }),
      meta({ property: 'profile:first_name', content: 'Parvez' }),
      meta({ property: 'profile:last_name', content: 'Khan' }),
      meta({ property: 'og:site_name', content: name }),
      meta({ property: 'og:locale', content: 'en_IN' }),
      meta({ property: 'og:title', content: title }),
      meta({ property: 'og:description', content: description }),
      meta({ name: 'twitter:card', content: 'summary' }),
      { tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify(jsonLd).replace(/</g, '\\u003c'), injectTo: 'head' },
    ],
    generateBundle() {
      if (this.environment?.name === 'ssr') return
      const emit = (fileName, source) => this.emitFile({ type: 'asset', fileName, source })
      emit('robots.txt', `User-agent: *\nAllow: /\n${siteUrl ? `\nSitemap: ${siteUrl}sitemap.xml\n` : ''}`)
      if (siteUrl) {
        emit('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>\n</urlset>\n`)
      } else this.warn('No site address known: canonical link and sitemap skipped. Vercel sets it automatically, or set SITE_URL.')
    },
  }
}
