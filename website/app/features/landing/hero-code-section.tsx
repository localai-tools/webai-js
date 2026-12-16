"use client";

import { useState } from "react";
import { ArrowUpRight, AudioLines, Braces, MessageSquare } from "lucide-react";
import type { Example } from "./examples";
import CopyButton from "./copy-button";
import ThreeStepsIntegration from "./3-steps-on-device-ai";
import styles from "./landing.module.css";

const icons = [Braces, AudioLines, MessageSquare];

export default function HeroCodeSection({ examples, downloads }: { examples: Example[]; downloads: boolean }) {
  const [active, setActive] = useState(0);
  const example = examples[active];

  return (
    <>
      <section id="examples" aria-label="JavaScript examples" className={styles.editor}>
        <div className={styles.toolbar}>
          <div role="group" aria-label="Choose example" className={styles.tabs}>
            {examples.map((item, index) => {
              const Icon = icons[index];
              return (
                <button key={item.id} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
                  <Icon size={17} aria-hidden="true" /> {item.label}
                </button>
              );
            })}
          </div>
          <CopyButton key={example.id} text={example.code} label={`${example.label} example`} />
        </div>
        {/* Only static, server-highlighted snippets from examples.ts reach this element. */}
        <div key={example.id} className={styles.code} tabIndex={0} role="region"
          aria-label={`${example.label} JavaScript`} dangerouslySetInnerHTML={{ __html: example.html }} />
        <div className={styles.status} aria-live="polite">
          <span>{example.name}</span>
          <span>{example.device === "wasm" ? "WebAssembly" : "WebGPU"} · {example.precision}</span>
          <a href={example.licenseUrl} rel="noreferrer">Model license <ArrowUpRight size={14} /></a>
        </div>
      </section>
      <ThreeStepsIntegration key={example.id} example={example} downloads={downloads} />
    </>
  );
}
