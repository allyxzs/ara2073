
import { demoSensors, risk, utility } from "./nucleo.ts";

/** Deterministic SVG: privacy risk (bar) vs utility (dot) per demo sensor. */
export function graficoSvg(): string {
  let bars = "";
  demoSensors().forEach((s, i) => {
    const r = risk(s);
    const u = utility(s);
    const y = 70 + i * 52;
    const w = r * 5.6;
    bars += `<text x="24" y="${y + 20}" font-family="sans-serif" font-size="17" fill="#eef1f6">${s.name}</text>` +
      `<rect x="130" y="${y}" width="${w.toFixed(1)}" height="28" rx="9" fill="#c084fc" fill-opacity="${(0.45 + i * 0.13).toFixed(2)}"/>` +
      `<circle cx="${(130 + u * 5.6).toFixed(1)}" cy="${y + 14}" r="8" fill="#ffffff"/>` +
      `<text x="${(138 + w).toFixed(1)}" y="${y + 20}" font-family="sans-serif" font-size="16" fill="#c084fc">${r.toFixed(1)}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 360">` +
    `<rect width="860" height="360" rx="22" fill="#0a0c12"/>` +
    `<text x="24" y="42" font-family="sans-serif" font-size="22" font-weight="bold" fill="#eef1f6">ARA 2073 — privacy risk per sensor, utility dot (demo)</text>` +
    bars + `</svg>\n`;
}
