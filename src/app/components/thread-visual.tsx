"use client";

import { motion } from "framer-motion";

const threads = [
  {
    depth: 0,
    width: "100%",
    opacity: 0.7,
    replies: [
      { depth: 1, width: "85%", opacity: 0.5 },
      {
        depth: 1,
        width: "90%",
        opacity: 0.5,
        replies: [{ depth: 2, width: "75%", opacity: 0.35 }],
      },
    ],
  },
  {
    depth: 0,
    width: "95%",
    opacity: 0.6,
    replies: [{ depth: 1, width: "80%", opacity: 0.4 }],
  },
  {
    depth: 0,
    width: "88%",
    opacity: 0.5,
  },
];

interface ThreadLine {
  depth: number;
  width: string;
  opacity: number;
  replies?: ThreadLine[];
}

function renderLines(lines: ThreadLine[], baseDelay: number): React.ReactNode[] {
  const result: React.ReactNode[] = [];
  let idx = 0;

  function walk(items: ThreadLine[], parentDelay: number) {
    for (const line of items) {
      const delay = parentDelay + idx * 0.12;
      const key = `${line.depth}-${idx}`;
      idx++;
      result.push(
        <motion.div
          key={key}
          className="flex items-center gap-2"
          style={{ paddingLeft: `${line.depth * 20}px` }}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: line.opacity, x: 0 }}
          transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
        >
          {line.depth > 0 && (
            <div
              className="w-px shrink-0"
              style={{
                height: "12px",
                background: "var(--accent)",
                opacity: 0.4,
              }}
            />
          )}
          <div
            className="h-[3px] rounded-full"
            style={{
              width: line.width,
              background:
                line.depth === 0
                  ? `linear-gradient(90deg, var(--accent) 0%, transparent 100%)`
                  : `linear-gradient(90deg, rgba(99,102,241,0.4) 0%, transparent 100%)`,
            }}
          />
        </motion.div>
      );
      if (line.replies) {
        walk(line.replies, parentDelay);
      }
    }
  }

  walk(lines, baseDelay);
  return result;
}

export function ThreadVisual() {
  return (
    <div className="flex flex-col gap-[6px] w-full max-w-[240px]">
      {renderLines(threads, 0.6)}
    </div>
  );
}
