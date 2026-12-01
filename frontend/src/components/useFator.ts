/** Fator de ampliação do grafo, acompanhando o tamanho da caixa dele. */

import { useEffect, useState, type RefObject } from "react";

import { fatorDoGrafo } from "./escala";

export function useFator(host: RefObject<HTMLElement | null>, ampliacao: number): number {
  const [fator, setFator] = useState(ampliacao);
  useEffect(() => {
    const elemento = host.current;
    if (!elemento) return;
    const medir = () => setFator(fatorDoGrafo(elemento.clientWidth, elemento.clientHeight, ampliacao));
    medir();
    if (typeof ResizeObserver === "undefined") return;
    const observador = new ResizeObserver(medir);
    observador.observe(elemento);
    return () => observador.disconnect();
  }, [host, ampliacao]);
  return fator;
}
