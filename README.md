# SKOFTWARE

Website of **SKOFTWARE Maciej Skorus** — a one-person software house. Built with Next.js 16 (pages router), React 19, TypeScript and Three.js: an offer-first landing page with an interactive 3D hero, GSAP scroll animations, Polish/English content routed by URL, a consent-gated analytics setup and a built-in web CV.

**Live:** [www.skoftware.pl](https://www.skoftware.pl/) · English: [www.skoftware.pl/en](https://www.skoftware.pl/en)

---

## Tech Stack

### Core

| Technology  | Version | Purpose                                                |
| ----------- | ------- | ------------------------------------------------------ |
| Next.js     | 16.2    | Framework — pages router, built-in i18n, webpack build |
| React       | 19.2    | UI library                                             |
| TypeScript  | 5.9     | Strict type safety                                     |
| TailwindCSS | 4.2     | Utility-first styling, theme tokens in `globals.css`   |

### 3D & Animation

| Technology         | Version | Purpose                                     |
| ------------------ | ------- | ------------------------------------------- |
| Three.js           | 0.183   | 3D rendering engine                         |
| @react-three/fiber | 9.5     | React renderer for Three.js                 |
| @react-three/drei  | 10.7    | R3F helpers (`Float`)                       |
| maath              | 0.10    | Camera easing                               |
| GSAP               | 3.14    | Scroll-triggered animations (ScrollTrigger) |
| Lenis              | 1.3     | Smooth scrolling                            |

### Utilities

| Technology                  | Purpose                                                |
| --------------------------- | ------------------------------------------------------ |
| react-icons                 | Icon library (tech icons, UI glyphs)                   |
| react-error-boundary        | Fallback when the WebGL canvas fails                   |
| react-intersection-observer | Pauses the 3D frameloop when the hero is off-screen    |
| @vercel/analytics           | Usage analytics — mounted only after analytics consent |
| @vercel/speed-insights      | Web Vitals — mounted only after analytics consent      |
| next-sitemap                | `sitemap.xml` + `robots.txt` on `postbuild`            |
| puppeteer (dev)             | Renders the CV page to static PDFs                     |

---

## Features

### Home page

Sections, top to bottom: Hero → Services → Process → TechStrip → Why me → Case studies → FAQ → Portfolio → Footer (contact).

- **Hero** — offer headline and CTAs rendered on the server, over a client-only 3D scene. On phones and portrait tablets the copy splits around the portrait (headline pinned under the header, pitch and CTAs pinned to the bottom).
- **Services** — six craft cards (websites, web apps, AI integration, 3D/WebGL, mobile, maintenance) with deliverables and an individual-quote note; pointer tilt on desktop, a scroll-driven lift on touch.
- **Process** — four "how I work" steps.
- **TechStrip** — the load-bearing stack on the animated brand gradient.
- **Why me** — trust block: one contractor from idea to maintenance.
- **Case studies** — the proof under that claim: one row per published write-up, linking to its page (see below).
- **FAQ** — question tiles; one answer at a time opens across the grid between two rows; answers ship in the HTML and mirror into `FAQPage` JSON-LD.
- **Portfolio** — pinned horizontal scroll on desktop with per-panel entrance/exit animations, vertical fade-in on mobile; hover swaps to a second screenshot. Panels with a case study carry a third link to it. The last panel, More projects, lists smaller tools without screenshots (CapCam, CountryAim, Screen Manager) and links every repository on GitHub.
- **Footer** — direct contact, socials, CV links, NIP / VAT invoicing note, and a heading that cycles through "let's talk" in five languages.

### Case studies

Problem-driven write-ups at `/case-studies/<slug>` (`/en/case-studies/<slug>`), one template for all of them.

- Metadata (slug, title, summary, kind, stack, cover, links) lives in `src/locale/data/{pl,en}/caseStudies.ts` and ships with the dictionary; the article bodies live in `caseStudyBodies.ts` next to it, keyed by slug, and reach the page through `getStaticProps`, so the prose is not in every page's bundle. Slugs and every non-translatable field must match between PL and EN (`__tests__/locale/caseStudies.test.ts` enforces it).
- Fixed structure: dark header (kind, title, the problem in one sentence, year, role, stack chips, links), optional cover and headline facts, then **Problem → Approach → Solution → Result**, optional lessons, prev/next and a contact CTA.
- Blocks inside a phase: paragraph, sub-heading, list, image with caption, code.
- `draft: true` keeps an entry out of the build entirely — no page, no row, no links.
- Entry points: the home section, a third link on the portfolio panel (`projectId`) and a link at the foot of the service card (`serviceSlug`).
- Static paths for both locales, `TechArticle` + `BreadcrumbList` JSON-LD, per-page `og:image` from the cover; `/case-studies` without a slug redirects to the home section.

### 3D hero scene

- Portrait image converted to a particle field at runtime (alpha-sampled, GPU-driven)
- Bio text particles flowing along Bézier paths, custom GLSL vertex/fragment shaders
- Camera rig follows the mouse on desktop and device orientation on mobile (iOS permission on first touch)
- Tap/click shockwaves through the particles, with a CSS ripple and haptic feedback where supported
- Frameloop stops when the hero leaves the viewport; `dpr` capped at 1, no antialiasing
- Shaders compile in the background before the first frame; shader error checks run in development only

### Motion (GSAP, ScrollTrigger, Lenis)

- Shared `useReveal` hook: every section's items rise out of depth on a scrubbed, per-item trigger (Services, Process, TechStrip, Why me, Case studies, FAQ, case study articles)
- Section titles build letter by letter (`useLetterReveal`); sections fade back as they scroll out (`useSectionExit`, desktop)
- Scroll speed as a CSS variable (`--scroll-velocity`) that leans titles, stretches the section arrows and bends the logo letters
- Route curtain on internal navigation, cut to the section arrow, with the wordmark letters hopping (squash and stretch) while the next page loads; the locale toggle and back/forward only blink the content
- Magnetic CTAs, film grain overlay, header that flattens on scroll
- Text scramble on the footer heading
- Everything honours `prefers-reduced-motion`

### Internationalization

- Polish at `/`, English at `/en/*` via Next.js i18n routing — no detection, no persistence
- Canonical, `hreflang` and `og:locale` per language; `/resume` redirects to `/cv`, `/case-studies` to `/#case-studies`
- Every user-facing string, including `aria-label`s and `alt` text, lives in `src/locale`

### CV

- `/cv` (noindex) — sidebar + content layout with `Person` JSON-LD
- `/cv/ats` (noindex, not linked) — single-column, parser-first version printed to the ATS PDFs
- Static PDFs in `public/` (designed and ATS, PL and EN), regenerated with `node scripts/generate-cv-pdf.mjs` against a running dev server

### Cookie consent & privacy

- Consent banner with necessary / analytics categories, stored in the `cookie_consent` cookie for 182 days
- `/cookies` policy page whose table describes exactly what the site sets; domain, e-mail and NIP are filled from `src/lib/site.ts`
- Vercel Analytics and Speed Insights render only after consent

### Other

- Active-section tracking in the header, scroll-to-top button
- Screenshots through `next/image`: AVIF or WebP, sized to the screen
- Custom cursor component (fine pointer only, off under reduced motion) — currently not mounted in `_app.tsx`
- `ProfessionalService` JSON-LD with the service catalogue

---

## Project structure

```
src/
├── components/
│   ├── Hero/
│   │   ├── Hero.tsx               # Section shell, server-rendered copy, arrows
│   │   ├── HeroScene.tsx          # R3F canvas (client only), tap pulses
│   │   └── Partials/
│   │       ├── Scene.tsx          # Portrait + bio particles + background
│   │       ├── Background.tsx     # Typographic background planes
│   │       ├── TapRipple.tsx, ScrollButton.tsx, colors.ts
│   │       ├── imageParticles/    # Image-to-particle pipeline
│   │       └── shaders/           # GLSL vertex & fragment shaders
│   ├── Services/                  # Craft cards
│   ├── Process/                   # "How I work" steps
│   ├── TechStrip/                 # Stack icons on the brand gradient
│   ├── WhyMe/                     # Trust block
│   ├── CaseStudies/               # Home section: one row per case study
│   ├── CaseStudy/                 # Article template (CaseStudyArticle) + block renderer
│   ├── Faq/                       # Question tiles + FAQPage schema
│   ├── Portfolio/                 # Horizontal scroll showcase
│   ├── ui/                        # Section, SectionTitle, SectionArrow, Button, ExternalLink, Wordmark
│   ├── layout/
│   │   ├── Header/                # Nav, locale toggle, active-section tracking
│   │   ├── Footer/                # Contact, socials, CV links
│   │   ├── BottomBar.tsx          # Copyright + cookie policy link
│   │   └── Layout.tsx             # Consent-gated Analytics / Speed Insights
│   ├── CookieConsent.tsx          # Banner, preferences modal, consent helpers
│   ├── CustomCursor.tsx           # Not mounted at the moment
│   ├── Grain.tsx                  # Film grain overlay
│   ├── RouteTransition.tsx        # Curtain between routes, hopping wordmark
│   ├── ScrollToTop.tsx
│   └── Seo.tsx                    # Title, meta, canonical/hreflang, JSON-LD, favicons
├── pages/
│   ├── index.tsx                  # Home
│   ├── case-studies/[slug].tsx    # Case study template, static paths per locale
│   ├── cv/index.tsx               # CV page (noindex)
│   ├── cv/ats.tsx                 # Parser-first CV for the ATS PDFs (noindex)
│   ├── cookies/index.tsx          # Cookie policy
│   ├── 404.tsx
│   ├── _app.tsx                   # Fonts, Lenis, LocaleProvider, global chrome
│   └── _document.tsx              # <html lang> from the URL locale
├── locale/
│   ├── LocaleContext.tsx          # Locale from the router, useLocale()
│   ├── types/                     # Dictionary shape: common, marketing, cv, legal, caseStudies, a11y, entries
│   ├── data/{pl,en}/              # services, projects, experiences, caseStudies, caseStudyBodies
│   └── {pl,en}.ts                 # Dictionaries
├── lib/
│   ├── site.ts                    # Domain and business identity — single source
│   ├── caseStudies.ts             # Route root, published list, project/service lookups
│   ├── gsap.ts                    # GSAP + ScrollTrigger registration
│   ├── motion.ts                  # prefers-reduced-motion helpers
│   ├── breakpoints.ts             # Breakpoints mirrored from globals.css
│   ├── scrambleReveal.ts          # Text scramble animation
│   ├── bounceLetters.ts           # Hopping letters with squash and stretch
│   ├── envelope.ts                # Pulse envelope shared with the shaders
│   ├── portfolioPanelWidth.ts     # Panel width from viewport height
│   └── shared/
│       ├── Icons.tsx              # Icon exports
│       └── techMap.ts             # Tech label → icon
├── hooks/
│   ├── useScrollTriggers.ts       # ScrollTrigger lifecycle
│   ├── useReveal.ts               # Scrubbed depth reveal per item
│   ├── useLetterReveal.ts         # Section titles letter by letter
│   ├── useSectionExit.ts          # Section fades back as it scrolls out
│   ├── useScrollVelocity.ts       # --scroll-velocity on the elements that read it
│   ├── useRouteTransition.ts      # Route curtain and locale blink
│   ├── useMagnetic.ts             # Magnetic CTAs
│   ├── useHeaderScroll.ts         # Header flatten + scroll progress
│   ├── useActiveOnScroll.ts       # Hover states on touch, by scroll position
│   ├── useViewport.ts             # Width, height and breakpoint tier
│   ├── usePrefersReducedMotion.ts
│   ├── useTilt.ts                 # Pointer-following card tilt
│   ├── useTactilePulse.ts         # Canvas tap → pulses, ripples, haptics
│   ├── useDeviceOrientation.ts    # Gyro input for the camera rig
│   └── usePortfolioScroll.ts      # Pinned horizontal scroll
├── styles/globals.css             # Theme tokens, brand gradient, section arrows
├── types/                         # glsl and jest-dom declarations
└── __tests__/                     # Jest (lib + locale)

scripts/generate-cv-pdf.mjs        # Puppeteer → public/Maciej-Skorus-CV-{PL,EN}[-Classic].pdf, metadata via pdf-lib
next-sitemap.config.js             # Sitemap with pl/en alternates, /cv excluded
```

---

## Showcased projects

| Project               | Stack                                                          | Links                                                                                                                                                                                                                                      |
| --------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Segregator**        | React, TypeScript, Hono, AWS CDK, OpenCV                       | [Live](https://segregator.skoftware.pl/) · [Repo](https://github.com/SkorczanFFF/segregator)                                                                                                                                               |
| **AnotherWeather**    | React, TypeScript, R3F, GLSL, Chrome Extension API, Open-Meteo | [Live](https://www.yet-another-weather-app.skoftware.pl/) · [Chrome Web Store](https://chromewebstore.google.com/detail/not-another-weather-tab/befmkaboakdbkgakmjlanpahconigdal) · [Repo](https://github.com/SkorczanFFF/AnotherWeather/) |
| **Bolones Autodrive** | JavaScript, Three.js, Rapier, 3D Studio Max                    | [Live](https://www.bolones-autodrive.skoftware.pl/) · [Repo](https://github.com/SkorczanFFF/Bolones-Autodrive)                                                                                                                             |
| **AC-2137**           | JavaScript, Three.js, GLSL, Rapier, Web Audio API, Claude Code | [Live](https://ac-2137.vercel.app) · [Repo](https://github.com/SkorczanFFF/ac-2137)                                                                                                                                                        |
| **VAT-OFF**           | JavaScript, Chrome Extension API, CSS                          | [Chrome Web Store](https://chromewebstore.google.com/detail/vat-off/lplomppbbkgehcldiilhckbdalnblhdl) · [Repo](https://github.com/SkorczanFFF/VAT-OFF)                                                                                     |
| **Pokédex**           | React, TypeScript, Vite, TanStack Query                        | [Live](https://www.pokedex.skoftware.pl/) · [Repo](https://github.com/SkorczanFFF/pokedex)                                                                                                                                                 |
| **SKOFTWARE**         | Next.js, TypeScript, TailwindCSS, R3F, GSAP                    | [Live](https://www.skoftware.pl/) · [Repo](https://github.com/SkorczanFFF/skoftware)                                                                                                                                                       |

## Case studies

| Slug                              | Topic                                                                      | Linked from                            |
| --------------------------------- | -------------------------------------------------------------------------- | -------------------------------------- |
| `segregator-documents-ai`         | Documents from a photo: straightened with OpenCV, read by AI, on AWS       | Portfolio (Segregator), AI service     |
| `anotherweather`                  | A sky computed from the forecast, in a web app and a Chrome extension      | Portfolio (AnotherWeather), 3D service |
| `bolones-autodrive-rewrite`       | An interactive 3D colouring book evolving from plain JS and HTML into Vite | Portfolio (Bolones)                    |
| `capcam-head-tracking`            | Android phone as a head tracker over UDP to opentrack                      | Mobile service                         |
| `derdum-wyplatum-google-calendar` | Google Calendar as a serverless database (draft, not built)                | —                                      |

---

## Getting started

**Requirements:** Node >= 24, npm >= 10.7

```bash
npm install
npm run dev
```

`NEXT_PUBLIC_SITE_URL` (optional, `.env`) overrides the site URL used for canonical links, structured data and the sitemap.

### Scripts

| Command                | Description                              |
| ---------------------- | ---------------------------------------- |
| `npm run dev`          | Development server (webpack)             |
| `npm run build`        | Production build + sitemap (`postbuild`) |
| `npm start`            | Start the production server              |
| `npm run lint`         | ESLint                                   |
| `npm run lint:fix`     | ESLint with fixes, then Prettier         |
| `npm run lint:strict`  | ESLint with at most 10 warnings (CI)     |
| `npm run typecheck`    | TypeScript                               |
| `npm test`             | Jest                                     |
| `npm run test:watch`   | Jest in watch mode                       |
| `npm run format`       | Prettier, write                          |
| `npm run format:check` | Prettier, check only (CI)                |

CI (`.github/workflows/lint.yml`) runs `lint:strict`, `typecheck`, `format:check` and `test` on every push to `main` and every pull request.

### Regenerating the CV PDFs

With the dev server running:

```bash
node scripts/generate-cv-pdf.mjs
```

Renders `/cv`, `/en/cv`, `/cv/ats` and `/en/cv/ats` with Puppeteer and overwrites the four PDFs in `public/`.

---

## License

All rights reserved. The source is public for viewing only and may not be reused without permission; see [LICENSE](LICENSE). The fonts in `public/fonts` are under the [SIL Open Font License 1.1](public/fonts/OFL.txt).
