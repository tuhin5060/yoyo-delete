/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || 'https://your-domain.vercel.app',
  generateRobotsTxt: true,
  sitemapSize: 7000,
  changefreq: 'daily',
  priority: 0.7,
  exclude: ['/server-sitemap.xml'],
  additionalPaths: async (config) => [
    await config.transform(config, '/', {
      priority: 1.0,
      changefreq: 'daily',
      lastmod: new Date().toISOString(),
    }),
    await config.transform(config, '/wings', {
      priority: 0.9,
      changefreq: 'weekly',
    }),
    await config.transform(config, '/about', {
      priority: 0.8,
      changefreq: 'monthly',
    }),
    await config.transform(config, '/contact', {
      priority: 0.7,
      changefreq: 'monthly',
    }),
  ],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    additionalSitemaps: [
      'https://your-domain.vercel.app/sitemap.xml',
    ],
  },
}