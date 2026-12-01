# Roteiro da defesa — edugraph

Versão de bolso do [`ENREDO.md`](ENREDO.md) para a defesa de **segunda,
07/12/2026**: 20 min de apresentação + 10 min de perguntas, no modelo da
faculdade (12 slides). Para cada slide: **até quando** ele deve ter
terminado, quem fala, o que precisa estar na tela e as **deixas**, as
frases que puxam o resto da fala. O texto completo está no enredo.

> **Atenção:** desde 30/11/2026 este arquivo é escrito à mão a partir do
> `ENREDO.md`. Não rode `gerar_roteiro.py`: ele regenera o roteiro antigo
> da apresentação HTML (33 slides) e apaga este.
>
> **Desde 01/12/2026, tudo o que se fala está no texto final do TCC**
> (`TCC_Grupo_16.docx`). Cada slide indica a seção de onde vem. Não use
> números que não estejam aqui: o Inep, o exemplo dos seis alunos, as
> turmas FFF e DDD, o 94% e as faixas do meio saíram da apresentação.

**Ritmo:** os marcos abaixo foram contados a 120 palavras por minuto,
bem devagar, e somam ≈ 19 min 55 s; no ritmo normal, ≈ 18 min. Se o
relógio estiver **atrasado** num marco, use os cortes do fim; o ponto de
controle mais importante é o **11:45** da demonstração.

---

## Antes de a banca entrar

- [ ] Sistema no ar: `python apresentacao/servir.py` (ou
      `python -m edugraph api serve --root data/processed --root data/fixtures`).
- [ ] Abra `http://127.0.0.1:8000/?tour` e aperte ▶ uma vez: a primeira
      rodada carrega as bibliotecas; depois é instantânea. Volte à turma
      padrão: 45 alunos, 20% de mistura (**não** sorteie outra: os números
      e os nomes da fala são dela).
- [ ] Ensaie os cliques do painel de resultado: os grupos, a Alice T. em
      "Possíveis talentos", os filtros "Em atenção" (Olívia N.) e "Risco
      de evasão" (Hugo G.), e o clique no fundo do grafo para limpar.
- [ ] Slides no projetor, na capa. O navegador com o sistema aberto numa
      segunda janela, pronto para alternar (Alt+Tab).
- [ ] Compile o front com `python scripts/iniciar.py` (Node 20 ou mais)
      depois de atualizar o repositório: a frase corrigida do painel de
      sinais (C-OBS-17) só aparece no front compilado de novo.
- [ ] Cronômetro à vista de quem fala.
- [ ] Reserva: se o sistema não responder, a apresentação HTML tem
      capturas reais (tecla D, Enter); diga que são capturas. Use o HTML
      **só** para isso: os slides dele ainda têm conteúdo que não está no
      TCC.

---

## Primeira voz · o problema, a ideia e as comunidades (≈ 7 min 10 s)

### 1 · Capa — até 0:40

- **Na tela:** título, os três nomes com RA, o orientador.
- **Deixas:** "Somos o Grupo 16…" → título → orientador → (se houver a
  imagem da rede) "cada ponto é um aluno; cada cor, um grupo que o
  sistema encontrou sozinho".

### 2 · Introdução — até 2:00

- **Na tela:** o problema, a ideia, o objetivo com os quatro passos e as
  duas aplicações. *TCC, seção 1.*
- **Deixas (4 cliques):** dados parados ou só estatística descritiva ▸
  IA como caixa-preta (Romero; Ventura) ▸ "esses dados são relações";
  Barabási: "por trás de todo sistema complexo existe uma rede" ▸
  objetivo: só Teoria dos Grafos, sem IA; modelar, projetar, comunidades,
  centralidade ▸ gestão pedagógica e pesquisa; "um exemplo bem pequeno".

### 3 · Grafo bipartido e projeção — até 4:10

- **Na tela:** Figuras 1 e 2 do TCC: alunos A a E; r1 fórum (todos), r2
  vídeo (A e B), r3 quiz (B, C, D), r4 texto (C, D, E); projeção simples
  e por alocação de recursos. *TCC, seções 2.1 e 2.2.*
