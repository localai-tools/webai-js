import { ArrowUpRight, ArrowUp } from "lucide-react";
import release from "@/lib/sdk-release.json";
import CopyButton from "./copy-button";
import type { Example } from "./examples";
import styles from "./landing.module.css";

function Command({ text, label }: { text: string; label: string }) {
  return (
    <div className={styles.command}>
      <code>{text}</code>
      <CopyButton text={text} label={label} />
    </div>
  );
}

export default function ThreeStepsIntegration({ example, downloads }: { example: Example; downloads: boolean }) {
  return (
    <section id="quick-start" aria-labelledby="quick-start-title" className={styles.section}>
      <h2 id="quick-start-title">Quick start</h2>
      <ol className={styles.steps}>
        <li>
          <h3>Install the SDK</h3>
          {downloads ? (
            <>
              <p>
                <a href={`/sdk-downloads/${release.tarball.name}`} download>Download the npm package</a> and
                place it in your project root. Until <code>@localai-tools/webai-js</code> is published to npm, install it from this file.
              </p>
              <Command text={`npm install ./${release.tarball.name}`} label="install command" />
            </>
          ) : (
            <p>Once published to npm, install the SDK with <code>npm install @localai-tools/webai-js</code>.</p>
          )}
        </li>
        <li id="license">
          <h3>Review the model license</h3>
          <p>
            The <a href="/sdk-downloads/LICENSE.txt">0BSD license</a> covers the SDK. {example.name} has its own{" "}
            <a href={example.licenseUrl} rel="noreferrer">{example.license} license <ArrowUpRight size={14} /></a>.
            You’re responsible for checking that the model terms allow your use and redistribution.
          </p>
          <Command text={`npx webai-workers --license ${example.id}`} label="license command" />
        </li>
        <li>
          <h3>Set up the worker</h3>
          <p>
            Copy the minified worker, then serve <code>public/workers/</code> at <code>/workers/</code> over HTTPS or localhost.
            The first run downloads about {example.size} of model files plus the runtime.
          </p>
          <Command text={`npx webai-workers ${example.id}`} label="worker command" />
          <p>{example.usage} <a href="#examples">View code <ArrowUp size={14} /></a></p>
        </li>
      </ol>
    </section>
  );
}
