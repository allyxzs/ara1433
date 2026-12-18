// ARA 1433 SETI Signal Lab — synthetic-candidate triage core (zero deps).

export interface Signal {
  name: string;
  freq_mhz: number;
  drift_hz_s: number;
  snr: number;
  bandwidth_hz: number;
  repeats: number;
}

export interface Thresholds {
  snr_threshold: number;
  drift_max: number;
  min_score: number;
}

export const DEMO_THRESHOLDS: Thresholds = { snr_threshold: 12, drift_max: 2, min_score: 65 };

export const SYNTHETIC: Signal[] = [
  { name: "SYN-01 hydrogen drift", freq_mhz: 1420.41, drift_hz_s: -0.18, snr: 24, bandwidth_hz: 3, repeats: 3 },
  { name: "SYN-02 narrow repeater", freq_mhz: 1418.92, drift_hz_s: -0.42, snr: 18, bandwidth_hz: 5, repeats: 2 },
  { name: "SYN-03 satellite pass", freq_mhz: 1575.42, drift_hz_s: 4.8, snr: 31, bandwidth_hz: 800, repeats: 1 },
  { name: "SYN-04 radar sweep", freq_mhz: 1300.0, drift_hz_s: -6.2, snr: 27, bandwidth_hz: 4000, repeats: 5 },
  { name: "SYN-05 weak narrowband", freq_mhz: 1421.7, drift_hz_s: -0.09, snr: 9, bandwidth_hz: 4, repeats: 1 },
  { name: "SYN-06 broadband burst", freq_mhz: 1450.3, drift_hz_s: 0.02, snr: 15, bandwidth_hz: 250000, repeats: 1 },
  { name: "SYN-07 mains harmonic", freq_mhz: 1200.05, drift_hz_s: 0.0, snr: 22, bandwidth_hz: 60, repeats: 8 },
  { name: "SYN-08 quiet drifter", freq_mhz: 1665.4, drift_hz_s: -0.31, snr: 13, bandwidth_hz: 7, repeats: 2 },
];

const RFI_BANDS: Array<[number, number]> = [
  [1574, 1577],   // GPS L1 neighbourhood
  [1295, 1305],   // radar allocation
  [1195, 1205],   // terrestrial harmonics
];

export function scoreSignal(s: Signal, t: Thresholds): number {
  let score = Math.min(30, s.snr);                       // strength, capped
  if (s.bandwidth_hz <= 10) score += 25;                  // narrowband
  else if (s.bandwidth_hz <= 100) score += 10;
  else score -= 20;                                       // broadband = nature or RFI
  const drift = Math.abs(s.drift_hz_s);
  if (drift >= 0.01 && drift <= t.drift_max) score += 20; // plausible Doppler drift
  else if (drift > t.drift_max) score -= 25;              // too fast: local interference
  else score -= 10;                                       // zero drift: fixed terrestrial source
  score += Math.min(15, (s.repeats - 1) * 5);             // repeats help
  if (Math.abs(s.freq_mhz - 1420.405) <= 5) score += 10; // hydrogen line neighbourhood
  for (const [lo, hi] of RFI_BANDS) {
    if (s.freq_mhz >= lo && s.freq_mhz <= hi) score -= 35;
  }
  return Math.max(0, Math.min(100, Math.round(score)));
}

export function classify(s: Signal, t: Thresholds): string {
  const score = scoreSignal(s, t);
  if (score >= t.min_score && s.snr >= t.snr_threshold) return "cls_candidate";
  if (score >= 40) return "cls_watch";
  return "cls_rfi";
}

function check(name: string, v: number, lo: number, hi: number): void {
  if (typeof v !== "number" || Number.isNaN(v) || v < lo || v > hi) {
    throw new Error(name + " must be between " + lo + " and " + hi);
  }
}

export function analyze(signals: Signal[], t: Thresholds) {
  check("snr_threshold", t.snr_threshold, 5, 40);
  check("drift_max", t.drift_max, 0.1, 10);
  check("min_score", t.min_score, 10, 95);
  if (!Array.isArray(signals) || signals.length === 0) throw new Error("no signals");
  const scored = signals.map((s) => ({ s, score: scoreSignal(s, t), cls: classify(s, t) }))
    .sort((a, b) => b.score - a.score);
  const count = (cls: string) => scored.filter((x) => x.cls === cls).length;
  const best = scored[0];
  return {
    metrics: {
      total: scored.length,
      candidates: count("cls_candidate"),
      watch: count("cls_watch"),
      rfi: count("cls_rfi"),
      best_score: best.score,
      best_freq: best.s.freq_mhz,
    },
    verdict: count("cls_candidate") > 0 ? "v_candidate"
      : count("cls_watch") > 0 ? "v_watch" : "v_none",
    rows: scored.map((x) => ({
      label: x.s.name + " · " + x.s.freq_mhz.toFixed(2) + " MHz",
      value: "score " + x.score + " · SNR " + x.s.snr,
      cls: x.cls,
    })),
    scored,
  };
}

export function demo() {
  return analyze(SYNTHETIC, DEMO_THRESHOLDS);
}