- **Deixas (4 cliques):** cinco alunos, quatro materiais ▸ uma linha por
  acesso; fórum = todos; vídeo = só A e B ▸ **grafo** = vértices e
  arestas; **bipartido** = dois tipos, a aresta nunca liga dois alunos ▸
  **projeção**; peso simples: C–D = 3; "o fórum liga todo mundo" ▸
  **alocação de recursos**: fórum 0,2, vídeo 0,5; A–B = 0,70; índice de
  Zhou, Lü e Zhang (2009).

### 4 · Comunidades e modularidade — até 5:40

- **Na tela:** comunidade; *Q* (Newman; Girvan, 2004), 0,3 a 0,7; clube
  de caratê de Zachary: 34 membros, 78 amizades, *Q* = 0,415; acaso
  0,348 (até 0,394); com graus mantidos, 0,294 (σ = 0,017); *z* ≈ 7,2.
  *TCC, seção 2.3.*
- **Deixas (4 cliques):** "existem grupos?" ▸ *Q* = dentro dos grupos
  contra o acaso; 0,3 a 0,7 ▸ a armadilha: o clube, 0,415 ▸ redes
  sorteadas: 0,348, até 0,394, "bem perto" ▸ "um Q sozinho não prova
  nada"; graus mantidos: 0,294; uns sete desvios acima.

### 5 · Louvain e Girvan–Newman — até 7:10

- **Na tela:** Tabela 2 do TCC (no clube, Girvan–Newman 0,401 com 5
  grupos; Louvain 0,415 com 4); Figura 3 ou 4; Girvan–Newman ≈ 300 vezes
  mais lento na turma da demonstração. *TCC, seções 2.3 e 3.3.*
- **Deixas (4 cliques):** maior *Q* é NP-completo; duas heurísticas
  opostas ▸ **Girvan–Newman corta**: a ligação com mais caminhos,
  recalcula, repete ▸ **Louvain junta**: cada vértice vai para onde o *Q*
  mais sobe; depois os grupos viram vértices ▸ o clube se dividiu de
  verdade; o Louvain acerta, só 1 dos 34 do outro lado ▸ custo: o
  Girvan–Newman recalcula tudo, ~300× mais lento.

---

## Segunda voz · a centralidade e o sistema (≈ 7 min 25 s)

### 6 · Centralidade — até 8:30

- **Entrada:** "Agora, o lugar de cada vértice."
- **Na tela:** as três métricas (Freeman, 1977; Bonacich, 1987); Figura 5
  e Tabela 3 do TCC (famílias florentinas); os quatro papéis. *TCC,
  seções 2.4 e 3.5.*
- **Deixas (5 cliques):** "quem é importante?" ▸ grau = número de
  ligações ▸ intermediação = no caminho entre os outros, a ponte ▸
  autovetor = ligado a quem é importante ▸ Florença: Médici em 1º nas
  três; Guadagni e Albizzi = passagem; Strozzi e Ridolfi = autovetor ▸
  papéis: referência, conector, ponte, periférico; nas disciplinas, os
  gargalos.

### 7 · O edugraph ao vivo — até 14:35

**Parte 1 · como funciona (≈ 3 min 15 s)** *TCC, seções 3 a 3.3.*

| Quando | Faça | Diga (deixa) |
|---|---|---|
| no slide | — | Python com NetworkX, FastAPI, React. Três módulos que não usam o código um do outro; testes garantem a regra e a ausência de aprendizado de máquina. |
| abrir | Alt+Tab; no tour, **Pular tour** | turma inventada de Computação, três áreas; área e desfecho fora do grafo |
| Matrículas | ▶ com Louvain e pause | grafo bipartido como o do exemplo, agora com disciplinas: alunos à esquerda, disciplinas à direita; nota ≥ 50 vira aresta; por isso 43 dos 45 alunos; 8 disciplinas, 93 arestas |
| Projeção | clique na etapa | implementada pelo grupo, sem a função pronta; 337 ligações; as grossas ficam dentro das áreas |
| Algoritmo | deixe tocar | a python-louvain só devolve o resultado pronto; escrevemos o mesmo algoritmo de Blondel registrando cada troca; Q subindo |
| Resultado | role até **Conferência** | "uma versão nossa poderia errar": só mostra o caminho, os números vêm da biblioteca, conferida a cada execução; mesmos grupos, Q 0,53 |

