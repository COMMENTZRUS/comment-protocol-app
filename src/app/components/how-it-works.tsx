"use client";

import { motion } from "framer-motion";

const steps = [
  {
    label: "Install",
    detail: "Chrome extension. One click. No wallet required to start.",
  },
  {
    label: "Browse",
    detail: "Comments appear on any page — contracts, docs, dashboards. Real time.",
  },
  {
    label: "Comment",
    detail: "Sign in once. Your identity and reputation work across every site.",
  },
];

export function HowItWorks() {
  return (
    <section
      className="px-6 py-20"
      style={{
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div className="max-w-3xl mx-auto">
        <motion.p
          className="text-sm font-medium uppercase tracking-widest mb-8 text-accent"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          How it works
        </motion.p>

        <div className="flex flex-col gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.label}
              className="flex items-start gap-4"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.4,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <span
                className="shrink-0 text-xs font-mono font-medium mt-[3px] w-12"
                style={{ color: "var(--accent)" }}
              >
                0{i + 1}
              </span>
              <div>
                <span className="text-sm font-medium text-primary">
                  {step.label}
                </span>
                <span className="text-sm text-secondary ml-2">
                  {step.detail}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
