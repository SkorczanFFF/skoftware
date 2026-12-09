import type { PrivacyPolicy } from '@/locale/types';

/** Polityka prywatności rozszerzenia Yet Another Weather Tab, podlinkowana z jego strony w Chrome Web Store. */
export const yetAnotherWeatherTab: PrivacyPolicy = {
  title: 'Yet Another Weather Tab: polityka prywatności',
  description:
    'Jak rozszerzenie Yet Another Weather Tab obchodzi się z danymi: bez własnych serwerów i analityki, miejsce trafia tylko do serwisów pogody i map.',
  lastUpdated: 'Ostatnia aktualizacja: 9 grudnia 2026',
  intro:
    'Yet Another Weather Tab to rozszerzenie przeglądarki od SKOFTWARE Maciej Skorus, które zastępuje stronę nowej karty żywym niebem 3D rysowanym z prognozy pogody. Nie ma własnych serwerów, kont, analityki ani reklam i nigdy nie sprzedaje ani nie udostępnia Twoich danych. Ta polityka wyjaśnia, co zostaje w przeglądarce, co jest wysyłane i dokąd.',
  sections: [
    {
      title: '1. Administrator danych',
      body: [
        'Administratorem jest SKOFTWARE Maciej Skorus, Śląsk, Polska, NIP: {vatId}. W sprawie tej polityki: {email}.',
      ],
    },
    {
      title: '2. Co zostaje w przeglądarce',
      body: [
        'Rozszerzenie trzyma swoje dane w pamięci rozszerzeń przeglądarki. Usunięcie rozszerzenia usuwa je wszystkie.',
      ],
      list: [
        'Ustawienia (wybrane miejsce, jednostki, język, format czasu, opcje strony i niebo): w synchronizowanej pamięci przeglądarki, więc gdy synchronizacja jest włączona, idą za profilem przeglądarki na inne komputery. Synchronizuje je producent przeglądarki na własnych zasadach.',
        'Ostatnia prognoza, jakość sceny, płynność i paralaksa oraz kolory ostatnio narysowanego nieba: tylko na tym komputerze.',
      ],
    },
    {
      title: '3. Lokalizacja',
      body: [
        'To Ty wybierasz miejsce: wyszukując miasto albo pozwalając przeglądarce udostępnić lokalizację (przeglądarka najpierw pyta i można odmówić). Lokalizacja z przeglądarki jest zaokrąglana do około 1 km, zanim zostanie użyta lub zapisana.',
        'Aby pokazać pogodę, przeglądarka wysyła współrzędne miejsca bezpośrednio do Open-Meteo, a nazwy wpisane w wyszukiwarce miejsc do geokodowania Open-Meteo. Aby nazwać miejsce wybrane lokalizacją, wysyła jego współrzędne do Nominatim, wyszukiwarki OpenStreetMap. Jak każde zapytanie w sieci, docierają one do tych serwisów z Twoim adresem IP. Obowiązują ich własne zasady:',
      ],
      links: [
        {
          label: 'Open-Meteo: warunki i prywatność',
          href: 'https://open-meteo.com/en/terms',
        },
        {
          label: 'OpenStreetMap Foundation: polityka prywatności',
          href: 'https://osmfoundation.org/wiki/Privacy_Policy',
        },
      ],
    },
    {
      title: '4. Wyszukiwanie i usługi Google',
      body: [
        'To, co wpiszesz w pole wyszukiwania, trafia do domyślnej wyszukiwarki przeglądarki, tak jak wyszukiwanie z paska adresu. Rozszerzenie tego nie zapisuje ani nigdzie indziej nie wysyła.',
        'Wyszukiwanie głosowe korzysta z rozpoznawania mowy przeglądarki; w Google Chrome dźwięk przetwarza Google. Google Lens i tryb AI wysyłają do Google wybrany obraz albo pytanie, tylko gdy z nich korzystasz.',
        'Linki w rogu otwierają strony Google (Gmail, Grafika, aplikacje Google, konto Google). Menu aplikacji pokazuje ikony usług Google, wczytywane od Google po jego otwarciu. Do tego wszystkiego stosuje się polityka Google:',
      ],
      links: [
        {
          label: 'Polityka prywatności Google',
          href: 'https://policies.google.com/privacy?hl=pl',
        },
      ],
    },
    {
      title: '5. Ograniczone wykorzystanie',
      body: [
        'Rozszerzenie używa danych tylko po to, by pokazać pogodę i stronę, o którą prosisz. Nie sprzedaje ich, nie używa do reklam ani oceny zdolności kredytowej i nie przekazuje nikomu poza opisanymi wyżej serwisami. Korzystanie z informacji otrzymanych od przeglądarki jest zgodne z Polityką danych użytkownika Chrome Web Store, w tym z wymogami ograniczonego wykorzystania (Limited Use).',
      ],
    },
    {
      title: '6. Twoje prawa',
      body: [
        'Nie przechowujemy żadnych danych o Tobie, więc po naszej stronie nie ma czego udostępniać, poprawiać ani usuwać. Wszystko, co zapisało rozszerzenie, usuniesz, usuwając rozszerzenie, a miejsce zmienisz w każdej chwili w jego ustawieniach. Na podstawie RODO przysługuje Ci prawo wniesienia skargi do organu nadzorczego (w Polsce: Prezesa Urzędu Ochrony Danych Osobowych).',
        'Pytania: {email}.',
      ],
    },
    {
      title: '7. Zmiany polityki',
      body: [
        'Jeśli rozszerzenie zacznie obchodzić się z danymi inaczej, najpierw zmieni się ta strona, z nową datą u góry.',
      ],
    },
  ],
};
