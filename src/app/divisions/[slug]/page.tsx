import { DIVISIONS, getDivisionBySlug } from "@/lib/divisions";
import DivisionPage from "@/components/DivisionPage";
import { notFound } from "next/navigation";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return DIVISIONS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const division = getDivisionBySlug(params.slug);
  if (!division) return {};
  const title = `${division.name} AI Operations Agency`;
  const keywords = [
    `${division.name} AI operations`,
    `${division.name} ops automation`,
    `AI agents for ${division.name.toLowerCase()}`,
    division.tagline,
    "DelegateHQ",
    "AI operations agency",
  ];
  return {
    title,
    description: division.hero.description,
    keywords,
    alternates: { canonical: `/divisions/${params.slug}` },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description: division.hero.description,
      type: "website",
      url: `${SITE_URL}/divisions/${params.slug}`,
      siteName: SITE_NAME,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description: division.hero.description,
    },
  };
}

// Service, FAQ and breadcrumb structured data so search and AI answer engines can
// resolve exactly what this division offers, who provides it, and where it sits in
// the site. No price/Offer data on purpose: pricing is not shown on the page, and
// structured data must match visible content.
function DivisionJsonLd({ division, slug }: { division: ReturnType<typeof getDivisionBySlug>; slug: string }) {
  if (!division) return null;
  const url = `${SITE_URL}/divisions/${slug}`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${division.name} Division. ${SITE_NAME}`,
        description: division.hero.description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${url}#service` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        inLanguage: "en",
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `${division.name} AI Operations`,
        serviceType: `${division.name} AI operations`,
        description: division.hero.description,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: ["IN", "SG", "AE"],
        url,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${division.name} operations services`,
          itemListElement: division.services.items.map((i) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: i.title, description: i.body },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Divisions", item: `${SITE_URL}/divisions` },
          { "@type": "ListItem", position: 3, name: `${division.name} Division`, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: division.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      // Structured data only, no user input involved: safe to serialize directly.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default function Page({ params }: { params: { slug: string } }) {
  const division = getDivisionBySlug(params.slug);
  if (!division) notFound();
  return (
    <>
      <DivisionJsonLd division={division} slug={params.slug} />
      <DivisionPage division={division} />
    </>
  );
}
