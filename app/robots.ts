import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/hub/', '/admin/', '/api/', '/brand-strategy/'],
    },
    sitemap: 'https://www.ciarajevans.com/sitemap.xml',
  }
}

