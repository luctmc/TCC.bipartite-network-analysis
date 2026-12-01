import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import ts from "typescript";

const carregar = async (caminho) => {
  const source = await readFile(new URL(caminho, import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  });
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
};

const { lerExibicao } = await carregar("../src/lab/exibicao.ts");
const frames = await carregar("../src/lab/frames.ts");

test("sem nada salvo, a pausa entre etapas vem ligada", () => {
  assert.equal(lerExibicao(null).pausarEntreEtapas, true);
});

test("a pausa desligada pelo visitante continua desligada", () => {
  assert.equal(lerExibicao('{"pausarEntreEtapas":false}').pausarEntreEtapas, false);
});

test("armazenamento estragado volta ao padrão em vez de quebrar a tela", () => {
  for (const salvo of ["{", "null", "42", '{"pausarEntreEtapas":"nao"}']) {
    assert.equal(lerExibicao(salvo).pausarEntreEtapas, true, salvo);
  }
});

test("a animação para no último quadro de cada etapa, menos no resultado", () => {
  const quadros = [
    { etapa: "matriculas", i: 0, n: 2 },
    { etapa: "matriculas", i: 1, n: 2 },
    { etapa: "projecao", i: 0, n: 1 },
    { etapa: "algoritmo", i: 0, n: 3 },
    { etapa: "algoritmo", i: 1, n: 3 },
    { etapa: "algoritmo", i: 2, n: 3 },
    { etapa: "resultado", i: 0, n: 1 },
  ];
  assert.deepEqual(quadros.map(frames.fimDeEtapa), [false, true, true, false, false, true, false]);
});
