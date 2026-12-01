/**
 * Preferências de exibição: como a tela mostra, não o que ela calcula.
 *
 * Puro e sem imports de execução: o teste transpila só este arquivo.
 */

export interface Exibicao {
  /** A animação do laboratório para ao fim de cada etapa e espera o ▶. */
  pausarEntreEtapas: boolean;
  /** Nomes e nós do grafo maiores que o automático, para projetor ruim. */
  textoMaior: boolean;
}

export const EXIBICAO_PADRAO: Exibicao = {
  pausarEntreEtapas: true,
  textoMaior: false,
};

/** Lê o que foi salvo no navegador; o que faltar ou vier estragado fica no padrão. */
export function lerExibicao(salvo: string | null): Exibicao {
  try {
    const dados = JSON.parse(salvo ?? "{}") as Partial<Record<keyof Exibicao, unknown>> | null;
    return {
      pausarEntreEtapas: dados?.pausarEntreEtapas !== false,
      textoMaior: dados?.textoMaior === true,
    };
  } catch {
    return { ...EXIBICAO_PADRAO };
  }
}
