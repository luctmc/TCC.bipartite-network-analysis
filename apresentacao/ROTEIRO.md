# Roteiro da defesa — edugraph

Versão de bolso do [`ENREDO.md`](ENREDO.md) para a defesa de **segunda,
07/12/2026**: 20 min de apresentação + 10 min de perguntas, no modelo da
faculdade (12 slides). Para cada slide: **até quando** ele deve ter
terminado, quem fala, o que precisa estar na tela e as **deixas**, as
frases que puxam o resto da fala. O texto completo está no enredo.

> **Atenção:** desde 30/11/2026 este arquivo é escrito à mão a partir do
> `ENREDO.md`. Não rode `gerar_roteiro.py`: ele regenera o roteiro antigo
> da apresentação HTML (33 slides) e apaga este.

**Ritmo:** os marcos abaixo foram contados a 120 palavras por minuto,
bem devagar, e somam ≈ 21 min. No ritmo normal, cada marco chega
uns segundos antes (o total fica perto de 19 min). Se o relógio estiver
**atrasado** num marco, use os cortes do fim, que tiram ≈ 70 s e levam
de volta aos 20 min; o ponto de controle mais importante é o **13:00**
da demonstração.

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
      capturas reais (tecla D, Enter); diga que são capturas.

---

## Primeira voz · o problema, a ideia e os grupos (≈ 7 min 10 s)

### 1 · Capa — até 0:40

- **Na tela:** título, os três nomes com RA, o orientador.
- **Deixas:** "Somos o Grupo 16…" → título → orientador → (se houver a
  imagem da rede) "cada ponto é um aluno; as cores são grupos que o
  sistema encontrou sozinho".

### 2 · Introdução — até 2:20

- **Na tela:** Inep: 6 em 10 deixaram o curso; 29% até o 2º ano; 65% no
  EaD. Depois, o problema e o objetivo.
- **Deixas (4 cliques):** Inep: "seis em cada dez, em dez anos" ▸ "a saída acontece cedo" ▸
  "no ensino a distância, 65%" ▸ "os dados já existem, mas são lidos como
  lista; e os modelos são caixa-preta" ▸ "o objetivo: só Teoria dos
  Grafos, sem IA; modelar, projetar, agrupar, medir".
- **Ponte:** "vamos começar por um exemplo pequeno".

### 3 · Uma disciplina, uma ligação — até 4:25

- **Na tela:** os seis alunos e as três disciplinas; as ligações
  aparecendo; no fim, os nomes técnicos.
- **Deixas (4 cliques):** universidade inventada ▸ Ana e Carla:
  "dividiu disciplina, ficou ligado" ▸ Bruno e Felipe também ▸ "nem toda
  ligação pesa igual: duas disciplinas pesam mais; turma lotada pesa
  menos" ▸ **nomes:** grafo =
  vértices ligados por arestas, com peso; **bipartido** = dois tipos de
  vértice, e a aresta (a matrícula) sempre liga aluno a disciplina, nunca
  dois alunos; projeção; peso simples; alocação de recursos (Zhou).

### 4 · Os grupos e o lugar de cada aluno — até 5:40

- **Na tela:** o mapa com dois grupos; Carla ponte, Felipe na beirada;
  médias 69 e 66.
- **Deixas (5 cliques):** o mapa da turma ▸ "cada grupo é uma
  comunidade" ▸ "a Carla é da Elétrica, mas estuda com ADS" ▸ "ponte:
  sem ela, Diego e Elisa ficam sozinhos" ▸ "Felipe na beirada" ▸ "notas
  parecidas, lugares muito diferentes".
- **Ponte:** "como o sistema encontra esses grupos e esses lugares?
  Modularidade e centralidade."

### 5 · Modularidade e Louvain — até 7:10

- **Na tela:** a definição de *Q*; o Louvain juntando os seis alunos;
  41 movimentos, *Q* = 0,53, ≈ 2 ms.
- **Deixas (2 cliques):** *Q* = dentro dos grupos menos o acaso; acima de
  0,3 é bom ▸ Louvain junta: Diego → Elisa, Bruno → Ana, Carla, Felipe;
  dois grupos ▸ 41 movimentos, 2 ms; Girvan–Newman, em vez de juntar,
  corta; ~300× mais lento.

---

## Segunda voz · a centralidade e o sistema (≈ 8 min 55 s)

### 6 · Centralidade — até 9:45

- **Entrada:** "Falta o lugar de cada aluno."
- **Na tela:** a tabela grau · intermediação · autovetor; o grafo com a
  Carla (ponte) e o Felipe (periférico); o quadro dos papéis.
