"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function EmailCapture() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setState("loading");

    // TODO: Wire up to actual API endpoint
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      setState("success");
      setEmail("");
    } catch {
      setState("error");
    }
  };

  return (
    <div>
      <AnimatePresence mode="wait">
        {state === "success" ? (
          <motion.p
            key="success"
            className="text-sm font-medium text-accent"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            You&apos;re on the list.
          </motion.p>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-2 max-w-sm"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <input
              type="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input flex-1"
            />
            <button
              type="submit"
              disabled={state === "loading"}
              className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {state === "loading" ? "..." : "Join"}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
      {state === "error" && (
        <p className="mt-2 text-xs text-red-400">Something went wrong. Try again.</p>
      )}
    </div>
  );
}