> **Ponto de controle:** ao voltar ao topo do painel, olhe o relógio. Se
> passou de **11:45**, pule a Olívia.

**Parte 2 · o que o sistema mostra (≈ 2 min 50 s)** *TCC, seção 3.5.*

| Quando | Faça | O que aparece | Diga (deixa) |
|---|---|---|---|
| Os grupos | volte ao topo; em "Os grupos", **passe o mouse devagar** sobre cada um | o resto da turma se apaga; o grupo fica sozinho, com cor e forma | nome por contagem, sem modelo de linguagem: 87% Algoritmos, 73% Estruturas de Dados |
| Alice T. | em "Possíveis talentos", **clique na Alice** | ela cresce, as ligações dela se destacam, o resto se apaga, a câmera aproxima; o painel abre a ficha | linha grossa = mais disciplinas em comum; 14 dos 18 colegas no próprio grupo; referência, média 82 contra 70, destaque em Estruturas de Dados: "a monitora natural" |
| Olívia N. *(corte 1)* | filtro **Em atenção** (os quatro acendem); clique na Olívia | as ligações atravessam para outro grupo | ponte, a que mais espalha ligações; mais da metade dos 23 colegas fora do grupo; mesmo assim em atenção: nota 58, pouco ligada ao grupo |
| Hugo G. | filtro **Risco de evasão** (os oito acendem); clique no Hugo | poucas ligações, todas finas, todas no próprio grupo | uma disciplina só; "a mesma nota da Olívia, 58, e um lugar completamente diferente"; risco = três sinais em desvios-padrão (o quanto o aluno se afasta da média da turma), pesos fixados antes |
| limpar | desmarque o filtro; clique no fundo do grafo | o grafo volta ao normal | — |
| Revelar | marque **Revelar** | as áreas que o gerador criou | 100% dos alunos na área certa |
| sair | Alt+Tab para os slides | — | — |

**Se sobrar tempo** (fora da conta, nesta ordem):

- Pare no grupo "Banco de Dados · Modelagem de Dados" (≈ 15 s): 5 dos 12
  alunos com sinal de afastamento; "se eu fosse da coordenação, começaria
  por aqui".
- "Papel de cada nó" → **Ponte** e "Como ver" → **Intermediação**
  (≈ 40 s): as seis pontes acendem e crescem; "é a intermediação do
  slide anterior, numa turma de 43 alunos".
- Girvan–Newman ao vivo (≈ 40 s): aresta vermelha = próximo corte; pico
  da curva; 3 grupos, Q 0,49, ~300× mais lento.

---

## Terceira voz · os resultados e o fecho (≈ 5 min 20 s)

### 8 · Turma fictícia — até 16:05

- **Na tela:** Tabela 4 do TCC; ao lado, *Q* 0,467 contra 0,208 ± 0,017
  (`synthetic_v1`, 98 alunos). *TCC, seções 3.1 e 3.6.*
- **Deixas (3 cliques):** resposta conhecida, mede o acerto ▸ mistura
  entre áreas; pureza = fração no grupo da própria área; NMI =
  concordância de 0 a 1; até 20%, o Louvain acerta em cheio; pureza
  86–100%, milissegundos ▸ o Girvan–Newman se perde: 7 grupos com 50%,
  28 com 100%; corta sem olhar o peso ▸ o teste do clube de caratê: 0,47
  contra 0,21, quinze desvios.

### 9 · OULAD — até 17:15

