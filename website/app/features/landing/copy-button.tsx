"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import styles from "./landing.module.css";

export default function CopyButton({ text, label }: { text: string; label: string }) {
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied");
    } catch {
      setStatus("Select text to copy");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(""), 2400);
  }

  return (
    <button type="button" className={styles.copy} onClick={copy} aria-label={`Copy ${label}`} title={`Copy ${label}`}>
      {status === "Copied" ? <Check size={15} /> : <Copy size={15} />}
      <span aria-live="polite" className={status ? styles.feedback : undefined}>{status || "Copy"}</span>
    </button>
  );
}
