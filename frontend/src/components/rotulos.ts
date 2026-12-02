/**
 * Quais nomes escrever no grafo sem um passar por cima do outro.
 *
 * Em pixels de tela. Os nomes entram do mais importante para o menos: cada um
 * fica na primeira posição livre (embaixo do nó, depois em cima) ou some, e
 * volta ao passar o mouse. Com área sobrando, todos cabem.
 *
 * Puro e sem imports de execução: o teste transpila só este arquivo.
 */

export interface Caixa {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface CandidatoARotulo {
  id: string;
  /** Maior escolhe primeiro. */
  prioridade: number;
  /** Aparece mesmo que sobreponha (nó escolhido, sob o mouse). */
  forcado: boolean;
  /** Posições possíveis, em ordem de preferência. */
  caixas: Caixa[];
}

export const sobrepoe = (a: Caixa, b: Caixa): boolean =>
  a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

/** Para cada candidato, o índice da posição escolhida, ou -1 para esconder o nome. */
export function escolherRotulos(candidatos: CandidatoARotulo[], obstaculos: Caixa[] = []): Map<string, number> {
  const ocupadas = [...obstaculos];
  const saida = new Map<string, number>();
  const ordem = [...candidatos].sort(
    (a, b) => Number(b.forcado) - Number(a.forcado) || b.prioridade - a.prioridade || a.id.localeCompare(b.id),
  );
  for (const c of ordem) {
    const indice = c.forcado ? 0 : c.caixas.findIndex((caixa) => !ocupadas.some((o) => sobrepoe(caixa, o)));
    saida.set(c.id, indice);
    if (indice >= 0) ocupadas.push(c.caixas[indice]);
  }
  return saida;
}

/** Um lugar desejado para o nome e o sentido em que ele pode se afastar. */
export interface LugarDeNome {
  caixa: Caixa;
  /** -1 sobe, 1 desce. */
  sentido: -1 | 1;
}

/**
 * Lugar do nome de um grupo: dentro da tela e, se der, sem cobrir outro nome
 * de grupo nem um nó. Tenta os lugares na ordem, afastando-se; se nenhum
 * escapa dos nós, basta não cobrir outro nome.
 */
export function posicionarNomeDeGrupo(
  lugares: [LugarDeNome, ...LugarDeNome[]],
  nomes: Caixa[],
  nos: Caixa[],
  tela: { largura: number; altura: number },
): Caixa {
  const dentro = (c: Caixa): Caixa => ({
    ...c,
    x: Math.max(2, Math.min(c.x, tela.largura - c.w - 2)),
    y: Math.max(2, Math.min(c.y, tela.altura - c.h - 2)),
  });
  for (const evitar of [[...nomes, ...nos], nomes]) {
    for (const { caixa, sentido } of lugares) {
      for (let passo = 0; passo <= 3; passo++) {
        const tentativa = dentro({ ...caixa, y: caixa.y + sentido * passo * (caixa.h / 2 + 2) });
        if (!evitar.some((o) => sobrepoe(tentativa, o))) return tentativa;
      }
    }
  }
  return dentro(lugares[0].caixa);
}

/** Nome longo ("A · B +1") vira duas linhas, cortado num separador. */
export function emLinhas(nome: string, cabe: (texto: string) => boolean): string[] {
  if (cabe(nome)) return [nome];
  const partes = nome.split(" · ");
  if (partes.length < 2) return [nome];
  const meio = Math.ceil(partes.length / 2);
  return [`${partes.slice(0, meio).join(" · ")} ·`, partes.slice(meio).join(" · ")];
}
