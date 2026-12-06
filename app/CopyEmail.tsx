"use client";

import { useState } from "react";
import { CheckIcon, MailIcon } from "./Icons";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <>
      <button
        type="button"
        className={`icon-btn${copied ? " done" : ""}`}
        onClick={copy}
        aria-label="Copy email address"
        title={copied ? "Copied!" : "Copy email"}
      >
        {copied ? <CheckIcon /> : <MailIcon />}
      </button>
      <span className="sr-only" role="status">
        {copied ? "Email address copied" : ""}
      </span>
    </>
  );
}
