import { Plus } from "lucide-react";
import styles from "./landing.module.css";

const questions = [
  ["Can I use WebAI.js commercially?", <>
    Yes. The <a href="/sdk-downloads/LICENSE.txt">0BSD license</a> lets you use, modify and redistribute
    the SDK for free, including in commercial projects. You don’t need a WebAI account, license key
    or subscription. The SDK source is TypeScript. Browser workers ship as minified JavaScript.
  </>],
  ["Does the SDK license cover the models?", <>
    No. Check the provider’s terms for each model, weight file and conversion before downloading,
    using or sharing it. Some restrict commercial use. License labels are provided for reference
    without warranty. You’re responsible for obtaining permission and meeting those terms.
    To the extent permitted by law, the authors and contributors disclaim liability for your use
    or redistribution of third-party models. See the <a href="/sdk-workers/THIRD_PARTY_NOTICES.md">third-party notices</a>.
  </>],
  ["What leaves the device?", <>
    WebAI.js runs inference in a Web Worker on the user’s device. The SDK collects no analytics and
    doesn’t send your inputs or results to WebAI. Workers can request model files, runtimes and
    media from external hosts, which can see the request and IP address. For offline use,
    host all dependencies locally and test with the network blocked.
  </>],
  ["Is acceleration free?", <>
    Yes. SDK acceleration is free wherever supported, including in commercial projects.
    It’s off by default. Expand a row in the supported models table to copy the opt-in code.
    Some workers check your environment before enabling it. Read <code>ai.acceleration</code> after
    initialization to confirm the active mode. Acceleration is separate from selecting WebGPU,
    and speed depends on your device and input.
  </>],
  ["Do I need a GPU?", <>
    Many models, including MiniLM and Whisper Tiny, run on the CPU with WebAssembly.
    Others require WebGPU. Check <code>ai.modelManifest.runtime.precisions</code> after <code>WebAI.create()</code> to see which configurations the worker supports before loading weights.
  </>],
] as const;

export default function LandingFeatures() {
  return (
    <section id="faq" aria-labelledby="faq-title" className={styles.section}>
      <h2 id="faq-title">Frequently asked questions</h2>
      <div className={styles.faq}>
        {questions.map(([title, answer]) => (
          <details key={title}>
            <summary>{title}<Plus size={19} aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
