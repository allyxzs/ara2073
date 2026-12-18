
import { createServer } from "node:http";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { assess, demo } from "./nucleo.ts";
import type { Sensor } from "./nucleo.ts";
import { PAGINA } from "./pagina.ts";

export const PORTA = 20730;

function json(res: ServerResponse, status: number, body: unknown): void {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
}

export function criarServidor(): Server {
  return createServer((req: IncomingMessage, res: ServerResponse) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    if (req.method === "GET" && url.pathname === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(PAGINA);
    } else if (req.method === "GET" && url.pathname === "/api/health") {
      json(res, 200, { ok: true, agente: "ara2073", porta: PORTA });
    } else if (req.method === "GET" && url.pathname === "/api/demo") {
      json(res, 200, demo(url.searchParams.get("lang") ?? "en"));
    } else if (req.method === "POST" && url.pathname === "/api/assess") {
      let data = "";
      req.on("data", (c) => { data += c; });
      req.on("end", () => {
        let body: Record<string, unknown> = {};
        try { body = JSON.parse(data || "{}"); } catch { body = {}; }
        const lang = typeof body.lang === "string" ? body.lang : "en";
        let sensors = (body.sensors as Sensor[] | undefined) ?? [];
        if (!sensors.length && typeof body.sensitivity === "string") {
          sensors = [{
            name: body.sensitivity,
            samples_per_day: 1440,
            retention_days: Number(body.retention_days ?? 90),
            on_device: Boolean(body.on_device),
            shared_partners: Number(body.shared_partners ?? 0),
          }];
        }
        json(res, 200, assess(sensors, lang));
      });
    } else {
      json(res, 404, { ok: false, error: "not found" });
    }
  });
}

export function serve(): void {
  criarServidor().listen(PORTA, "127.0.0.1", () => {
    console.log(`ARA 2073 em http://127.0.0.1:${PORTA}`);
  });
}
