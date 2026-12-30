import { SITE_URL } from '@/lib/site';

import type { ProjectEntry, SideProjectEntry } from '@/locale/types';

export const projects: ProjectEntry[] = [
  {
    id: 6,
    pic: '/projects/segregator.jpg',
    pic2: '/projects/segregator_2.jpg',
    title: 'Segregator',
    technos:
      'TypeScript • React • Node.js • AWS (Lambda, DynamoDB, CDK) • Python • OpenCV',
    description:
      'An archive of receipts, invoices and warranties. A photo is queued to Python with OpenCV, which cuts the document out and corrects the perspective, and AI (Amazon Bedrock) suggests the issuer, amount and dates. Serverless on AWS, infrastructure in CDK, deployments via CodePipeline with approval before production. No-signup demo.',
    live: 'https://segregator.skoftware.pl/',
    git: 'https://github.com/SkorczanFFF/segregator',
  },
  {
    id: 1,
    pic: '/projects/another_weather_app.jpg',
    pic2: '/projects/another_weather_tab.jpg',
    title: 'AnotherWeather',
    technos:
      'React • React Three Fiber/Three.js • GLSL • TypeScript • Sass • Chrome Extension API • Open-Meteo API',
    cvTechnos:
      'React • React Three Fiber/Three.js • TypeScript • Chrome Extension API • Open-Meteo API',
    description:
      'AnotherWeather: a live 3D sky with volumetric clouds, computed from the forecast. Not Another Weather App: a website with the forecast for any city over that sky. Not Another Weather Tab: a browser extension with that sky, a search box and a compact forecast on every new tab.',
    cvDescription:
      'A live 3D sky computed from the weather forecast: volumetric clouds, the real sun and moon, rain and snow, on a custom engine that runs on an ordinary phone too. Two products share it: Not Another Weather App, a website with the forecast for any city, and Not Another Weather Tab, a browser extension that shows it on every new tab.',
    live: 'https://www.yet-another-weather-app.skoftware.pl/',
    liveLinks: [
      {
        href: 'https://www.yet-another-weather-app.skoftware.pl/',
        label: 'app',
      },
      {
        href: 'https://chromewebstore.google.com/detail/not-another-weather-tab/befmkaboakdbkgakmjlanpahconigdal',
        label: 'tab',
        liveLabel: 'Chrome Web Store',
      },
    ],
    git: 'https://github.com/SkorczanFFF/AnotherWeather/',
  },
  {
    id: 0,
    pic: '/projects/bolones_autodrive.jpg',
    pic2: '/projects/bolones_autodrive_crash.jpg',
    title: 'BOLONES AUTODRIVE',
    technos: 'JavaScript • Three.js • Rapier • 3D Studio Max',
    description:
      'An 80s/synthwave-style 3D animation in the form of a coloring book, with real-time customization of colors and models in the scene via a built-in GUI. The Bolones (an FSO Polonez) and palm tree models were made in 3D Studio Max, the rest of the scene is generated procedurally. Three game modes and full touch support.',
    live: 'https://www.bolones-autodrive.skoftware.pl/',
    git: 'https://github.com/SkorczanFFF/Bolones-Autodrive',
  },
  {
    id: 7,
    pic: '/projects/ac-2137.jpg',
    pic2: '/projects/ac-2137_2.jpg',
    title: 'AC-2137',
    technos:
      'JavaScript • Three.js • GLSL • Rapier • Web Audio API • Vite • Claude Code',
    description:
      'Become the gunner of a support aircraft and help your side make it through the night! You have three guns and a thermal camera, but fire, water or a tower dropped across the road will stop the enemy too. Houses burn room by room, and ice breaks under trucks. 16 missions, a demolition mode and a map editor. A 3D browser game, no install, phones included.',
    live: 'https://ac-2137.vercel.app',
    git: 'https://github.com/SkorczanFFF/ac-2137',
  },
  {
    id: 4,
    pic: '/projects/VAT-OFF.jpg',
    title: 'VAT-OFF',
    technos: 'JavaScript • Chrome Extension API • CSS',
    description:
      'See prices excluding VAT when you hover over them on any website. Automatically detects prices and displays the net amount in a tooltip on hover. Supports 120+ countries with preconfigured currencies and VAT rates, and allows custom VAT rate and currency. Features a built-in VAT calculator (GROSS/NET). Available on the Chrome Web Store.',
    live: 'https://chromewebstore.google.com/detail/vat-off/lplomppbbkgehcldiilhckbdalnblhdl',
    git: 'https://github.com/SkorczanFFF/VAT-OFF',
    liveLabel: 'Chrome Web Store',
  },
  {
    id: 2,
    pic: '/projects/pokedex.jpg',
    pic2: '/projects/pokedex_2.jpg',
    title: 'Pokédex',
    technos:
      'React • TypeScript • Vite • TailwindCSS • TanStack Query • i18next • PokéAPI',
    description:
      "A Pokédex on PokéAPI in Polish and English. Versus calculates damage and hits to KO, the type chart shows changes across generations; plus abilities, evolutions, encounters, cries and entries read aloud. Two eras; Retro shows the world as of Gen II: 251 Pokémon, that era's types and stats, Crystal's moves and sprites, and the Stadium cups.",
    live: 'https://www.pokedex.skoftware.pl/',
    git: 'https://github.com/SkorczanFFF/pokedex',
  },
  {
    id: 3,
    pic: '/projects/skoftware.jpg',
    pic2: '/projects/skoftware2.jpg',
    title: 'SKOFTWARE - my portfolio',
    navTitle: 'SKOFTWARE',
    technos:
      'Next.js • TypeScript • TailwindCSS • React Three Fiber/Three.js • GSAP • i18n',
    description:
      'My portfolio website — a playground for web experiments. Features a 3D scene built in React Three Fiber, transitions and animations in GSAP, and i18n for multilingual support. Also includes a built-in web version of my resume in Polish and English. A project in constant evolution, probably never leaving "WIP" status.',
    live: SITE_URL,
    git: 'https://github.com/SkorczanFFF/skoftware',
  },
];

export const sideProjects: SideProjectEntry[] = [
  {
    title: 'CapCam',
    description:
      'An Android phone on a cap or helmet as a head tracker for racing games with TrackIR support. The gyroscope measures where you look and the app sends it over Wi-Fi to opentrack on the PC. No camera, no IR LEDs.',
    technos: 'Kotlin • Android • UDP • opentrack',
    git: 'https://github.com/SkorczanFFF/capcam',
    link: {
      href: 'https://github.com/SkorczanFFF/capcam/releases/latest',
      label: 'download',
      kind: 'download',
    },
  },
  {
    title: 'CountryAim',
    description:
      "Scan a barcode with the phone's camera and see which GS1 organisation issued it (the country of registration, not of production), then the product's name and, where someone added it, its real origin from Open Food Facts. All in the browser, no account, no backend. Work in progress.",
    technos:
      'TypeScript • React • Vite • PWA • BarcodeDetector • Open Food Facts API',
    git: 'https://github.com/SkorczanFFF/CountryAim',
    link: {
      href: 'https://country-aim.vercel.app',
      label: 'live demo',
      kind: 'live',
    },
  },
  {
    title: 'Screen Manager',
    description:
      'One click switches Windows between the desk monitors and a TV, and the sound follows the picture: to the TV in TV mode, back to the desk speakers or headphones afterwards.',
    technos: 'PowerShell • Windows CCD API',
    git: 'https://github.com/SkorczanFFF/screen-manager',
  },
];