- **Deixas (4 cliques):** "quem é importante na rede?" ▸ **grau** mede
  com quantos colegas se liga, de 0 a 1; Carla 1,00, os cinco ▸
  **intermediação** (Freeman) mede o quanto está no meio do caminho entre
  os outros, de 0 a 1; Carla 0,60: seis dos dez pares passam por ela ▸
  **autovetor** (Bonacich) mede a importância pela companhia, sem teto;
  Ana, Bruno e Carla, o bloco denso ▸ **papéis**, duas perguntas: "se
  destaca no grupo?" e "se liga a outros grupos?". Sim e não:
  **referência**; sim e sim: **conector**; não e sim: **ponte** (Carla,
  liga ao Diego e à Elisa); não e não: **periférico** (poucas ligações,
  só no grupo: Felipe).
- **Disciplinas (corte 3):** a mesma conta, com disciplinas no lugar dos
  alunos; duas se ligam por alunos em comum; intermediação alta = liga
  partes do curso que ficariam pouco ligadas = o gargalo do currículo.

### 7 · O edugraph ao vivo — até 16:05

**Parte 1 · como funciona (≈ 2 min 55 s)**

| Quando | Faça | Diga (deixa) |
|---|---|---|
| no slide | — | Python com NetworkX, FastAPI, React. Três módulos que não importam um ao outro; testes garantem a regra e a ausência de aprendizado de máquina. |
| abrir | Alt+Tab; no tour, **Pular tour** | turma inventada de Computação, três áreas; área e desfecho fora do grafo |
| Matrículas | ▶ com Louvain e pause | o grafo bipartido do exemplo, com a turma inteira: alunos à esquerda, disciplinas à direita, cada linha uma matrícula; nota ≥ 50 vira aresta; por isso 43 dos 45 alunos; 8 disciplinas, 93 arestas |
| Projeção | clique na etapa | implementada pelo grupo, sem a função pronta; 337 ligações; as grossas ficam dentro das áreas |
| Algoritmo | deixe tocar | a python-louvain só devolve o resultado pronto, sem o meio do caminho; escrevemos o mesmo algoritmo de Blondel registrando cada troca; Q subindo |
| Resultado | role até **Conferência** | "uma versão nossa poderia errar": só mostra o caminho, os números vêm da biblioteca, conferida a cada execução; os mesmos grupos, Q 0,53 |

> **Ponto de controle:** ao voltar ao topo do painel, olhe o relógio. Se
> passou de **13:00**, pule a Olívia.

**Parte 2 · o que o sistema mostra (≈ 3 min 20 s)**

| Quando | Faça | O que aparece | Diga (deixa) |
|---|---|---|---|
| Os grupos | volte ao topo; em "Os grupos", **passe o mouse devagar** sobre cada um | o resto da turma se apaga; o grupo fica sozinho, com cor e forma | nome por contagem, sem modelo de linguagem: 87% Algoritmos, 73% Estruturas de Dados |
| Grupo de Dados *(corte 2)* | pare em "Banco de Dados · Modelagem de Dados" | a descrição e os sinais do grupo | 5 dos 12 alunos com sinais de afastamento: por onde começar |
| Alice T. | em "Possíveis talentos", **clique na Alice** | ela cresce, as ligações dela se destacam, o resto se apaga, a câmera aproxima; o painel abre a ficha | linha grossa = mais disciplinas em comum; 14 dos 18 colegas no próprio grupo; referência, média 82 contra 70, destaque em Estruturas de Dados: "a monitora natural" |
| Olívia N. *(corte 1)* | filtro **Em atenção** (os quatro acendem); clique na Olívia | as ligações atravessam para outro grupo | ponte, a que mais espalha ligações; mais da metade dos 23 colegas fora do grupo; mesmo assim em atenção: nota 58, pouco ligada ao grupo |
| Hugo G. | filtro **Risco de evasão** (os oito acendem); clique no Hugo | poucas ligações, todas finas, todas no próprio grupo | uma disciplina só; "a mesma nota da Olívia, 58, e um lugar completamente diferente"; risco = três sinais em desvios-padrão (o quanto o aluno se afasta da média da turma), pesos fixados antes |
| limpar | desmarque o filtro; clique no fundo do grafo | o grafo volta ao normal | — |
| Revelar | marque **Revelar** | as áreas que o gerador criou | 100% dos alunos na área certa |
| sair | Alt+Tab para os slides | — | — |

**Se sobrar tempo** (fora da conta, ≈ 40 s cada):

- "Papel de cada nó" → **Ponte** e "Como ver" → **Intermediação**: as
  seis pontes acendem e crescem; "é a intermediação do slide anterior,
  numa turma de 43 alunos".
