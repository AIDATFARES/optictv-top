/**
 * Support centre: topics and short articles.
 * Each topic has its own page (/support/<id>/); articles are anchored
 * sections (#<slug>) so search results can jump straight to them.
 * Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'OpticTV | Getting Started: Order, Logins & EPG Guide',
    metaDescription: 'OpticTV getting started: the best IPTV subscription step by step, from the order and Xtream or M3U login to the EPG guide and 50,000+ live channels.',
    intro: 'What you need on day one, from picking a plan to watching your first channel.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How an order works',
        body: [
          'Choose your screens and months on the [pricing page](/pricing/) or complete the [order form](/order/). Both open WhatsApp with your choice already typed, so you only press send.',
          'A team member answers in the chat, confirms the price and how to pay, then activates your line. The website itself never takes a payment.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U and MAG portal',
        body: [
          'You receive one of three login types. **Xtream Codes** means a server address plus a username and password. An **M3U link** is a playlist address most players accept. A **MAG portal** is a web address you type into a MAG box.',
          'Xtream Codes is usually the smoothest, because the app loads channel groups, the TV guide and the VOD library together. An M3U link is the simple fallback for desktop players such as VLC.',
        ],
      },
      {
        slug: 'epg-guide',
        title: 'How the EPG TV guide works',
        body: [
          'EPG means electronic programme guide: the grid showing what is on now and next for every channel. OpticTV includes it, and it shows in each app that can read guide data.',
          'The guide can take a few minutes to fill after the first sign-in. If it stays blank, use the refresh option in the player settings, or read the [empty guide fix](/support/troubleshooting/#empty-guide).',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'OpticTV plays inside third-party player apps. The best one depends on your device, so the team names one that currently runs well on your model.',
          'Install it, then follow the [guide for your device](/installation/). The player can sit on several devices, and your plan sets how many stream at the same time.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Your first sign-in',
        body: [
          'Enter the login exactly as sent. It is case-sensitive, and a trailing space triggers an error. The first sync fetches the channel list and the guide, which may take a minute or two.',
          'When it ends, add the channels you watch most to your favourites so they sit at the top.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial works',
        body: [
          'Fill in the [free trial form](/free-trial/) with your device, your player and a few channels to test. It opens WhatsApp with your answers ready to send.',
          'The team sends the trial login in the chat. It costs nothing, and you choose a plan only if you are happy. Our [plan guide](/blog/choose-iptv-plan/) lists what is worth testing.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'OpticTV | IPTV Troubleshooting: Buffering & Login Fixes',
    metaDescription: 'OpticTV troubleshooting: fast fixes for buffering, a refused login, a blank TV guide, one dead channel or a crashing app, backed by 24/7 support.',
    intro: 'Fast fixes for the problems we hear about most. If none works, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels freeze or buffer',
        body: [
          'Restart the device and the router, then try a network cable instead of Wi-Fi. Pause large downloads, game updates and other streams in the house.',
          'Also make sure you are within the screen count of your plan, because a phone or second TV left playing still counts. The [buffering guide](/blog/fix-iptv-buffering/) walks through every check.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The app refuses my login',
        body: [
          'Type the details again by hand. Look out for capital letters, the digit 0 versus the letter O, and a missing “http://” or port number in the server address.',
          'If the error remains, send the [team](/contact/) a photo of the screen. We can check your line and resend the details.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide is blank',
        body: [
          'Guide data often shows up a few minutes after the first sign-in. Open the player settings, find “Refresh EPG” or “Update guide” and run it once.',
          'Some apps load the guide only with an Xtream Codes login. If you use an M3U link, ask us whether a different login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Just one channel fails',
        body: [
          'Open two or three other channels. If they play, the fault is that single channel, so send us its exact name and group.',
          'If nothing plays, restart the app and router and follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps shutting down',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, a full stick is the usual culprit.',
          'If it still closes, reinstall the player or ask the team for a different app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'OpticTV | Billing Help: Renewals, Screens & Refunds',
    metaDescription: 'OpticTV billing help for the best IPTV subscription value: renewals, extra screens and the 5-day refund window. Plans from $35, no automatic renewal.',
    intro: 'Renewals, upgrades, refunds and how to keep your login safe.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing a plan',
        body: [
          'Plans never renew by themselves, because this website holds no card details. Message the team before your plan ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Need one more screen? Send your current plan to the [team](/contact/) and we explain how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Asking for a refund',
        body: [
          'If a technical fault blocks playback and support cannot fix it within 5 days of purchase, you may request a refund. The conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is meant for your own household. Do not post it online or pass it on: shared lines may be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
