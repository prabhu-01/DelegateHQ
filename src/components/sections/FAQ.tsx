"use client";

import { motion } from "framer-motion";
import * as Accordion from "@radix-ui/react-accordion";
import { FAQ_ITEMS } from "@/lib/faq";


export default function FAQ() {
  return (
    <section className="relative py-32 px-6">
      <div className="w-full max-w-6xl mx-auto accent-divider mb-28" />

      <div className="w-full max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center mb-5"
        >
          <span className="section-label">FAQ</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.06 }}
          className="text-center text-4xl md:text-5xl font-bold text-white mb-14"
          style={{ letterSpacing: "-0.03em" }}
        >
          Common questions.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <Accordion.Root type="single" collapsible>
            {FAQ_ITEMS.map((item, i) => (
              <Accordion.Item
                key={i}
                value={`item-${i}`}
                style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}
              >
                <Accordion.Header>
                  <Accordion.Trigger
                    className="w-full flex items-center justify-between gap-6 py-5 text-left group"
                    style={{ background: "transparent", border: "none", cursor: "pointer" }}
                  >
                    <span
                      className="text-sm font-medium transition-colors duration-150"
                      style={{ color: "#cbd5e1", lineHeight: "1.6" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "#f1f5f9")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "#cbd5e1")}
                    >
                      {item.q}
                    </span>

                    {/* +/- icon */}
                    <span
                      className="shrink-0 flex items-center justify-center rounded-lg transition-all duration-200"
                      style={{
                        width: "28px",
                        height: "28px",
                        background: "rgba(99,102,241,0.08)",
                        border: "1px solid rgba(99,102,241,0.18)",
                      }}
                    >
                      {/* Plus shown when closed, minus when open — handled via CSS sibling trick via data attribute */}
                      <PlusMinusIcon />
                    </span>
                  </Accordion.Trigger>
                </Accordion.Header>

                <Accordion.Content
                  className="overflow-hidden data-[state=open]:animate-[accordion-down_0.22s_ease] data-[state=closed]:animate-[accordion-up_0.22s_ease]"
                >
                  <p
                    className="pb-6 text-sm"
                    style={{ color: "#64748b", lineHeight: "1.85" }}
                  >
                    {item.a}
                  </p>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </motion.div>
      </div>
    </section>
  );
}

function PlusMinusIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path
        d="M6 2v8M2 6h8"
        stroke="#6366f1"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="transition-all duration-200 group-data-[state=open]:[transform:rotate(45deg)] group-data-[state=open]:[transform-origin:center]"
      />
    </svg>
  );
}
