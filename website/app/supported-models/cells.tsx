import Image from "next/image";
import { ArrowUpRight, Cpu, Gpu } from "lucide-react";
import { deviceLabels, licenseLabel, modelUrl, type BrowserModel, type Configuration } from "@/lib/supported-models";
import styles from "./models.module.css";

export function Provider({ model }: { model: BrowserModel }) {
  return (
    <span className={styles.provider}>
      {model.avatar ? <Image src={model.avatar} alt="" width={22} height={22} unoptimized />
        : <span aria-hidden="true">{model.provider[0]}</span>}
      {model.provider}
    </span>
  );
}

export function Device({ device }: Pick<Configuration, "device">) {
  const Icon = device === "wasm" ? Cpu : Gpu;
  return (
    <span className={styles.device} data-device={device}>
      <Icon size={15} aria-hidden="true" />{deviceLabels[device]}
    </span>
  );
}

export function ReferenceSpeed({ reference }: Pick<Configuration, "reference">) {
  if (!reference) {
    return <span className={styles.speed} title="No matching LocalAI Tools reference run for this configuration.">Not measured</span>;
  }
  return (
    <span className={styles.speed} data-speed={reference.label}
      title="Reference benchmark speed on a developer’s device. Compare configurations within the same task.">
      <strong>{reference.label}</strong>
      <span>{reference.description}</span>
    </span>
  );
}

export function ModelLink({ model }: { model: BrowserModel }) {
  return (
    <a className={styles.modelLink} href={modelUrl(model)} rel="noreferrer" title={`Open ${model.name} in LocalAI Tools`}>
      {model.family} <ArrowUpRight size={13} aria-hidden="true" />
    </a>
  );
}

export function LicenseLink({ model }: { model: BrowserModel }) {
  return (
    <a className={styles.license} href={model.licenseUrl} rel="noreferrer"
      title={model.license} data-unresolved={model.license === "NOASSERTION"}>
      {licenseLabel(model.license)} <ArrowUpRight size={12} aria-hidden="true" />
    </a>
  );
}
