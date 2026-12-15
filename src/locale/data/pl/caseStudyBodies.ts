import type { CaseStudyBody } from '@/locale/types';

/**
 * Article bodies, keyed by slug. Kept out of the dictionary on purpose: the
 * dictionary ships in every page's bundle, while a body is only ever needed
 * on its own page, where `getStaticProps` hands it over as a prop. Slugs
 * must match `./caseStudies.ts` (`__tests__/locale/caseStudies.test.ts`).
 */
export const caseStudyBodies: Record<string, CaseStudyBody> = {
  'segregator-documents-ai': {
    facts: [
      { value: '7', label: 'rodzajów dokumentów, od paragonu po umowę' },
      {
        value: '3',
        label:
          'kroki dodania dokumentu: zdjęcie, odczyt przez AI i sprawdzenie',
      },
      {
        value: '100',
        label: 'odczytów AI na konto miesięcznie, więc koszt jest znany z góry',
      },
    ],
    problem: [
      {
        type: 'p',
        text: 'Paragony, faktury, gwarancje i polisy zwykle lądują w szufladzie albo w galerii telefonu, między zdjęciami z wakacji. Kiedy trzeba oddać sprzęt na gwarancję albo sprawdzić, do kiedy jest ważna polisa, zaczyna się szukanie. Chciałem aplikacji, w której wystarczy zrobić zdjęcie dokumentu, a resztę zrobi ona: wytnie kartkę z tła, odczyta najważniejsze dane i odłoży dokument na właściwe miejsce, z terminem na wierzchu.',
      },
      {
        type: 'p',
        text: 'Zdjęcia z telefonu rzadko są idealne: kartka leży krzywo, na wzorzystym obrusie albo w świetle padającym z boku. Sztuczna inteligencja potrafi odczytać dokument, ale bywa, że się pomyli, a każdy odczyt kosztuje. Do tego to prywatne dokumenty z kwotami, adresami i numerami, więc muszą być dobrze chronione.',
      },
    ],
    approach: [
      {
        type: 'p',
        text: 'Dodawanie dokumentu podzieliłem na trzy kroki, które użytkownik widzi jeden po drugim. Najpierw zdjęcie: osobny program szuka na nim kartki, wycina ją z tła i prostuje tak, jakby była zeskanowana. Potem odczyt: AI wypełnia rodzaj dokumentu, wystawcę, kwotę i daty. Na końcu sprawdzenie: każde pole wypełnione przez AI jest oznaczone, można je poprawić, a nic nie zapisuje się bez kliknięcia „Zapisz”.',
      },
      {
        type: 'p',
        text: 'Aplikacja działa w chmurze Amazona (AWS) w modelu, w którym płaci się za faktyczne użycie, a nie za serwer włączony przez całą dobę. Cała konfiguracja chmury jest zapisana w kodzie, więc da się ją odtworzyć od zera jednym poleceniem. Każda zmiana trafia najpierw na wersję testową, a do użytkowników dopiero po moim zatwierdzeniu.',
      },
      {
        type: 'image',
        src: '/case-studies/segregator/before-after.jpg',
        width: 1800,
        height: 800,
        alt: 'Sześć fikcyjnych dokumentów: u góry krzywe zdjęcia na stole, u dołu te same kartki wycięte z tła i wyprostowane',
        caption:
          'U góry zdjęcia z telefonu, u dołu to samo po automatycznej obróbce. Dokumenty są fikcyjne, wygenerowane do konta demo.',
      },
    ],
    solution: [
      {
        type: 'list',
        items: [
          'Prostowanie zdjęć: program szuka kartki na kilka sposobów (po jasności, po bieli papieru i po krawędziach) i wybiera najwyraźniejszy wynik, więc radzi sobie na drewnianym stole, na obrusie w kropki czy w kratkę i przy świetle z boku. Oryginał zostaje obok, a użytkownik wybiera, którą wersję zachować.',
          'Odczyt przez AI: sztuczna inteligencja Amazona (model Nova) zwraca dane zawsze w tym samym układzie pól, a aplikacja sprawdza je zasadami danego rodzaju dokumentu. Paragon nie dostanie terminu płatności, a podkategoria spoza listy przepada. Odczyt trwa kilka sekund.',
          'Koszty pod kontrolą: każde konto ma 100 odczytów AI miesięcznie i 500 MB na pliki, a cała aplikacja ma wspólny limit odczytów, którego nie przekroczy. Pliki starsze niż 90 dni przechodzą do tańszego magazynu, za mniej więcej jedną piątą ceny, i dalej otwierają się od razu.',
          'Prywatność: zdjęcie jest zmniejszane jeszcze w telefonie, co przy okazji usuwa zapisaną w nim lokalizację. Pliki leżą w prywatnym, zaszyfrowanym magazynie, a link do pliku działa 5 minut i tylko dla właściciela konta. Konto można usunąć razem ze wszystkimi dokumentami.',
          'Porządek jak w segregatorze: dokumenty są pogrupowane według miesięcy jak przekładki, każdy rodzaj ma swój kolor i ikonę, a termin nazywa się tak jak na dokumencie: „zapłać do” na fakturze, „gwarancja do” na karcie gwarancyjnej, „ważna do” na polisie. Ten sam plik dodany drugi raz, nawet z innego urządzenia, zostanie rozpoznany.',
          'Wygoda: logowanie e-mailem albo przez Google, wersja polska i angielska, tryb jasny i ciemny. Na telefonie zdjęcie robi się prosto z aplikacji, a menu jest na dole ekranu, pod kciukiem.',
          'Demo bez rejestracji: konto tylko do podglądu z fikcyjnymi dokumentami. Wygenerowałem je jako zdjęcia „z telefonu” i przepuściłem przez tę samą obróbkę co prawdziwe pliki, więc demo pokazuje dokładnie to, co dzieje się z dokumentem użytkownika.',
        ],
      },
    ],
    outcome: [
      {
        type: 'p',
        text: 'Segregator działa pod adresem segregator.skoftware.pl, a konto demo otwiera się jednym kliknięciem, bez rejestracji. Od zdjęcia do zapisanego dokumentu prowadzi kilka kroków: dodać zdjęcie, zatwierdzić wyprostowaną wersję, odczytać dane przez AI, sprawdzić i zapisać. Następny etap to przypomnienia e-mailem o zbliżających się terminach, np. o końcu gwarancji.',
      },
    ],
    lessons: [
      'AI najlepiej sprawdza się jako podpowiedź, a nie decyzja. Oznaczone pola i sprawdzenie przed zapisem sprawiają, że pomyłka modelu kosztuje jedno kliknięcie, a nie zły wpis w archiwum.',
      'Limity ustawione od pierwszego dnia sprawiają, że koszt chmury i AI jest znany z góry, zanim pojawi się pierwszy użytkownik.',
      'Demo zbudowane z tych samych elementów co prawdziwa aplikacja mówi więcej niż zrzuty ekranu i nie trzeba w nim niczego udawać.',
    ],
  },
  anotherweather: {
    facts: [
      {
        value: '28',
        label:
          'rodzajów pogody, które aplikacja rozpoznaje, od bezchmurnego nieba po burzę z gradem',
      },
      {
        value: '4 032',
        label:
          'godziny prawdziwej pogody z 42 miejsc, na których sprawdziłem, czy chmury zgadzają się z prognozą',
      },
      {
        value: '5',
        label:
          'poziomów jakości, od mocnego komputera po słaby telefon, a na każdym to samo niebo',
      },
    ],
    problem: [
      {
        type: 'p',
        text: 'Not Another Weather App zaczęła się w 2022 roku jako zwykła aplikacja pogodowa, wtedy pod nazwą Yet Another Weather App. Chciałem, żeby jej tło nie było ozdobnikiem, tylko pokazywało niebo, które naprawdę jest nad wybranym miejscem. Jeśli prognoza mówi o niskich, gęstych chmurach i burzy, na ekranie ma być ciężkie, szare niebo z błyskawicami, a nie ładna animacja słoneczka.',
      },
      {
        type: 'p',
        text: 'Wyzwania były dwa. Realistyczne chmury 3D mocno obciążają sprzęt, a gotowe rozwiązania, które przetestowałem, albo wyglądały płasko, albo nie nadążały na telefonach. Do tego prognoza to suche liczby, które nie zawsze się zgadzają: opis potrafi mówić o deszczu, gdy zmierzony opad wynosi zero. Trzeba je było przełożyć na niebo, które zgadza się z opisem obok.',
      },
      {
        type: 'p',
        text: 'W 2026 roku to samo niebo dostało drugi dom: rozszerzenie Chrome, które pokazuje je na każdej nowej karcie. Niebo musiało więc stać się klockiem, z którego korzystają dwie aplikacje.',
      },
    ],
    approach: [
      { type: 'h3', text: 'Jedno niebo, dwie aplikacje' },
      {
        type: 'p',
        text: 'AnotherWeather to jeden projekt z dwiema aplikacjami zbudowanymi ze wspólnych części. Niebo jest napisane raz i działa tak samo w obu:',
      },
      {
        type: 'list',
        items: [
          'Not Another Weather App: strona z pełną prognozą (teraz, najbliższe 24 godziny i tydzień), wyszukiwarką miast, mapą i lokalizacją telefonu.',
          'Not Another Weather Tab: rozszerzenie Chrome z tym samym niebem na każdej nowej karcie, z wyszukiwarką na pierwszym miejscu, pogodą teraz i krótką prognozą.',
          'Wspólne części: dane pogodowe (pobieranie, wyszukiwanie miejsc, opisy w 33 językach), niebo 3D i wspólny wygląd (szklane panele, przyciski, ustawienia).',
        ],
      },
      { type: 'h3', text: 'Co aplikacja pobiera' },
      {
        type: 'p',
        text: 'Dla każdego miejsca aplikacja wysyła jedno zapytanie do Open-Meteo, darmowego serwisu pogodowego, który nie wymaga konta. Co 15 minut po cichu odświeża prognozę w tle. Pobiera:',
      },
      {
        type: 'list',
        items: [
          'pogodę teraz: temperaturę i odczuwalną, wiatr i porywy, wilgotność, ciśnienie, widzialność, UV, deszcz lub śnieg oraz zachmurzenie niskie, średnie i wysokie;',
          'to, czego potrzebują chmury: jak bardzo jest pochmurno na dziewięciu wysokościach do około 10 km, ile energii na burze ma powietrze, ile słońca dociera do ziemi i jak wieje wiatr wysoko w górze;',
          'prognozę na najbliższe godziny, kwadranse („Deszcz za 25 minut”) i tydzień.',
        ],
      },
      {
        type: 'p',
        text: 'Miasto można wpisać z nazwy, wskazać na mapie albo wziąć z lokalizacji urządzenia, zaokrąglonej do około kilometra, zanim opuści przeglądarkę. Przy pierwszej wizycie aplikacja o nic nie prosi: pokazuje miasto ze strefy czasowej komputera.',
      },
      { type: 'h3', text: 'Od liczb do nieba' },
      {
        type: 'p',
        text: 'Nie ma gotowych scen w rodzaju „słoneczny poranek” czy „deszczowy wieczór”. Wszystko wynika z liczb: jak wysoko jest słońce, jaka część nieba jest zachmurzona, jak daleko widać. Gdy prognoza się zmienia, niebo zmienia się płynnie przez około sekundę.',
      },
      {
        type: 'p',
        text: 'Chmury są trójwymiarowe i rysuje je mój własny silnik, wzorowany na technice z gry Horizon Zero Dawn. Dla każdego punktu ekranu program zagląda w niebo i sprawdza, ile jest tam chmury i ile światła przez nią przechodzi. Dlatego chmury mają objętość i jasne brzegi, a przy pełnym zachmurzeniu niebo jest szare, a nie czarne.',
      },
    ],
    solution: [
      { type: 'h3', text: 'Co aplikacja wylicza' },
      {
        type: 'list',
        items: [
          'Gdzie zaczynają się chmury: z tego, jak wilgotne jest powietrze przy ziemi. We mgle schodzą do samej ziemi.',
          'Jak wysoko rosną: z energii na burze w prognozie. Bez przelotnych opadów ani burzy zostają zwykłymi kłębiastymi chmurami i nigdy nie stają się burzowymi wieżami.',
          'Na jakiej wysokości jest każda warstwa: chmury niskie, średnie i wysokie trafiają tam, gdzie umieszcza je prognoza.',
          'Jak są gęste: z tego, jak gruba jest warstwa, a w dzień także z tego, ile słońca naprawdę dociera do ziemi. Gruba warstwa jest ciemna od spodu, cienka przepuszcza słońce.',
          'Jak płyną: niskie z wiatrem z wysokości około 1,5 km, wysokie z wiatrem z około 9 km, przyspieszone jak w filmie poklatkowym.',
          'Światło: słońce i księżyc są tam, gdzie naprawdę, a księżyc w swojej prawdziwej fazie. Jasność dnia wynika z wysokości słońca, a nie z zegara, więc pochmurny wieczór ciemnieje szybciej niż bezchmurny, a kolory zachodu pojawiają się dopiero, gdy słońce jest naprawdę nisko.',
        ],
      },
      { type: 'h3', text: 'Żeby niebo zgadzało się z prognozą' },
      {
        type: 'list',
        items: [
          '60 % zachmurzenia zakrywa 60 % nieba: zmierzyłem, jak rysują się chmury, i dostroiłem je tak, żeby procent się zgadzał.',
          'Żadna warstwa chmur nie może zakrywać więcej nieba niż wszystkie chmury razem. Nad Skandynawią jeden z modeli pogody podaje sprzeczne liczby, np. pełną niską warstwę przy niebie opisanym jako przeważnie bezchmurne. Tę zasadę sprawdziłem na 4 032 prawdziwych godzinach z 42 miejsc.',
          'Deszcz zawsze pada z chmury: gdy prognoza mówi, że pada, nad głową jest dość chmur.',
          'Gdy opis mówi, że pada, a zmierzony opad wynosi zero, scena pokazuje opad typowy dla opisu, i odwrotnie.',
          'Deszcz i śnieg są liczone na godzinę, więc ulewa wygląda tak mocno, jak jest naprawdę.',
          'Mgła to widzialność poniżej kilometra: niebo rozmywa się w szarości.',
          'Tekst jest czytelny na każdym niebie: aplikacja patrzy na obraz za każdą częścią strony i dobiera ciemne albo jasne litery.',
        ],
      },
      { type: 'h3', text: 'Wszystkie rodzaje pogody' },
      {
        type: 'p',
        text: 'Aplikacja rozpoznaje wszystkie 28 rodzajów pogody z prognozy, każdy z opisem w 33 językach i własnym wyglądem:',
      },
      {
        type: 'list',
        items: [
          'bezchmurnie, przeważnie bezchmurnie, częściowe zachmurzenie i pochmurno;',
          'mgła i mgła osadzająca szadź;',
          'mżawka i marznąca mżawka;',
          'deszcz, od słabego po silny, i marznący deszcz;',
          'śnieg, od słabego po silny, i śnieg ziarnisty;',
          'przelotne opady deszczu i śniegu;',
          'burza, także z gradem.',
        ],
      },
      { type: 'h3', text: 'Chmury na trzech wysokościach' },
      {
        type: 'list',
        items: [
          'Niskie: płaska szara warstwa jak w ponury jesienny dzień; kłębiaste chmury pięknej pogody, które rosną, gdy powietrze jest niestabilne; i tylko w burzy chmura burzowa do 12 km wysokości, z płaskim wierzchołkiem jak kowadło.',
          'Średnie: warstwa drobnych chmurek albo cienki welon nad niskimi chmurami.',
          'Wysokie: cienkie, pierzaste smugi wzdłuż wiatru, a gdy zakryją niebo, mleczny welon.',
        ],
      },
      { type: 'h3', text: 'Deszcz, śnieg i reszta' },
      {
        type: 'list',
        items: [
          'Deszcz, mżawka, marznący deszcz, śnieg, deszcz ze śniegiem, śnieg ziarnisty i grad, każdy wygląda i spada po swojemu. Przelotne opady przychodzą falami, a wiatr pochyla deszcz.',
          'Błyskawice w burzy, które rozświetlają chmury wokół.',
          'Mgła i zamglenie, zależnie od tego, jak daleko widać.',
          'Szron na szybie, gdy jest mróz, wchodzący od krawędzi tym głębiej, im zimniej.',
          'Pył diamentowy: kryształki lodu migoczące w powietrzu w bardzo mroźne, pogodne dni.',
          'Promienie słońca przez prześwity w chmurach, poświata wokół słońca, a nocą gwiazdy i księżyc.',
        ],
      },
      { type: 'h3', text: 'Panel testowy' },
      {
        type: 'p',
        text: 'Ukryty panel pozwala ustawić dowolną pogodę ręcznie i zobaczyć, co aplikacja z niej wylicza: 26 gotowych pogód (od bezchmurnego nieba po zamieć i burzę gradową), godzinę i datę, chmury, wiatr, deszcz i śnieg, temperaturę i widzialność. Na nim sprawdziłem każdą zasadę opisaną wyżej.',
      },
      { type: 'h3', text: 'Płynnie na każdym urządzeniu' },
      {
        type: 'list',
        items: [
          'W każdej klatce od nowa rysowana jest tylko jedna czwarta obrazu chmur, resztę dają poprzednie klatki.',
          'Pięć poziomów jakości: aplikacja zaczyna od właściwego dla urządzenia i sama schodzi niżej, gdy urządzenie przestaje nadążać. Na każdym poziomie widać to samo niebo, tylko mniej lub bardziej ostre.',
          'Gdy system prosi o ograniczenie ruchu, niebo stoi w miejscu i odświeża się raz na minutę.',
          'W rozszerzeniu najpierw ładuje się wyszukiwarka, a niebo po niej, a karta zostawiona w tle po 5 minutach zwalnia komputer.',
        ],
      },
    ],
    outcome: [
      {
        type: 'p',
        text: 'Obie aplikacje pokazują niebo policzone z tej samej prognozy, którą czyta użytkownik, od mocnego komputera po zwykły telefon, na darmowych danych i bez własnego serwera. Pogodę można sprawdzić dla miasta wpisanego z nazwy, punktu na mapie albo lokalizacji urządzenia, w 33 językach.',
      },
      {
        type: 'p',
        text: 'Od grudnia 2026 roku to samo niebo działa też w Not Another Weather Tab, rozszerzeniu dostępnym w Chrome Web Store. Tak wyglądało jednego dnia, 15 grudnia 2026 roku, z prawdziwą pogodą w każdym z miejsc:',
      },
      {
        type: 'gallery',
        images: [
          {
            src: '/case-studies/anotherweather/tab-pl-1.jpg',
            width: 1280,
            height: 800,
            alt: 'Not Another Weather Tab nad Arushą: różowe chmury o zachodzie, pogoda, wyszukiwarka i najbliższe godziny',
            caption:
              'Arusha z niebem ustawionym na zachód słońca: chmury podświetlone od dołu na różowo i słońce przy horyzoncie.',
          },
          {
            src: '/case-studies/anotherweather/tab-pl-2.jpg',
            width: 1280,
            height: 800,
            alt: 'Not Another Weather Tab nad Marrakeszem rano, z promieniami słońca przez chmury',
            caption:
              'Marrakesz rano: promienie słońca przez prześwity między chmurami.',
          },
          {
            src: '/case-studies/anotherweather/tab-pl-3.jpg',
            width: 1280,
            height: 800,
            alt: 'Not Another Weather Tab w Kirunie: śnieg pada z szarego nieba, szron na krawędziach szyby',
            caption:
              'Kiruna w nocy polarnej, −12 °C i śnieg: płatki pod szarym niebem i szron wchodzący na szybę od krawędzi.',
          },
          {
            src: '/case-studies/anotherweather/tab-pl-4.jpg',
            width: 1280,
            height: 800,
            alt: 'Not Another Weather Tab w Iloilo nocą: mżawka pod chmurami w świetle księżyca i prognoza na tydzień',
            caption:
              'Iloilo nocą: lekka mżawka pod chmurami w świetle księżyca, gwiazdy w przerwach i prognoza przełączona na tydzień.',
          },
          {
            src: '/case-studies/anotherweather/tab-pl-5.jpg',
            width: 1280,
            height: 800,
            alt: 'Not Another Weather Tab w Harbinie nocą: gwiazdy, księżyc, szron i otwarte ustawienia sceny',
            caption:
              'Harbin nocą przy bezchmurnym niebie: gwiazdy, księżyc w swojej fazie, szron na szybie i otwarte ustawienia sceny.',
          },
        ],
      },
    ],
    lessons: [
      'Najpierw zmierzyć, potem zmieniać: zasada dotycząca chmur weszła dopiero po sprawdzeniu tysięcy prawdziwych godzin, a nie na podstawie jednego zrzutu ekranu.',
      'Prognoza potrafi przeczyć sama sobie. Raz rozstrzygnąć, która liczba wygrywa, i trzymać się tego wszędzie, jest tak samo ważne jak dobra grafika.',
      'Efektowna grafika 3D w przeglądarce działa też na telefonie, jeśli od początku zakłada się, że różne urządzenia dostaną różną jakość.',
    ],
  },
  'bolones-autodrive-rewrite': {
    facts: [
      {
        value: '255',
        label:
          'automatycznych testów, które przy każdej zmianie sprawdzają, czy wszystko działa',
      },
      {
        value: '175',
        label: 'wież miasta na horyzoncie, ustawionych przez program',
      },
      {
        value: '3',
        label: 'tryby gry obok swobodnej jazdy: Dodge, Crash i Overtake',
      },
    ],
    problem: [
      {
        type: 'p',
        text: 'Bolones Autodrive to animowana scena w neonowym stylu lat 80., zwanym synthwave. Bolones jedzie nocą między palmami i górami ku pasiastemu słońcu. Wszystko da się przemalować na żywo z panelu kolorów, jak w kolorowance, a obok swobodnej jazdy są trzy tryby gry. Na drodze jeżdżą auta z czasów PRL, uproszczone na potrzeby gry: Ramses (dostawczy Żuk), Kredens (Fiat 125p) i Polakito (Fiat 126p). W Dodge lawiruje się między autami jadącymi z naprzeciwka, a każde minięte to punkt. W Crash w auta wjeżdża się celowo: im większa kraksa, tym więcej punktów. W Overtake wyprzedza się wolne auta jadące w tę samą stronę, zjeżdżając na przeciwny pas, i każde wyprzedzone to punkt. Bolones, palmy i skały wymodelowałem w programie 3ds Max, a auta z ruchu buduje kod na podstawie rysunków technicznych.',
      },
      {
        type: 'p',
        text: 'Pierwsza wersja powstała w 2024 roku na narzędziach programistycznych, które od tamtej pory mocno się zmieniły. Chciałem rozwinąć projekt o krajobraz tworzony przez program, losowe palety barw i obsługę dotyku, a mini-grę dopracować tak, żeby miała to samo tempo na każdym monitorze, niezależnie od tego, jak szybko odświeża obraz.',
      },
    ],
    approach: [
      {
        type: 'p',
        text: 'Zamiast łatać stary kod, przeniosłem projekt na aktualne narzędzia i zbudowałem go od nowa, na nowym szkielecie. Pierwsza wersja posłużyła za wzór: zachowałem ją w historii projektu, zrobiłem zrzuty ekranu do porównań i w siedmiu etapach odtworzyłem wszystkie jej funkcje, a dopiero potem dokładałem nowe.',
      },
      {
        type: 'p',
        text: 'Nowy szkielet opiera się na kilku prostych zasadach. Cała scena chodzi na jednym zegarze, więc animacja i sterowanie mają to samo tempo na każdym ekranie, a po powrocie do karty przeglądarki nic nie przeskakuje. Gra przechodzi przez jasno określone etapy: menu, wybór trybu, swobodna jazda, odliczanie, rozgrywka, koniec. Kolory, ustawienia rozgrywki i teksty są w jednym pliku ustawień, a pasek ładowania pokazuje prawdziwy postęp wczytywania.',
      },
    ],
    solution: [
      {
        type: 'list',
        items: [
          'Krajobraz tworzony przez program: wzgórza są losowe, ale układają się w grzbiety, wyrastają przed autem i zapadają się za nim jak na taśmociągu. Pasmo gór rozstępuje się przed słońcem, robiąc miejsce na drogę, a na horyzoncie stoi miasto ze 175 wież we własnej mgle.',
          'Kolorowanka na żywo: panel kolorów buduje się sam z listy elementów sceny. Losowanie tworzy paletę według klasycznych zasad doboru barw i pilnuje, żeby linie zawsze odcinały się od wypełnienia. Nowe kolory przechodzą płynnie w ciągu sekundy, a napisy na ekranie i panel przejmują odcień sceny.',
          'Charakterystyczne neonowe linie: zachowują się jak prawdziwy drut, w oddali robią się cieńsze, a na drobnych elementach bledną, więc dalekie palmy nie zlewają się w plamę. Słońce i siatkę na ziemi karta graficzna rysuje na bieżąco, zamiast wczytywać gotowe obrazki, a poświata obejmuje tylko wybrane elementy.',
          'Tryby gry: każde auto ma strefę zderzenia dopasowaną do swojego rozmiaru, a ruch na drodze pojawia się i znika płynnie, bez przycięć.',
          'Kraksy jak prawdziwe: zderzenia liczy symulacja fizyki, karoserie się wgniatają, części odpadają, a wrakiem można jechać dalej, aż zgaśnie silnik. Po kraksie kamera przeskakuje między autami, żeby obejrzeć zniszczenia.',
          'Telefon i tablet: kamerę obraca się palcem i przybliża dwoma, scenę przemalowuje się z panelu bocznego, w swobodnej jeździe i w grach sterują przyciski na ekranie, a gry włączają się poziomo, na pełnym ekranie. W pionowym kadrze widok jest poszerzony, a kamera przesuwa się bokiem za autem.',
        ],
      },
    ],
    outcome: [
      {
        type: 'p',
        text: 'Nowa wersja ma 255 automatycznych testów, które przy każdej zmianie w kodzie sprawdzają, czy wszystko działa. Cienie liczone tylko wokół auta, a nie w całym krajobrazie, odciążyły kartę graficzną: w każdej klatce animacji rysuje ona o 18 procent mniej trójkątów (z nich składa się każdy model 3D) i dostaje o 29 procent mniej osobnych zleceń rysowania. Z projektu zniknęło około 1,9 MB zbędnych plików, w tym obrazki słońca i siatki, które karta graficzna rysuje teraz sama.',
      },
    ],
    lessons: [
      'Jeden zegar i jedno miejsce na ustawienia upraszczają cały projekt: wszystko dzieje się w tym samym rytmie, a zmiana koloru czy parametru gry to jedna linijka w pliku ustawień.',
      'Gdy aktualizacja i tak dotyka każdego pliku, zbudowanie projektu od nowa na nowym szkielecie bywa szybsze niż poprawki w miejscu. Warunek: stara wersja zostaje jako wzór, ze zrzutami ekranu do porównań.',
    ],
  },
  'capcam-head-tracking': {
    facts: [
      {
        value: '200',
        label: 'odczytów pozycji głowy na sekundę w najszybszym trybie',
      },
      {
        value: '12',
        label: 'sposobów zamocowania telefonu, obsłużonych jedną prostą regułą',
      },
      { value: '4', label: 'gry, w których działanie zostało potwierdzone' },
    ],
    problem: [
      {
        type: 'p',
        text: 'W grach takich jak BeamNG czy Assetto Corsa można rozglądać się po kokpicie ruchem głowy: lekki obrót głowy obraca widok w grze mocniej, więc oczy cały czas widzą monitor. Służą do tego specjalne urządzenia, jak drogi TrackIR, albo rozwiązania z kamerą, które potrzebują dobrego światła i diod. Tymczasem telefon ma w środku czujniki ruchu i Wi-Fi, a przypięty do daszka czapki porusza się razem z głową.',
      },
      {
        type: 'p',
        text: 'Do rozwiązania było kilka rzeczy naraz. Czujniki telefonu z czasem „odpływają” w poziomie, bo bez kompasu nie wiedzą, gdzie jest przód. Telefon można przypiąć na różne sposoby: płasko na daszku, pionowo na czole albo bokiem na kasku. Świecący ekran tuż nad oczami przeszkadza w grze. A połączenie z komputerem musi zadziałać od razu, bez grzebania w ustawieniach sieci.',
      },
    ],
    approach: [
      {
        type: 'p',
        text: 'Po stronie komputera wykorzystałem darmowy program opentrack, który przyjmuje dane przez sieć i przekazuje je grom tak, jakby pochodziły z TrackIR. Brakowało aplikacji na telefon, więc ją napisałem.',
      },
      {
        type: 'p',
        text: 'Zamiast walczyć z „odpływaniem”, postawiłem na to, żeby ustawienie przodu było natychmiastowe i zawsze pod ręką: jeden przycisk albo klawisz głośności, także z telefonem na głowie. Pochylenie i przechylenie głowy opierają się na grawitacji, więc nie odpływają wcale. Przez pierwsze pół sekundy po starcie aplikacja czeka, aż czujniki się ustabilizują.',
      },
      {
        type: 'p',
        text: 'Różne sposoby zamocowania obsłużyłem jedną prostą regułą: w którą stronę patrzy ekran i która krawędź telefonu jest na górze. Z tych dwóch informacji wychodzi 12 możliwych ustawień. W aplikacji zostały trzy gotowe do wyboru, przełącznik „telefon obrócony o 180°” i ustawienie własne.',
      },
      {
        type: 'image',
        src: '/case-studies/capcam/opentrack_settings.png',
        width: 659,
        height: 568,
        alt: 'Główne okno opentracka: wejście UDP over network, wyjście freetrack 2.0 Enhanced, filtr Accela',
        caption:
          'Po stronie komputera wystarczy darmowy opentrack ustawiony na odbiór danych z sieci.',
      },
    ],
    solution: [
      {
        type: 'list',
        items: [
          'Szybki i równy przesył: do 200 odczytów na sekundę przez Wi-Fi w trybie niskich opóźnień, z opcjami 60 i 100 na sekundę, które oszczędzają baterię. Aplikacja trzyma stały rytm wysyłki i ostrzega, gdy telefon nie nadąża za wybraną częstotliwością.',
          'Tryb czarnego ekranu: ekran gaśnie prawie do zera i nie przeszkadza, telefon nie usypia, a klawisze głośności ustawiają przód. Dotknięcie ekranu pokazuje interfejs na 10 sekund. Wibracja potwierdza ustawienie przodu, także gdy w systemie wyłączone są wibracje przy dotyku.',
          'Pomoc przy połączeniu: aplikacja wykrywa włączony VPN i sprawdza, czy wpisany adres komputera jest w tej samej sieci domowej co telefon. Komunikat mówi wprost, od czego powinien zaczynać się adres.',
          'Czułość osobno dla każdego kierunku, od 0,5 do 3 razy, i wzmocnienie na bokach: przy małych ruchach widok jest spokojny, a im mocniej odwracasz głowę, tym dalej obraca się kamera, więc monitor nie znika z oczu.',
          'Dla twórców modyfikacji do gier: drugi, dokładniejszy strumień danych z numerem i czasem każdego odczytu.',
        ],
      },
    ],
    outcome: [
      {
        type: 'p',
        text: 'Działanie potwierdziłem w BeamNG.drive, Assetto Corsa, American Truck Simulator i Richard Burns Rally. Aplikacja waży około 1,2 MB, działa na Androidzie 8.0 i nowszym, a plik instalacyjny można pobrać z GitHuba. Do sprawdzania płynności przesyłu napisałem osobne narzędzie, które mierzy odstępy między odczytami docierającymi do komputera.',
      },
    ],
    lessons: [
      'Android nie gwarantuje, że czujniki zgłoszą ruch tyle razy na sekundę, ile chce aplikacja, więc musi ona sobie radzić z odczytami, które przychodzą szybciej albo nierówno.',
      'Dobrze dobrana reguła (12 zamocowań z dwóch prostych informacji) zastępuje listę wyjątków, która rosłaby z każdym nowym sposobem noszenia telefonu.',
    ],
  },
  'derdum-wyplatum-google-calendar': {
    facts: [
      {
        value: '197',
        label: 'testów automatycznych obliczeń i połączenia z Google',
      },
      {
        value: '0',
        label: 'własnych serwerów: aplikacja rozmawia tylko z Google',
      },
      {
        value: '21',
        label: 'miesięcy, na których sprawdziłem wymiar czasu pracy',
      },
    ],
    problem: [
      {
        type: 'p',
        text: 'Motorniczy trzyma grafik zmian w Kalendarzu Google, z wpisami w rodzaju „21/7” albo „22/7 + 22/6” (linia i brygada), pomiędzy sprawami prywatnymi. Chciał wiedzieć z góry, ile zarobi w danym miesiącu: z dodatkami za pracę w nocy, w niedziele i święta, z nadgodzinami ponad wymiar z Kodeksu pracy, a potem po odjęciu ZUS, podatku i PPK.',
      },
      {
        type: 'p',
        text: 'Aplikacja miała działać na telefonie jak zwykła apka, bez logowania do niczego poza Google i bez serwera, który trzeba utrzymywać i opłacać. To oznaczało, że całe połączenie z Google odbywa się w przeglądarce, a dostęp, który Google daje na około godzinę, ma się odnawiać bez męczenia użytkownika okienkami.',
      },
    ],
    approach: [
      {
        type: 'p',
        text: 'Kalendarz Google jest jedynym miejscem, w którym zapisane są dane: aplikacja czyta z niego grafik i zapisuje zmiany prosto do niego. Po każdym zapisie pobiera miesiąc od nowa, więc zawsze pokazuje to samo co Kalendarz Google. Bez internetu korzysta z ostatniej zapisanej kopii, a po powrocie do aplikacji odświeża dane starsze niż 2 minuty.',
      },
      {
        type: 'p',
        text: 'Logowanie odbywa się przez Google. Okienko zgody otwiera się tylko po kliknięciu przycisku, bo przeglądarki blokują okienka otwierane samoczynnie, a po pierwszej zgodzie kolejne odnowienia dostępu przechodzą bez pytań.',
      },
    ],
    solution: [
      {
        type: 'list',
        items: [
          'Edycja grafiku: zmiany można dodawać, poprawiać i usuwać w aplikacji, a zapisują się prosto w Kalendarzu Google. Przy kalendarzu udostępnionym tylko do odczytu aplikacja to mówi i daje link, który otwiera gotowy wpis w Kalendarzu Google.',
          'Obliczenia co do grosza: kwoty są liczone w całych groszach i zaokrąglane raz na składnik pensji, a nie przy każdej zmianie osobno.',
          'Noce i zmiana czasu: dodatek nocny liczy się poprawnie także w noce zmiany czasu, gdy noc od 22 do 6 trwa 7 albo 9 godzin.',
          'Święta i wymiar pracy: święta ruchome, liczone od daty Wielkanocy, aplikacja wylicza sama, a wymiar czasu pracy według Kodeksu pracy sprawdziłem na 21 miesiącach.',
          'Kolizje: nachodzące na siebie zmiany i urlopy są wykrywane i pokazywane, ale nie zmieniają kwot.',
        ],
      },
    ],
    outcome: [
      {
        type: 'p',
        text: 'Aplikacja działa na telefonie jako aplikacja instalowana z przeglądarki (PWA), bez żadnego własnego serwera. Obliczenia i połączenie z Google sprawdza 197 testów automatycznych, a testowy kalendarz ma 101 wydarzeń na 2026 rok.',
      },
    ],
    lessons: [
      'Okienko logowania Google otwiera się tylko po kliknięciu, więc każda droga odnowienia dostępu musi kończyć się przyciskiem, a nie wyskakującym okienkiem.',
      'Usługa innej firmy jako jedyne miejsce na dane upraszcza aplikację, pod warunkiem że aplikacja po każdym zapisie pobiera dane od nowa.',
    ],
  },
};
