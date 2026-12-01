/**
 * Esconde, no Cytoscape, os nomes que passariam por cima de outros.
 *
 * Só põe e tira as classes `sem-rotulo` e as de posição (`rotulo-acima`,
 * `rotulo-direita`, `rotulo-esquerda`); o estilo de cada grafo diz o que
 * elas fazem. A escolha é pura (`rotulos.ts`) e não depende
 * dessas classes, então não oscila. Recalcula no máximo uma vez a cada
 * `INTERVALO_MS`, quando o desenho muda.
 */

import { useEffect } from "react";
import type cytoscape from "cytoscape";
import type { Core, NodeSingular, StylesheetJson } from "cytoscape";

import { escolherRotulos, type Caixa, type CandidatoARotulo } from "./rotulos";

const INTERVALO_MS = 120;
/** Fração do nó que um nome não pode cobrir: a beirada tolera um pouco. */
const MIOLO_DO_NO = 0.7;
/** Classe de cada posição, na ordem das caixas; a primeira (embaixo) não leva classe. */
export const CLASSES_DE_POSICAO = ["rotulo-acima", "rotulo-direita", "rotulo-esquerda"] as const;
/** Onde `cascas.ts` deixa as caixas dos nomes de grupo. */
export const CAIXAS_DOS_GRUPOS = "caixasDosGrupos";

let regua: CanvasRenderingContext2D | null = null;

/** Regras de estilo das posições alternativas. `px` converte pixels de tela. */
export function estiloDasPosicoes(px: (n: number) => () => number, fator: number): StylesheetJson {
  const lado = (classe: string, halign: "right" | "left", sinal: number) => ({
    selector: `node.${classe}`,
    style: {
      "text-halign": halign,
      "text-valign": "center",
      "text-margin-x": px(sinal * 4 * fator),
      "text-margin-y": 0,
    } as unknown as cytoscape.Css.Node,
  });
  return [
    {
      selector: "node.rotulo-acima",
      style: { "text-valign": "top", "text-margin-y": px(-4 * fator) } as unknown as cytoscape.Css.Node,
    },
    lado("rotulo-direita", "right", 1),
    lado("rotulo-esquerda", "left", -1),
  ];
}

/** Largura de um texto em negrito na fonte do grafo, em px. */
export function larguraDoTexto(texto: string, tamanho: number): number {
  regua ??= document.createElement("canvas").getContext("2d");
  if (!regua) return texto.length * tamanho * 0.55;
  regua.font = `600 ${tamanho}px "Source Sans 3", system-ui, sans-serif`;
  return regua.measureText(texto).width;
}

function candidato(no: NodeSingular, zoom: number, classePreferida: string): CandidatoARotulo | null {
  if (no.hasClass("oculto") || no.hasClass("apagado")) return null;
  const texto = String(no.style("label") ?? "");
  if (!texto) return null;
  const fonte = no.numericStyle("font-size") * zoom;
  if (fonte < no.numericStyle("min-zoomed-font-size")) return null;

  const centro = no.renderedPosition();
  const meiaAltura = no.renderedHeight() / 2;
  const meiaLargura = no.renderedWidth() / 2;
  const w = larguraDoTexto(texto, fonte) + 4;
  const h = fonte * 1.15;
  const vao = fonte * 0.3;
  const naEsquerda = no.hasClass("col-esq");
  const naDireita = no.hasClass("col-dir");
  const caixas: Caixa[] = naEsquerda
    ? [{ x: centro.x - meiaLargura - vao - w, y: centro.y - h / 2, w, h }]
    : naDireita
      ? [{ x: centro.x + meiaLargura + vao, y: centro.y - h / 2, w, h }]
      : [
          { x: centro.x - w / 2, y: centro.y + meiaAltura + vao, w, h },
          { x: centro.x - w / 2, y: centro.y - meiaAltura - vao - h, w, h },
          { x: centro.x + meiaLargura + vao, y: centro.y - h / 2, w, h },
          { x: centro.x - meiaLargura - vao - w, y: centro.y - h / 2, w, h },
        ];
  return {
    id: no.id(),
    // Os vizinhos mais fortes do nó escolhido vêm antes; depois, os maiores.
    prioridade: (no.hasClass(classePreferida) ? 1000 : 0) + Number(no.data("size") ?? 0),
    // Nas colunas das matrículas todos os nomes aparecem: a letra já se ajusta.
    forcado: naEsquerda || naDireita || no.selected() || no.hasClass("realce"),
    caixas,
  };
}

export function useRotulos(cy: Core | null, classePreferida: string, ativo = true) {
  useEffect(() => {
    if (!cy || !ativo) return;
    let espera = 0;
    const calcular = () => {
      espera = 0;
      if (cy.destroyed()) return;
      const zoom = cy.zoom();
      const candidatos: CandidatoARotulo[] = [];
      // Obstáculos: os nomes dos grupos e o miolo de cada nó, que taparia o nome.
      const obstaculos: Caixa[] = [...((cy.scratch(CAIXAS_DOS_GRUPOS) as Caixa[] | undefined) ?? [])];
      cy.nodes().forEach((no) => {
        const c = candidato(no, zoom, classePreferida);
        if (c) candidatos.push(c);
        if (no.hasClass("oculto") || no.hasClass("apagado")) return;
        const p = no.renderedPosition();
        const lado = no.renderedWidth() * MIOLO_DO_NO;
        obstaculos.push({ x: p.x - lado / 2, y: p.y - lado / 2, w: lado, h: lado });
      });
      const escolha = escolherRotulos(candidatos, obstaculos);
      cy.batch(() => {
        for (const [id, indice] of escolha) {
          const no = cy.getElementById(id);
          // Só mexe no que mudou: classe repetida pediria outro desenho.
          if (no.hasClass("sem-rotulo") !== indice < 0) no.toggleClass("sem-rotulo", indice < 0);
          CLASSES_DE_POSICAO.forEach((classe, i) => {
            if (no.hasClass(classe) !== (indice === i + 1)) no.toggleClass(classe, indice === i + 1);
          });
        }
      });
    };
    const agendar = () => {
      if (!espera) espera = window.setTimeout(calcular, INTERVALO_MS);
    };
    cy.on("render gruposdesenhados", agendar);
    agendar();
    return () => {
      cy.off("render gruposdesenhados", agendar);
      window.clearTimeout(espera);
    };
  }, [cy, classePreferida, ativo]);
}
