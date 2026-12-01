/**
 * Botão **Exibição** da barra do laboratório e o painel de opções dele.
 *
 * Fica na barra de controle porque ela continua à vista no modo
 * apresentação, em que o cabeçalho some. As escolhas são lembradas no
 * navegador, quando ele deixa.
 */

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";

import { lerExibicao, type Exibicao } from "../lab/exibicao";

const CHAVE = "edugraph-exibicao";

export function useExibicao() {
  const [exibicao, setExibicao] = useState<Exibicao>(() => {
    try {
      return lerExibicao(localStorage.getItem(CHAVE));
    } catch {
      return lerExibicao(null);
    }
  });
  const ajustarExibicao = useCallback((parte: Partial<Exibicao>) => {
    setExibicao((atual) => {
      const nova = { ...atual, ...parte };
      try {
        localStorage.setItem(CHAVE, JSON.stringify(nova));
      } catch {
        /* sem armazenamento: a escolha vale só nesta sessão */
      }
      return nova;
    });
  }, []);
  return { exibicao, ajustarExibicao };
}

export function PainelExibicao(props: { exibicao: Exibicao; onAjustar: (parte: Partial<Exibicao>) => void }) {
  const [aberto, setAberto] = useState(false);
  const raizRef = useRef<HTMLDivElement>(null);
  const botaoRef = useRef<HTMLButtonElement>(null);

  // Clicar fora fecha.
  useEffect(() => {
    if (!aberto) return;
    const fora = (e: PointerEvent) => {
      if (!raizRef.current?.contains(e.target as Node)) setAberto(false);
    };
    document.addEventListener("pointerdown", fora, true);
    return () => document.removeEventListener("pointerdown", fora, true);
  }, [aberto]);

  // Dentro do painel, espaço e setas são das opções, não da animação.
  const teclas = (e: KeyboardEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (e.key !== "Escape") return;
    e.preventDefault();
    setAberto(false);
    botaoRef.current?.focus();
  };

  return (
    <div className="exibicao" ref={raizRef}>
      <button
        ref={botaoRef}
        type="button"
        className="exibicao-botao"
        aria-haspopup="dialog"
        aria-expanded={aberto}
        aria-label="Opções de exibição"
        title="Opções de exibição"
        onClick={() => setAberto((a) => !a)}
        onKeyDown={(e) => {
          if (e.key === "Escape") setAberto(false);
        }}
      >
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
          <circle cx="15" cy="7" r="2" />
          <circle cx="9" cy="17" r="2" />
        </svg>
        <span className="exibicao-rotulo">Exibição</span>
      </button>
      {aberto && (
        <div className="exibicao-painel" role="dialog" aria-label="Opções de exibição" onKeyDown={teclas}>
          <h3>Exibição</h3>
          <label className="opcao">
            <input
              type="checkbox"
              checked={props.exibicao.pausarEntreEtapas}
              onChange={(e) => props.onAjustar({ pausarEntreEtapas: e.target.checked })}
              autoFocus
            />
            Pausar ao fim de cada etapa
          </label>
          <p>A animação para em Matrículas, Projeção e Algoritmo e espera o ▶ (ou a barra de espaço).</p>
          <h4 id="exibicao-texto">Texto no grafo</h4>
          <div className="exibicao-tamanhos" role="radiogroup" aria-labelledby="exibicao-texto">
            {([false, true] as const).map((maior) => (
              <button
                key={String(maior)}
                type="button"
                role="radio"
                aria-checked={props.exibicao.textoMaior === maior}
                className={props.exibicao.textoMaior === maior ? "ativo" : ""}
                onClick={() => props.onAjustar({ textoMaior: maior })}
              >
                {maior ? "Maior" : "Automático"}
              </button>
            ))}
          </div>
          <p className="sem-recuo">O automático acompanha o tamanho da tela. Vale também no explorador.</p>
        </div>
      )}
    </div>
  );
}
