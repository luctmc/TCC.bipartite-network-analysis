/**
 * Borda arrastável entre a figura e uma coluna lateral.
 *
 * Fica na figura, encostada na coluna, como a aba de abrir e fechar
 * (`Alca`). Arrastar muda a largura; clique duplo (ou Enter) volta ao
 * padrão; com o foco nela, ← e → ajustam. O grafo se reenquadra sozinho
 * (`useRedimensionar`).
 */

import { useState, type KeyboardEvent, type PointerEvent } from "react";

import { LARGURA_MINIMA, PASSO_LARGURA, larguraMaxima, limitarLargura } from "./larguras";

type Lado = "esquerda" | "direita";

export function Divisor(props: {
  lado: Lado;
  rotulo: string;
  /** `id` do elemento da coluna, para medir a largura atual. */
  controla: string;
  /** `null` volta à largura padrão. */
  onLargura: (largura: number | null) => void;
}) {
  const [arrastando, setArrastando] = useState(false);
  const [atual, setAtual] = useState<number | null>(null);
  const coluna = () => document.getElementById(props.controla)?.getBoundingClientRect() ?? null;

  const aplicar = (px: number) => {
    const largura = limitarLargura(px, window.innerWidth);
    setAtual(largura);
    props.onLargura(largura);
  };

  const comecar = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setArrastando(true);
    // Sem a transição das colunas, que atrasaria o arraste.
    document.documentElement.classList.add("redimensionando");
  };

  const mover = (e: PointerEvent<HTMLDivElement>) => {
    if (!arrastando) return;
    const caixa = coluna();
    if (!caixa) return;
    aplicar(props.lado === "esquerda" ? e.clientX - caixa.left : caixa.right - e.clientX);
  };

  const terminar = () => {
    setArrastando(false);
    document.documentElement.classList.remove("redimensionando");
  };

  const restaurar = () => {
    setAtual(null);
    props.onLargura(null);
  };

  const teclas = (e: KeyboardEvent<HTMLDivElement>) => {
    const direcao = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (direcao === 0 && e.key !== "Enter") return;
    e.preventDefault();
    // As setas do laboratório (quadro a quadro) não devem reagir aqui.
    e.stopPropagation();
    if (e.key === "Enter") {
      restaurar();
      return;
    }
    const caixa = coluna();
    // Na coluna da direita, a seta para a esquerda é a que alarga.
    const sentido = props.lado === "esquerda" ? direcao : -direcao;
    if (caixa) aplicar(caixa.width + sentido * PASSO_LARGURA);
  };

  return (
    <div
      className={`divisor divisor-${props.lado} ${arrastando ? "arrastando" : ""}`}
      role="separator"
      aria-orientation="vertical"
      aria-label={`Largura da coluna ${props.rotulo}`}
      aria-controls={props.controla}
      aria-valuemin={LARGURA_MINIMA}
      aria-valuemax={larguraMaxima(window.innerWidth)}
      aria-valuenow={atual ?? undefined}
      tabIndex={0}
      title="Arraste para ajustar a largura; clique duplo volta ao padrão"
      onPointerDown={comecar}
      onPointerMove={mover}
      onPointerUp={terminar}
      onPointerCancel={terminar}
      onLostPointerCapture={terminar}
      onDoubleClick={restaurar}
      onKeyDown={teclas}
    />
  );
}
