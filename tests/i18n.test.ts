
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGINA } from "../src/pagina.ts";

function keysOf(segment: string): string[] {
  const keys = new Set<string>();
  for (const m of segment.matchAll(/"([A-Za-z0-9_]+)":/g)) keys.add(m[1]);
  return [...keys].sort();
}

test("trilingual page: selector, localStorage, same keys en/pt/es", () => {
  assert.ok(PAGINA.includes("localStorage") && PAGINA.includes("ara2073-lang"));
  assert.ok(PAGINA.includes('data-lang="en"') && PAGINA.includes('data-lang="pt"') && PAGINA.includes('data-lang="es"'));
  const en = PAGINA.split('"en":{')[1].split('"pt":{')[0];
  const rest = PAGINA.split('"pt":{')[1];
  const pt = rest.split('"es":{')[0];
  const es = rest.split('"es":{')[1];
  const ken = keysOf(en);
  assert.ok(ken.length >= 10);
  assert.deepEqual(ken, keysOf(pt));
  assert.deepEqual(ken, keysOf(es));
});

test("three READMEs exist and link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
    assert.ok(txt.includes("README.pt-BR.md") && txt.includes("README.es.md"), f);
    assert.ok(txt.includes("assets/demo.gif"), f);
  }
});
