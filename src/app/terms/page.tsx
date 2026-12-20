import type { Metadata } from "next";
import PageShell, { Section } from "@/components/pages/PageShell";
import { SITE_NAME, SITE_URL, CONTACT_EMAIL, LEGAL_ENTITY, LEGAL_UPDATED } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms for using the ${SITE_NAME} website.`,
  alternates: { canonical: "/terms" },
  openGraph: { title: `Terms of Use | ${SITE_NAME}`, url: `${SITE_URL}/terms`, siteName: SITE_NAME, type: "website" },
};

export default function Terms() {
  const who = LEGAL_ENTITY || SITE_NAME;
  return (
    <PageShell label="Legal" title="Terms of Use" intro={`Last updated ${LEGAL_UPDATED}. These terms cover your use of this website (${SITE_URL}). Paid services are provided under a separate written agreement.`}>
      <Section title="Using this site">
        <p>
          By using this website you agree to these terms. {who} operates the site. If you do not agree, please do not use it.
        </p>
      </Section>

      <Section title="Information, not an offer">
        <p>
          Content here describes our services in general terms. Metrics and sample weekly outputs are illustrative of the kind of results and reporting we deliver and are not a guarantee of results for any client. Nothing on this site is an offer capable of acceptance; services, scope and fees are set out in a signed agreement.
        </p>
      </Section>

      <Section title="Our services">
        <p>
          Our standard engagement is month-to-month with 14 days&apos; written notice to cancel. On cancellation we provide agent configurations, an access revocation checklist and an export of reports. The details that bind both parties are in the client agreement.
        </p>
      </Section>

      <Section title="Intellectual property">
        <p>
          The site, its text, design and branding belong to {who} or its licensors. You may view and share links to it, but may not copy, scrape at scale, or reuse it commercially without permission. Search engines and AI crawlers are welcome to index public pages as described in our robots.txt.
        </p>
      </Section>

      <Section title="Acceptable use">
        <p>Do not attempt to disrupt the site, probe it for vulnerabilities without permission, or use it to send unlawful or abusive content.</p>
      </Section>

      <Section title="No warranty and limits of liability">
        <p>
          The site is provided &quot;as is&quot;. To the fullest extent the law allows, we are not liable for indirect or consequential loss arising from your use of the site. Nothing here limits liability that cannot be limited by law.
        </p>
      </Section>

      <Section title="Third-party links">
        <p>We are not responsible for the content or practices of third-party sites we link to, such as our scheduling provider.</p>
      </Section>

      <Section title="Changes and contact">
        <p>
          We may update these terms; the date above shows the latest version. Questions:{" "}
          {CONTACT_EMAIL ? (
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-white underline underline-offset-4">{CONTACT_EMAIL}</a>
          ) : (
            <a href="/contact" className="text-white underline underline-offset-4">contact page</a>
          )}
          .
        </p>
      </Section>
    </PageShell>
  );
}
