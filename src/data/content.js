/** Marketing content blocks. Every claim in this file must stay accurate for OpticTV. */

/**
 * Content sections (homepage grid + /channels/).
 * No per-section channel counts: only the confirmed totals are published.
 */
export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football from every league', text: 'League nights, cup ties and international breaks, with each fixture visible in the guide hours before kick-off.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NBA, NFL, NHL and MLB', text: 'Sports networks and one-game channels, so a single match is simple to find when a dozen are on at once.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motorsport and combat sport', text: 'Grand prix weekends, boxing cards and MMA events have their own groups and appear when the broadcast begins.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A large film library', text: 'Recent releases, classics and genre shelves inside a 200,000+ title VOD catalogue, each with artwork and a plot line.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series, season by season', text: 'Open a show, choose a season and press play. Resume from the episode you stopped on yesterday.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A dedicated 4K shelf', text: 'Ultra HD channels and titles share one group, with Full HD versions nearby for slower lines and older sets.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News around the clock', text: 'Domestic and international news channels that broadcast day and night, from the morning bulletin to breaking stories.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and regional stations', text: 'Big networks and their local stations listed by city, each showing the current programme and the next one.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, cooking and music', text: 'Travel, nature, food, reality and music channels for the evenings with no big game on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Children’s channels', text: 'Cartoons and kids’ programming sit in their own groups, and most player apps let you hide the adult sections.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Films for the whole family', text: 'Animated features and family-friendly titles in the on-demand library, ready for a Sunday afternoon.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Television from back home', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, useful for homes that watch in two languages.' },
];

