"use client";

export function Footer() {
  return (
    <footer
      className="px-6 py-6"
      style={{ borderTop: "1px solid var(--border)" }}
    >
      <div className="max-w-3xl mx-auto flex items-center justify-between">
        <span className="text-xs text-tertiary">
          Comment Protocol
        </span>
        <a
          href="https://x.com/commentprotocol"
          target="_blank"
          rel="noopener noreferrer"
          className="link-subtle text-xs"
        >
          @commentprotocol
        </a>
      </div>
    </footer>
  );
}
