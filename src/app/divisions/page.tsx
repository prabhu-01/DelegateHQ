import type { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { DIVISIONS } from "@/lib/divisions";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const TITLE = `AI Operations by Industry: ${DIVISIONS.length} Divisions`;
const DESCRIPTION = `${SITE_NAME} runs a dedicated, vertically specialized AI agent team for each of ${DIVISIONS.length} industries: ${DIVISIONS.map((d) => d.name).join(", ")}.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/divisions" },
  openGraph: { title: `${TITLE}. ${SITE_NAME}`, description: DESCRIPTION, type: "website", url: `${SITE_URL}/divisions`, siteName: SITE_NAME },
  twitter: { card: "summary_large_image", title: `${TITLE}. ${SITE_NAME}`, description: DESCRIPTION },
};

export default function DivisionsIndex() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/divisions#webpage`,
        url: `${SITE_URL}/divisions`,
        name: TITLE,
        description: DESCRIPTION,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        breadcrumb: { "@id": `${SITE_URL}/divisions#breadcrumb` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: DIVISIONS.map((d, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: `${d.name} Division`,
            url: `${SITE_URL}/divisions/${d.slug}`,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/divisions#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Divisions", item: `${SITE_URL}/divisions` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
      />
      <Navigation />
      <main className="relative px-6 pt-40 pb-28">
        <div className="w-full max-w-6xl mx-auto">
          <span className="section-label">Divisions</span>
          <h1 className="mt-5 text-4xl md:text-6xl font-bold text-white" style={{ letterSpacing: "-0.03em" }}>
            An AI operations team for every industry.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-400" style={{ lineHeight: 1.7 }}>
            Each {SITE_NAME} division is a vertically specialized agent team trained on one industry&apos;s tools,
            terminology and workflows, so it runs real operations instead of generic chat.
          </p>

          <ul className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {DIVISIONS.map((d) => (
              <li key={d.slug}>
                <Link href={`/divisions/${d.slug}`} className="card card-lift block h-full p-6">
                  <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest" style={{ color: d.color }}>
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: d.color }} />
                    {d.name}
                  </span>
                  <h2 className="mt-4 text-xl font-semibold text-white">{d.tagline}</h2>
                  <p className="mt-3 text-sm text-slate-500" style={{ lineHeight: 1.7 }}>
                    {d.hero.description}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
