import type { PrivacyPolicy } from '@/locale/types';

/** The Yet Another Weather Tab extension's privacy policy, linked from its Chrome Web Store listing. */
export const yetAnotherWeatherTab: PrivacyPolicy = {
  title: 'Yet Another Weather Tab: Privacy Policy',
  description:
    'How the Yet Another Weather Tab browser extension handles your data: no servers or analytics of its own, your place sent only to the weather and map services.',
  lastUpdated: 'Last updated: December 9, 2026',
  intro:
    'Yet Another Weather Tab is a browser extension by SKOFTWARE Maciej Skorus that replaces the new tab page with a live 3D sky drawn from the weather forecast. It has no servers, accounts, analytics or ads of its own, and it never sells or shares your data. This policy explains what it keeps in your browser, what it sends and to whom.',
  sections: [
    {
      title: '1. Data Controller',
      body: [
        'The controller is SKOFTWARE Maciej Skorus, Silesia, Poland, NIP: {vatId}. For any questions about this policy, contact: {email}.',
      ],
    },
    {
      title: '2. What Stays in Your Browser',
      body: [
        'The extension keeps its data in the browser’s extension storage. Removing the extension deletes all of it.',
      ],
      list: [
        'Your settings (the place you picked, units, language, time format, the page’s options and the sky): in the browser’s synced storage, so they follow your browser profile to your other computers when browser sync is on. Your browser’s vendor syncs them under its own terms.',
        'The last weather forecast, the scene’s quality, smoothness and parallax, and the colours of the last sky drawn: on this computer only.',
      ],
    },
    {
      title: '3. Your Location',
      body: [
        'You choose the place yourself: by searching for a city, or by letting the browser share your location (the browser asks first, and you can refuse). A location from the browser is rounded to about 1 km before it is used or stored.',
        'To show the weather, your browser sends the place’s coordinates directly to Open-Meteo, and the names you type in the place search to Open-Meteo’s geocoding. To name a place picked by location, it sends its coordinates to Nominatim, the OpenStreetMap search service. Like any request on the web, these reach the services with your IP address. Their own policies apply:',
      ],
      links: [
        {
          label: 'Open-Meteo Terms and Privacy',
          href: 'https://open-meteo.com/en/terms',
        },
        {
          label: 'OpenStreetMap Foundation Privacy Policy',
          href: 'https://osmfoundation.org/wiki/Privacy_Policy',
        },
      ],
    },
    {
      title: '4. Search and Google Services',
      body: [
        'What you type in the search box goes to your browser’s default search engine, just like a search from the address bar. The extension does not keep it or send it anywhere else.',
        'Voice search uses your browser’s speech recognition; in Google Chrome, Google processes the audio. Google Lens and AI Mode send the image you choose or your question to Google, and only when you use them.',
        'The links in the corner open Google’s pages (Gmail, Images, Google apps, your Google Account). The apps menu shows Google’s product icons, loaded from Google when you open it. Google’s policy applies to all of these:',
      ],
      links: [
        {
          label: 'Google Privacy Policy',
          href: 'https://policies.google.com/privacy',
        },
      ],
    },
    {
      title: '5. Limited Use',
      body: [
        'The extension uses data only to show the weather and the page you asked for. It does not sell it, use it for advertising or credit decisions, or transfer it to anyone except as described above. Its use of information received from the browser complies with the Chrome Web Store User Data Policy, including the Limited Use requirements.',
      ],
    },
    {
      title: '6. Your Rights',
      body: [
        'We hold no data about you, so there is nothing to access, correct or delete on our side. You can remove everything the extension stores by removing the extension, and change your place at any time in its settings. Under the GDPR, you may lodge a complaint with a supervisory authority (in Poland, the President of the Personal Data Protection Office, UODO).',
        'Questions: {email}.',
      ],
    },
    {
      title: '7. Changes to This Policy',
      body: [
        'If the extension starts handling data differently, this page will be updated first, with a new date above.',
      ],
    },
  ],
};
