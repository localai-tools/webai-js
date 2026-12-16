import { ArrowRight, ArrowUpRight, Download, GitBranch } from "lucide-react";
import release from "@/lib/sdk-release.json";
import styles from "./landing.module.css";

export default function LandingHero({ downloads }: { downloads: boolean }) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.signal} aria-hidden="true" />
      <a className={styles.version} href="#license">
        <GitBranch size={14} aria-hidden="true" />
        v{release.version} <span aria-hidden="true" /> Open source · 0BSD
      </a>
      <h1 id="hero-title">Run AI locally<br /><span>in your browser.</span></h1>
      <p>
        WebAI.js is a free TypeScript SDK for running models with
        WebGPU or WebAssembly. No API keys or usage tracking.
      </p>
      <div className={styles.actions}>
        <a className={styles.primary} href="#quick-start">Get started <ArrowRight size={17} /></a>
        {downloads ? (
          <a className={styles.secondary} download href={`/sdk-downloads/${release.source.name}`}>
            <Download size={17} /> Download source
          </a>
        ) : (
          <a className={styles.secondary} href="https://localai.tools/models" rel="noreferrer">
            Browse models <ArrowUpRight size={17} />
          </a>
        )}
      </div>
    </section>
  );
}
