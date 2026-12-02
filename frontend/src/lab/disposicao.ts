/**
 * Onde cada nó fica na tela do laboratório, conforme o tamanho dela.
 *
 * **Matrículas:** uma coluna de alunos à esquerda e uma de disciplinas à
 * direita, reduzidas ou ampliadas para caber na tela. Em tela estreita as duas
 * se aproximam, para a lista continuar usando a altura. Ela nunca se divide: as
 * ligações passariam por cima dos nós da primeira coluna. Todos os nomes
 * aparecem, e a letra diminui quando as linhas ficam próximas.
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
/** Menor letra dos nomes dos alunos, quando a coluna fica apertada. */
export const FONTE_MINIMA_DA_COLUNA = 9;
/** Distância entre as duas colunas, em unidades do grafo; menor em tela estreita. */
const VAO_ENTRE_COLUNAS = 600;
const VAO_MINIMO = 240;
const ZOOM_MAXIMO = 2.4;
/** Abaixo desta largura os nomes das disciplinas quebram em duas linhas. */
const LARGURA_ESTREITA = 620;

export interface Colunas {
  posicoes: Map<string, Ponto>;
  zoom: number;
  pan: Ponto;
  /** Tamanho do nome na tela, em px. */
  fonte: number;
  /** Largura máxima do nome da disciplina, em px; `null` quando cabe numa linha. */
  quebraDisciplinas: number | null;
}

const limitar = (valor: number, minimo: number, maximo: number) => Math.min(maximo, Math.max(minimo, valor));

export function disporMatriculas(
  area: Area,
  alunos: string[],
  disciplinas: string[],
  /** Largura do maior nome de aluno e de disciplina, em px. */
  nomes: { aluno: number; disciplina: number },
): Colunas {
  const { largura, altura, fator } = area;
  const alturaDoDesenho = Math.max(360, alunos.length * 15);
  const passoDosAlunos = alunos.length > 1 ? alturaDoDesenho / (alunos.length - 1) : 0;

  const posicoes = new Map<string, Ponto>();
  alunos.forEach((id, i) => {
    posicoes.set(id, { x: 0, y: alunos.length > 1 ? i * passoDosAlunos : alturaDoDesenho / 2 });
  });
  const passo = Math.min(70, alturaDoDesenho / Math.max(disciplinas.length, 1));
  const quebra = largura < LARGURA_ESTREITA && nomes.disciplina > 96 * fator ? 96 * fator : null;
  // Dos lados ficam os nomes; embaixo, o zoom e o aviso de etapa concluída.
  const folga = Math.min(150, largura * 0.2);
  const margens = {
    esquerda: Math.max(folga, nomes.aluno + 24),
    direita: Math.max(folga, (quebra ?? nomes.disciplina) + 24),
    topo: Math.max(32, altura * 0.05),
    base: Math.max(68 + 10 * fator, altura * 0.08),
  };
  const livreX = Math.max(1, largura - margens.esquerda - margens.direita);
  const livreY = Math.max(1, altura - margens.topo - margens.base);
  const zoomPelaAltura = Math.min(livreY / alturaDoDesenho, ZOOM_MAXIMO);
  const vao = limitar(livreX / zoomPelaAltura, VAO_MINIMO, VAO_ENTRE_COLUNAS);
  const zoom = limitar(Math.min(livreX / vao, zoomPelaAltura), 0.1, ZOOM_MAXIMO);
  disciplinas.forEach((id, i) => {
    posicoes.set(id, { x: vao, y: alturaDoDesenho / 2 + (i - (disciplinas.length - 1) / 2) * passo });
  });
  const pan = {
    // No centro da tela, sem deixar os nomes saírem dos lados.
    x: Math.max(
      margens.esquerda,
      Math.min((largura - zoom * vao) / 2, largura - margens.direita - zoom * vao),
    ),
    y: margens.topo + (livreY - zoom * alturaDoDesenho) / 2,
  };
  const fonte = limitar(
    zoom * passoDosAlunos * 1.1 || Infinity,
    FONTE_MINIMA_DA_COLUNA,
    FONTE_DO_LABORATORIO * fator,
  );
  return { posicoes, zoom, pan, fonte, quebraDisciplinas: quebra };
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

/** Fração da área deixada livre em cada borda da projeção. */
const FOLGA_DA_PROJECAO = 0.1;

/**
 * Margens da projeção: guardam lugar para os nomes (dos grupos em cima, dos nós
 * em volta) e para o aviso de etapa concluída, e crescem com a tela para o
 * grafo não encostar nas bordas em tela cheia.
 */
export function margensDaProjecao({ largura, altura, fator }: Area): { lado: number; topo: number; base: number } {
  return {
    lado: Math.max(48 * fator, largura * FOLGA_DA_PROJECAO),
    topo: Math.max(52 * fator, altura * FOLGA_DA_PROJECAO),
    base: Math.max(68 + 14 * fator, altura * FOLGA_DA_PROJECAO),
  };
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
