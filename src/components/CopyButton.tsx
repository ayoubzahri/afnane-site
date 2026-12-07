"use client";

import { useState } from "react";
import { Icon } from "./Icon";

export function CopyButton({ value, label, copiedLabel }: { value: string; label: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="btn btn-secondary btn-small"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value.replace(/\s/g, ""));
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {}
      }}
    >
      <Icon name="copy" size={16} /> <span aria-live="polite">{copied ? copiedLabel : label}</span>
    </button>
  );
}
