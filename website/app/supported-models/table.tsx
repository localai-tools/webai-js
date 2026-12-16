"use client";

import Link from "next/link";
import { Fragment, useMemo, useRef, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronDown, ChevronLeft, ChevronRight, Download, Search, SlidersHorizontal, X, Zap } from "lucide-react";
import { accelerationLabels, deviceLabels, downloadSize, inferenceTime, licenseLabel, modelUrl, type BrowserModel, type ModelRow } from "@/lib/supported-models";
import CopyButton from "../features/landing/copy-button";
import { Device, LicenseLink, ModelLink, Provider, ReferenceSpeed } from "./cells";
import styles from "./models.module.css";

const columns = [
  ["family", "Model / Variant"], ["provider", "Provider"], ["task", "Task"], ["precision", "Precision"],
  ["device", "Device"], ["acceleration", "Acceleration"], ["bytes", "Download"],
  ["reference", "Reference speed"], ["minMs", "Inference"], ["license", "License"],
] as const;
type Sort = typeof columns[number][0];
const filters = [
  ["task", "Task", "All tasks"], ["device", "Device", "All devices"],
  ["precision", "Precision", "All precisions"], ["acceleration", "Acceleration", "Acceleration"],
  ["license", "License", "All licenses"],
] as const;
const initialFilters = { task: "", device: "", precision: "", acceleration: "", license: "" };
const order = new Intl.Collator("en", { numeric: true, sensitivity: "base" });
const pageSize = 25;

function filterLabel(field: keyof typeof initialFilters, value: string) {
  if (field === "device") return deviceLabels[value as ModelRow["device"]];
  if (field === "precision") return value.toUpperCase();
  if (field === "acceleration") return accelerationLabels[value as ModelRow["acceleration"]];
  if (field === "license") return licenseLabel(value);
  return value;
}

