// Home-page FAQ content. Shared by the FAQ section and the FAQPage JSON-LD so the
// structured data always matches the visible text exactly.
export const FAQ_ITEMS = [
  {
    q: "How is this different from just using ChatGPT?",
    a: "ChatGPT is a general-purpose AI that responds to prompts. DelegateHQ is a configured operations system. We connect to your actual tools — your support inbox, your CRM, your product analytics — and deploy agents trained on your specific product, brand voice, and workflows. The difference is the same as comparing a calculator to a CFO. ChatGPT gives you a response; we run a function. Our agents don't just generate text; they classify tickets, trigger emails based on behavior, update records, escalate with context, and produce structured reports. None of that happens without setup, integration, and domain-specific training.",
  },
  {
    q: "Do you need access to our internal systems?",
    a: "Yes — and we take this seriously. We need OAuth connections to your support email or helpdesk, your CRM, and your product analytics. We use read/write access only for the specific functions we operate — nothing broader. All credentials are stored encrypted and access is scoped per function. We provide a full credential audit document showing exactly what each agent has access to and why. You can revoke access at any time, and offboarding includes a complete access removal checklist. For clients with strict security requirements, we offer IP allowlisting and SSO-compatible setups.",
  },
  {
    q: "How do you ensure quality and prevent AI errors?",
    a: "We use a layered quality framework. Every agent output above a defined confidence threshold fires automatically; outputs below that threshold are flagged for human review before delivery. All agents are calibrated against your actual data during the setup week — we tune thresholds based on the error rate we observe. In the first two weeks, we review every single output manually. After that, we run weekly audits on random samples plus any agent that receives a negative signal (low CSAT, escalation, or user complaint). You also receive a weekly report that shows resolution rates, escalation rates, and any flags the quality layer surfaced.",
  },
  {
    q: "How long does it take to get set up?",
    a: "Seven days from onboarding call to live operations. Day 1 is a 45-minute call. Days 2–4 are system configuration — we do this on our end, you just need to grant tool access. Days 5–7, your agents go live in monitored mode with daily summaries. By day 8, you're in the weekly ops rhythm. We've run this process enough times that we have templates for every common SaaS tool stack. If you use Intercom, HubSpot, Notion, and Linear (the most common combination), we can configure in 36 hours.",
  },
  {
    q: "What's in the weekly operations report?",
    a: "The weekly report covers five sections: Support (ticket volume, auto-resolution rate, avg response time, CSAT scores, escalation log), Onboarding (new signups, activation rate by cohort, stall interventions, conversion to paid), Documentation (pages updated, new pages added, any gaps flagged), Content (pieces published, scheduled queue, performance metrics if available), and Flags (anything the agents encountered that requires your attention or a configuration decision). Reports are delivered every Monday morning as a Markdown document in your shared Notion or as a PDF — your choice. It's the ops meeting you never have to attend.",
  },
  {
    q: "Can we cancel at any time?",
    a: "Yes. All plans are month-to-month with a 14-day cancellation notice period. There are no lock-in contracts and no cancellation penalties. When you cancel, we provide a full offboarding document that includes: all agent configurations in a readable format, a complete access revocation checklist, an export of all reports and outputs generated during your subscription, and a 30-minute offboarding call. We'd rather you cancel cleanly and come back when the timing is right than feel trapped.",
  },
  {
    q: "Do you work with companies outside India?",
    // SOCIALS-LAUNCH: pricing language removed from this answer — original:
    // "Our pricing is denominated in INR because our primary audience is bootstrapped Indian SaaS founders, but we work with any SaaS company that operates in English. We currently have pilot clients in India, Singapore, and UAE. If you're based outside India, the onboarding process is identical — we operate asynchronously and all calls are via Google Meet or Zoom. Pricing for international clients is converted at the prevailing rate with no markup. If you're on a USD-denominated bank account, we can invoice in USD at an equivalent price."
    a: "Our primary audience is bootstrapped Indian SaaS founders, but we work with any SaaS company that operates in English. We currently have pilot clients in India, Singapore, and UAE. If you're based outside India, the onboarding process is identical — we operate asynchronously and all calls are via Google Meet or Zoom.",
  },
];
