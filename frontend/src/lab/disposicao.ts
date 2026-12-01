/**
 * Onde cada nó fica na tela do laboratório, conforme o tamanho dela.
 *
 * **Matrículas:** alunos à esquerda e disciplinas à direita, em pixels de tela
 * (zoom 1). Quando a lista de alunos não cabe na altura e há largura, ela se
 * divide em colunas; os nomes das disciplinas têm o espaço reservado.
 *
 * **Projeção:** o desenho por força sai quase quadrado; ele é esticado na
 * direção em que a tela tem sobra e depois enquadrado.
 *
 * Puro e sem imports de execução: o teste transpila só este arquivo.
 */

export type Ponto = { x: number; y: number };

export interface Area {
  largura: number;
  altura: number;
  /** Ampliação de nomes e nós (`components/escala.ts`). */
  fator: number;
}

/** Tamanho de referência do nome no grafo do laboratório, em px. */
export const FONTE_DO_LABORATORIO = 11.5;
/** Abaixo desta largura os nomes das disciplinas quebram em duas linhas. */
const LARGURA_ESTREITA = 620;

export interface Colunas {
  posicoes: Map<string, Ponto>;
  /** Largura máxima do nome da disciplina, em px; `null` quando cabe numa linha. */
  quebraDisciplinas: number | null;
  nColunas: number;
}

export function disporMatriculas(
  area: Area,
  alunos: string[],
  disciplinas: string[],
  /** Largura do maior nome de aluno e de disciplina, em px. */
  nomes: { aluno: number; disciplina: number },
): Colunas {
  const { largura, altura, fator } = area;
  const fonte = FONTE_DO_LABORATORIO * fator;
  const margem = 12;
  const topo = margem + fonte;
  // Embaixo ficam o zoom e o aviso de etapa concluída.
  const rodape = 68 + 10 * fator;
  const alturaUtil = Math.max(1, altura - topo - rodape);

  const quebra = largura < LARGURA_ESTREITA && nomes.disciplina > 96 * fator ? 96 * fator : null;
  const larguraDisciplina = quebra ?? nomes.disciplina;
  const colunaDeAluno = nomes.aluno + 30 * fator;
  const maxLinhas = Math.max(1, Math.floor(alturaUtil / (fonte * 1.3)) + 1);
  const vaoMinimo = Math.max(70, largura * 0.18);
  const sobra = largura - 2 * margem - larguraDisciplina - 24 * fator - vaoMinimo;
  const nColunas = Math.max(
    1,
    Math.min(Math.ceil(alunos.length / maxLinhas), Math.floor(sobra / colunaDeAluno)),
  );
  const linhas = Math.max(1, Math.ceil(alunos.length / nColunas));

  const posicoes = new Map<string, Ponto>();
  const empilhar = (n: number, passoMaximo: number) => {
    const passo = n > 1 ? Math.min(passoMaximo, alturaUtil / (n - 1)) : 0;
    const inicio = topo + (alturaUtil - passo * (n - 1)) / 2;
    return (i: number) => inicio + i * passo;
  };
  const yAluno = empilhar(linhas, 34 * fator);
  alunos.forEach((id, i) => {
    posicoes.set(id, {
      x: margem + nomes.aluno + 14 * fator + Math.floor(i / linhas) * colunaDeAluno,
      y: yAluno(i % linhas),
    });
  });
  const yDisciplina = empilhar(disciplinas.length, 70 * fator);
  const xDisciplina = largura - margem - larguraDisciplina - 18 * fator;
  disciplinas.forEach((id, i) => posicoes.set(id, { x: xDisciplina, y: yDisciplina(i) }));
  return { posicoes, quebraDisciplinas: quebra, nColunas };
}

const extremos = (valores: number[]) => [Math.min(...valores), Math.max(...valores)] as const;

/** Estica o desenho para a proporção da área, sem deformar demais. */
export function esticar(posicoes: Map<string, Ponto>, proporcaoDaArea: number): Map<string, Ponto> {
  if (posicoes.size < 3) return new Map(posicoes);
  const pontos = [...posicoes.values()];
  const [x1, x2] = extremos(pontos.map((p) => p.x));
  const [y1, y2] = extremos(pontos.map((p) => p.y));
  const proporcao = (x2 - x1) / Math.max(y2 - y1, 1);
  const razao = proporcaoDaArea / Math.max(proporcao, 0.01);
  const sx = Math.min(1.7, Math.max(1, razao));
  const sy = Math.min(1.5, Math.max(1, 1 / razao));
  const cx = (x1 + x2) / 2;
  const cy = (y1 + y2) / 2;
  return new Map(
    [...posicoes].map(([id, p]) => [id, { x: cx + (p.x - cx) * sx, y: cy + (p.y - cy) * sy }]),
  );
}

/** Zoom e deslocamento que põem os pontos dentro das margens, centrados. */
export function enquadramento(
  pontos: Ponto[],
  area: { largura: number; altura: number },
  margens: { lado: number; topo: number; base: number },
  limites: { minimo: number; maximo: number },
): { zoom: number; pan: Ponto } {
  if (pontos.length === 0) return { zoom: 1, pan: { x: 0, y: 0 } };
  const [x1, x2] = extremos(pontos.map((p) => p.x));
  const [y1, y2] = extremos(pontos.map((p) => p.y));
  const livreX = Math.max(1, area.largura - 2 * margens.lado);
  const livreY = Math.max(1, area.altura - margens.topo - margens.base);
  const zoom = Math.max(
    limites.minimo,
    Math.min(limites.maximo, livreX / Math.max(x2 - x1, 1), livreY / Math.max(y2 - y1, 1)),
  );
  return {
    zoom,
    pan: {
      x: area.largura / 2 - zoom * ((x1 + x2) / 2),
      y: margens.topo + livreY / 2 - zoom * ((y1 + y2) / 2),
    },
  };
}
