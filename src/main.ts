// CLI for ARA 1433.
import { readFileSync, writeFileSync } from "node:fs";
import { analyze, demo, DEMO_THRESHOLDS, SYNTHETIC } from "./core.ts";
import type { Signal, Thresholds } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

function printResult(r: ReturnType<typeof demo>, isDemo: boolean): void {
  console.log(isDemo
    ? "ARA 1433 — SETI Signal Lab (demo, 2026-12-18)"
    : "ARA 1433 — SETI Signal Lab");
  for (const row of r.rows) {
    console.log("- " + row.label.padEnd(42) + row.value + " · " + row.cls.replace("cls_", ""));
  }
  const m = r.metrics;
  console.log(m.total + " signals · " + m.candidates + " candidates · " + m.watch +
    " watch · " + m.rfi + " likely RFI · best score " + m.best_score +
    " at " + m.best_freq + " MHz");
  console.log("verdict: " + r.verdict.replace("v_", ""));
}

const cmd = process.argv[2] || "";
try {
  if (cmd === "--version") {
    console.log("ara1433 1.0.0");
  } else if (cmd === "demo") {
    printResult(demo(), true);
  } else if (cmd === "analyze") {
    const data = JSON.parse(readFileSync(process.argv[3], "utf-8"));
    const signals: Signal[] = data.candidates || SYNTHETIC;
    const t: Thresholds = { ...DEMO_THRESHOLDS, ...(data.thresholds || {}) };
    printResult(analyze(signals, t), false);
  } else if (cmd === "grafico") {
    const out = process.argv[3] || "assets/grafico.svg";
    writeFileSync(out, graficoSvg());
    console.log("wrote " + out);
  } else if (cmd === "serve") {
    serve();
  } else if (cmd === "" || cmd === "-h" || cmd === "--help") {
    console.log("usage: ara1433 demo | analyze <file.json> | grafico [out.svg] | serve | --version");
  } else {
    console.error("unknown command: " + cmd);
    process.exit(2);
  }
} catch (e) {
  console.error("error: " + String(e));
  process.exit(1);
}
