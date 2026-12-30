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
      'Archiwum paragonów, faktur i gwarancji. Zdjęcie trafia przez kolejkę do Pythona z OpenCV, który wycina dokument z tła i prostuje perspektywę, a AI (Amazon Bedrock) podpowiada wystawcę, kwotę i daty. Serverless na AWS, infrastruktura w CDK, wdrożenia przez CodePipeline z zatwierdzeniem przed produkcją. Demo bez zakładania konta.',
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
      'AnotherWeather: żywe niebo 3D z wolumetrycznymi chmurami, liczone z prognozy pogody. Not Another Weather App: strona z prognozą dla dowolnego miasta na tle tego nieba. Not Another Weather Tab: rozszerzenie przeglądarki z tym niebem, wyszukiwarką i skróconą prognozą na każdej nowej karcie.',
    cvDescription:
      'Żywe niebo 3D liczone z prognozy pogody: wolumetryczne chmury, prawdziwe słońce i księżyc, deszcz i śnieg, na własnym silniku, który działa płynnie także na zwykłym telefonie. Korzystają z niego dwa produkty: Not Another Weather App, strona z prognozą dla dowolnego miasta, i Not Another Weather Tab, rozszerzenie przeglądarki z tym niebem na każdej nowej karcie.',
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
      'Animacja 3D w stylu lat 80./synthwave w formie kolorowanki z personalizacją kolorów i modeli na scenie w czasie rzeczywistym za pomocą wbudowanego GUI. Bolones (FSO Polonez) i palmy powstały w 3D Studio Max, reszta sceny jest generowana proceduralnie. Trzy tryby gry i pełna obsługa dotyku.',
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
      'Zostań strzelcem samolotu wsparcia i pomóż swoim przetrwać noc! Masz trzy działa i termowizję, a wroga zatrzymasz też ogniem, wodą albo wieżowcem przewróconym na drogę. Domy palą się pokój po pokoju, a lód pęka pod ciężarówkami. 16 misji, tryb burzenia budynków i edytor map. Gra 3D w przeglądarce, bez instalowania, także na telefonie.',
    live: 'https://ac-2137.vercel.app',
    git: 'https://github.com/SkorczanFFF/ac-2137',
  },
  {
    id: 4,
    pic: '/projects/VAT-OFF.jpg',
    title: 'VAT-OFF',
    technos: 'JavaScript • Chrome Extension API • CSS',
    description:
      'Ceny bez VAT widoczne po najechaniu na nie na dowolnej stronie. Automatycznie wykrywa ceny i wyświetla kwotę netto w dymku. Obsługuje ponad 120 krajów z wstępnie skonfigurowanymi walutami i stawkami VAT, umożliwia ustawienie własnej stawki i waluty. Zawiera wbudowany kalkulator VAT (brutto/netto). Dostępne w Chrome Web Store.',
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
      "Pokédex na PokéAPI (PL/EN). Versus liczy obrażenia i trafienia do nokautu, tabela typów notuje zmiany między generacjami; do tego umiejętności, ewolucje, lokacje, okrzyki i opisy czytane na głos. Do wyboru dwie ery, a w Retro świat z czasów Gen II: 251 Pokémonów, ówczesne typy i statystyki, ruchy i sprite'y z Crystala oraz puchary Pokémon Stadium.",
    cvDescription:
      'Pokédex na PokéAPI (PL/EN). Versus liczy obrażenia i trafienia do nokautu, tabela typów notuje zmiany między generacjami; do tego umiejętności, ewolucje, lokacje, okrzyki i opisy czytane na głos. Do wyboru dwie ery, w tym Retro z czasów Gen II.',
    live: 'https://www.pokedex.skoftware.pl/',
    git: 'https://github.com/SkorczanFFF/pokedex',
  },
  {
    id: 3,
    pic: '/projects/skoftware.jpg',
    pic2: '/projects/skoftware2.jpg',
    title: 'SKOFTWARE - moje portfolio',
    navTitle: 'SKOFTWARE',
    technos:
      'Next.js • TypeScript • TailwindCSS • React Three Fiber/Three.js • GSAP • i18n',
    description:
      'Moja strona portfolio — poligon do eksperymentów webowych. Zawiera scenę 3D stworzoną w React Three Fiber, przejścia i animacje w GSAP oraz i18n do obsługi wielojęzyczności. Wyposażona w webową wersję CV (HTML i CSS) w języku polskim i angielskim. Projekt nieustannie ewoluujący, prawdopodobnie nigdy nie wyjdzie z fazy "WIP".',
    live: SITE_URL,
    git: 'https://github.com/SkorczanFFF/skoftware',
  },
];

export const sideProjects: SideProjectEntry[] = [
  {
    title: 'CapCam',
    description:
      'Telefon z Androidem na czapce lub kasku jako śledzenie ruchów głowy w grach wyścigowych z obsługą TrackIR. Żyroskop mierzy, gdzie patrzysz, a aplikacja wysyła to przez Wi-Fi do opentrack na komputerze. Bez kamery i diod IR.',
    technos: 'Kotlin • Android • UDP • opentrack',
    git: 'https://github.com/SkorczanFFF/capcam',
    link: {
      href: 'https://github.com/SkorczanFFF/capcam/releases/latest',
      label: 'pobierz',
      kind: 'download',
    },
  },
  {
    title: 'CountryAim',
    description:
      'Kod kreskowy zeskanowany aparatem telefonu: która organizacja GS1 go wydała (kraj rejestracji, nie produkcji), a z Open Food Facts nazwa produktu i, jeśli ktoś je wpisał, prawdziwe pochodzenie. W całości w przeglądarce, bez konta i serwera. W trakcie prac.',
    technos:
      'TypeScript • React • Vite • PWA • BarcodeDetector • Open Food Facts API',
    git: 'https://github.com/SkorczanFFF/CountryAim',
    link: {
      href: 'https://country-aim.vercel.app',
      label: 'demo',
      kind: 'live',
    },
  },
  {
    title: 'Screen Manager',
    description:
      'Jedno kliknięcie przełącza Windows między monitorami przy biurku a telewizorem, a dźwięk idzie za obrazem: na telewizor w trybie TV, z powrotem na głośniki lub słuchawki przy biurku.',
    technos: 'PowerShell • Windows CCD API',
    git: 'https://github.com/SkorczanFFF/screen-manager',
  },
];
