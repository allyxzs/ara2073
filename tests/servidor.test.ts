
import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";

test("health, demo and assess endpoints", async () => {
  const server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  const port = typeof addr === "object" && addr ? addr.port : 0;
  try {
    const health = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json() as Record<string, unknown>;
    assert.equal(health.agente, "ara2073");
    assert.equal(health.porta, 20730);
    const demo = await (await fetch(`http://127.0.0.1:${port}/api/demo?lang=pt`)).json() as { lines: string[] };
    assert.ok(demo.lines.join(" ").includes("risco"));
    const res = await fetch(`http://127.0.0.1:${port}/api/assess`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sensitivity: "location", retention_days: 730, shared_partners: 3, on_device: false, lang: "es" }),
    });
    const body = await res.json() as { score: number; limits: string[] };
    assert.ok(body.score < 50);
    assert.ok(body.limits.join(" ").includes("no es un dispositivo médico"));
  } finally {
    server.close();
  }
});
