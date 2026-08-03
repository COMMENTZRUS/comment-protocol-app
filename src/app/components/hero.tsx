"use client";

import { motion } from "framer-motion";
import { ThreadVisual } from "./thread-visual";

export function Hero() {
  return (
    <section className="relative px-6 pt-24 pb-20 max-w-3xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-10">
        <div className="flex-1 min-w-0">
          <motion.p
            className="text-sm font-medium mb-4 text-secondary"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            The internet has no comment section.
          </motion.p>

          <motion.h1
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.1] text-primary"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            We&apos;re adding one.
          </motion.h1>

          <motion.p
            className="mt-4 text-base leading-relaxed text-secondary max-w-md"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            Comment Protocol is a browser extension that lets you annotate any
            page on the internet. Your identity is portable. Your reputation is
            permanent.
          </motion.p>

          <motion.div
            className="mt-6 flex items-center gap-4"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <a href="#early-access" className="btn btn-primary">
              Join the waitlist
            </a>
            <a
              href="https://x.com/commentprotocol"
              target="_blank"
              rel="noopener noreferrer"
              className="link-subtle text-sm"
            >
              @commentprotocol
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hidden sm:flex items-start pt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <ThreadVisual />
        </motion.div>
      </div>
    </section>
  );
}