- Girvan–Newman ao vivo: aresta vermelha = próximo corte; pico da curva;
  3 grupos, Q 0,49, ~300× mais lento.

---

## Terceira voz · os resultados e o fecho (≈ 5 min 5 s)

### 8 · Turma fictícia — até 17:40

- **Na tela:** Tabela 4 do TCC; ao lado, *Q* 0,467 contra 0,208 ± 0,017.
- **Deixas (3 cliques):** resposta conhecida, mede o acerto ▸ mistura
  entre áreas; pureza = fração no grupo da própria área; NMI =
  concordância de 0 a 1; até 20%, o Louvain reproduz as áreas; pureza
  86–100%, milissegundos ▸ o Girvan–Newman se perde: 7 grupos com 50%, 28 com
  100%; corta sem olhar o peso ▸ contra o acaso: 0,47 contra 0,21, quinze
  desvios; "na base real ele vai dizer o contrário".

### 9 · Open University — até 18:35

- **Na tela:** matrícula 0,773 contra 0,781; ambiente virtual 5 a 9× o
  acaso.
- **Deixas (2 cliques):** pública, anônima, 28 mil alunos ▸ matrícula:
  0,77 parece ótimo, mas o acaso dá 0,78; 92% num módulo só (módulo = a
  disciplina deles); o sistema disse que não há grupo ▸ ambiente virtual:
  5 a 9× o acaso.
- **Fora da fala:** o achado da ponderação (simples some, alocação de
  recursos mantém) fica para as perguntas.

### 10 · O desfecho que o grafo nunca viu — até 19:40

- **Na tela:** faixas de autovetor (89,3% · 52,6% · 18,4% · 10,5%; turma
  42,7%); pouco engajados 69%; "não é previsão".
- **Deixas (3 cliques):** "só agora entra o desfecho" ▸ 89% contra 10%
  ▸ pouco engajados 69%; 197 de risco alto, 94% ▸ **não é previsão**:
  quem desiste para de acessar; aponta onde olhar.

### 11 · Conclusão — até 20:45

- **Na tela:** objetivo atendido; quatro achados; limitações e próximos
  passos.
- **Deixas (2 cliques):** "o objetivo foi atendido" ▸ os quatro temas
  viraram código; soube dizer quando não havia grupo ▸ limites: não é
  previsão, redes pequenas, Girvan–Newman não escala; próximos: dados
  brasileiros e as primeiras semanas.

### 12 · Referências e encerramento — até 21:10

- **Na tela:** as 43 referências do TCC e o Inep; depois, o slide de
  perguntas.
- **Deixas:** "todas as referências do trabalho, mais o Inep" →
  "Agradecemos a atenção de todos e ao nosso orientador. Ficamos à
  disposição."

---

## Se passar de 20 minutos no ensaio

Corte nesta ordem:

1. A Olívia na demonstração (≈ 35 s). No Hugo, diga só "tem nota 58".
2. A parada no grupo de Dados na demonstração (≈ 15 s).
3. No slide 6, o conector e o parágrafo das disciplinas (≈ 20 s).

Os três juntos tiram ≈ 70 s: o plano volta de ≈ 21 min 10 s para 20 min
no ritmo calmo.

---

## Perguntas da banca (10 min)

- Responda curto e devolva: "isso responde?". As respostas prontas estão
  em "Se perguntarem", no fim do [`ENREDO.md`](ENREDO.md).
- **Quem responde:** quem apresentou a parte da pergunta. Problema,
  exemplo, modularidade e Louvain → primeira voz; centralidade, sistema e
  código → segunda voz; números e limitações → terceira voz.
- **Apoio na tela:** a apresentação HTML tem o apêndice técnico (tecla A):
  escore *z*, Girvan–Newman passo a passo, arquitetura, testes,
  limitações e fórmulas. **D** volta à demonstração.
- As perguntas mais prováveis:
  - se é previsão (não);
  - se o risco é aprendizado de máquina (não: escore *z* com pesos fixos);
  - de onde vem o 94% (estudo do grupo, fora do texto do TCC);
  - por que o Girvan–Newman se perde (corta sem olhar o peso);
  - **por que escrever o próprio Louvain** (a biblioteca não mostra o
    caminho; a nossa só anima e é conferida com ela a cada execução; os
    números vêm da biblioteca);
  - **se os sinais usam a nota** (sim, a nota de cada matrícula, que é o
    peso da aresta; o que nunca entra é o desfecho);
  - se o jeito de pesar muda o resultado (no ambiente virtual do OULAD,
    sim: o peso simples cai abaixo do acaso; a alocação de recursos se
    mantém).
