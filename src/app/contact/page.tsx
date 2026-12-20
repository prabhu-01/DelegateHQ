import type { Metadata } from "next";
import PageShell, { Section, ldScript } from "@/components/pages/PageShell";
import { SITE_NAME, SITE_URL, CONTACT_EMAIL, BOOKING_URL, LEGAL_ENTITY, BUSINESS_ADDRESS } from "@/lib/site";

const DESCRIPTION = `Contact ${SITE_NAME}: book a call to get an AI operations agent team live in about a week.`;

export const metadata: Metadata = {
  title: "Contact",
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: { title: `Contact | ${SITE_NAME}`, description: DESCRIPTION, url: `${SITE_URL}/contact`, siteName: SITE_NAME, type: "website" },
};

const linkCls = "text-white underline underline-offset-4 decoration-white/20 hover:decoration-white/60";

export default function Contact() {
  return (
    <PageShell label="Contact" title="Talk to DelegateHQ." intro="Tell us what operations are eating your week. We reply to every enquiry.">
      {ldScript({
        "@context": "https://schema.org",
        "@type": "ContactPage",
        url: `${SITE_URL}/contact`,
        name: `Contact ${SITE_NAME}`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
      })}

      {BOOKING_URL && (
        <Section title="Book a call">
          <p>A 45-minute onboarding call is the first step. Pick a time that suits you.</p>
          <p>
            <a href={BOOKING_URL} className="inline-block rounded-lg px-5 py-3 text-sm font-semibold text-white" style={{ background: "var(--accent, #6366f1)" }}>
              Book a call
            </a>
          </p>
        </Section>
      )}

      {CONTACT_EMAIL && (
        <Section title="Email">
          <p>
            <a href={`mailto:${CONTACT_EMAIL}`} className={linkCls}>{CONTACT_EMAIL}</a>
          </p>
          <p>For privacy requests, write to the same address with &quot;Privacy&quot; in the subject.</p>
        </Section>
      )}

      {(LEGAL_ENTITY || BUSINESS_ADDRESS) && (
        <Section title="Business details">
          {LEGAL_ENTITY && <p>{LEGAL_ENTITY}</p>}
          {BUSINESS_ADDRESS && <p>{BUSINESS_ADDRESS}</p>}
        </Section>
      )}

      <Section title="What to expect">
        <p>
          After the call we scope the agent team for your stack. Setup takes about 7 days, plans are month-to-month, and cancellation needs 14 days&apos; notice.
        </p>
      </Section>
    </PageShell>
  );
}
