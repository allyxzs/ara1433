// Trilingual page for ARA 1433 (EN default, PT, ES).
export const PAGE = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1433 — SETI Signal Lab</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:radial-gradient(900px 520px at 8% -10%,#083344,transparent),radial-gradient(820px 520px at 112% 112%,#083344,transparent),#07090f;color:#f1f5f9}
.wrap{max-width:1180px;margin:auto;padding:22px}header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
.pill{display:inline-flex;flex-wrap:wrap;gap:6px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.15);border-radius:999px;padding:6px;backdrop-filter:blur(12px)}
.pill button{border:0;border-radius:999px;padding:8px 16px;background:transparent;color:#e2e8f0;font-weight:700;cursor:pointer}
.pill button.on{background:linear-gradient(90deg,#22d3ee,#818cf8);color:#0b0f16}
h1{font-size:clamp(30px,5vw,54px);margin:18px 0 4px;letter-spacing:-.02em}.sub{color:#cbd5e1;max-width:760px;line-height:1.55}
.grid{display:grid;grid-template-columns:1.3fr 1fr;gap:18px;margin-top:22px}@media(max-width:880px){.grid{grid-template-columns:1fr}}
.card{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.13);border-radius:26px;padding:22px;backdrop-filter:blur(14px);min-width:0}
h2{margin:2px 0 14px;font-size:19px}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(132px,1fr));gap:12px}
.kpi{background:rgba(255,255,255,.055);border:1px solid rgba(255,255,255,.11);border-radius:20px;padding:14px;min-width:0}
.kpi b{font-size:clamp(20px,3vw,29px);display:block;color:#22d3ee;overflow-wrap:anywhere}
.kpi span{color:#a8b6c8;font-size:11px;text-transform:uppercase;letter-spacing:.07em}
.fld{display:block;margin:13px 0}.fld>span:first-child{display:block;color:#cbd5e1;font-size:13px;margin-bottom:6px}
.fldrow{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
input[type=range]{flex:1 1 150px;accent-color:#22d3ee;min-width:120px}
input[type=number]{width:104px;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:#0b101c;color:#f1f5f9;padding:9px 10px}
.btn{border:0;border-radius:999px;padding:12px 24px;font-weight:800;background:linear-gradient(90deg,#22d3ee,#818cf8);color:#0b0f16;cursor:pointer;margin:10px 8px 0 0}
.btn.ghost{background:rgba(255,255,255,.09);color:#f1f5f9;border:1px solid rgba(255,255,255,.2)}
.verdict{margin-top:16px;padding:15px 18px;border-radius:18px;background:linear-gradient(90deg,#083344,rgba(255,255,255,.05));border:1px solid #22d3ee;line-height:1.5}
.row{display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;padding:11px 14px;border-radius:15px;background:rgba(255,255,255,.055);margin-top:8px}
.note{color:#9fb0c3;font-size:14px;line-height:1.55;margin-top:16px}
canvas{width:100%;height:auto;border-radius:16px;background:#04121c}
</style></head><body><div class="wrap">
<header><div class="pill"><strong style="padding:8px 10px">ARA 1433</strong></div>
<nav class="pill" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p>
<div class="grid">
<section class="card"><h2 data-i18n="hero"></h2>
<canvas id="waterfall" width="640" height="360"></canvas>
<p class="note" data-i18n="herohint"></p></section>
<section class="card"><h2 data-i18n="controls"></h2>
<label class="fld"><span data-i18n="f_snr_threshold"></span><span class="fldrow"><input type="range" id="r_snr_threshold" min="5" max="40" step="1" value="12"><input type="number" id="n_snr_threshold" min="5" max="40" step="1" value="12"></span></label>
<label class="fld"><span data-i18n="f_drift_max"></span><span class="fldrow"><input type="range" id="r_drift_max" min="0.1" max="10" step="0.1" value="2"><input type="number" id="n_drift_max" min="0.1" max="10" step="0.1" value="2"></span></label>
<label class="fld"><span data-i18n="f_min_score"></span><span class="fldrow"><input type="range" id="r_min_score" min="10" max="95" step="1" value="65"><input type="number" id="n_min_score" min="10" max="95" step="1" value="65"></span></label>

<button class="btn" id="run" data-i18n="run"></button><button class="btn ghost" id="demobtn" data-i18n="demobtn"></button>
<p id="msg" class="note"></p></section>
</div>
<section class="card" style="margin-top:18px"><h2 data-i18n="results"></h2>
<div class="kpis">
<div class="kpi"><span data-i18n="m_total"></span><b id="k_total">–</b></div>
<div class="kpi"><span data-i18n="m_candidates"></span><b id="k_candidates">–</b></div>
<div class="kpi"><span data-i18n="m_watch"></span><b id="k_watch">–</b></div>
<div class="kpi"><span data-i18n="m_rfi"></span><b id="k_rfi">–</b></div>
<div class="kpi"><span data-i18n="m_best_score"></span><b id="k_best_score">–</b></div>
<div class="kpi"><span data-i18n="m_best_freq"></span><b id="k_best_freq">–</b></div>
</div>
<div class="verdict" id="verdict"></div>
<h2 style="margin-top:20px" data-i18n="rows"></h2><div id="rows"></div></section>
<p class="note" data-i18n="limits"></p></div>
<script>
const I18N={"en": {"title": "SETI Signal Lab", "subtitle": "A radio-signal analysis lab with synthetic candidates: score narrowband drifting signals against known interference, and learn why almost everything is RFI.", "hero": "Waterfall spectrogram", "herohint": "Time flows down, frequency across. The bright slanted line is a drifting narrowband candidate; the noise floor is everything else.", "controls": "Detection thresholds", "run": "Analyze signals", "demobtn": "Load demo", "results": "Candidate triage", "rows": "Signals by score", "ok": "Analysis updated.", "err": "Invalid values — check the ranges.", "f_snr_threshold": "Minimum SNR", "f_drift_max": "Max plausible drift (Hz/s)", "f_min_score": "Candidate score floor", "m_total": "Signals", "m_candidates": "Candidates", "m_watch": "Watch list", "m_rfi": "Likely RFI", "m_best_score": "Best score", "m_best_freq": "Best freq MHz", "cls_candidate": "candidate", "cls_watch": "watch", "cls_rfi": "likely RFI", "v_candidate": "Verdict: at least one signal survives triage — in a real lab this earns re-observation, not a headline.", "v_watch": "Verdict: nothing survives as a candidate; a few signals stay on the watch list.", "v_none": "Verdict: all signals look like interference. That is the normal, honest SETI outcome.", "limits": "Honest limits: every signal here is synthetic and the scoring is a teaching heuristic, not a detection pipeline. A high score is not evidence of extraterrestrial technology — real candidates need re-observation, independent telescopes and peer review before any claim."}, "pt": {"title": "Laboratório de Sinais SETI", "subtitle": "Laboratório de análise de sinais de rádio com candidatos sintéticos: pontue sinais estreitos com deriva contra interferência conhecida e aprenda por que quase tudo é RFI.", "hero": "Espectrograma em cascata", "herohint": "O tempo desce, a frequência atravessa. A linha inclinada brilhante é um candidato estreito com deriva; o piso de ruído é todo o resto.", "controls": "Limiares de detecção", "run": "Analisar sinais", "demobtn": "Carregar demo", "results": "Triagem de candidatos", "rows": "Sinais por pontuação", "ok": "Análise atualizada.", "err": "Valores inválidos — confira os intervalos.", "f_snr_threshold": "SNR mínimo", "f_drift_max": "Deriva plausível máxima (Hz/s)", "f_min_score": "Pontuação mínima de candidato", "m_total": "Sinais", "m_candidates": "Candidatos", "m_watch": "Lista de observação", "m_rfi": "Provável RFI", "m_best_score": "Melhor pontuação", "m_best_freq": "Melhor freq. MHz", "cls_candidate": "candidato", "cls_watch": "observar", "cls_rfi": "provável RFI", "v_candidate": "Veredito: ao menos um sinal sobrevive à triagem — num laboratório real isso rende reobservação, não manchete.", "v_watch": "Veredito: nada sobrevive como candidato; alguns sinais ficam na lista de observação.", "v_none": "Veredito: todos os sinais parecem interferência. Esse é o resultado normal e honesto do SETI.", "limits": "Limites honestos: todo sinal aqui é sintético e a pontuação é uma heurística didática, não um pipeline de detecção. Pontuação alta não é evidência de tecnologia extraterrestre — candidatos reais exigem reobservação, telescópios independentes e revisão por pares antes de qualquer afirmação."}, "es": {"title": "Laboratorio de Señales SETI", "subtitle": "Laboratorio de análisis de señales de radio con candidatos sintéticos: puntúa señales estrechas con deriva frente a la interferencia conocida y aprende por qué casi todo es RFI.", "hero": "Espectrograma en cascada", "herohint": "El tiempo baja, la frecuencia atraviesa. La línea inclinada brillante es un candidato estrecho con deriva; el piso de ruido es todo lo demás.", "controls": "Umbrales de detección", "run": "Analizar señales", "demobtn": "Cargar demo", "results": "Clasificación de candidatos", "rows": "Señales por puntuación", "ok": "Análisis actualizado.", "err": "Valores no válidos — revisa los rangos.", "f_snr_threshold": "SNR mínimo", "f_drift_max": "Deriva plausible máxima (Hz/s)", "f_min_score": "Puntuación mínima de candidato", "m_total": "Señales", "m_candidates": "Candidatos", "m_watch": "Lista de observación", "m_rfi": "Probable RFI", "m_best_score": "Mejor puntuación", "m_best_freq": "Mejor frec. MHz", "cls_candidate": "candidato", "cls_watch": "observar", "cls_rfi": "probable RFI", "v_candidate": "Veredicto: al menos una señal sobrevive a la clasificación — en un laboratorio real eso merece reobservación, no un titular.", "v_watch": "Veredicto: nada sobrevive como candidato; algunas señales quedan en la lista de observación.", "v_none": "Veredicto: todas las señales parecen interferencia. Ese es el resultado normal y honesto de SETI.", "limits": "Límites honestos: toda señal aquí es sintética y la puntuación es una heurística didáctica, no un pipeline de detección. Una puntuación alta no es evidencia de tecnología extraterrestre — los candidatos reales exigen reobservación, telescopios independientes y revisión por pares antes de cualquier afirmación."}};
const FIELDS=["snr_threshold", "drift_max", "min_score"],METRICS=["total", "candidates", "watch", "rfi", "best_score", "best_freq"];
let lang=localStorage.getItem("ara1433-lang")||"en"; if(!I18N[lang])lang="en";
let data=null;
function apply(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;
 document.querySelectorAll("[data-i18n]").forEach(function(e){e.textContent=I18N[lang][e.dataset.i18n];});
 document.querySelectorAll("[data-lang]").forEach(function(b){b.classList.toggle("on",b.dataset.lang===lang);});
 if(data)render();}
function render(){const t=I18N[lang];
 METRICS.forEach(function(m){const el=document.getElementById("k_"+m);if(el)el.textContent=(data.metrics[m]===undefined?"–":data.metrics[m]);});
 document.getElementById("verdict").textContent=t[data.verdict]||data.verdict;
 document.getElementById("rows").innerHTML=(data.rows||[]).map(function(r){
   return '<div class="row"><strong>'+r.label+'</strong><span>'+r.value+(r.cls?" · "+(t[r.cls]||r.cls):"")+'</span></div>';}).join("");
 if(window.onData)window.onData(data);}
FIELDS.forEach(function(id){const r=document.getElementById("r_"+id),n=document.getElementById("n_"+id);
 r.addEventListener("input",function(){n.value=r.value;});
 n.addEventListener("input",function(){r.value=n.value;});});
document.querySelectorAll("[data-lang]").forEach(function(b){b.onclick=function(){lang=b.dataset.lang;localStorage.setItem("ara1433-lang",lang);apply();};});
document.getElementById("run").onclick=async function(){try{
 const body={};FIELDS.forEach(function(id){body[id]=parseFloat(document.getElementById("n_"+id).value);});
 const r=await fetch("/api/analyze",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
 if(!r.ok)throw 0;data=await r.json();render();document.getElementById("msg").textContent=I18N[lang].ok;
}catch(e){document.getElementById("msg").textContent=I18N[lang].err;}};
document.getElementById("demobtn").onclick=function(){fetch("/api/demo").then(function(r){return r.json();}).then(function(d){data=d;render();});};
window.onData=function(d){drawWaterfall(d);};
function drawWaterfall(d){const cv=document.getElementById("waterfall");if(!cv)return;
 const ctx=cv.getContext("2d");let seed=1433;
 const rnd=function(){seed=(seed*1103515245+12345)%2147483648;return seed/2147483648;};
 const rows=36,cols=64,cw=cv.width/cols,ch=cv.height/rows;
 for(let r=0;r<rows;r++){for(let c=0;c<cols;c++){const v=rnd();
   ctx.fillStyle="rgb("+(6+v*22)+","+(34+v*60)+","+(64+v*80)+")";
   ctx.fillRect(c*cw,r*ch,cw-1,ch-1);}}
 const n=(d&&d.metrics&&d.metrics.candidates)||0;
 for(let k=0;k<Math.max(n,1);k++){const x0=90+k*190;
   for(let r=0;r<rows;r++){ctx.fillStyle=k===0?"#22d3ee":"#818cf8";
     ctx.fillRect(x0+r*2.2,r*ch,5,ch-1);}}
 ctx.fillStyle="#e2e8f0";ctx.font="600 14px system-ui";
 ctx.fillText("1420 MHz · drift →",16,cv.height-12);}
drawWaterfall(null);

fetch("/api/demo").then(function(r){return r.json();}).then(function(d){data=d;apply();});
apply();
</script></body></html>
`;
