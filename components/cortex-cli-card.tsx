"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

type Props = {
  command: string;
};

export default function CortexCliCard({ command }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <div className="cx-cmd-box">
      <code className="cx-cmd-box__code">{command}</code>
      <button
        type="button"
        className="cx-cmd-box__copy"
        onClick={handleCopy}
        aria-label={copied ? "Command copied" : "Copy command"}
        title={copied ? "Copied" : "Copy"}
      >
        {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      </button>
    </div>
  );
}
