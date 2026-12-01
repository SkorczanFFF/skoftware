// Kept in sync with src/lib/site.ts by hand — this file is CommonJS and runs
// outside the TS build, so it cannot import from it.
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://skoftware.pl'
).replace(/\/+$/, '');

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl,
  generateRobotsTxt: true,
  // The CV is noindex — listing it would contradict the page itself.
  exclude: ['/cv', '/en/cv', '/cv/ats', '/en/cv/ats'],
  // Per path, not `alternateRefs`: those get the full path appended, which
  // turns /en/x into /en/en/x.
  transform: async (config, loc) => {
    const path = loc.replace(/^\/en(?=\/|$)/, '').replace(/^\/$/, '');
    const pl = `${siteUrl}${path}`;
    return {
      loc,
      lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
      changefreq: config.changefreq,
      priority: config.priority,
      alternateRefs: [
        { href: pl, hreflang: 'pl', hrefIsAbsolute: true },
        { href: `${siteUrl}/en${path}`, hreflang: 'en', hrefIsAbsolute: true },
        { href: pl, hreflang: 'x-default', hrefIsAbsolute: true },
      ],
    };
  },
  robotsTxtOptions: {
    policies: [{ userAgent: '*', allow: '/' }],
  },
};
