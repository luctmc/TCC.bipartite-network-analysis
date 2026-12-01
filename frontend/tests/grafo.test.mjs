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

const escala = await carregar("../src/components/escala.ts");
const rotulos = await carregar("../src/components/rotulos.ts");
const disposicao = await carregar("../src/lab/disposicao.ts");

test("o grafo cresce com a tela, tem teto e nunca encolhe abaixo da referência", () => {
  assert.equal(escala.fatorDoGrafo(450, 480), 1);
  assert.equal(escala.fatorDoGrafo(720, 520), 1);
  assert.equal(escala.fatorDoGrafo(2400, 1600), escala.FATOR_MAXIMO_DA_AREA);
  assert.ok(escala.fatorDoGrafo(1160, 690) > escala.fatorDoGrafo(720, 520));
});

test("só a opção de texto maior amplia além do tamanho da tela", () => {
  assert.equal(escala.ampliacaoDoGrafo(false), 1);
  const maior = escala.ampliacaoDoGrafo(true);
  assert.ok(escala.fatorDoGrafo(450, 480, maior) > 1.25);
  assert.ok(escala.fatorDoGrafo(2400, 1600, maior) > escala.FATOR_MAXIMO_DA_AREA);
});

const caixa = (x, y, w = 40, h = 12) => ({ x, y, w, h });
const candidato = (id, prioridade, caixas, forcado = false) => ({ id, prioridade, forcado, caixas });

test("nome que colidiria vai para a segunda posição ou some, e o mais importante fica", () => {
  const escolha = rotulos.escolherRotulos([
    candidato("menor", 1, [caixa(10, 10), caixa(10, -10)]),
    candidato("maior", 9, [caixa(0, 10), caixa(0, -10)]),
    candidato("sem-lugar", 0, [caixa(5, 10)]),
  ]);
  assert.equal(escolha.get("maior"), 0);
  assert.equal(escolha.get("menor"), 1);
  assert.equal(escolha.get("sem-lugar"), -1);
});

test("nome forçado aparece mesmo sobre outro, e os obstáculos são respeitados", () => {
  const escolha = rotulos.escolherRotulos(
    [candidato("sob-o-mouse", 0, [caixa(0, 0)], true), candidato("comum", 5, [caixa(200, 0)])],
    [caixa(0, 0), caixa(200, 0)],
  );
  assert.equal(escolha.get("sob-o-mouse"), 0);
  assert.equal(escolha.get("comum"), -1);
});

test("o nome do grupo fica dentro da tela e desvia de outro nome", () => {
  const tela = { largura: 300, altura: 200 };
  const lugar = (x) => [{ caixa: caixa(x, 50, 100, 16), sentido: -1 }];
  const primeiro = rotulos.posicionarNomeDeGrupo(lugar(-30), [], [], tela);
  assert.ok(primeiro.x >= 0 && primeiro.x + primeiro.w <= tela.largura);
  const segundo = rotulos.posicionarNomeDeGrupo(lugar(0), [primeiro], [], tela);
  assert.equal(rotulos.sobrepoe(primeiro, segundo), false);
});

test("o nome do grupo troca de lado quando o lugar preferido cobre os nós", () => {
  const tela = { largura: 300, altura: 300 };
  const acima = { caixa: caixa(50, 60, 100, 16), sentido: -1 };
  const abaixo = { caixa: caixa(50, 220, 100, 16), sentido: 1 };
  const nos = [caixa(40, 0, 120, 90)];
  assert.equal(rotulos.posicionarNomeDeGrupo([acima, abaixo], [], nos, tela).y, 220);
});

test("nome longo de grupo vira duas linhas no separador", () => {
  assert.deepEqual(rotulos.emLinhas("Redes · Segurança +1", (t) => t.length <= 10), ["Redes ·", "Segurança +1"]);
  assert.deepEqual(rotulos.emLinhas("Redes", () => false), ["Redes"]);
});

const alunos = Array.from({ length: 45 }, (_, i) => `a${i}`);
const disciplinas = Array.from({ length: 8 }, (_, i) => `d${i}`);
const nomes = { aluno: 70, disciplina: 140 };

