import type { Metadata } from "next";
import Link from "next/link";
import PageShell, { Section, ldScript } from "@/components/pages/PageShell";
import { DIVISIONS } from "@/lib/divisions";
import { SITE_NAME, SITE_URL, BOOKING_URL, FOUNDER } from "@/lib/site";

const DESCRIPTION = `${SITE_NAME} is an AI operations agency. Vertically specialized AI agent teams run support, onboarding, documentation, content and customer success, with human review on every low-confidence output.`;

export const metadata: Metadata = {
  title: "About",
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: { title: `About | ${SITE_NAME}`, description: DESCRIPTION, url: `${SITE_URL}/about`, siteName: SITE_NAME, type: "website" },
};

export default function About() {
  return (
    <PageShell
      label="About"
      title="We run operations so founders can build."
      intro={`${SITE_NAME} is an AI operations agency. We deploy AI agent teams that take over the operational functions a growing company would otherwise hire for.`}
    >
      {ldScript({
        "@context": "https://schema.org",
        "@type": "AboutPage",
        url: `${SITE_URL}/about`,
        name: `About ${SITE_NAME}`,
        description: DESCRIPTION,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        mainEntity: { "@id": `${SITE_URL}/#founder` },
      })}

      <Section title="What we do">
        <p>
          Early-stage founders lose hours every week to support tickets, onboarding follow-ups, documentation and content.
          {" "}{SITE_NAME} connects agent teams to your real tools (helpdesk, CRM, product analytics) and runs those functions end to end,
          rather than handing you a chatbot to configure yourself.
        </p>
      </Section>

      <Section title="How we work">
        <ul className="list-disc pl-5 flex flex-col gap-2">
          <li>Vertical specialization: each of our {DIVISIONS.length} divisions is trained on one industry&apos;s tools, terminology and workflows.</li>
          <li>Live in about 7 days: a 45-minute onboarding call, configuration on our side, then monitored go-live.</li>
          <li>Human oversight: outputs below a confidence threshold are flagged for human review, and every client gets a weekly operations report.</li>
          <li>Scoped access: agents get read/write access only to the functions they run, with a credential audit document and a full revocation checklist on offboarding.</li>
          <li>No lock-in: month-to-month, 14-day cancellation notice, and you keep all agent configurations and reports.</li>
        </ul>
      </Section>

      <Section title="Industries">
        <p>
          We currently operate divisions for{" "}
          {DIVISIONS.map((d, i) => (
            <span key={d.slug}>
              <Link href={`/divisions/${d.slug}`} className="text-white underline underline-offset-4 decoration-white/20 hover:decoration-white/60">
                {d.name}
              </Link>
              {i < DIVISIONS.length - 2 ? ", " : i === DIVISIONS.length - 2 ? ", and " : "."}
            </span>
          ))}
        </p>
      </Section>

      <Section title="Who we serve">
        <p>
          Our primary audience is bootstrapped SaaS founders in India. We work with any English-speaking company and currently have pilot clients in India, Singapore and the UAE.
        </p>
      </Section>

      <Section title="Founder">
        <div className="card p-6 flex flex-col gap-3">
          <div>
            <p className="text-lg font-semibold text-white">{FOUNDER.name}</p>
            <p className="text-sm text-slate-500">
              {FOUNDER.jobTitle}, {SITE_NAME}
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <li>
              <a href={FOUNDER.linkedin} rel="me noopener" target="_blank" className="text-white underline underline-offset-4 decoration-white/20 hover:decoration-white/60">LinkedIn</a>
            </li>
            <li>
              <a href={FOUNDER.github} rel="me noopener" target="_blank" className="text-white underline underline-offset-4 decoration-white/20 hover:decoration-white/60">GitHub</a>
            </li>
            <li>
              <a href={`mailto:${FOUNDER.email}`} className="text-white underline underline-offset-4 decoration-white/20 hover:decoration-white/60">{FOUNDER.email}</a>
            </li>
          </ul>
        </div>
      </Section>

      <Section title="Talk to us">
        <p>
          The fastest way to start is a short call.{" "}
          {BOOKING_URL ? (
            <a href={BOOKING_URL} className="text-white underline underline-offset-4 decoration-white/20 hover:decoration-white/60">Book a call</a>
          ) : (
            <Link href="/contact" className="text-white underline underline-offset-4 decoration-white/20 hover:decoration-white/60">Get in touch</Link>
          )}
          {" "}or see our <Link href="/contact" className="text-white underline underline-offset-4 decoration-white/20 hover:decoration-white/60">contact page</Link>.
        </p>
      </Section>
    </PageShell>
  );
}
