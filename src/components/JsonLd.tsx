import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, CONTACT_EMAIL, BOOKING_URL, SAME_AS, FOUNDER } from "@/lib/site";
import { DIVISIONS } from "@/lib/divisions";

// Site-wide entity graph: who the business is, what it offers, and how to reach it.
// Emitted once from the root layout; page-specific schema lives with each page.
export default function JsonLd() {
  const contactPoint: Record<string, unknown> = {
    "@type": "ContactPoint",
    contactType: "sales",
    availableLanguage: ["English"],
    areaServed: ["IN", "SG", "AE"],
  };
  if (CONTACT_EMAIL) contactPoint.email = CONTACT_EMAIL;
  if (BOOKING_URL) contactPoint.url = BOOKING_URL;

  const organization: Record<string, unknown> = {
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: ["Delegate HQ", "DelegateHQ AI Operations"],
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    slogan: "Everything, handled.",
    logo: {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/#logo`,
      url: `${SITE_URL}/icon-512.png`,
      width: 512,
      height: 512,
    },
    image: `${SITE_URL}/opengraph-image`,
    areaServed: ["IN", "SG", "AE"],
    knowsAbout: [
      "AI operations",
      "AI agents",
      "Customer support automation",
      "Customer onboarding automation",
      "Technical documentation",
      "Content marketing",
      "Customer success",
    ],
    makesOffer: DIVISIONS.map((d) => ({
      "@type": "Offer",
      itemOffered: { "@id": `${SITE_URL}/divisions/${d.slug}#service` },
    })),
    founder: { "@id": `${SITE_URL}/#founder` },
    contactPoint,
  };
  if (CONTACT_EMAIL) organization.email = CONTACT_EMAIL;
  if (SAME_AS.length) organization.sameAs = SAME_AS;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#founder`,
        name: FOUNDER.name,
        jobTitle: FOUNDER.jobTitle,
        email: FOUNDER.email,
        url: `${SITE_URL}/about`,
        worksFor: { "@id": `${SITE_URL}/#organization` },
        sameAs: [FOUNDER.linkedin, FOUNDER.github],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        publisher: { "@id": `${SITE_URL}/#organization` },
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
