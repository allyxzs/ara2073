
// Core model: privacy risk vs utility for wearable sensors (teaching model).

export interface Sensor {
  name: string;
  samples_per_day: number;
  retention_days: number;
  on_device: boolean;
  shared_partners: number;
}

export interface Resultado {
  score: number;
  headline: string;
  lines: string[];
  limits: string[];
}

const SENSITIVITY: Record<string, number> = {
  activity: 30, heart: 55, sleep: 60, location: 85, audio: 90,
};

const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v));
const round1 = (v: number): number => Math.round(v * 10) / 10;

export function sensitivity(name: string): number {
  return SENSITIVITY[name] ?? 50;
}

/** Privacy risk 0..100: sensitivity scaled by retention and sharing,
 *  reduced when processing stays on-device. */
export function risk(s: Sensor): number {
  const base = sensitivity(s.name);
  const retention = 0.55 + clamp(Math.log10(Math.max(1, s.retention_days)) / 3, 0, 1) * 0.75;
  const sharing = 1 + clamp(s.shared_partners, 0, 10) * 0.14;
  const onDevice = s.on_device ? 0.62 : 1.0;
  return round1(clamp(base * retention * sharing * onDevice, 0, 100));
}

/** Utility 0..100 from sampling volume (log scale). */
export function utility(s: Sensor): number {
  return round1(clamp(Math.log10(Math.max(1, s.samples_per_day)) / 5 * 100, 0, 100));
}

function t(lang: string, en: string, pt: string, es: string): string {
  return lang === "pt" ? pt : lang === "es" ? es : en;
}

export function limits(lang: string): string[] {
  return [
    t(lang, "Exploration lab only — not a medical device, diagnoses and monitors nothing.",
      "Apenas laboratório de exploração — não é dispositivo médico, não diagnostica nem monitora nada.",
      "Solo un laboratorio de exploración — no es un dispositivo médico, no diagnostica ni monitoriza nada."),
    t(lang, "Privacy score is a teaching model, not a legal or security audit.",
      "O escore de privacidade é um modelo didático, não auditoria jurídica ou de segurança.",
      "La puntuación de privacidad es un modelo didáctico, no una auditoría legal ni de seguridad."),
    t(lang, "Real exposure depends on each device's actual data policy and security.",
      "A exposição real depende da política de dados e da segurança reais de cada aparelho.",
      "La exposición real depende de la política de datos y la seguridad reales de cada dispositivo."),
  ];
}

/** Score = privacy score (100 - average risk), with per-sensor lines and
 *  the single biggest reduction available. */
export function assess(sensors: Sensor[], lang: string): Resultado {
  const list = sensors.length ? sensors : demoSensors();
  const lines: string[] = [];
  let riskSum = 0;
  let worst: Sensor = list[0];
  for (const s of list) {
    const r = risk(s);
    riskSum += r;
    if (r > risk(worst)) worst = s;
    lines.push(`${s.name} · ${t(lang, "risk", "risco", "riesgo")} ${r.toFixed(1)} · ${t(lang, "utility", "utilidade", "utilidad")} ${utility(s).toFixed(1)} · ${s.retention_days}d · ${s.on_device ? "on-device" : "cloud"} · ${s.shared_partners} ${t(lang, "partner(s)", "parceiro(s)", "socio(s)")}`);
  }
  const privacy = round1(100 - riskSum / list.length);
  const fixed: Sensor = { ...worst, on_device: true, shared_partners: 0, retention_days: Math.min(worst.retention_days, 30) };
  lines.push(`${t(lang, "Biggest reduction", "Maior redução", "Mayor reducción")}: ${worst.name} ${risk(worst).toFixed(1)} -> ${risk(fixed).toFixed(1)} (${t(lang, "on-device, no sharing, 30-day retention", "no aparelho, sem compartilhar, retenção de 30 dias", "en el dispositivo, sin compartir, retención de 30 días")})`);
  const level = privacy >= 70
    ? t(lang, "privacy-leaning setup", "configuração voltada à privacidade", "configuración orientada a la privacidad")
    : privacy >= 45
      ? t(lang, "balanced but watch retention", "equilibrada, mas atenção à retenção", "equilibrada, pero atención a la retención")
      : t(lang, "high-exposure setup", "configuração de alta exposição", "configuración de alta exposición");
  return {
    score: privacy,
    headline: `${t(lang, "Privacy score", "Escore de privacidade", "Puntuación de privacidad")} — ${level}`,
    lines,
    limits: limits(lang),
  };
}

export function demoSensors(): Sensor[] {
  return [
    { name: "activity", samples_per_day: 1440, retention_days: 90, on_device: true, shared_partners: 0 },
    { name: "heart", samples_per_day: 86400, retention_days: 90, on_device: true, shared_partners: 0 },
    { name: "sleep", samples_per_day: 1440, retention_days: 365, on_device: false, shared_partners: 1 },
    { name: "location", samples_per_day: 288, retention_days: 730, on_device: false, shared_partners: 3 },
    { name: "audio", samples_per_day: 480, retention_days: 30, on_device: false, shared_partners: 2 },
  ];
}

export function demo(lang: string): Resultado {
  const r = assess(demoSensors(), lang);
  r.headline = t(lang, "Demo lab, 5 sensors (2026-12-18)",
    "Laboratório demo, 5 sensores (2026-12-18)", "Laboratorio demo, 5 sensores (2026-12-18)") + " — " + r.headline;
  return r;
}
