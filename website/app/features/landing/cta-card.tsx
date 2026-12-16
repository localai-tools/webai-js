import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { readSupportedModels } from "@/lib/read-supported-models";
import { downloadSize } from "@/lib/supported-models";
import { Device, LicenseLink, ModelLink, Provider, ReferenceSpeed } from "../../supported-models/cells";
import styles from "./landing.module.css";

// Keep the landing page small. Only the full table needs the complete catalog.
const featured = [
  ["all-minilm-l6-v2", "q8", "wasm"], ["whisper-tiny", "q4", "wasm"],
  ["qwen3.5-0.8b", "q4f16", "webgpu"], ["modnet", "q8", "wasm"],
  ["kokoro-82m-v1", "q8", "wasm"], ["detr-resnet-50", "q8", "wasm"],
];

export function SupportedModelsPreview() {
  const models = readSupportedModels();
  return (
    <section id="models" aria-labelledby="models-title" className={styles.models}>
      <h2 id="models-title">Supported models</h2>
      <p>
        WebAI.js includes {models.length} browser models. Acceleration is free wherever supported.
        Each model has its own license. Reference speeds come from LocalAI Tools benchmarks and vary by device.
      </p>
      <div className={styles.preview}>
        <table>
          <caption className="sr-only">Example browser configurations for WebAI.js</caption>
          <thead>
            <tr>
              <th>Model</th><th>Provider</th><th>Task</th><th>Device</th><th>Precision</th>
              <th>Download</th><th>Reference speed</th><th>License</th>
            </tr>
          </thead>
          <tbody>
            {featured.map(([id, precision, device]) => {
              const model = models.find(item => item.id === id);
              const pair = model?.pairs.find(item => item.precision === precision && item.device === device);
              if (!model || !pair) return null;
              return (
                <tr key={id}>
                  <td><ModelLink model={model} /><small>{model.variant}</small></td>
                  <td data-label="Provider"><Provider model={model} /></td>
                  <td data-label="Task">{model.task}</td>
                  <td data-label="Device"><Device device={pair.device} /></td>
                  <td data-label="Precision"><code>{precision.toUpperCase()}</code></td>
                  <td data-label="Download">{downloadSize(pair.bytes)}</td>
                  <td data-label="Reference speed"><ReferenceSpeed reference={pair.reference} /></td>
                  <td data-label="License"><LicenseLink model={model} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className={styles.actions}>
        <Link className={styles.primary} href="/supported-models" prefetch={false}>
          View all {models.length} models <ArrowRight size={16} />
        </Link>
        <a className={styles.secondary} href="https://localai.tools/models/compare" rel="noreferrer">
          Compare in LocalAI Tools <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}
