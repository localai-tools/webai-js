import { ArrowUpRight, Boxes, Building2, CircleCheck, Layers } from "lucide-react";
import { readSupportedModels } from "@/lib/read-supported-models";
import { Footer } from "../features/footer/footer";
import ModelsTable from "./table";
import styles from "./models.module.css";

export const metadata = {
  title: "Supported browser models | WebAI.js",
  description: "Explore WebAI.js browser models by task, provider, precision, device and license. Compare reference benchmark speeds, download sizes and recorded inference times.",
};

export default function SupportedModelsPage() {
  const models = readSupportedModels();
  const stats = [
    { label: "Model families", count: new Set(models.map(model => model.familyId)).size, icon: Boxes },
    { label: "Browser models", count: models.length, icon: Layers },
    { label: "Tested configurations", count: models.reduce((total, model) => total + model.pairs.length, 0), icon: CircleCheck },
    { label: "Providers", count: new Set(models.map(model => model.provider)).size, icon: Building2 },
  ];
  return (
    <>
      <main className={`wide-page ${styles.page}`}>
        <div className={styles.heading}>
          <h1>Supported models<span>.</span></h1>
          <a href="https://localai.tools/models/compare" rel="noreferrer">
            Compare in LocalAI Tools <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <p className={styles.intro}>
          Acceleration is free wherever supported in <code>@localai-tools/webai-js</code>. Expand a row to opt in and check the model’s license.
        </p>
        <dl className={styles.stats}>
          {stats.map(({ label, count, icon: Icon }) => (
            <div key={label}>
              <dt><Icon size={17} aria-hidden="true" /> {label}</dt>
              <dd>{count.toLocaleString("en-US")}</dd>
            </div>
          ))}
        </dl>
        <ModelsTable models={models} />
        <p className={styles.note}>
          <strong>Reference speed</strong> shows how fast each configuration ran on a developer’s device in the
          LocalAI Tools benchmark for that task. Compare speeds within the same task. The ≈ symbol marks an estimated rate.
          {" "}<strong>Inference</strong> shows the range from separate SDK tests, which can use different inputs and hardware.
          Your results may vary.
        </p>
        <p className={styles.note}>
          Acceleration is off by default. “Check at runtime” means the worker checks your browser and device.
          Some configurations only qualify on specific local machines. Speedups vary.
          Downloads are estimates for the model files.
          “Check terms” means the license is unresolved. Confirm permission with the provider.
        </p>
      </main>
      <Footer />
    </>
  );
}