function exportCsv(rows: ModelRow[]) {
  const data = [
    ["Family", "Variant", "Worker ID", "Provider", "Task", "Precision", "Device", "SDK acceleration", "Download bytes",
      "Reference speed grade", "Reference benchmark speed", "Minimum inference ms", "Maximum inference ms",
      "Release date", "Model license", "License URL", "LocalAI Tools"],
    ...rows.map(row => [row.family, row.variant, row.id, row.provider, row.task, row.precision, row.device,
      accelerationLabels[row.acceleration], row.bytes, row.reference?.label ?? "Not measured", row.reference?.description ?? "",
      row.minMs, row.maxMs, row.released ?? "", row.license, row.licenseUrl, modelUrl(row)]),
  ];
  const quote = (value: string | number) => {
    const text = String(value).replace(/^[=+@\-\t\r]/, "'$&").replaceAll('"', '""');
    return `"${text}"`;
  };
  const csv = data.map(row => row.map(quote).join(",")).join("\r\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
  link.download = "webai-supported-models.csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

function initialization(row: ModelRow, optIn: boolean) {
  const pair = `precision: "${row.precision}", device: "${row.device}"`;
  if (!optIn || row.acceleration === "unsupported") return `await ai.init({ ${pair} });`;
  if (row.acceleration === "supported") return `await ai.init({ ${pair}, acceleration: true });`;
  return `const config = { ${pair} };
const pairs = ai.modelManifest?.accelerationPairs;
const acceleration = ai.supportAcceleration && Array.isArray(pairs)
  && pairs.some(p => p.precision === config.precision
    && p.device === config.device);
await ai.init({ ...config, acceleration });`;
}

function Setup({ row }: { row: ModelRow }) {
  const [optIn, setOptIn] = useState(false);
  const commands = [
    [`npx webai-workers --license ${row.id}`, "license command"],
    [`npx webai-workers ${row.id}`, "worker command"],
    [`const ai = await WebAI.create({ modelId: "${row.id}" });`, "worker creation code"],
    [initialization(row, optIn), "initialization code"],
  ];
  return (
    <div className={styles.detail}>
      <div>
        <strong>{row.name}</strong>
        <p>Model release · {row.released ?? "Unknown"}</p>
        <p>Model license · <LicenseLink model={row} /></p>
        {row.acceleration !== "unsupported" && (
          <>
            <label className={styles.optIn}>
              <input type="checkbox" checked={optIn} onChange={event => setOptIn(event.target.checked)} />
              Include free acceleration in code
            </label>
            <p>{row.acceleration === "runtime"
              ? "The code checks the worker’s eligible configurations. If none match, it uses standard mode."
              : "Optional and off by default. Check ai.acceleration after initialization to confirm."}</p>
          </>
        )}
        <Link href="/#quick-start" prefetch={false}>SDK setup guide →</Link>
      </div>
      <div>
        {commands.map(([text, label]) => (
          <div className={styles.command} key={label}>
            <code>{text}</code>
            <CopyButton key={text} label={label} text={text} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ModelsTable({ models }: { models: BrowserModel[] }) {
  const [showFilters, setShowFilters] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(initialFilters);
  const [sort, setSort] = useState<{ key: Sort; desc: boolean }>({ key: "family", desc: false });
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState("");
  const viewport = useRef<HTMLDivElement>(null);

  const catalog = useMemo(() => models.flatMap(model => model.pairs.map(pair => ({
    ...model, ...pair,
    search: [model.family, model.variant, model.name, model.id, model.task, model.provider, model.license,
      pair.precision, deviceLabels[pair.device], accelerationLabels[pair.acceleration],
      pair.reference?.label ?? "Not measured", pair.reference?.description].join(" ").toLowerCase(),
  }))), [models]);

  const options = useMemo(() => filters.map(([field, name, placeholder]) => ({
    field, name, placeholder, values: [...new Set(catalog.map(row => row[field]))].sort(order.compare),
  })), [catalog]);

  const matches = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/\s+/);
    return catalog.filter(row => terms.every(term => row.search.includes(term)) &&
      filters.every(([field]) => !selected[field] || row[field] === selected[field])
    ).sort((a, b) => {
      let delta;
      if (sort.key === "reference") {
        if (!a.reference || !b.reference) return Number(!a.reference) - Number(!b.reference);
        // LocalAI grades run slow to fast. Only compare raw rates within a task.
        delta = b.reference.grade - a.reference.grade || order.compare(a.task, b.task) ||
          a.reference.sortOrder - b.reference.sortOrder;
      } else {
        const x = a[sort.key], y = b[sort.key];
        delta = typeof x === "number" && typeof y === "number" ? x - y : order.compare(String(x), String(y));
      }
      return (sort.desc ? -delta : delta) || order.compare(a.family, b.family) || order.compare(a.variant, b.variant);
    });
  }, [catalog, selected, query, sort]);

  const start = page * pageSize;
  const pages = Math.ceil(matches.length / pageSize);
  const count = Object.values(selected).filter(Boolean).length;
  const active = query !== "" || count > 0;
  const changePage = (next: number) => {
    setPage(next);
    setExpanded("");
    viewport.current?.scrollTo(0, 0);
  };
  const clear = () => { setQuery(""); setSelected(initialFilters); changePage(0); };
  const sortBy = (key: Sort) => {
    setSort({ key, desc: sort.key === key && !sort.desc });
    changePage(0);
  };

  return (
    <section className={styles.inventory} aria-label="Browser configurations">
      <div className={styles.toolbar} data-show-filters={showFilters}>
        <div className={styles.search}>
          <Search size={17} aria-hidden="true" />
          <input aria-label="Search supported models" type="search" placeholder="Search models, IDs or providers…"
            value={query} onChange={event => { setQuery(event.target.value); changePage(0); }} />
        </div>
        <button type="button" className={styles.filterToggle} aria-expanded={showFilters}
          onClick={() => setShowFilters(!showFilters)}>
          <SlidersHorizontal size={15} aria-hidden="true" /> Filters{count ? ` (${count})` : ""}
        </button>
        {options.map(({ field, name, placeholder, values }) => (
          <label key={field} className={styles.select}>
            <select aria-label={name} value={selected[field]} onChange={event => {
              setSelected({ ...selected, [field]: event.target.value });
              changePage(0);
            }}>
              <option value="">{placeholder}</option>
              {values.map(value => <option key={value} value={value}>{filterLabel(field, value)}</option>)}
            </select>
            <ChevronDown size={15} aria-hidden="true" />
          </label>
        ))}
        <button className={styles.export} type="button" disabled={!matches.length} onClick={() => exportCsv(matches)}>
          <Download size={15} aria-hidden="true" /> Export CSV
        </button>
      </div>
      <div className={styles.mobileSort} data-show-filters={showFilters}>
        <select aria-label="Sort by" value={sort.key} onChange={event => sortBy(event.target.value as Sort)}>
          {columns.map(([key, label]) => <option key={key} value={key}>Sort by {label}</option>)}
        </select>
        <button type="button" aria-label="Reverse sort order" onClick={() => sortBy(sort.key)}>
          {sort.desc ? <ArrowDown size={16} /> : <ArrowUp size={16} />}
        </button>
      </div>
      <div className={styles.results}>
        <span role="status">
          {matches.length ? `${start + 1}–${Math.min(start + pageSize, matches.length)} of ` : ""}
          {matches.length} {matches.length === 1 ? "configuration" : "configurations"}
        </span>
        {active && <button className={styles.reset} type="button" onClick={clear}><X size={13} /> Clear filters</button>}
        {pages > 1 && (
          <div className={styles.pager}>
            <button type="button" aria-label="Previous page" disabled={!page} onClick={() => changePage(page - 1)}><ChevronLeft size={16} /></button>
            <label>Page <select aria-label="Page" value={page} onChange={event => changePage(Number(event.target.value))}>
              {Array.from({ length: pages }, (_, n) => <option key={n} value={n}>{n + 1}</option>)}
            </select> of {pages}</label>
            <button type="button" aria-label="Next page" disabled={page + 1 >= pages} onClick={() => changePage(page + 1)}><ChevronRight size={16} /></button>
          </div>
        )}
      </div>
      <div className={styles.viewport} ref={viewport} role="region" aria-label="Supported model configurations" tabIndex={0}>
        <table className={styles.table}>
          <caption className="sr-only">Tested WebAI.js model variants, device support, download estimates, reference benchmark speeds, inference times and licenses</caption>
          <thead><tr>{columns.map(([key, label]) => {
            const Icon = sort.key !== key ? ArrowUpDown : sort.desc ? ArrowDown : ArrowUp;
            return (
              <th key={key} scope="col" aria-sort={sort.key !== key ? "none" : sort.desc ? "descending" : "ascending"}>
                <button type="button" onClick={() => sortBy(key)}>{label} <Icon size={13} aria-hidden="true" /></button>
              </th>
            );
          })}</tr></thead>
          <tbody>
            {matches.slice(start, start + pageSize).map(row => {
              const id = [row.id, row.precision, row.device].join("/");
              const open = expanded === id;
              return (
                <Fragment key={id}>
                  <tr className={styles.row} data-open={open}>
                    <td>
                      <div className={styles.identity}>
                        <button type="button" aria-expanded={open} aria-label={`Setup for ${row.id} ${row.precision} ${row.device}`}
                          title="Show worker setup" onClick={() => setExpanded(open ? "" : id)}>
                          <ChevronRight size={16} />
                        </button>
                        <div><ModelLink model={row} /><span className={styles.variant}>{row.variant}</span>
                          <code>{row.id}</code>
                        </div>
                      </div>
                    </td>
                    <td data-label="Provider"><Provider model={row} /></td>
                    <td data-label="Task">{row.task}</td>
                    <td data-label="Precision"><code>{row.precision.toUpperCase()}</code></td>
                    <td data-label="Device"><Device device={row.device} /></td>
                    <td data-label="Acceleration">
                      <span className={styles.acceleration} data-mode={row.acceleration}>
                        {row.acceleration === "supported" && <Zap size={14} aria-hidden="true" />}
                        {accelerationLabels[row.acceleration]}
                      </span>
                    </td>
                    <td data-label="Download">{downloadSize(row.bytes)}</td>
                    <td data-label="Reference speed"><ReferenceSpeed reference={row.reference} /></td>
                    <td data-label="Inference" title="Inference time across passing SDK tests. Inputs and hardware can differ from the reference run.">
                      {inferenceTime(row)}
                    </td>
                    <td data-label="License"><LicenseLink model={row} /></td>
                  </tr>
                  {open && <tr className={styles.expanded}><td colSpan={columns.length}><Setup row={row} /></td></tr>}
                </Fragment>
              );
            })}
          </tbody>
        </table>
        {!matches.length && (
          <div className={styles.empty}>
            <strong>No matching configurations</strong>
            <button type="button" onClick={clear}>Clear search and filters</button>
          </div>
        )}
      </div>
    </section>
  );
}
