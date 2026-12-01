/**
 * Limites da largura das colunas laterais.
 *
 * Puro e sem imports de execução: o teste transpila só este arquivo.
 */

/** Abaixo disto os controles da coluna deixam de caber. */
export const LARGURA_MINIMA = 220;
/** Fatia máxima da janela para cada coluna: sobra ao menos 28% para o grafo. */
export const FRACAO_MAXIMA = 0.36;
/** Passo das setas do teclado, em px. */
export const PASSO_LARGURA = 16;

/** A maior largura que uma coluna pode ter numa janela deste tamanho. */
export const larguraMaxima = (janela: number): number =>
  Math.max(LARGURA_MINIMA, Math.round(janela * FRACAO_MAXIMA));

/** Traz a largura pedida para dentro dos limites da janela. */
export function limitarLargura(px: number, janela: number): number {
  return Math.round(Math.min(larguraMaxima(janela), Math.max(LARGURA_MINIMA, px)));
}
