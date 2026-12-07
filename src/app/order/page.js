import OrderForm from '@/components/OrderForm';
import { JsonLd, PageHero } from '@/components/ui';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'OpticTV Order | Buy Your IPTV Subscription';
const description =
  'OpticTV order form: pick 3, 6 or 12 months, 1 to 3 screens and your device, then confirm on WhatsApp. 50,000+ channels, 4K, EPG and 24/7 support in every plan.';
const path = '/order/';

export const metadata = buildMetadata({ title, description, path });

export default function OrderPage() {
  const crumbs = [
    { name: 'Pricing', path: '/pricing/' },
    { name: 'Order', path },
  ];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Order"
        title="Place your OpticTV order"
        lead="Select a plan, the screens and your device, and OpticTV composes the WhatsApp message for you. A team member then confirms the total, the payment and the activation in the chat. Still comparing? See [all prices](/pricing/) or the [refund policy](/refund-policy/)."
      />
      <section className="section">
        <div className="container">
          <OrderForm />
        </div>
      </section>
    </>
  );
}
