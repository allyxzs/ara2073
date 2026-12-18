
import { readFileSync } from "node:fs";
import { assess, demo } from "./nucleo.ts";
import type { Resultado, Sensor } from "./nucleo.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

function printResult(r: Resultado): void {
  console.log(`score ${r.score.toFixed(1)}`);
  console.log(r.headline);
  for (const l of r.lines) console.log("- " + l);
  for (const l of r.limits) console.log("! " + l);
}

const args: string[] = process.argv.slice(2);
let lang = "en";
for (let i = 0; i + 1 < args.length; i++) {
  if (args[i] === "--lang") lang = args[i + 1];
}
const cmd: string = args[0] ?? "demo";

if (cmd === "--version" || cmd === "version") {
  console.log("ara2073 1.0.0");
} else if (cmd === "demo") {
  console.log("ARA 2073 — Wearable Health Futures Lab (demo, 2026-12-18)");
  printResult(demo(lang));
} else if (cmd === "assess") {
  if (!args[1]) {
    console.error("uso: ara2073 assess exemplo/sensores.json");
    process.exit(1);
  }
  const body = JSON.parse(readFileSync(args[1], "utf-8")) as { lang?: string; sensors?: Sensor[] };
  printResult(assess(body.sensors ?? [], body.lang ?? lang));
} else if (cmd === "grafico") {
  process.stdout.write(graficoSvg());
} else if (cmd === "serve") {
  serve();
} else {
  console.error("comandos: demo | assess <json> | grafico | serve | --version");
  process.exit(1);
}
