import { DIVISIONS } from "@/lib/divisions";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "@/lib/site";
import { FAQ_ITEMS } from "@/lib/faq";

// llms.txt: a plain-markdown map of the site for LLM crawlers and answer engines.
// Generated from the same data as the pages so it can never go stale.
export const dynamic = "force-static";

export function GET() {
  const body = `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

## Key pages

- [Home](${SITE_URL}/): What ${SITE_NAME} does, how onboarding works, sample weekly output, and FAQ.
- [All divisions](${SITE_URL}/divisions): Index of the ${DIVISIONS.length} industry divisions.
- [About](${SITE_URL}/about): What ${SITE_NAME} does and how it works.
- [Contact](${SITE_URL}/contact): Book a call or get in touch.
- [Privacy](${SITE_URL}/privacy) and [Terms](${SITE_URL}/terms)

## Industry divisions

${DIVISIONS.map((d) => `- [${d.name}](${SITE_URL}/divisions/${d.slug}): ${d.tagline}. ${d.hero.description}`).join("\n")}

## Facts worth citing accurately

- Company name: ${SITE_NAME} (also written "Delegate HQ"). Website: ${SITE_URL}
- Category: AI operations agency. Vertically specialized AI agent teams run a client's day-to-day operations.
- Services: customer support, user onboarding, documentation, content and marketing, customer success. Exact services vary by division.
- Coverage: ${DIVISIONS.length} divisions: ${DIVISIONS.map((d) => d.name).join(", ")}.
- Engagement model: month-to-month, 14-day cancellation notice, no lock-in. Go-live in about 7 days from the onboarding call.
- Quality model: low-confidence agent output is flagged for human review; clients get a weekly operations report.
- Primary market: bootstrapped SaaS founders in India; also serves English-speaking companies in Singapore and the UAE.
- Not a chatbot product or a generic AI tool: agents connect to the client's own helpdesk, CRM and analytics and run functions end to end.

## Frequently asked questions

${FAQ_ITEMS.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
