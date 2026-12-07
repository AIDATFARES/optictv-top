import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'OpticTV | About Us: The Team Behind Optic TV';
const description =
  'OpticTV, also written Optic TV or Optic IPTV: who runs the service and how it works, with 50,000+ channels, 200,000+ VOD titles and 24/7 WhatsApp help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path, absoluteTitle: true });

const values = [
  { icon: 'doc', title: 'Nothing hidden', text: 'Prices, install guides and [policies](/terms-of-service/) are published openly, so you decide with the facts in hand.' },
  { icon: 'devices', title: 'Your existing hardware', text: 'OpticTV plays on [devices you already own](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'A guide for each device', text: 'Every [install guide](/installation/) covers a single device, so you read only the steps that matter to you.' },
  { icon: 'chat', title: 'People, not scripts', text: 'Your message reaches a team member who looks at your actual setup. Begin on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About OpticTV"
        lead="OpticTV (also written Optic TV or Optic IPTV) is a [4K IPTV service](/features/) for people who want live TV, sport and films when it suits them, with no cable contract, no dish and no technical knowledge required."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/hero-family-sofa.webp" alt="A relaxed family evening on the sofa, the kind of night OpticTV IPTV is made for" width={2600} height={1736} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What the service does</h2>
            <p>
              Live channels and an on-demand library travel over your home internet, in up to 4K. You put a player on a <Link href="/devices/">device you already own</Link>, type in the login we send, and the whole line-up appears sorted by type and country.
            </p>
            <h2>The idea behind OpticTV</h2>
            <p>
              Few homes watch on one screen any more. The match is on in the lounge, a series plays on a tablet and the news runs on a phone. OpticTV is built around that: <Link href="/pricing/">plans you can read at a glance</Link>, a <Link href="/free-trial/">free trial</Link> before you commit and support that never assumes you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="OpticTV at a glance">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Four habits we keep" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Built for the USA, Canada and Europe</h2>
          <p>
            OpticTV is made for viewers in the USA, Canada and Europe. The line-up holds national and local channels from those regions plus packages from the rest of the world. Looking for something particular? Read the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>Room for resellers</h2>
          <p>
            Independent sellers can offer OpticTV to their own customers through the <Link href="/reseller/">reseller program</Link>, using a personal panel and credit packs, and setting their own prices.
          </p>
          <h2>Rights holders are heard</h2>
          <p>
            Our <Link href="/dmca/">copyright policy</Link> is public, and we act on valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Have a question for the OpticTV team?" text="Write to us on WhatsApp before you buy. Many answers already sit in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
