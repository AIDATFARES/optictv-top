import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'OpticTV Features: 4K, EPG & 50,000+ Channels';
const description =
  'OpticTV features of the best IPTV subscription: 50,000+ channels, 200,000+ VOD, 4K & Full HD, EPG, Xtream, M3U and MAG logins and 24/7 WhatsApp support.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV with a programme guide you can read',
    text: 'Channels sit in groups by type and country, each with a logo and the programme on air. Hop between sport, news and entertainment with the remote and pin favourites to the top.',
    points: ['50,000+ live channels', 'Now and next in the EPG', 'Favourites and recent channels in most apps'],
    image: '/images/player/op-abc-morning-show.webp',
    alt: 'Player with local network stations listed by city, a morning show playing and the guide timeline below',
    w: 1920,
    h: 980,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ VOD titles for nights when live TV is not enough',
    text: 'Films and series have separate sections with posters and ratings. Episodes follow season order, and most players pick up at the minute you stopped.',
    points: ['Movies and complete series', 'Posters, ratings and plot summaries', 'Resume where you left off in most apps'],
    image: '/images/player/op-netflix-4k-series.webp',
    alt: 'A 4K series category with rows of posters showing year and rating',
    w: 1920,
    h: 952,
  },
  {
    eyebrow: 'Live sport',
    title: 'Match night, any night of the week',
    text: 'Basketball, hockey, baseball, football and motorsport each have their own groups, and many fixtures get a dedicated channel, so the game you want is quick to find.',
    points: ['Sports networks and single-game channels', 'Start times listed in the guide', 'Up to 3 screens, so two people can watch different games'],
    image: '/images/player/op-nba-summer-league.webp',
    alt: 'Player showing a basketball game on its own channel beside the sports channel list',
    w: 1920,
    h: 946,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="Everything OpticTV puts in your plan"
        lead="One OpticTV subscription joins live TV, an on-demand library, a programme guide and a choice of login types. This page explains what each means in daily use, so you know what is included before comparing [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight features that come with every OpticTV plan" id="all-features-title">
            None is an add-on: each comes with every [plan](/pricing/), whatever its length or screen count.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Three ways in" id="login-title">
            We send the login that suits your device. The [login types help article](/support/getting-started/#login-types) covers all three.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It loads groups, EPG and the VOD library in one go, which is why most current players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>A single web link that almost every player reads, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and tied to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to enter it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Try each feature on your own TV"
        text="Ask for a [free trial](/free-trial/) or jump to the plans."
        primary={{ href: '/pricing/', label: 'Pick my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Ask for a trial"
      />
    </>
  );
}
