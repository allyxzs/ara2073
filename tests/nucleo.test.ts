
import { test } from "node:test";
import assert from "node:assert/strict";
import { assess, demo, demoSensors, risk, utility } from "../src/nucleo.ts";
import { graficoSvg } from "../src/grafico.ts";

test("risk order: shared cloud audio > on-device activity", () => {
  const audio = risk({ name: "audio", samples_per_day: 480, retention_days: 365, on_device: false, shared_partners: 3 });
  const activity = risk({ name: "activity", samples_per_day: 1440, retention_days: 30, on_device: true, shared_partners: 0 });
  assert.ok(audio > activity);
  assert.ok(audio <= 100 && activity >= 0);
});

test("on-device and no sharing reduce risk", () => {
  const cloud = risk({ name: "location", samples_per_day: 288, retention_days: 730, on_device: false, shared_partners: 3 });
  const local = risk({ name: "location", samples_per_day: 288, retention_days: 30, on_device: true, shared_partners: 0 });
  assert.ok(local < cloud);
});

test("utility grows with sampling volume", () => {
  assert.ok(utility(demoSensors()[1]) > utility(demoSensors()[3]));
});

test("assess lines, biggest reduction and localized limits", () => {
  const en = assess(demoSensors(), "en");
  assert.equal(en.lines.length, 6);
  assert.ok(en.lines[5].includes("Biggest reduction"));
  assert.ok(en.limits.join(" ").includes("not a medical device"));
  assert.ok(assess(demoSensors(), "pt").limits.join(" ").includes("não é dispositivo médico"));
  assert.ok(assess(demoSensors(), "es").limits.join(" ").includes("no es un dispositivo médico"));
  assert.ok(en.score >= 0 && en.score <= 100);
});

test("demo deterministic and grafico palette", () => {
  assert.deepEqual(demo("en"), demo("en"));
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("#c084fc"));
});
