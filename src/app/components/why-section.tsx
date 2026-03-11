"use client";

import { motion } from "framer-motion";

const predecessors = [
  { name: "Google Sidewiki", year: "2009", fate: "Killed after 2 years" },
  { name: "Genius", year: "2015", fate: "Retreated to lyrics" },
  { name: "Dissenter", year: "2019", fate: "Delisted from browsers" },
];

export function WhySection() {
  return (
    <section className="px-6 py-20 max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="text-sm font-medium uppercase tracking-widest mb-3 text-accent">
          Why now
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-primary leading-tight">
          This idea has a graveyard.
        </h2>
        <p className="mt-3 text-base leading-relaxed text-secondary max-w-lg">
          Every attempt to build a universal comment layer failed because they
          tried to overlay comments on pages that already had them. We&apos;re
          not competing with Reddit or Twitter. We&apos;re going where
          comments don&apos;t exist yet — Etherscan contracts, DeFi dashboards,
          governance proposals, documentation.
        </p>
      </motion.div>

      <div className="mt-8 flex flex-col gap-px rounded-lg overflow-hidden" style={{ border: "1px solid var(--border)" }}>
        {predecessors.map((p, i) => (
          <motion.div
            key={p.name}
            className="flex items-center justify-between px-4 py-3 text-sm"
            style={{ background: "var(--bg-elevated)" }}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.4,
              delay: i * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <div className="flex items-center gap-3">
              <span className="text-tertiary font-mono text-xs">{p.year}</span>
              <span className="text-primary">{p.name}</span>
            </div>
            <span className="text-tertiary text-xs">{p.fate}</span>
          </motion.div>
        ))}
      </div>

      <motion.p
        className="mt-6 text-sm text-secondary leading-relaxed max-w-lg"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        The crypto internet has millions of pages with no native comment layer
        — contracts, pools, vaults, proposals. That&apos;s not a feature gap.
        That&apos;s a market.
      </motion.p>
    </section>
  );
}
