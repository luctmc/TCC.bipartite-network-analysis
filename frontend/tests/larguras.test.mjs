import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import ts from "typescript";

const source = await readFile(new URL("../src/components/larguras.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
});
const { LARGURA_MINIMA, larguraMaxima, limitarLargura } = await import(
  `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`
);

test("a largura pedida dentro dos limites é mantida", () => {
  assert.equal(limitarLargura(320, 1366), 320);
});

test("a coluna não fica menor que o mínimo", () => {
  assert.equal(limitarLargura(40, 1366), LARGURA_MINIMA);
});

test("a coluna não passa da fatia máxima da janela, e sobra espaço para o grafo", () => {
  assert.equal(limitarLargura(900, 1000), 360);
  assert.ok(2 * larguraMaxima(1024) < 1024);
});

test("em janela muito estreita o máximo nunca fica abaixo do mínimo", () => {
  assert.equal(larguraMaxima(500), LARGURA_MINIMA);
  assert.equal(limitarLargura(400, 500), LARGURA_MINIMA);
});
