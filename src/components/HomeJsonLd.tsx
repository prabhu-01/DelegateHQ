import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "@/lib/site";
import { DIVISIONS } from "@/lib/divisions";
import { FAQ_ITEMS } from "@/lib/faq";

// Home-page structured data: the WebPage, the list of divisions, and the FAQ that is
// rendered visibly on the page (FAQPage markup must mirror visible content).
export default function HomeJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: `${SITE_NAME}. Everything, handled.`,
        description: SITE_DESCRIPTION,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en",
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#divisions`,
        name: `${SITE_NAME} industry divisions`,
        itemListElement: DIVISIONS.map((d, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: `${d.name} Division`,
          url: `${SITE_URL}/divisions/${d.slug}`,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQ_ITEMS.map((f) => ({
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