for (const [largura, altura] of [[450, 480], [650, 430], [790, 540], [1160, 690], [1480, 890]]) {
  test(`matrículas em ${largura}×${altura}: todos os nós e nomes cabem na área`, () => {
    const area = { largura, altura, fator: 1 };
    const { posicoes, zoom, pan, fonte, quebraDisciplinas } = disposicao.disporMatriculas(
      area, alunos, disciplinas, nomes,
    );
    const naTela = (id) => ({ x: posicoes.get(id).x * zoom + pan.x, y: posicoes.get(id).y * zoom + pan.y });
    for (const id of alunos) {
      const p = naTela(id);
      assert.ok(p.x - nomes.aluno >= 0, `${id}: nome cortado à esquerda`);
      assert.ok(p.y >= 0 && p.y <= altura - 70, `${id}: fora na altura ou sob o aviso de etapa`);
    }
    const nomeDisciplina = quebraDisciplinas ?? nomes.disciplina;
    for (const id of disciplinas) {
      assert.ok(naTela(id).x + nomeDisciplina <= largura, `${id}: nome cortado à direita`);
      assert.ok(naTela(id).x > naTela(alunos[0]).x, `${id}: sobre a coluna de alunos`);
    }
    assert.ok(fonte >= disposicao.FONTE_MINIMA_DA_COLUNA && fonte <= disposicao.FONTE_DO_LABORATORIO);
  });
}

test("a lista de alunos fica numa coluna só, mesmo com largura sobrando", () => {
  const area = { largura: 1480, altura: 450, fator: 1 };
  const { posicoes } = disposicao.disporMatriculas(area, alunos, disciplinas, nomes);
  assert.equal(new Set(alunos.map((id) => posicoes.get(id).x)).size, 1);
});

test("em tela estreita as colunas se aproximam e as linhas continuam afastadas", () => {
  const dispor = (largura) =>
    disposicao.disporMatriculas({ largura, altura: 540, fator: 1 }, alunos, disciplinas, nomes);
  const larga = dispor(1480);
  const estreita = dispor(450);
  const vao = (c) => c.posicoes.get("d0").x - c.posicoes.get("a0").x;
  assert.ok(vao(estreita) < vao(larga));
  assert.ok(estreita.zoom > 0.9 * larga.zoom);
});

test("a projeção deixa folga nas bordas, maior quanto maior a tela", () => {
  const pequena = disposicao.margensDaProjecao({ largura: 400, altura: 400, fator: 1 });
  const cheia = disposicao.margensDaProjecao({ largura: 1480, altura: 890, fator: 1.25 });
  assert.ok(cheia.lado >= 148 && cheia.topo >= 89 && cheia.base >= 89);
  assert.ok(pequena.lado < cheia.lado);
});

test("o desenho da projeção é esticado para o lado em que a tela tem sobra", () => {
  const quadrado = new Map([["a", { x: 0, y: 0 }], ["b", { x: 100, y: 0 }], ["c", { x: 0, y: 100 }]]);
  const largo = disposicao.esticar(quadrado, 2);
  assert.ok(largo.get("b").x - largo.get("a").x > 100);
  assert.equal(largo.get("c").y - largo.get("a").y, 100);
});

test("o enquadramento põe todos os pontos dentro das margens", () => {
  const pontos = [{ x: -500, y: -300 }, { x: 700, y: 400 }];
  const area = { largura: 600, altura: 400 };
  const margens = { lado: 40, topo: 50, base: 30 };
  const { zoom, pan } = disposicao.enquadramento(pontos, area, margens, { minimo: 0.1, maximo: 2.4 });
  for (const p of pontos) {
    const x = p.x * zoom + pan.x;
    const y = p.y * zoom + pan.y;
    assert.ok(x >= margens.lado - 0.01 && x <= area.largura - margens.lado + 0.01);
    assert.ok(y >= margens.topo - 0.01 && y <= area.altura - margens.base + 0.01);
  }
});
