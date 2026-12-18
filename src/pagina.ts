export const PAGINA: string = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 2073 — Wearable Health Futures Lab</title>
<style>
*{box-sizing:border-box} body{margin:0;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;background:#0a0c12;color:#eef1f6;min-height:100vh}
body::before{content:'';position:fixed;inset:0;background:radial-gradient(720px 420px at 18% -5%,#c084fc33,transparent 65%),radial-gradient(640px 420px at 95% 110%,#c084fc22,transparent 65%);pointer-events:none}
.wrap{position:relative;max-width:1120px;margin:0 auto;padding:26px 18px 44px}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
.brand{display:flex;gap:14px;align-items:center;flex-wrap:wrap}
.badge{background:#c084fc;color:#10131c;font-weight:800;border-radius:999px;padding:7px 14px;font-size:14px}
h1{font-size:clamp(24px,4.4vw,40px);margin:0;letter-spacing:-.5px}
.sub{color:#aab3c5;margin:4px 0 0;max-width:640px}
.langs{display:flex;gap:6px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:#c8d0df;border-radius:999px;padding:7px 15px;font-weight:700;cursor:pointer}
.langs button.on{background:#c084fc;color:#10131c}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:22px}
@media(max-width:820px){.grid{grid-template-columns:1fr}}
.card{background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.11);border-radius:24px;padding:22px;backdrop-filter:blur(10px);box-shadow:0 18px 44px rgba(0,0,0,.35)}
.hero-svg{width:100%;height:auto;display:block}
h2{margin:0 0 8px;font-size:21px} p{color:#aab3c5;line-height:1.55}
form{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:13px;margin-top:14px}
label{display:flex;flex-direction:column;gap:6px;font-size:13px;color:#c8d0df;font-weight:600}
label.check{flex-direction:row;align-items:center;padding-top:22px}
input,select{background:#12151f;border:1px solid rgba(255,255,255,.16);color:#fff;border-radius:13px;padding:11px 12px;font-size:15px;width:100%}
input[type=checkbox]{width:20px;height:20px;accent-color:#c084fc}
.actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:17px}
.btn{border:0;border-radius:999px;padding:12px 22px;font-weight:800;cursor:pointer;font-size:15px;background:#c084fc;color:#10131c}
.btn.ghost{background:transparent;color:#c084fc;border:1.5px solid #c084fc}
.score{font-size:74px;font-weight:900;line-height:1;color:#c084fc;letter-spacing:-2px}
.headline{font-size:19px;font-weight:750;margin:8px 0}
ul{margin:10px 0;padding-left:20px;color:#cfd7e6;line-height:1.65}
.note{border-left:4px solid #c084fc;padding:10px 14px;background:rgba(255,255,255,.04);border-radius:0 14px 14px 0;color:#c8d0df;font-size:14px;line-height:1.55}
footer{color:#7d8698;font-size:13px;margin-top:22px;text-align:center}
</style></head><body><div class="wrap">
<header><div class="brand"><span class="badge">ARA 2073</span><div><h1>Wearable Health Futures Lab</h1><p class="sub" data-i18n="subtitle"></p></div></div>
<nav class="langs" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<div class="grid">
<section class="card"><svg viewBox="0 0 640 360" class="hero-svg" role="img" aria-label="wrist sensor rings"><rect x="285" y="8" width="70" height="344" rx="30" fill="rgba(192,132,252,.07)"/><circle cx="320" cy="180" r="150" fill="none" stroke="#c084fc" stroke-opacity="0.35" stroke-width="10.0" stroke-dasharray="510 435" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" from="0 320 180" to="360 320 180" dur="14s" repeatCount="indefinite"/></circle><circle cx="470" cy="180" r="9" fill="#c084fc"/><circle cx="320" cy="180" r="118" fill="none" stroke="#c084fc" stroke-opacity="0.55" stroke-width="8.5" stroke-dasharray="401 342" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" from="40 320 180" to="400 320 180" dur="20s" repeatCount="indefinite"/></circle><circle cx="305" cy="297" r="9" fill="#c084fc"/><circle cx="320" cy="180" r="86" fill="none" stroke="#c084fc" stroke-opacity="0.75" stroke-width="7.0" stroke-dasharray="292 249" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" from="80 320 180" to="440 320 180" dur="26s" repeatCount="indefinite"/></circle><circle cx="237" cy="158" r="9" fill="#c084fc"/><circle cx="320" cy="180" r="54" fill="none" stroke="#c084fc" stroke-opacity="0.9500000000000001" stroke-width="5.5" stroke-dasharray="184 157" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" from="120 320 180" to="480 320 180" dur="32s" repeatCount="indefinite"/></circle><circle cx="340" cy="130" r="9" fill="#c084fc"/><circle cx="320" cy="180" r="20" fill="#c084fc"/></svg><h2 data-i18n="heroTitle"></h2><p data-i18n="heroText"></p></section>
<section class="card"><h2 data-i18n="run"></h2><form id="form"><label><span data-i18n="f_sensitivity"></span><select id="sensitivity"><option value="heart" selected>heart</option><option value="sleep">sleep</option><option value="activity">activity</option><option value="location">location</option><option value="audio">audio</option></select></label><label><span data-i18n="f_retention"></span><input id="retention" type="number" step="any" value="90"></label><label><span data-i18n="f_partners"></span><input id="partners" type="number" step="any" value="0"></label><label class="check"><input type="checkbox" id="ondevice" checked><span data-i18n="f_ondevice"></span></label></form>
<div class="actions"><button class="btn" id="go" data-i18n="run"></button><button class="btn ghost" id="demo" data-i18n="demo"></button></div>
<div id="out" aria-live="polite"></div></section>
</div>
<p class="note" data-i18n="health" style="margin-top:18px"></p>
<footer data-i18n="footer"></footer></div>
<script>
const I18N={"en":{"subtitle":"Wearable sensing futures with a privacy laboratory — on your wrist, on your machine.","heroTitle":"Wrist sensor rings","heroText":"Each new sensor ring adds utility and exposure at the same time. This lab scores both sides — sensitivity, retention, sharing and on-device processing — before the future ships.","run":"Assess this sensor","demo":"Show demo lab","limits":"Honest limits","health":"Health note: this lab explores sensing and privacy trade-offs; it is not a medical device, does not diagnose or monitor any condition, and does not replace clinicians or privacy professionals.","footer":"ARA 2073 · local only · 127.0.0.1:20730 · EN/PT/ES","f_sensitivity":"Sensor (heart/sleep/activity/location/audio)","f_retention":"Retention (days)","f_partners":"Shared partners","f_ondevice":"Processed on-device"},"pt":{"subtitle":"Futuros de sensoriamento vestível com laboratório de privacidade — no pulso, na sua máquina.","heroTitle":"Anéis sensores de pulso","heroText":"Cada novo anel sensor adiciona utilidade e exposição ao mesmo tempo. Este laboratório pontua os dois lados — sensibilidade, retenção, compartilhamento e processamento no aparelho — antes de o futuro chegar.","run":"Avaliar este sensor","demo":"Ver laboratório demo","limits":"Limites honestos","health":"Nota de saúde: este laboratório explora trocas entre sensoriamento e privacidade; não é dispositivo médico, não diagnostica nem monitora nenhuma condição e não substitui clínicos ou profissionais de privacidade.","footer":"ARA 2073 · só local · 127.0.0.1:20730 · EN/PT/ES","f_sensitivity":"Sensor (heart/sleep/activity/location/audio)","f_retention":"Retenção (dias)","f_partners":"Parceiros de compartilhamento","f_ondevice":"Processado no aparelho"},"es":{"subtitle":"Futuros de sensado vestible con laboratorio de privacidad — en la muñeca, en su máquina.","heroTitle":"Anillos sensores de muñeca","heroText":"Cada nuevo anillo sensor añade utilidad y exposición al mismo tiempo. Este laboratorio puntúa ambos lados — sensibilidad, retención, compartición y procesamiento en el dispositivo — antes de que llegue el futuro.","run":"Evaluar este sensor","demo":"Ver laboratorio demo","limits":"Límites honestos","health":"Nota de salud: este laboratorio explora intercambios entre sensado y privacidad; no es un dispositivo médico, no diagnostica ni monitoriza ninguna condición y no reemplaza a clínicos ni profesionales de privacidad.","footer":"ARA 2073 · solo local · 127.0.0.1:20730 · EN/PT/ES","f_sensitivity":"Sensor (heart/sleep/activity/location/audio)","f_retention":"Retención (días)","f_partners":"Socios de compartición","f_ondevice":"Procesado en el dispositivo"}};
let lang=localStorage.getItem('ara2073-lang')||'en';
if(!I18N[lang])lang='en';
function apply(){document.documentElement.lang=lang==='pt'?'pt-BR':lang;
document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=I18N[lang][el.dataset.i18n]||el.dataset.i18n;});
document.querySelectorAll('.langs button').forEach(b=>b.classList.toggle('on',b.dataset.lang===lang));}
document.querySelectorAll('.langs button').forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem('ara2073-lang',lang);apply();});
function payload(){const p={lang:lang};p.sensitivity=document.getElementById('sensitivity').value;p.retention_days=+document.getElementById('retention').value;p.shared_partners=+document.getElementById('partners').value;p.on_device=document.getElementById('ondevice').checked; return p;}
function render(r){const t=I18N[lang];
document.getElementById('out').innerHTML='<div class="score">'+r.score+'</div><div class="headline">'+r.headline+'</div><ul>'+r.lines.map(x=>'<li>'+x+'</li>').join('')+'</ul><h2>'+t.limits+'</h2><ul>'+r.limits.map(x=>'<li>'+x+'</li>').join('')+'</ul>';}
async function post(){const r=await fetch('/api/assess',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload())});render(await r.json());}
async function demo(){const r=await fetch('/api/demo?lang='+lang);render(await r.json());}
document.getElementById('go').onclick=post;
document.getElementById('demo').onclick=demo;
apply();demo();
</script></body></html>
`;
