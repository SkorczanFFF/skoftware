import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY } from '@/lib/site';

import type { Dictionary } from '@/locale/types';

import {
  caseStudies,
  experiences,
  projects,
  services,
  sideProjects,
} from './data/pl';

export const pl: Dictionary = {
  seoTitle:
    'SKOFTWARE | Maciej Skorus - Creative Fullstack Developer | Aplikacje, Usługi i 3D',
  seoSiteName: 'SKOFTWARE | Maciej Skorus - Creative Fullstack Developer',
  seoDescription:
    'Creative fullstack developer z Polski. Aplikacje webowe, usługi cyfrowe, doświadczenia 3D i aplikacje mobilne. React, Next.js, TypeScript, Python, AWS. Faktury VAT, współpraca na całym świecie.',

  notFoundTitle: 'Strona nie znaleziona',
  notFoundBack: 'Powrót na stronę główną',

  navHome: 'Strona główna',
  navPortfolio: 'Portfolio',
  navContact: 'Kontakt',
  toggleMenu: 'Przełącz menu',
  navMenuLabel: 'Nawigacja główna',

  heroH1Line1: 'Pomysły na wejściu.',
  heroH1Line2: 'Software na wyjściu.',
  heroSubtitle:
    'Strony, aplikacje webowe i mobilne, integracje AI i 3D — zaprojektowane pod Twój biznes, nie pod szablon. Od pomysłu, przez wdrożenie, po utrzymanie. Jeden wykonawca, faktura VAT.',
  heroCtaPrimary: 'Opisz projekt — wycena w 48 h',
  heroCtaSecondary: 'Zobacz, co buduję',
  heroTrust: ['Faktura VAT', 'Śląsk i zdalnie', 'Obsługa PL / EN'],
  heroErrorFallback: 'Nie udało się załadować sceny 3D.',

  footerCopyright: '© {year} SKOFTWARE Maciej Skorus',
  footerResume: 'ŻYCIORYS',
  footerResumeOnline: 'CV ONLINE',
  footerResumeDownload: 'POBIERZ PDF',
  footerHeading: 'POROZMAWIAJMY.',
  footerNarrative:
    'Szukasz partnera, który przełoży złożone wymagania na eleganckie rozwiązania techniczne? Napisz, aby rozpocząć rozmowę o Twoim kolejnym projekcie.',
  footerDirectLabel: 'Kontakt bezpośredni',
  footerNetworkLabel: 'Sieć',
  footerInvoiceNote: 'Faktura VAT',

  navServices: 'Usługi',
  servicesSectionTitle: 'USŁUGI',
  servicesPricingNote: 'Wycena indywidualna',
  servicesCtaLabel: 'Opisz projekt',
  services,

  techStripLead:
    'Buduję w technologiach, które mają wsparcie i społeczność — nie w modzie sezonu.',

  whyMeSectionTitle: 'DLACZEGO JA',
  whyMeHeading: 'Jeden wykonawca. Od pomysłu po utrzymanie.',
  whyMeBody:
    'Bez pośredników i przekazywania projektu z rąk do rąk — rozmawiasz z osobą, która pisze kod. Kreatywny fullstack z praktyką w aplikacjach webowych i mobilnych, systemach wewnętrznych, 3D oraz integracji modeli AI.',
  whyMePoints: [
    'Rozmawiasz z osobą, która pisze kod',
    'Od pomysłu, przez wdrożenie, po utrzymanie',
    'Kod, który zespół może rozwijać dalej',
  ],

  processSectionTitle: 'JAK PRACUJĘ',
  processSteps: [
    {
      title: 'Rozmowa i brief',
      description:
        'Opowiadasz o projekcie i celu — ja zadaję pytania i wyłapuję ryzyka, zanim zaczniemy.',
    },
    {
      title: 'Wycena i plan',
      description:
        'Dostajesz jasny zakres, wycenę i termin — zanim zapadnie decyzja.',
    },
    {
      title: 'Budowa z podglądami',
      description:
        'Pracuję etapami i pokazuję postępy na bieżąco — widzisz, co powstaje, i reagujesz.',
    },
    {
      title: 'Wdrożenie i utrzymanie',
      description:
        'Publikacja, przekazanie i — jeśli chcesz — dalszy rozwój oraz wsparcie techniczne.',
    },
  ],

  faqSectionTitle: 'FAQ',
  faqClose: 'Zamknij odpowiedź',
  faqItems: [
    {
      icon: 'Tag',
      q: 'Ile kosztuje projekt?',
      a: 'Każdy projekt wyceniam indywidualnie — zależy od zakresu i złożoności. Opisz, co chcesz zrobić, a wrócę z konkretną wyceną i terminem.',
    },
    {
      icon: 'Receipt',
      q: 'Wystawiasz fakturę VAT?',
      a: 'Tak. Działam jako zarejestrowana firma (SKOFTWARE Maciej Skorus) i wystawiam faktury VAT.',
    },
    {
      icon: 'MapPin',
      q: 'Pracujesz zdalnie czy na miejscu?',
      a: 'Zdalnie z klientami z całego świata, a na Śląsku również na miejscu.',
    },
    {
      icon: 'Code',
      q: 'W jakich technologiach pracujesz?',
      a: 'React, Next.js, TypeScript, Node.js, Python, Three.js, React Native, a w chmurze AWS (serverless) i Docker. Stack dobieram do problemu, nie odwrotnie.',
    },
    {
      icon: 'Wrench',
      q: 'Zajmujesz się utrzymaniem po wdrożeniu?',
      a: 'Tak — rozwój funkcji, optymalizacja i bieżące wsparcie to osobna usługa (Utrzymanie i rozwój).',
    },
    {
      icon: 'Language',
      q: 'W jakim języku się komunikujemy?',
      a: 'Po polsku i po angielsku.',
    },
  ],

  experiences,

  portfolioTitle: 'PORTFOLIO',
  portfolioRepo: 'repozytorium',
  portfolioLiveDemo: 'demo',
  portfolioMore: 'Pokaż cały opis',
  portfolioLess: 'Zwiń opis',
  projects,
  portfolioOtherTitle: 'Inne projekty',
  portfolioOtherIntro: 'Mniejsze narzędzia, pisane na własne potrzeby.',
  portfolioOtherAll: 'Wszystkie repozytoria na GitHubie',
  sideProjects,

  navCaseStudies: 'Case studies',
  caseStudiesSectionTitle: 'CASE STUDIES',
  caseStudiesLead:
    'Problemy, na które natrafiłem w projektach i w pracy, i jak je rozwiązałem. Każdy opis to kontekst, problem, podejście, rozwiązanie i efekt.',
  caseStudiesRead: 'Czytaj case study',
  caseStudiesLabel: 'Lista case studies',
  caseStudies,

  caseStudyKind: {
    personal: 'Projekt własny',
    work: 'Praca na etacie',
    client: 'Zlecenie',
  },
  caseStudyYearLabel: 'Kiedy',
  caseStudyRoleLabel: 'Rola',
  caseStudyStackLabel: 'Stack',
  caseStudyLinksLabel: 'Linki',
  caseStudyRepo: 'repozytorium',
  caseStudyLive: 'demo',

  caseStudyProblemTitle: 'Problem',
  caseStudyApproachTitle: 'Podejście',
  caseStudySolutionTitle: 'Rozwiązanie',
  caseStudyOutcomeTitle: 'Efekt',
  caseStudyLessonsTitle: 'Czego się nauczyłem',
  caseStudyGalleryPrev: 'Poprzedni zrzut',
  caseStudyGalleryNext: 'Następny zrzut',
  caseStudyGalleryClose: 'Zamknij',

  caseStudyPrev: 'Poprzednie',
  caseStudyNext: 'Następne',
  caseStudyAll: 'Wszystkie case studies',
  caseStudyCtaHeading: 'Masz podobny problem?',
  caseStudyCtaBody:
    'Opisz, z czym się mierzysz. Odpowiem z propozycją podejścia, wyceną i terminem.',
  caseStudyCtaButton: 'Opisz projekt',

  portfolioCaseStudy: 'case study',
  servicesCaseStudy: 'Zobacz case study',

  contactPhone: CONTACT_PHONE_DISPLAY,
  contactEmail: CONTACT_EMAIL,
  contactCompanyInfo: 'Creative Fullstack Developer - Dostępny na projekty',
  contactLocation: 'Śląsk, Polska',
  contactInvoiceInfo: 'Cały świat',

  resumeHeaderAbout: 'O MNIE',
  resumeHeaderContact: 'KONTAKT',
  resumeHeaderLanguagesTitle: 'JĘZYKI',
  resumeLanguageEnglish: 'Angielski – B2',
  resumeLanguageRussian: 'Rosyjski – A2',
  resumeLanguagePolish: 'Polski – ojczysty',
  resumeHeaderLinks: 'LINKI',
  resumeHeaderHobbies: 'ZAINTERESOWANIA',
  resumeHeaderExperience: 'DOŚWIADCZENIE',
  resumeHeaderEducation: 'EDUKACJA',
  resumeHeaderSelectedProjects: 'WYBRANE PROJEKTY',
  resumeHeaderSkills: 'UMIEJĘTNOŚCI I NARZĘDZIA',
  resumeHeaderDownload: 'POBIERZ',
  resumeHeaderPrint: 'DRUKUJ',
  resumeAboutMe:
    'Fullstack developer, który tworzy kompletne rozwiązania – od dopracowanego interfejsu, przez backend i bazy danych, po wdrożenie z CI/CD – w chmurze, w kontenerach lub na serwerze. Moją mocną stroną jest kreatywny frontend: animacje, 3D i WebGL działające płynnie także na telefonach. Piszę czytelny kod i dokumentację, dzięki którym projekt łatwo przekazać dalej. W delegacjach na wydarzenia medyczne w całej Polsce zapewniałem wsparcie IT na miejscu, od aplikacji po kioski i skanery, i prowadziłem ustalenia bezpośrednio z klientami – dzięki temu rozmawiam o technologii prostym językiem i dobrze radzę sobie pod presją czasu. W międzynarodowym zespole czuję się swobodnie, a nowe technologie przyswajam szybko – od Web3 po integracje z modelami AI. Po godzinach eksperymentuję i zajmuję się moddingiem, a własne projekty doprowadzam do końca – publikuję je jako aplikacje z wersjami demonstracyjnymi i rozszerzenia do przeglądarek.',
  resumeEducation: {
    university: 'Uniwersytet Śląski – WNST',
    field: 'Programowanie Aplikacji Webowych',
    degree: 'Inżynierskie',
    dates: 'Październik 2017 – Czerwiec 2021',
  },
  resumePageTitle:
    'SKOFTWARE - Maciej Skorus - CV - Creative Fullstack Developer',
  resumeAltPhoto: 'Maciej Skorus, Fullstack Developer',
  resumeHobbies: [
    'gitara basowa',
    'motoryzacja',
    'muzyka',
    'podróże',
    'technologia',
    'ceramika',
  ],
  resumeRodo:
    'Wyrażam zgodę na przetwarzanie moich danych osobowych zawartych w niniejszym dokumencie w celu realizacji procesu rekrutacji, zgodnie z Rozporządzeniem Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r. (RODO) oraz ustawą z dnia 10 maja 2018 r. o ochronie danych osobowych (Dz.U. 2018 poz. 1000).',
  resumeRepo: 'repozytorium',
  resumeDemo: 'wersja demonstracyjna',
  resumeAtsHeadline: 'Creative Fullstack Developer',
  resumeAtsMethodsTitle: 'METODYKI I PRAKTYKI',
  resumeAtsMethods: [
    'Agile / Scrum',
    'CI/CD (GitHub Actions, AWS CodePipeline)',
    'Infrastruktura jako kod (AWS CDK)',
    'Git',
    'Testy jednostkowe (Jest, Vitest, pytest)',
    'Dokumentacja techniczna i przekazanie projektu',
    'Integracja modeli AI/LLM',
  ],

  cookieTitle: 'Dbam o Twoją prywatność',
  cookieDescription:
    'Ta strona używa plików cookie do analizy ruchu i poprawy doświadczeń użytkownika. Możesz wybrać, które kategorie chcesz zaakceptować.',
  cookieAcceptAll: 'Akceptuj wszystkie',
  cookieRejectAll: 'Odrzuć wszystkie',
  cookieSavePreferences: 'Zapisz preferencje',
  cookieSettings: 'Ustawienia',
  cookieNecessaryTitle: 'Niezbędne',
  cookieNecessaryDescription:
    'Niezbędne do prawidłowego działania strony. Nie można ich wyłączyć.',
  cookieAnalyticsTitle: 'Analityczne',
  cookieAnalyticsDescription:
    'Pomagają zrozumieć, jak odwiedzający korzystają ze strony. Wszystkie dane są anonimizowane.',

  cookiePolicyTitle: 'Polityka Cookies',
  cookiePolicyIntro:
    'Niniejsza Polityka Cookies wyjaśnia, w jaki sposób SKOFTWARE Maciej Skorus („my", „nas", „nasz") wykorzystuje pliki cookie i podobne technologie na stronie {domain} („Strona"). Polityka ta jest zgodna z Ogólnym Rozporządzeniem o Ochronie Danych (RODO, Rozporządzenie 2016/679), Dyrektywą ePrivacy (2002/58/WE, z późniejszymi zmianami) oraz obowiązującymi przepisami krajowymi.',
  cookiePolicyWhatAreCookiesTitle: '1. Czym są pliki cookie?',
  cookiePolicyWhatAreCookies:
    'Pliki cookie to małe pliki tekstowe, które są umieszczane na Twoim urządzeniu podczas odwiedzania strony internetowej. Są szeroko stosowane, aby zapewnić prawidłowe działanie stron, dostarczać informacje właścicielom witryn i poprawiać doświadczenia użytkownika. Podobne technologie obejmują localStorage (przechowywanie danych lokalnie w przeglądarce bez daty wygaśnięcia) oraz skrypty analityczne zbierające zanonimizowane dane o użytkowaniu.',
  cookiePolicyControllerTitle: '2. Administrator Danych',
  cookiePolicyController:
    'Administratorem danych osobowych przetwarzanych za pośrednictwem niniejszej Strony jest: SKOFTWARE Maciej Skorus, Śląsk, Polska, NIP: {vatId}. W przypadku pytań dotyczących niniejszej polityki lub Twoich danych, skontaktuj się: {email}.',
  cookiePolicyCookiesWeUseTitle:
    '3. Pliki cookie i technologie, których używamy',
  cookiePolicyCookiesWeUseIntro:
    'Poniżej znajduje się pełna lista plików cookie i podobnych technologii używanych na tej Stronie, uporządkowana według kategorii:',
  cookiePolicyTableName: 'Nazwa',
  cookiePolicyTableProvider: 'Dostawca',
  cookiePolicyTablePurpose: 'Cel',
  cookiePolicyTableCategory: 'Kategoria',
  cookiePolicyTableType: 'Typ',
  cookiePolicyTableDuration: 'Czas trwania',
  cookieTypeHttp: 'Plik cookie HTTP',
  cookieTypeScript: 'Skrypt bez cookies',
  cookieDurationSession: 'Sesja',
  cookieDurationDays: '{days} dni',
  cookiePolicyCookieCC: 'cookie_consent',
  cookiePolicyCookieCCPurpose:
    'Przechowuje Twoje preferencje dotyczące zgody na pliki cookie (które kategorie zaakceptowałeś lub odrzuciłeś).',
  cookiePolicyCookieVercelAnalytics: 'Vercel Web Analytics',
  cookiePolicyCookieVercelAnalyticsPurpose:
    'Zbiera zanonimizowane, zagregowane dane o wyświetleniach stron i odwiedzających. Bez plików cookie — wykorzystuje codziennie rotowany zanonimizowany hash zamiast trwałych identyfikatorów. Nie przechowuje danych osobowych.',
  cookiePolicyCookieVercelSpeed: 'Vercel Speed Insights',
  cookiePolicyCookieVercelSpeedPurpose:
    'Mierzy metryki wydajności Core Web Vitals (LCP, FID, CLS). Bez plików cookie — zbiera wyłącznie techniczne dane o wydajności bez identyfikacji użytkownika.',
  cookiePolicyLegalBasisTitle: '4. Podstawa prawna przetwarzania',
  cookiePolicyLegalBasis:
    'Ściśle niezbędne pliki cookie (przechowywanie zgody) są ustawiane na podstawie naszego prawnie uzasadnionego interesu w zapewnieniu funkcjonalnej strony internetowej (art. 6 ust. 1 lit. f RODO) i są zwolnione z wymogu zgody na mocy art. 5 ust. 3 Dyrektywy ePrivacy. Technologie analityczne są aktywowane wyłącznie po udzieleniu przez Ciebie wyraźnej zgody (art. 6 ust. 1 lit. a RODO, art. 5 ust. 3 Dyrektywy ePrivacy). Zgodę możesz wycofać w dowolnym momencie. Wycofanie zgody nie wpływa na zgodność z prawem przetwarzania dokonanego przed jej wycofaniem.',
  cookiePolicyManageTitle: '5. Jak zarządzać zgodą',
  cookiePolicyManage:
    'Możesz zmienić lub wycofać swoje preferencje dotyczące plików cookie w dowolnym momencie, klikając poniższy przycisk. Spowoduje to ponowne otwarcie panelu preferencji cookie, w którym możesz włączać lub wyłączać poszczególne kategorie.',
  cookiePolicyManageBrowser:
    'Możesz również zarządzać plikami cookie za pomocą ustawień przeglądarki. Większość przeglądarek pozwala na blokowanie lub usuwanie plików cookie. Pamiętaj, że blokowanie ściśle niezbędnych plików cookie może ograniczyć funkcjonalność Strony. Instrukcje znajdziesz w dokumentacji pomocy swojej przeglądarki.',
  cookiePolicyResetButton: 'Otwórz preferencje cookies',
  cookiePolicyThirdPartyTitle: '6. Usługi podmiotów trzecich',
  cookiePolicyThirdParty:
    'Gdy wyrażasz zgodę na kategorię Analityczne, zanonimizowane dane są przetwarzane przez Vercel Inc. (San Francisco, USA) za pośrednictwem usług Web Analytics i Speed Insights. Vercel działa jako podmiot przetwarzający w naszym imieniu. Szczegółowe informacje o tym, jak Vercel przetwarza dane, znajdziesz w: Polityce Prywatności Vercel (vercel.com/legal/privacy-policy). Na tej Stronie nie są używane żadne inne pliki cookie ani technologie śledzenia podmiotów trzecich. Wszystkie czcionki są hostowane lokalnie — żadne żądania nie są wysyłane do zewnętrznych serwisów czcionek.',
  cookiePolicyRightsTitle: '7. Twoje prawa wynikające z RODO',
  cookiePolicyRightsIntro:
    'Na mocy RODO przysługują Ci następujące prawa dotyczące Twoich danych osobowych:',
  cookiePolicyRightAccess:
    'Prawo dostępu — uzyskanie kopii swoich danych (art. 15)',
  cookiePolicyRightRectification:
    'Prawo do sprostowania — poprawienie nieprawidłowych danych (art. 16)',
  cookiePolicyRightErasure:
    'Prawo do usunięcia — żądanie usunięcia danych (art. 17)',
  cookiePolicyRightRestriction:
    'Prawo do ograniczenia przetwarzania — ograniczenie sposobu wykorzystania danych (art. 18)',
  cookiePolicyRightPortability:
    'Prawo do przenoszenia danych — otrzymanie danych w ustrukturyzowanym formacie (art. 20)',
  cookiePolicyRightObject:
    'Prawo do sprzeciwu — sprzeciw wobec przetwarzania opartego na prawnie uzasadnionym interesie (art. 21)',
  cookiePolicyRightWithdraw:
    'Prawo do wycofania zgody w dowolnym momencie, bez wpływu na zgodność z prawem wcześniejszego przetwarzania (art. 7 ust. 3)',
  cookiePolicyRightComplaint:
    'Prawo do wniesienia skargi do organu nadzorczego (art. 77). W Polsce organem nadzorczym jest: Prezes Urzędu Ochrony Danych Osobowych (UODO), ul. Stawki 2, 00-193 Warszawa, uodo.gov.pl.',
  cookiePolicyRightsOutro:
    'Aby skorzystać z któregokolwiek z tych praw, skontaktuj się z nami: {email}.',
  cookiePolicyTransfersTitle: '8. Międzynarodowe transfery danych',
  cookiePolicyTransfers:
    'Jeśli wyrażasz zgodę na analitykę, zanonimizowane dane mogą być przekazywane do Vercel Inc. w Stanach Zjednoczonych. Vercel uczestniczy w ramach EU-U.S. Data Privacy Framework, zapewniając odpowiednie zabezpieczenia dla transferów danych poza EOG zgodnie z art. 45 RODO.',
  cookiePolicyChangesTitle: '9. Zmiany w niniejszej polityce',
  cookiePolicyChanges:
    'Niniejsza Polityka Cookies może być okresowo aktualizowana w celu odzwierciedlenia zmian w stosowanych przez nas technologiach lub obowiązujących przepisach. Wszelkie aktualizacje zostaną opublikowane na tej stronie ze zaktualizowaną datą „Ostatnia aktualizacja". Zachęcamy do okresowego przeglądania tej polityki.',
  cookiePolicyLastUpdated: 'Ostatnia aktualizacja: 28 lipca 2026',
  cookiePolicyBackHome: 'Powrót na stronę główną',

  opensInNewTab: '(otwiera się w nowej karcie)',
  screenshotOf: 'Zrzut ekranu: {title}',
  screenshotAltView: 'Zrzut ekranu: {title} — widok alternatywny',
  scrollToTop: 'Przewiń na górę',
  scrollToServices: 'Przejdź do sekcji usług',
  backToHome: 'SKOFTWARE — wróć na stronę główną',
  switchLanguage: 'Przełącz na angielski',
  techStripLabel: 'Technologie',
  portfolioLabel: 'Projekty w portfolio',
  portfolioViews: 'Zrzuty ekranu',
  portfolioShowView: 'Pokaż zrzut ekranu {n}',
  portfolioRailLabel: 'Lista projektów',
};
