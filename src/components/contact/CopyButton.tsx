"use client";

import { useState } from "react";
import { FaCheck, FaDiscord, FaEnvelope, FaRegCopy } from "react-icons/fa6";

type Props = {
  value: string;
  label: string;
  ariaLabel: string;
  copiedLabel: string;
  icon: "email" | "discord";
};

export function CopyButton({
  value,
  label,
  ariaLabel,
  copiedLabel,
  icon,
}: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={ariaLabel}
      className="inline-flex items-center justify-between gap-3 w-full rounded-lg border border-white/10 bg-brand-elevated px-4 py-2.5 text-sm text-zinc-200 hover:border-brand-primary/50 hover:text-white transition-colors"
    >
      <span className="inline-flex items-center gap-2.5 min-w-0">
        {icon === "email" ? (
          <FaEnvelope
            className="w-4 h-4 text-zinc-400 shrink-0"
            aria-hidden="true"
          />
        ) : (
          <FaDiscord
            className="w-4 h-4 text-zinc-400 shrink-0"
            aria-hidden="true"
          />
        )}
        <span className="font-mono truncate">{value}</span>
      </span>
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 shrink-0">
        {copied ? (
          <>
            <FaCheck
              className="w-3.5 h-3.5 text-emerald-400"
              aria-hidden="true"
            />
            <span className="text-emerald-400">{copiedLabel}</span>
          </>
        ) : (
          <>
            <FaRegCopy className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{label}</span>
          </>
        )}
      </span>
    </button>
  );
}
