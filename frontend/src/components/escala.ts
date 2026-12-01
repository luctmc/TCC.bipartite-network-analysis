/**
 * Quanto ampliar nomes, nós e linhas do grafo.
 *
 * O tamanho acompanha a área disponível: numa tela grande ou num projetor, um
 * nome de 11 px some no meio do desenho. Nunca encolhe abaixo do tamanho de
 * referência: em área pequena o que se faz é mostrar menos nomes
 * (`rotulos.ts`), não diminuir a letra.
 *
 * Puro e sem imports de execução: o teste transpila só este arquivo.
 */

/** Área em que o fator é 1: o grafo num notebook de 1366 × 768 com as colunas abertas. */
export const AREA_DE_REFERENCIA = { largura: 720, altura: 520 };
/** Teto só do tamanho da área, sem as ampliações pedidas. */
export const FATOR_MAXIMO_DA_AREA = 1.5;
export const FATOR_MAXIMO = 1.9;
export const AMPLIACAO_NA_APRESENTACAO = 1.15;
export const AMPLIACAO_DO_TEXTO_MAIOR = 1.3;

/** O que o modo apresentação e a opção "Texto no grafo: maior" pedem a mais. */
export function ampliacaoDoGrafo(textoMaior: boolean, apresentando: boolean): number {
  return (textoMaior ? AMPLIACAO_DO_TEXTO_MAIOR : 1) * (apresentando ? AMPLIACAO_NA_APRESENTACAO : 1);
}

/** Fator final, em passos de 0,05 para o estilo não ser refeito a cada pixel de arraste. */
export function fatorDoGrafo(largura: number, altura: number, ampliacao = 1): number {
  const daArea = Math.min(largura / AREA_DE_REFERENCIA.largura, altura / AREA_DE_REFERENCIA.altura);
  const limitado = Math.min(FATOR_MAXIMO_DA_AREA, Math.max(1, daArea));
  return Math.round(Math.min(FATOR_MAXIMO, limitado * ampliacao) * 20) / 20;
}