export const steps = [
  { n: 1, title: 'Pick your plan', text: 'Choose 1, 2 or 3 screens and a length of 3, 6 or 12 months on the [pricing page](/pricing/). Want to test first? Ask for a [free trial](/free-trial/).', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Send us a WhatsApp message', text: 'The button opens a ready-made message. When payment is agreed, your [Xtream, M3U or MAG login](/support/getting-started/) arrives in the same chat.', href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Install and press play', text: 'Follow the [guide for your device](/installation/), type in the login and the channel list loads. If you hit a snag, the team is online.', href: '/installation/', cta: 'Browse the guides' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

/**
 * Real player screenshots (D:/iptv img/tv): app title bar cropped, upscaled
 * to 1920px wide and served without re-compression. Captions describe only
 * what is visible; the channels come from all over the world.
 */
export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Live sport' },
  { id: 'live', label: 'Live TV & news' },
  { id: 'vod', label: '4K movies & series' },
];

const S = (name) => `/images/player/${name}.webp`;

/** Size of each processed screenshot. */
const SIZE = {
  'op-netflix-4k-series': [1920, 952], 'op-anime-library': [1920, 951], 'op-disney-series': [1920, 951],
  'op-college-football-live': [1920, 951], 'op-nba-summer-league': [1920, 946], 'op-mlb-at-bat': [1920, 946],
  'op-general-news-hour': [1920, 947], 'op-world-news-live': [1920, 950], 'op-sports-studio-talk': [1920, 946],
  'op-f1-paddock': [1920, 946], 'op-ucl-replay-night': [1920, 952], 'op-ucl-replay-day': [1920, 950],
  'op-hbo-drama': [1920, 918], 'op-abc-morning-show': [1920, 980], 'op-cbs-saturday-feature': [1920, 971],
  'op-tsn-hockey': [1920, 968],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

export const screens = [
  { id: 'hockey', cat: 'sport', tag: 'Hockey', image: S('op-tsn-hockey'), title: 'A live hockey game and its timeline', text: 'The match plays in the player window, a sports channel list runs down the side and the evening schedule sits underneath.' },
  { id: 'series-4k', cat: 'vod', tag: '4K series', image: S('op-netflix-4k-series'), title: 'Ultra HD series as poster tiles', text: 'A 4K series category shown as artwork tiles with year and rating, next to a column of other series groups.' },
  { id: 'morning', cat: 'live', tag: 'Networks', image: S('op-abc-morning-show'), title: 'A network’s stations, city by city', text: 'Regional stations in a list, a morning programme on air and a timeline that shows what follows.' },
  { id: 'gridiron', cat: 'sport', tag: 'Football', image: S('op-college-football-live'), title: 'Saturday college football', text: 'One game on a sports network while the channel group lists the other fixtures with their start times.' },
  { id: 'anime', cat: 'vod', tag: 'Anime', image: S('op-anime-library'), title: 'An anime shelf in poster form', text: 'Long-running shows and new seasons side by side, every tile showing a rating and a release year.' },
  { id: 'replay-night', cat: 'sport', tag: 'Soccer', image: S('op-ucl-replay-night'), title: 'A European club match replay', text: 'A replay channel with the clock and scoreline in the corner of the live picture.' },
  { id: 'drama', cat: 'live', tag: 'Premium', image: S('op-hbo-drama'), title: 'A premium drama channel on air', text: 'A period drama in the preview pane, with the other channels of the premium group listed beside it.' },
  { id: 'baseball', cat: 'sport', tag: 'Baseball', image: S('op-mlb-at-bat'), title: 'A ball game on every channel', text: 'Baseball channels labelled by team and first pitch, with a batter stepping up in the live window.' },
  { id: 'family-series', cat: 'vod', tag: 'Family', image: S('op-disney-series'), title: 'Animated and family series', text: 'A family category ordered by date added, with cartoon and live-action artwork across the grid.' },
  { id: 'paddock', cat: 'sport', tag: 'Motorsport', image: S('op-f1-paddock'), title: 'Race weekend in the paddock', text: 'A motorsport group with channels in several languages, showing a paddock interview ahead of the race.' },
  { id: 'bulletin', cat: 'live', tag: 'News', image: S('op-general-news-hour'), title: 'General channels at bulletin time', text: 'A set of general-entertainment channels, each with its current show, while an evening bulletin plays.' },
  { id: 'hoops', cat: 'sport', tag: 'Basketball', image: S('op-nba-summer-league'), title: 'Basketball, one game per channel', text: 'Separate channels for each fixture, with the player showing the last minutes of a summer-league game.' },
  { id: 'world-news', cat: 'live', tag: 'World news', image: S('op-world-news-live'), title: 'World news at any hour', text: 'A news group where each channel lists its current programme beside the live picture.' },
  { id: 'replay-day', cat: 'sport', tag: 'Soccer', image: S('op-ucl-replay-day'), title: 'A full match replayed by day', text: 'Another club-football replay channel, this one mid-match with the score across the top.' },
  { id: 'feature', cat: 'live', tag: 'Local TV', image: S('op-cbs-saturday-feature'), title: 'A weekend feature on a local channel', text: 'A regional station running a Saturday story from a country shop, with the next shows queued in the guide.' },
  { id: 'studio', cat: 'sport', tag: 'Sports TV', image: S('op-sports-studio-talk'), title: 'A numbered sports package', text: 'Premium sports channels listed one after another, with a studio analysis show running in the player.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'home markets' },
];

export const features = [
  { icon: 'spark', title: 'Sharp picture, up to 4K', text: 'Many channels and titles stream in 4K Ultra HD, the rest in Full HD. What you see also depends on your set and on [your internet line](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A real programme guide', text: 'The [EPG](/support/getting-started/#epg-guide) loads in supported apps, so you read tonight’s schedule instead of zapping blindly.' },
  { icon: 'devices', title: 'Uses the gear you have', text: 'Add a player app to a [device you already own](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three login styles', text: 'Xtream Codes, an M3U link or a MAG portal. The [login types article](/support/getting-started/#login-types) tells you which suits which app.' },
  { icon: 'grid', title: 'Groups that make sense', text: 'Sport, news, films, kids and world TV are sorted by type and country, so the [channel line-up](/channels/) is quick to browse.' },
  { icon: 'screens', title: '1, 2 or 3 screens', text: 'Install the app on as many devices as you wish. The [screen count of your plan](/pricing/) is how many may play at the same moment.' },
  { icon: 'chat', title: 'Humans on WhatsApp', text: 'Write to the [support team](/support/) at any hour. A person looks at your setup and replies with a fix.' },
  { icon: 'gift', title: 'Test it first', text: 'Ask for a [free trial](/free-trial/) and judge the picture on your own TV and connection before you pay.' },
];

/** Short reassurances shown with the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial on request', text: 'A [free trial](/free-trial/) lets you try OpticTV on your own screen before paying anything.' },
  { icon: 'plans', title: 'Prices without surprises', text: '[Every plan](/pricing/) states its length, screens and monthly cost. No contract and no hidden extras.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot solve it, the [refund policy](/refund-policy/) covers the first 5 days.' },
  { icon: 'globe', title: 'Made for three regions', text: 'Built for viewers in the USA, Canada and Europe, with channels gathered from every part of the world.' },
];
