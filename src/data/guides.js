import { devices } from './devices';

/**
 * Install guides, one per supported device.
 * The steps stay app-neutral: the OpticTV team tells each customer which login
 * type applies (Xtream Codes, M3U playlist or MAG portal) and which player
 * currently runs best on their hardware.
 */

const loginStep = {
  title: 'Type in your OpticTV login',
  body: 'Use the [login type](/support/getting-started/#login-types) the team sent you: Xtream Codes (server address, username, password) or an M3U link. Enter every value by hand and slowly. Logins are case-sensitive, and a stray space after the password is the classic cause of “login failed”.',
};

const firstLoadStep = {
  title: 'Wait for the first sync, then save favourites',
  body: 'The first sign-in downloads the channel list and the TV guide, which may take a minute or two. Once it finishes, open a group, start a channel and star the ones you watch most.',
};

const sharedRequirements = [
  'An active OpticTV plan or free trial, plus the login sent to you on WhatsApp',
  'A stable internet connection (on a TV, a network cable beats Wi-Fi)',
  'A little free storage for one player app',
];

const sharedFixes = [
  {
    q: 'The app rejects my login',
    a: 'Type the details rather than pasting them. Watch for capital letters and for a zero typed as the letter O, and make sure the server address begins with “http://” and ends with its port. Still stuck? Send a screenshot through the [contact page](/contact/).',
  },
  {
    q: 'Channels stutter or freeze',
    a: 'Restart the device and the router, use a cable if you can and pause large downloads on the same network. Also confirm you are within the screen count of [your plan](/pricing/). The [buffering guide](/blog/fix-iptv-buffering/) lists every step.',
  },
  {
    q: 'The TV guide is blank',
    a: 'Guide data can arrive a few minutes after the first sign-in. If it stays empty, look for “Refresh EPG” or “Update guide” in the app settings, or read the [troubleshooting page](/support/troubleshooting/#empty-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick makes nearly any TV with an HDMI socket an OpticTV screen. You download one player from the Amazon Appstore, enter your [login](/support/getting-started/#login-types) once and find the channel list waiting every time the TV starts.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition TV signed in to an Amazon account'],
    steps: [
      { title: 'Use Find, then Search', body: 'On the Fire TV home screen, highlight Find and pick Search. Alternatively hold the microphone button on the remote and say the name of the player.' },
      { title: 'Download the player', body: 'Open the app page, press Get or Download and wait for the button to turn into Open. Not sure which player to choose? [Ask us](/contact/) before installing anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or shuts itself down', a: 'Open Settings → Applications → Manage Installed Applications, select the player and pick Clear cache, then Force stop. Restart the stick under Settings → My Fire TV → Restart. A nearly full stick is the usual cause, so remove apps you never open.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and NVIDIA Shield get their players from Google Play. After sign-in OpticTV feels like a built-in TV app, and the same login works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Launch Google Play', body: 'On Google TV, open the Apps tab and pick Search for apps. On older Android TV models, start the Play Store from the apps row.' },
      { title: 'Install the player', body: 'Search for the player our team suggested (see [getting started](/support/getting-started/#choosing-a-player)), press Install, then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app hangs on its opening screen', a: 'Go to Settings → Apps, select the player and clear its cache and data. Restart via Settings → System → Restart, then sign in once more.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen and have a store with several IPTV players. Some apps accept your OpticTV login on the TV itself, others display a device code that you activate on the player’s website. [LG owners](/installation/lg-tv/) follow a near-identical route.',
    requirements: ['A Samsung Smart TV (Tizen) that is online and signed in to a Samsung account'],
    steps: [
      { title: 'Find Apps in Smart Hub', body: 'Press Home on the remote, move to Apps and use the magnifier to look for the player our team named.' },
      { title: 'Install and start it', body: 'Choose Install, then Open. If the app shows a device ID or MAC address instead of a login form, note it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps with a device code, visit the player’s website on a phone or computer, enter the code and add your OpticTV M3U link or Xtream details. Other apps let you sign in on the TV. You can also send the code to the [OpticTV team](/contact/) and we will check it.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is missing from the store', a: 'Store catalogues vary by country and model year. Ask us for another app that runs on your set, or plug a [Firestick](/installation/firestick/) into an HDMI port as an easy workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs use webOS and the LG Content Store. Install a player there and OpticTV streams on the TV with no extra box. The steps resemble those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store, which some models label simply Apps.' },
      { title: 'Install the player', body: 'Search for the player we recommended, choose Install and start it from the home bar when it is ready.' },
      { title: 'Register the TV or sign in', body: 'If the app displays a MAC address or device key, register it on the player’s website along with your OpticTV playlist. Otherwise type the login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Sport looks jerky', a: 'Turn off TruMotion (motion smoothing) in the picture settings and use a network cable if possible. The [buffering guide](/blog/fix-iptv-buffering/) explains why wired is steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, OpticTV plays inside an App Store player driven by the Siri Remote, a very tidy living-room setup. Guides for other screens are in the [install hub](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K running a current version of tvOS'],
    steps: [
      { title: 'Go to the App Store', body: 'On the home screen open the App Store and choose Search.' },
      { title: 'Get the player', body: 'Look for the player we suggested, select Get and open it when the download ends.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not start after a tvOS update', a: 'Hold the TV button and choose Restart, or use Settings → System → Restart. If that fails, delete and reinstall the app, and [tell us](/contact/) if it keeps happening.' },
    ],
  },
  mag: {
    intro:
      'MAG boxes need no app. They load OpticTV from a portal that identifies the box by its MAC address. We link the box to your plan and send a [portal address](/support/getting-started/#login-types) for the settings menu.',
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address on the sticker under the box (it usually starts with 00:1A:79)'],
    steps: [
      { title: 'Send the MAC address', body: 'Message the MAC address from the sticker to OpticTV [on WhatsApp](/contact/). We attach it to your plan and reply with your portal URL.' },
      { title: 'Open the portal settings', body: 'On the box, go to Settings → System settings → Servers → Portals.' },
      { title: 'Add the portal', body: 'Call Portal 1 “OpticTV”, type the portal URL exactly as sent and press OK to save.' },
      { title: 'Restart the box', body: 'Choose Restart portal, or unplug the box for ten seconds. The OpticTV channel list loads as it starts.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” shows at start-up', a: 'Compare the MAC address you sent with the sticker, character by character, check the portal URL for typos and restart. The [login types article](/support/getting-started/#login-types) explains portal logins.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, OpticTV goes everywhere on iPhone and iPad: the kitchen, the garden or a hotel abroad. At home it pairs nicely with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS version'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: send it to the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Centre and pick Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video halts on mobile data', a: 'Open Settings → Mobile Data (Cellular) and allow the player to use data. Live TV eats a lot of it, and the [buffering guide](/blog/fix-iptv-buffering/) has tips to cut it down.' },
    ],
  },
  android: {
    intro: 'Google Play offers plenty of IPTV players for Android phones and tablets, so OpticTV follows you wherever you have a [steady connection](/blog/fix-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Get a player', body: 'Open Google Play, search for the player we recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon during a channel to send it to your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen goes dark', a: 'Open Settings → Apps → your player → Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC you can run a dedicated IPTV player from the Microsoft Store or open the playlist in a media player such as VLC. The [Mac guide](/installation/mac/) follows nearly the same steps.',
    requirements: ['A PC running Windows 10 or Windows 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, sign in as the next step describes. In VLC, choose Media → Open Network Stream, paste your [M3U link](/support/getting-started/#login-types) and press Play.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, press Ctrl + L to see the whole playlist. A dedicated IPTV player adds groups, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays only one channel', a: 'Open View → Playlist (Ctrl + L) to list every channel and switch between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch OpticTV in a native Mac App Store player or open the playlist in VLC, much as on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS version'],
    steps: [
      { title: 'Choose a player', body: 'Install the player we recommended from the Mac App Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, enter your OpticTV login. In VLC, choose File → Open Network, paste your [M3U link](/support/getting-started/#login-types) and click Open.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, open Window → Playlist to see every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS refuses to open the app', a: 'Apps from outside the App Store may need approval under System Settings → Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if in doubt.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player works best on ${d.short}?`,
          a: 'Apps change often, so the [OpticTV team](/contact/) names one that runs well on your exact model today. Ask on WhatsApp whenever you like.',
        },
        {
          q: `Does one plan cover ${d.short} and my other devices?`,
          a: 'Yes. Put the player on every device you own. How many may stream at once depends on the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
