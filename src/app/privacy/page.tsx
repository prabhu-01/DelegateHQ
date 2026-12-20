import type { Metadata } from "next";
import PageShell, { Section } from "@/components/pages/PageShell";
import { SITE_NAME, SITE_URL, CONTACT_EMAIL, LEGAL_ENTITY, LEGAL_UPDATED } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE_NAME} handles personal data collected through this website.`,
  alternates: { canonical: "/privacy" },
  openGraph: { title: `Privacy Policy | ${SITE_NAME}`, url: `${SITE_URL}/privacy`, siteName: SITE_NAME, type: "website" },
};

export default function Privacy() {
  const who = LEGAL_ENTITY || SITE_NAME;
  const contact = CONTACT_EMAIL ? (
    <a href={`mailto:${CONTACT_EMAIL}`} className="text-white underline underline-offset-4">{CONTACT_EMAIL}</a>
  ) : (
    <>the contact details on our <a href="/contact" className="text-white underline underline-offset-4">contact page</a></>
  );
  return (
    <PageShell label="Legal" title="Privacy Policy" intro={`Last updated ${LEGAL_UPDATED}. This policy covers this website (${SITE_URL}). Client work is governed by the agreement we sign with each client.`}>
      <Section title="Who we are">
        <p>{who} (&quot;{SITE_NAME}&quot;, &quot;we&quot;) operates this website and is responsible for the personal data described here.</p>
      </Section>

      <Section title="What we collect">
        <ul className="list-disc pl-5 flex flex-col gap-2">
          <li>Details you give us when you book a call or email us, such as your name, email address, company and message. Bookings are handled by our scheduling provider.</li>
          <li>Aggregated site analytics from Vercel Web Analytics (pages viewed, referrer, country, device and browser type). It does not use cookies or track you across sites.</li>
          <li>Standard server logs kept by our hosting provider, Vercel, which include IP address and request data for security and reliability.</li>
        </ul>
        <p>This website does not have user accounts, take payments, or use advertising trackers.</p>
      </Section>

      <Section title="How we use it">
        <ul className="list-disc pl-5 flex flex-col gap-2">
          <li>To reply to enquiries and schedule calls.</li>
          <li>To understand which pages are useful and keep the site secure and working.</li>
          <li>To meet legal obligations.</li>
        </ul>
        <p>We do not sell personal data.</p>
      </Section>

      <Section title="Who we share it with">
        <p>
          Only service providers that help us run the site and respond to you: hosting and analytics (Vercel), scheduling (our booking provider), and email. They process data on our instructions. We may also disclose data where the law requires it.
        </p>
      </Section>

      <Section title="Retention">
        <p>We keep enquiry details for as long as needed to respond and for a reasonable period afterwards, then delete them. Analytics are aggregated and not tied to you.</p>
      </Section>

      <Section title="Your rights">
        <p>
          You can ask us to access, correct or delete the personal data we hold about you, or to stop contacting you. Contact us at {contact}. Depending on where you live (for example India&apos;s DPDP Act or the GDPR), you may also have the right to complain to your data protection authority.
        </p>
      </Section>

      <Section title="Client data">
        <p>
          When we operate agents for a client, we access that client&apos;s systems only as set out in the service agreement, with scoped credentials and a documented access list. That processing is separate from this website policy.
        </p>
      </Section>

      <Section title="Changes">
        <p>We will update this page when our practices change and revise the date above.</p>
      </Section>
    </PageShell>
  );
}
