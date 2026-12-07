export const faqCategories = [
  {
    id: 'basics',
    title: 'About OpticTV',
    items: [
      { q: 'What exactly is OpticTV?', a: 'OpticTV is an IPTV subscription. Television arrives through your internet line and plays inside a player app on a Smart TV, stick, phone or computer, with no dish and no cable box. A single login opens 50,000+ live channels and 200,000+ VOD movies and series, and every device has its own [install guide](/installation/).' },
      { q: 'Is it written OpticTV, Optic TV or Optic IPTV?', a: 'All three point to the same service. The brand is written OpticTV, but people also search for Optic TV, Optic IPTV, OpticTV IPTV or optictv.top, and every one of those lands on this website.' },
      { q: 'What does each plan include?', a: 'Every plan has the full line-up: 50,000+ live channels, 200,000+ VOD movies and series, 4K and Full HD streams and an EPG programme guide. Plans differ only in length and in the number of screens that may play together. The [channels page](/channels/) shows how it is organised.' },
      { q: 'Do I need a satellite dish, aerial or cable box?', a: 'No. You need an internet connection, a [supported device](/devices/), a player app and the login we send you.' },
      { q: 'Is there a free trial?', a: 'Yes. Send a [free trial request](/free-trial/) and the team answers on WhatsApp with test access, so you can check the picture on your own TV and line before paying.' },
      { q: 'Where is OpticTV meant to be used?', a: 'It is built for homes in the USA, Canada and Europe, and the channel list is collected from around the world. Living somewhere else? [Ask the team](/contact/) first and you get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long are the plans?', a: 'You can choose 3, 6 or 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) lists the full price of each and what it works out to per month.' },
      { q: 'What is a screen?', a: 'A screen is a device that is playing right now. You may install the app on as many devices as you like, and your plan sets how many can stream at once.' },
      { q: 'Is a 2-screen plan cheaper than two separate plans?', a: 'Yes. A 2-screen plan costs 10% less than two 1-screen plans of the same length.' },
      { q: 'Can I add a screen or extend later?', a: 'Usually yes. [Contact us](/contact/) with your current plan and the team explains how to add a screen or extend the term.' },
      { q: 'Does my plan renew automatically?', a: 'No. This website stores no card details, so nothing renews on its own. You choose when to renew, through WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices can I use?', a: 'Amazon Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) has the list.' },
      { q: 'Which player app is best?', a: 'That depends on your device. When you order, the team names a player that currently runs well on your model. The [login types article](/support/getting-started/#login-types) explains what each type of app needs.' },
      { q: 'Does it work when I travel?', a: 'Yes. The login works on any internet connection, at home or abroad, provided you stay within your plan’s screen count.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and logging in',
    items: [
      { q: 'How is my login delivered?', a: 'Once your order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address in the WhatsApp chat.' },
      { q: 'Is installation hard?', a: 'No. Install a player, enter the login and wait for the first load. Each [install guide](/installation/) takes a few minutes, and the team can talk you through it live.' },
      { q: 'Is a TV guide included?', a: 'Yes. The EPG is included and appears in apps that support it, showing what is on now and next. The [EPG help article](/support/getting-started/#epg-guide) explains how.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the [pricing page or order form](/order/). The team confirms payment options and activates your line inside WhatsApp. The website never takes payment itself.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault stops you watching and the team cannot fix it within 5 days of purchase, you may ask for a refund. The [refund policy](/refund-policy/) has the details.' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'How much bandwidth do I need?', a: 'Allow roughly 10 Mbps for each Full HD stream and 25 Mbps or more for each 4K stream. A network cable beats Wi-Fi. The [buffering guide](/blog/fix-iptv-buffering/) walks through each check in order.' },
      { q: 'One channel will not open. What now?', a: 'Open two other channels to rule out your line, restart the app, then [send us the channel name](/contact/). More fixes sit on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When is support available?', a: 'Always. People reply to WhatsApp messages 24/7 about setup, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the trial truly free?', a: 'Yes. You give no card details and pay nothing. The team sends your test access on WhatsApp.' },
  { q: 'What should I check during the trial?', a: 'Try live channels, the TV guide and the picture on your own device and line. Note the channels you care about in the form, and read our [plan-choosing guide](/blog/choose-iptv-plan/) for more ideas.' },
  { q: 'What happens when the trial ends?', a: 'Nothing is charged. If you liked it, pick a [plan](/pricing/) and the team switches it on.' },
  { q: 'Can I trial on a MAG box?', a: 'Yes. Pick “MAG portal” in the form and send the MAC address printed under the box once the team replies.' },
];

export const resellerFaq = [
  { q: 'What does one credit cost?', a: 'One credit covers one month of service on one client connection. A 12-month single-screen line uses 12 credits, and a 3-month two-screen line uses 6.' },
  { q: 'Who sets my client prices?', a: 'You do. Charge what your market accepts, and use the [profit calculator](/reseller/#calculator) for a quick margin estimate.' },
  { q: 'How do I receive my panel?', a: 'Choose a credit pack and send the request on WhatsApp. When payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I see the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who supports my customers?', a: 'You are your clients’ first contact. OpticTV supports you, the reseller, on WhatsApp around the clock, and your clients can use the public [install guides](/installation/).' },
];
