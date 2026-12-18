import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { analyze, classify, demo, scoreSignal, DEMO_THRESHOLDS, SYNTHETIC } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";
import { PAGE } from "../src/pagina.ts";
import { makeServer } from "../src/servidor.ts";

test("demo triage counts", () => {
  const m = demo().metrics;
  assert.equal(m.total, 8);
  assert.equal(m.candidates + m.watch + m.rfi, 8);
  assert.ok(m.candidates >= 1, "hydrogen drifter should survive");
  assert.equal(demo().verdict, "v_candidate");
});

test("demo deterministic", () => {
  assert.deepEqual(demo().rows, demo().rows);
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("ARA 1433"));
});

test("hydrogen drifter beats satellite RFI", () => {
  const good = scoreSignal(SYNTHETIC[0], DEMO_THRESHOLDS);
  const rfi = scoreSignal(SYNTHETIC[2], DEMO_THRESHOLDS);
  assert.ok(good > rfi + 40, good + " vs " + rfi);
  assert.equal(classify(SYNTHETIC[0], DEMO_THRESHOLDS), "cls_candidate");
  assert.equal(classify(SYNTHETIC[2], DEMO_THRESHOLDS), "cls_rfi");
});

test("broadband and zero-drift are penalized", () => {
  assert.equal(classify(SYNTHETIC[5], DEMO_THRESHOLDS), "cls_rfi");
  assert.notEqual(classify(SYNTHETIC[6], DEMO_THRESHOLDS), "cls_candidate");
});

test("stricter thresholds drop candidates", () => {
  const strict = analyze(SYNTHETIC, { snr_threshold: 40, drift_max: 2, min_score: 95 });
  assert.equal(strict.metrics.candidates, 0);
});

test("validation", () => {
  assert.throws(() => analyze(SYNTHETIC, { snr_threshold: 1, drift_max: 2, min_score: 65 }));
  assert.throws(() => analyze([], DEMO_THRESHOLDS));
});

test("example file matches synthetic set", () => {
  const data = JSON.parse(readFileSync(new URL("../exemplo/candidatos.json", import.meta.url), "utf-8"));
  assert.equal(data.candidates.length, SYNTHETIC.length);
  assert.equal(data.candidates[0].freq_mhz, 1420.41);
});

function dictKeys(lang: string): Set<string> {
  const m = PAGE.match(new RegExp('"' + lang + '": \\{([^}]*)\\}'));
  assert.ok(m, "missing " + lang);
  return new Set([...m[1].matchAll(/"([a-z_0-9]+)":/g)].map((x) => x[1]));
}

test("trilingual dictionaries have identical keys", () => {
  const en = dictKeys("en"), pt = dictKeys("pt"), es = dictKeys("es");
  assert.ok(en.size > 25, "keys=" + en.size);
  assert.deepEqual([...en].sort(), [...pt].sort());
  assert.deepEqual([...en].sort(), [...es].sort());
});

test("selector and English default", () => {
  for (const token of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"',
    'localStorage.getItem("ara1433-lang")||"en"', '<html lang="en">', 'id="waterfall"']) {
    assert.ok(PAGE.includes(token), "missing " + token);
  }
});

test("READMEs link each other", () => {
  for (const name of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const text = readFileSync(new URL("../" + name, import.meta.url), "utf-8");
    for (const other of ["README.md", "README.pt-BR.md", "README.es.md"]) {
      assert.ok(text.includes(other), name + " lacks " + other);
    }
  }
});

test("HTTP health, demo and analyze", async () => {
  const server = makeServer();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  const base = "http://127.0.0.1:" + (typeof addr === "object" && addr ? addr.port : 0);
  try {
    const health = await (await fetch(base + "/api/health")).json();
    assert.deepEqual(health, { ok: true, agente: "ara1433", porta: 14330 });
    const d = await (await fetch(base + "/api/demo")).json();
    assert.equal(d.metrics.total, 8);
    const r = await fetch(base + "/api/analyze", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(DEMO_THRESHOLDS),
    });
    assert.equal(r.status, 200);
    assert.equal((await r.json()).verdict, "v_candidate");
  } finally {
    server.close();
  }
});