- **Na tela:** OULAD, mais de 28 mil alunos; matrícula: 91,8% num módulo
  só, *Q* no nível do acaso; ambiente virtual, BBB 2013J (1.870 alunos,
  320 recursos): 4 grupos, *Q* 0,08 contra 0,016 ± 0,0003, ≈ 5 vezes, mais
  de 200 desvios. *TCC, seção 3.6.*
- **Deixas (2 cliques):** OULAD, público, mais de 28 mil alunos ▸
  matrícula: quase 92% num módulo só (módulo = disciplina); *Q* no nível
  do acaso; "o sistema disse isso, em vez de inventar grupo" ▸ ambiente
  virtual, turma BBB: 4 grupos, *Q* 0,08, baixo porque quase todo par se
  liga; mas ≈ 5 vezes o acaso, mais de 200 desvios.

### 10 · O desfecho e as disciplinas — até 18:30

- **Na tela:** faixas de autovetor: 89% (mais baixa) e 10% (mais alta),
  média 43%; pouco engajados: 941 alunos, 69%; "não é previsão";
  disciplinas: 38,8% contra 37,6%. *TCC, seções 3.4 e 3.6.*
- **Deixas (3 cliques):** "só agora entra o desfecho" ▸ 89% contra 10%,
  média 43%; pouco engajados, 941 alunos, 69% ▸ **não é previsão**: quem
  desiste para de acessar; mede o engajamento acumulado ▸ disciplinas de
  maior intermediação: 38,8% contra 37,6%; passagem ≠ disciplina que
  reprova mais.

### 11 · Conclusão — até 19:35

- **Na tela:** objetivo atendido; achados; as quatro limitações e os
  quatro próximos passos. *TCC, seção 4.*
- **Deixas (2 cliques):** "o objetivo foi atendido" ▸ conferido com o
  NetworkX; Louvain até 20% de mistura; 89% × 10%; gargalo ≠ disciplina
  difícil; tudo explicado ▸ limites: redes pequenas, Girvan–Newman não
  escala, risco conferido em turma sorteada, engajamento acumulado;
  próximos: instituição brasileira, primeiras semanas, peso no
  Girvan–Newman, frequência e entregas.

### 12 · Referências e encerramento — até 19:55

- **Na tela:** as 43 referências do TCC; depois, o slide de perguntas.
- **Deixas:** "as 43 referências do trabalho" → "Agradecemos a atenção de
  todos, e em especial ao nosso orientador. Ficamos à disposição."

---

## Se passar de 20 minutos no ensaio

Corte nesta ordem:

1. A Olívia na demonstração (≈ 35 s). No Hugo, diga só "tem nota 58".
2. No slide 2, a frase de Barabási (≈ 8 s).
3. No slide 9, a explicação de por que o *Q* é baixo (≈ 8 s).

---

## Perguntas da banca (10 min)

- Responda curto e devolva: "isso responde?". As respostas prontas estão
  em "Se perguntarem" e em "Mais perguntas possíveis da banca", no fim do
  [`ENREDO.md`](ENREDO.md), cada uma com a seção do TCC que a apoia.
- **Quem responde:** quem apresentou a parte da pergunta. Problema,
  grafo, projeção, comunidades e Louvain → primeira voz; centralidade,
  sistema e código → segunda voz; números e limitações → terceira voz.
- **Apoio:** o próprio TCC e o sistema ao vivo (tecla D volta à
  demonstração). Evite o apêndice da apresentação HTML: ele ainda tem
  números que não estão no texto.
- As perguntas mais prováveis:
  - se é previsão (não: indicadores descritivos);
  - se o risco é aprendizado de máquina (não: desvios-padrão com pesos
    fixados antes);
  - por que o Girvan–Newman se perde (corta sem olhar o peso);
  - **por que escrever o próprio Louvain** (a biblioteca não mostra o
    caminho; a nossa só anima e é conferida com ela a cada execução; as
    análises usam a biblioteca);
  - por que o *Q* de 0,08 vale (comparado com o acaso na mesma rede, ≈ 5
    vezes, mais de 200 desvios);
  - **se os sinais usam a nota** (sim, a nota de cada matrícula; o que
    nunca entra é o desfecho).
