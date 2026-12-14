/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['three', 'gsap'],
  reactStrictMode: true,

  // next/image serves the screenshots resized to the screen, AVIF where the
  // browser takes it.
  images: { formats: ['image/avif', 'image/webp'] },

  // Inlined into server and client alike, so hydration sees the HTML's year.
  env: { BUILD_YEAR: String(new Date().getFullYear()) },

  // Locale lives in the URL: `/` serves PL, `/en/*` serves EN. Detection is
  // off on purpose — predictable URLs for crawlers, no surprise redirects.
  i18n: {
    locales: ['pl', 'en'],
    defaultLocale: 'pl',
    localeDetection: false,
  },

  async redirects() {
    // With i18n on, `source` is matched per locale, so /en/resume is covered
    // too — do not add `locale: false`.
    return [
      { source: '/resume', destination: '/cv', permanent: true },
      // The index is the home section; the articles live under the slug.
      {
        source: '/case-studies',
        destination: '/#case-studies',
        permanent: false,
      },
      {
        source: '/case-studies/polonez-autodrive-rewrite',
        destination: '/case-studies/bolones-autodrive-rewrite',
        permanent: true,
      },
      {
        source: '/case-studies/yawa-volumetric-clouds',
        destination: '/case-studies/anotherweather',
        permanent: true,
      },
      // The weather extension's privacy policy is a page of the weather app now,
      // under both names the extension has had.
      ...['yet-another-weather-tab', 'not-another-weather-tab'].map((name) => ({
        source: `/privacy/${name}`,
        destination: 'https://yet-another-weather-app.vercel.app/privacy/',
        permanent: false,
      })),
    ];
  },

  async headers() {
    // The CV PDFs are linked from the site but should not show up in search.
    // A header is the only noindex a PDF can carry; blocking them in
    // robots.txt instead would stop crawlers from ever seeing it.
    return [
      {
        source: '/:file(.*\\.pdf)',
        locale: false,
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ];
  },

  webpack(config) {
    config.module.rules.push({
      test: /\.(glsl|vs|fs)$/i,
      type: 'asset/source',
    });

    return config;
  },

  turbopack: {},
};

module.exports = nextConfig;
