"use client";

import { motion } from "framer-motion";
import { EmailCapture } from "./email-capture";

export function EarlyAccess() {
  return (
    <section id="early-access" className="px-6 py-20">
      <motion.div
        className="max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="text-sm font-medium uppercase tracking-widest mb-3 text-accent">
          Early access
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-primary">
          Get on the list
        </h2>
        <p className="mt-2 text-sm text-secondary mb-6">
          We&apos;ll email you once. When it&apos;s ready.
        </p>
        <EmailCapture />
      </motion.div>
    </section>
  );
}
