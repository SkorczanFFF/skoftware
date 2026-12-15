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
      { value: '7', label: 'document types, from a receipt to a contract' },
      {
        value: '3',
        label:
          'steps to add a document: the photo, the AI reading and the check',
      },
      {
        value: '100',
        label:
          'AI readings per account a month, so the cost is known in advance',
      },
    ],
    problem: [
      {
        type: 'p',
        text: 'Receipts, invoices, warranties and insurance policies usually end up in a drawer or in the phone’s gallery, between holiday photos. When a device has to go back under warranty, or you need to know when a policy runs out, the search begins. I wanted an app where taking a photo of a document is enough and the app does the rest: cuts the sheet out of the background, reads the key details and files the document in the right place, with its deadline in plain sight.',
      },
      {
        type: 'p',
        text: 'Phone photos are rarely perfect: the sheet lies askew, on a patterned tablecloth or in light from one side. AI can read a document, but it sometimes gets things wrong, and every reading costs money. And these are private documents with amounts, addresses and numbers, so they need proper protection.',
      },
    ],
    approach: [
      {
        type: 'p',
        text: 'I split adding a document into three steps the user sees one after another. First the photo: a separate program finds the sheet on it, cuts it out of the background and straightens it as if it had been scanned. Then the reading: AI fills in the document type, the issuer, the amount and the dates. Last, the check: every field AI filled in is marked and can be corrected, and nothing is saved until you click “Save”.',
      },
      {
        type: 'p',
        text: 'The app runs in Amazon’s cloud (AWS) on a pay-for-what-you-use model, not on a server switched on around the clock. The whole cloud setup is written as code, so it can be rebuilt from scratch with one command. Every change goes to a test version first and reaches users only after I approve it.',
      },
      {
        type: 'image',
        src: '/case-studies/segregator/before-after.jpg',
        width: 1800,
        height: 800,
        alt: 'Six made-up documents: crooked photos on a table at the top, the same sheets cut out and straightened below',
        caption:
          'Top: photos from a phone. Bottom: the same after automatic processing. The documents are made up, generated for the demo account.',
      },
    ],
    solution: [
      {
        type: 'list',
        items: [
          'Straightening photos: the program looks for the sheet in several ways (by brightness, by the whiteness of paper and by its edges) and picks the clearest result, so it copes with a wooden table, a dotted or checked tablecloth and light from one side. The original stays alongside, and the user chooses which version to keep.',
          'Reading with AI: Amazon’s AI (the Nova model) always returns the data in the same set of fields, and the app checks it against the rules of that document type. A receipt never gets a payment deadline, and a subcategory outside the list is dropped. A reading takes a few seconds.',
          'Costs under control: each account has 100 AI readings a month and 500 MB for files, and the whole app has a shared reading limit it cannot exceed. Files older than 90 days move to cheaper storage at about a fifth of the price and still open at once.',
          'Privacy: the photo is shrunk on the phone before it is sent, which also removes the location stored in it. Files sit in private, encrypted storage, and a link to a file works for 5 minutes and only for the account’s owner. An account can be deleted together with all its documents.',
          'Order, as in a binder: documents are grouped by month like dividers, each type has its own colour and icon, and the deadline is named the way the document puts it: “pay by” on an invoice, “warranty until” on a warranty card, “valid until” on a policy. The same file added a second time, even from another device, is recognised.',
          'Convenience: sign-in by email or with Google, Polish and English, light and dark mode. On a phone the photo is taken straight from the app, and the menu sits at the bottom of the screen, under the thumb.',
          'A demo without signing up: a view-only account with made-up documents. I generated them as photos “from a phone” and ran them through the same processing as real files, so the demo shows exactly what happens to a user’s document.',
        ],
      },
    ],
    outcome: [
      {
        type: 'p',
        text: 'Segregator is live at segregator.skoftware.pl, and the demo account opens with one click, without signing up. A few steps lead from a photo to a saved document: add the photo, approve the straightened version, read the details with AI, check them and save. The next stage is email reminders of upcoming deadlines, such as the end of a warranty.',
      },
    ],
    lessons: [
      'AI works best as a suggestion, not a decision. Marked fields and a check before saving mean a model’s mistake costs one click, not a wrong entry in the archive.',
      'Limits set from day one mean the cost of the cloud and of AI is known in advance, before the first user turns up.',
      'A demo built from the same parts as the real app says more than screenshots, and nothing in it has to be faked.',
    ],
  },
  anotherweather: {
    facts: [
      {
        value: '28',
        label:
          'kinds of weather the app recognises, from a clear sky to a thunderstorm with hail',
      },
      {
        value: '4 032',
        label:
          'hours of real weather from 42 places, used to check that the clouds match the forecast',
      },
      {
        value: '5',
        label:
          'quality levels, from a powerful computer to a weak phone, each showing the same sky',
      },
    ],
    problem: [
      {
        type: 'p',
        text: 'Not Another Weather App started in 2022 as an ordinary weather app, then called Yet Another Weather App. I wanted its background to be more than decoration: it should show the sky that is really over the chosen place. If the forecast says low, thick cloud and a thunderstorm, the screen should show a heavy grey sky with lightning, not a pretty animation of a sun.',
      },
      {
        type: 'p',
        text: 'There were two challenges. Realistic 3D clouds are heavy on hardware, and the ready-made options I tested either looked flat or could not keep up on phones. On top of that, a forecast is dry numbers, and they do not always agree: the description can say it rains while the measured rainfall is zero. They had to be turned into a sky that matches the description next to it.',
      },
      {
        type: 'p',
        text: 'In 2026 the same sky got a second home: a Chrome extension that shows it on every new tab. So the sky had to become a building block that two apps share.',
      },
    ],
    approach: [
      { type: 'h3', text: 'One sky, two apps' },
      {
        type: 'p',
        text: 'AnotherWeather is one project with two apps built from shared parts. The sky is written once and works the same in both:',
      },
      {
        type: 'list',
        items: [
          'Not Another Weather App: a website with the full forecast (now, the next 24 hours and the week), city search, a map and the phone’s location.',
          'Not Another Weather Tab: a Chrome extension with the same sky on every new tab, a search box first, the weather now and a short forecast.',
          'Shared parts: the weather data (downloading it, finding places, descriptions in 33 languages), the 3D sky and a common look (glass panels, buttons, settings).',
        ],
      },
      { type: 'h3', text: 'What the app downloads' },
      {
        type: 'p',
        text: 'For each place the app sends one request to Open-Meteo, a free weather service that needs no account. Every 15 minutes it quietly refreshes the forecast in the background. It downloads:',
      },
      {
        type: 'list',
        items: [
          'the weather now: temperature and feels-like, wind and gusts, humidity, pressure, visibility, UV, rain or snow, and cloud cover low, middle and high;',
          'what the clouds need: how cloudy it is at nine heights up to about 10 km, how much energy the air has for storms, how much sunshine reaches the ground and how the wind blows high up;',
          'the forecast for the coming hours, quarter hours (“Rain in 25 minutes”) and the week.',
        ],
      },
      {
        type: 'p',
        text: 'A city can be typed by name, picked on the map or taken from the device’s location, which is rounded to about a kilometre before it leaves the browser. On the first visit the app asks for nothing: it shows the city of the computer’s time zone.',
      },
      { type: 'h3', text: 'From numbers to the sky' },
      {
        type: 'p',
        text: 'There are no fixed scenes like “a sunny morning” or “a rainy evening”. Everything follows from the numbers: how high the sun is, how much of the sky is cloudy, how far one can see. When the forecast changes, the sky changes smoothly over about a second.',
      },
      {
        type: 'p',
        text: 'The clouds are 3D, drawn by my own engine, modelled on the technique used in the game Horizon Zero Dawn. For every point of the screen the program looks into the sky and checks how much cloud is there and how much light gets through it. That is why the clouds have volume and bright edges, and an overcast sky stays grey instead of turning black.',
      },
    ],
    solution: [
      { type: 'h3', text: 'What the app works out' },
      {
        type: 'list',
        items: [
          'Where the clouds start: from how humid the air is near the ground. In fog they come down to the ground.',
          'How tall they grow: from the energy for storms in the forecast. Without showers or a storm they stay ordinary puffy clouds and never become storm towers.',
          'At which height each layer sits: low, middle and high clouds go where the forecast puts them.',
          'How dense they are: from how deep the layer is and, by day, from how much sunshine really reaches the ground. A thick layer is dark underneath, a thin one lets the sun through.',
          'How they move: low clouds with the wind about 1.5 km up, high ones with the wind about 9 km up, sped up like a time-lapse.',
          'The light: the sun and the moon are where they really are, the moon in its real phase. Daylight follows the height of the sun, not the clock, so an overcast evening gets dark sooner than a clear one, and sunset colours appear only when the sun is really low.',
        ],
      },
      { type: 'h3', text: 'So that the sky agrees with the forecast' },
      {
        type: 'list',
        items: [
          '60 % cloud cover covers 60 % of the sky: I measured how the clouds are drawn and tuned them so the percentage holds.',
          'No layer of cloud may cover more of the sky than all the clouds together. Over Scandinavia one weather model gives contradictory numbers, such as a full low layer under a sky described as mainly clear. I checked this rule on 4 032 real hours from 42 places.',
          'Rain always falls from a cloud: when the forecast says it rains, there is enough cloud overhead.',
          'When the description says it rains but the measured rainfall is zero, the scene shows rain typical of the description, and the other way round.',
          'Rain and snow are counted per hour, so a shower looks as heavy as it really is.',
          'Fog means visibility under a kilometre: the sky fades into grey.',
          'The text stays readable over any sky: the app looks at the picture behind each part of the page and picks dark or light lettering.',
        ],
      },
      { type: 'h3', text: 'Every kind of weather' },
      {
        type: 'p',
        text: 'The app recognises all 28 kinds of weather in the forecast, each with its description in 33 languages and its own look:',
      },
      {
        type: 'list',
        items: [
          'clear sky, mainly clear, partly cloudy and overcast;',
          'fog and freezing fog;',
          'drizzle and freezing drizzle;',
          'rain, from slight to heavy, and freezing rain;',
          'snow, from slight to heavy, and snow grains;',
          'rain and snow showers;',
          'thunderstorms, also with hail.',
        ],
      },
      { type: 'h3', text: 'Clouds at three heights' },
      {
        type: 'list',
        items: [
          'Low: a flat grey layer, as on a dull autumn day; puffy fair-weather clouds that grow taller when the air is unstable; and, only in a storm, a storm cloud up to 12 km high with a flat top like an anvil.',
          'Middle: a layer of small cloudlets, or a thin veil above the low clouds.',
          'High: thin, feathery streaks along the wind and, when they cover the sky, a milky veil.',
        ],
      },
      { type: 'h3', text: 'Rain, snow and the rest' },
      {
        type: 'list',
        items: [
          'Rain, drizzle, freezing rain, snow, rain with snow, snow grains and hail, each looking and falling in its own way. Showers come and go in waves, and the wind slants the rain.',
          'Lightning in a storm, lighting up the clouds around it.',
          'Fog and haze, depending on how far one can see.',
          'Frost on the window when it freezes, growing in from the edges as it gets colder.',
          'Diamond dust: ice crystals glittering in the air on very cold, clear days.',
          'Sunbeams through gaps in the clouds, a glow around the sun, and stars and the moon at night.',
        ],
      },
      { type: 'h3', text: 'Test panel' },
      {
        type: 'p',
        text: 'A hidden panel lets me set any weather by hand and see what the app works out from it: 26 ready-made weathers (from a clear sky to a blizzard and a hailstorm), the time and date, the clouds, the wind, rain and snow, the temperature and the visibility. Every rule above was checked there.',
      },
      { type: 'h3', text: 'Smooth on any device' },
      {
        type: 'list',
        items: [
          'Only a quarter of the cloud image is drawn anew in each frame; the rest comes from the previous frames.',
          'Five quality levels: the app starts at the right one for the device and steps down by itself when the device cannot keep up. Every level shows the same sky, only more or less sharp.',
          'When the system asks for less motion, the sky stands still and refreshes once a minute.',
          'In the extension the search box loads first and the sky after it, and a tab left in the background frees the computer after 5 minutes.',
        ],
      },
    ],
    outcome: [
      {
        type: 'p',
        text: 'Both apps show a sky computed from the same forecast the user reads, from a powerful computer to an ordinary phone, on free data and with no server of their own. The weather can be checked for a city typed by name, a point on the map or the device’s location, in 33 languages.',
      },
      {
        type: 'p',
        text: 'Since December 2026 the same sky also runs in Not Another Weather Tab, an extension in the Chrome Web Store. Here it is on one day, 15 December 2026, with each place’s real weather:',
      },
      {
        type: 'gallery',
        images: [
          {
            src: '/case-studies/anotherweather/tab-en-1.jpg',
            width: 1280,
            height: 800,
            alt: 'Not Another Weather Tab over Arusha: pink clouds at sunset, the weather, the search box and the next hours',
            caption:
              'Arusha, with the sky set to sunset: clouds lit pink from below and the sun on the horizon.',
          },
          {
            src: '/case-studies/anotherweather/tab-en-2.jpg',
            width: 1280,
            height: 800,
            alt: 'Not Another Weather Tab over Marrakesh in the morning, with sunbeams through the clouds',
            caption:
              'Marrakesh in the morning: sunbeams through the gaps between the clouds.',
          },
          {
            src: '/case-studies/anotherweather/tab-en-3.jpg',
            width: 1280,
            height: 800,
            alt: 'Not Another Weather Tab in Kiruna: snow falling from a grey sky, frost on the edges of the window',
            caption:
              'Kiruna in the polar night, −12 °C and snow: flakes under a grey sky, frost creeping in from the edges of the window.',
          },
          {
            src: '/case-studies/anotherweather/tab-en-4.jpg',
            width: 1280,
            height: 800,
            alt: 'Not Another Weather Tab in Iloilo City at night: drizzle under moonlit clouds and the week’s forecast',
            caption:
              'Iloilo City at night: light drizzle under moonlit clouds, stars in the gaps, and the forecast switched to the week.',
          },
          {
            src: '/case-studies/anotherweather/tab-en-5.jpg',
            width: 1280,
            height: 800,
            alt: 'Not Another Weather Tab in Harbin at night: stars, the moon, frost and the scene settings open',
            caption:
              'Harbin at night under a clear sky: stars, the moon in its phase, frost on the window and the scene settings open.',
          },
        ],
      },
    ],
    lessons: [
      'Measure first, then change: the cloud rule came in only after checking thousands of real hours, not on the strength of one screenshot.',
      'A forecast can contradict itself. Deciding once which number wins, and sticking to it everywhere, matters as much as good graphics.',
      'Striking 3D graphics in the browser work on a phone too, as long as you assume from the start that different devices get different quality.',
    ],
  },
  'bolones-autodrive-rewrite': {
    facts: [
      {
        value: '255',
        label:
          'automated tests that check everything still works after every change',
      },
      {
        value: '175',
        label: 'towers of the city on the horizon, placed by code',
      },
      {
        value: '3',
        label: 'game modes besides free ride: Dodge, Crash and Overtake',
      },
    ],
    problem: [
      {
        type: 'p',
        text: 'Bolones Autodrive is an animated scene in the neon 80s style known as synthwave. The Bolones drives at night between palms and mountains towards a striped sun. Everything can be repainted live from a colour panel, like a colouring book, and besides free ride there are three game modes. The road is shared with communist-era cars, simplified for the game: Ramses (an FSC Żuk van), Kredens (a Fiat 125p) and Polakito (a Fiat 126p). In Dodge you weave through oncoming traffic, scoring a point for every car you pass. In Crash you hit the cars on purpose: the bigger the wreck, the more points. In Overtake you pass the slow cars going your way through the oncoming lane, a point each. I modelled the Bolones, the palms and the rocks in the 3ds Max program, and the traffic is built by code from technical drawings.',
      },
      {
        type: 'p',
        text: 'The first version was made in 2024 on programming tools that have changed a lot since. I wanted to extend the project with a landscape drawn by code, random colour palettes and touch support, and to polish the mini-game so it runs at the same pace on every monitor, however fast it refreshes.',
      },
    ],
    approach: [
      {
        type: 'p',
        text: 'Rather than patch the old code, I moved the project to current tools and rebuilt it from scratch on a new skeleton. The first version served as the model: I kept it in the project’s history, took screenshots to compare against and recreated all its features in seven stages before adding new ones.',
      },
      {
        type: 'p',
        text: 'The new skeleton rests on a few simple rules. The whole scene runs on one clock, so animation and steering keep the same pace on every screen, and nothing jumps when you come back to the browser tab. The game moves through clearly defined stages: menu, mode select, free ride, countdown, play, game over. Colours, gameplay settings and texts live in one settings file, and the loading bar shows the real progress of loading.',
      },
    ],
    solution: [
      {
        type: 'list',
        items: [
          'A landscape drawn by code: the hills are random but form ridges, rising ahead of the car and sinking behind it like a conveyor belt. The mountain range parts in front of the sun to make room for the road, and on the horizon stands a city of 175 towers in its own mist.',
          'A live colouring book: the colour panel builds itself from the list of scene elements. Shuffling creates a palette by the classic rules of colour harmony and makes sure lines always stand out from the fill. New colours fade in over a second, and the on-screen display and the panel take on the scene’s hue.',
          'The signature neon lines: they behave like real wire, getting thinner in the distance and fading on small details, so distant palms do not blur into a smudge. The graphics card draws the sun and the grid on the ground live instead of loading ready-made images, and the glow covers only selected elements.',
          'Game modes: every car has a collision zone matched to its size, and traffic appears and disappears smoothly, without stutters.',
          'Crashes like real ones: a physics simulation works out the collisions, bodywork dents, parts come off, and the wreck can be driven on until its engine stalls. After a crash the camera jumps from car to car to look at the damage.',
          'Phone and tablet: one finger turns the camera and two zoom, the side panel repaints the scene, on-screen buttons steer in free ride and in the games, and the games switch to landscape, full screen. In portrait the view is widened and the camera slides sideways behind the car.',
        ],
      },
    ],
    outcome: [
      {
        type: 'p',
        text: 'The new version has 255 automated tests that check everything still works after every change to the code. Shadows worked out only around the car, not across the whole landscape, took load off the graphics card: in every frame of the animation it draws 18 percent fewer triangles (every 3D model is made of them) and gets 29 percent fewer separate drawing requests. About 1.9 MB of unneeded files left the project, including the images of the sun and the grid, which the graphics card now draws itself.',
      },
    ],
    lessons: [
      'One clock and one place for settings simplify the whole project: everything happens to the same rhythm, and changing a colour or a game parameter is one line in the settings file.',
      'When an upgrade touches every file anyway, rebuilding the project on a new skeleton can be quicker than fixing it in place. The condition: the old version stays as the model, with screenshots to compare against.',
    ],
  },
  'capcam-head-tracking': {
    facts: [
      {
        value: '200',
        label: 'head-position readings a second in the fastest mode',
      },
      {
        value: '12',
        label: 'ways of mounting the phone, handled by one simple rule',
      },
      { value: '4', label: 'games where it is confirmed to work' },
    ],
    problem: [
      {
        type: 'p',
        text: 'In games like BeamNG or Assetto Corsa you can look around the cockpit by moving your head: a slight turn of the head turns the in-game view further, so your eyes stay on the monitor. That takes dedicated devices, like the expensive TrackIR, or camera-based setups that need good light and LEDs. Meanwhile a phone has motion sensors and Wi-Fi inside, and clipped to the peak of a cap it moves with your head.',
      },
      {
        type: 'p',
        text: 'Several things had to be solved at once. Phone sensors slowly “drift” sideways, because without a compass they do not know where forward is. A phone can be mounted in different ways: flat on the peak, upright on the forehead or sideways on a helmet. A glowing screen right above your eyes gets in the way of the game. And the connection to the computer has to work straight away, without digging through network settings.',
      },
    ],
    approach: [
      {
        type: 'p',
        text: 'On the computer side I used the free opentrack program, which takes data over the network and passes it to games as if it came from TrackIR. What was missing was the phone app, so I wrote it.',
      },
      {
        type: 'p',
        text: 'Instead of fighting the drift, I made resetting forward instant and always at hand: one button or a volume key, even with the phone on your head. Tilting and leaning the head rely on gravity, so they do not drift at all. For the first half second after starting, the app waits for the sensors to settle.',
      },
      {
        type: 'p',
        text: 'I handled the different mountings with one simple rule: which way the screen faces and which edge of the phone is on top. Those two facts give 12 possible setups. The app offers three ready presets, a “phone turned 180°” switch and a custom setup.',
      },
      {
        type: 'image',
        src: '/case-studies/capcam/opentrack_settings.png',
        width: 659,
        height: 568,
        alt: 'The main opentrack window: UDP over network input, freetrack 2.0 Enhanced output, Accela filter',
        caption:
          'On the computer, the free opentrack set to receive data from the network is all it takes.',
      },
    ],
    solution: [
      {
        type: 'list',
        items: [
          'Fast, even transfer: up to 200 readings a second over Wi-Fi in low-latency mode, with 60 and 100 a second as battery-saving options. The app keeps a steady sending rhythm and warns when the phone cannot keep up with the chosen rate.',
          'Black screen mode: the screen dims almost to nothing and stays out of the way, the phone does not go to sleep, and the volume keys reset forward. A tap shows the interface for 10 seconds. A vibration confirms the reset, even when touch vibration is turned off in the system.',
          'Help with connecting: the app detects a VPN that is switched on and checks whether the computer address typed in is on the same home network as the phone. The message says plainly what the address should start with.',
          'Sensitivity set separately for each direction, from 0.5 to 3 times, plus a boost at the sides: small movements keep the view calm, and the further you turn your head, the further the camera turns, so the monitor never leaves your sight.',
          'For game modders: a second, more detailed data stream with a number and a time on every reading.',
        ],
      },
    ],
    outcome: [
      {
        type: 'p',
        text: 'I confirmed it works in BeamNG.drive, Assetto Corsa, American Truck Simulator and Richard Burns Rally. The app weighs about 1.2 MB, runs on Android 8.0 and newer, and the installer can be downloaded from GitHub. To check how smooth the transfer is, I wrote a separate tool that measures the gaps between readings reaching the computer.',
      },
    ],
    lessons: [
      'Android does not promise that the sensors report as many times a second as the app asks, so the app has to cope with readings that come faster or unevenly.',
      'A well-chosen rule (12 mountings from two simple facts) replaces a list of special cases that would grow with every new way of wearing the phone.',
    ],
  },
  'derdum-wyplatum-google-calendar': {
    facts: [
      {
        value: '197',
        label: 'automated tests of the calculations and the Google connection',
      },
      { value: '0', label: 'servers of its own: the app talks only to Google' },
      { value: '21', label: 'months on which I checked the working-time norm' },
    ],
    problem: [
      {
        type: 'p',
        text: 'A tram driver keeps the shift roster in Google Calendar, with entries such as “21/7” or “22/7 + 22/6” (line and duty), among private events. The goal was to know in advance what a month would bring: with the extras for night work, Sundays and public holidays, with overtime beyond the norm in the Labour Code, and then after social security, tax and the PPK pension scheme.',
      },
      {
        type: 'p',
        text: 'The app was to work on a phone like any other app, with no sign-in to anything but Google and no server to maintain and pay for. That meant the whole connection to Google happens in the browser, and the access Google grants for about an hour has to renew without pestering the user with pop-ups.',
      },
    ],
    approach: [
      {
        type: 'p',
        text: 'Google Calendar is the only place the data is kept: the app reads the roster from it and writes changes straight back to it. After every save it fetches the month again, so it always shows the same as Google Calendar. Offline it uses the last saved copy, and on returning to the app it refreshes data older than 2 minutes.',
      },
      {
        type: 'p',
        text: 'Sign-in goes through Google. The consent window opens only after a button click, because browsers block windows that open on their own, and after the first consent later renewals go through without questions.',
      },
    ],
    solution: [
      {
        type: 'list',
        items: [
          'Editing the roster: shifts can be added, changed and deleted in the app and are saved straight to Google Calendar. With a calendar shared as read-only, the app says so and offers a link that opens a ready entry in Google Calendar.',
          'Accurate to the grosz: amounts are counted in whole grosz and rounded once per pay component, not separately for every shift.',
          'Nights and clock changes: the night extra is counted correctly on the nights the clocks change too, when the night from 22:00 to 6:00 lasts 7 or 9 hours.',
          'Holidays and the working-time norm: the app works out the movable holidays, counted from the date of Easter, by itself, and I checked the working-time norm from the Labour Code on 21 months.',
          'Clashes: overlapping shifts and leave are detected and shown, but do not change the amounts.',
        ],
      },
    ],
    outcome: [
      {
        type: 'p',
        text: 'The app runs on a phone as an app installed from the browser (PWA), with no server of its own. 197 automated tests check the calculations and the Google connection, and the test calendar holds 101 events for 2026.',
      },
    ],
    lessons: [
      'The Google sign-in window opens only after a click, so every path to renewing access has to end in a button, not a pop-up.',
      'Another company’s service as the only place for the data keeps the app simple, as long as the app fetches the data again after every save.',
    ],
  },
};
