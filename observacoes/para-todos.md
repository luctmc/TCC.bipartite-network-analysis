# Observações para o grupo

Ver as regras em [`README.md`](README.md). Aqui entra o que envolve mais de
uma frente ou precisa de decisão conjunta.

## Abertas

### T-OBS-01 · `oulad_bbb_2013j` sem comunidades e sem centralidades

- **De:** Frente C · **Data:** 26/09/2026
- **Onde:** `data/processed/oulad_bbb_2013j` (fora do git)
- **O quê:** o dataset da coorte por avaliação (1.706 alunos) foi gerado pela
  Frente A, mas nenhuma frente rodou comunidades nem centralidades nele. No
  front, ele aparece sem cor e sem tamanho. Segundo o README da Frente C, é o
  grafo menor pensado para a comparação Louvain × Girvan-Newman.
- **Como resolver:** a Frente B decide se roda as comunidades
  (`run configs/oulad_cohort_bbb_2013j.toml --only community --root data/processed`)
  e a Frente C roda as centralidades em seguida
  (`--only centrality`). Ou o grupo decide que ele fica de fora.

- **Atualização:** auditoria de 20/10/2026 confirmou que os três TOMLs
  OULAD (`configs/oulad_cohort_bbb_2013j.toml:11`,
  `configs/oulad_module_presentation.toml:14` e
  `configs/oulad_vle_bbb_2013j.toml:18`) já têm
  `stages = ["data", "community", "centrality"]`: a falta registrada é
  só de execução, não de configuração. A execução real não é verificável
  nesta máquina, sem dados brutos OULAD nem `data/processed`.
- **Atualização:** 30/10/2026 pela Frente A, revisão de entrega — rodei
  `run configs/oulad_cohort_bbb_2013j.toml` do zero. `data` levou ~15 s e o
  Louvain em `student_simple`, ~6 s; interrompi no Girvan-Newman. Medido à
  parte: na amostra de 400 alunos (`sample_nodes = 400`), a projeção tem
  25.650 arestas e **uma** intermediação de arestas leva 1,75 s. O
  orçamento de 3.600 s comporta ~2.000 remoções, menos de 8% das arestas:
  a rodada passa de 2 h (duas projeções de aluno) e corre o risco de
  terminar em `skipped` ou `timeout` com poucos cortes. Antes de rodar, a
  Frente B deveria reduzir `sample_nodes` (100 a 150) ou o orçamento. A intermediação exata
  da Frente C nessa coorte é barata: ~2 min por projeção de aluno.
- **Atualização:** 30/10/2026 pela Frente A — `oulad_bbb_2013j` foi completado
  só com Louvain e centralidade (`community louvain` nas quatro projeções
  e `centrality all --k 200`, 85 s no total; `validate` ok, 22 artefatos).
  Falta o Girvan–Newman da coorte, que continua levando > 2 h com a
  configuração atual.

### T-OBS-02 · Pipeline mistura rodadas quando a raiz antiga precede a saída

- **De:** auditoria AUD-01 · **Data:** 20/10/2026
- **Onde:** `src/edugraph/__main__.py:128`,
  `src/edugraph/__main__.py:141`,
  `src/edugraph/community/stage.py:63` e
  `src/edugraph/centrality/stage.py:110`.
- **O quê:** com `--root` diferente de `--out` e o mesmo dataset nas duas
  raízes, A grava uma nova rodada em `--out`, mas B e C resolvem artefatos
  por `[*roots, out]` e leem primeiro a raiz antiga. Na AUD-01b, uma cópia
  temporária do TOML sintético com dataset `tiny_v1`, só Louvain e degree,
  executada por `python -m edugraph run <config-temporária> --root
  <cópia-das-fixtures> --out <saída-temporária>` terminou com exit 0.
  Porém, `python -m edugraph validate --root <saída-temporária>` falhou
  (exit 1): `membership cobre 3 nós, mas a projeção
  'discipline_resource_allocation' tem 7`. A reprodução isolando os
  estágios A e C também mostrou `A output nodes=98; C output scores=6;
  same nodes=False`. O pipeline com leitura e escrita na mesma raiz passou;
  a quebra exige a colisão entre raiz antiga e saída distinta.
- **Como resolver:** o runner deve promover a saída da etapa executada à
  primeira raiz das etapas seguintes, preservando a precedência esperada
  de execuções isoladas; acrescentar teste de colisão de dataset entre
  entrada antiga e saída regenerada. O runner é arquivo compartilhado:
  a alteração exige aprovação dos três. B e C devem revisar em conjunto
  a resolução de raízes; não mudar o contrato congelado para contornar
  o problema.

### T-OBS-04 · Decisões de entrega que precisam dos três

- **De:** Frente A, revisão de entrega · **Data:** 30/10/2026
- **Onde:** [`docs/entrega.md`](../docs/entrega.md)
- **O quê:** a revisão de entrega (clone limpo, instalação, testes,
  pipeline sintético, API e rodada do OULAD) deixou três decisões que
  nenhuma frente toma sozinha: (1) limpar o histórico do git das imagens
  pesadas, o que exige *force push* em `main`; (2) entregar o front-end
  já compilado, porque sem Node o professor vê só um JSON em `/`;
  (3) T-OBS-02 (mistura de rodadas no runner) antes da entrega ou como
  limitação documentada. Os números e os comandos estão no documento.
- **Como resolver:** decidir em conjunto e registrar a decisão aqui.
- **Atualização:** 30/10/2026 pela Frente A — o laboratório ao vivo e o cache
  da API foram implementados (ver a seção 8 de
  [`docs/entrega.md`](../docs/entrega.md) e a ADR-0013). A decisão (2) sobre
  o front compilado ficou mais importante: **sem Node a banca não vê o
  laboratório**, só um JSON em `/`. Também: o `CLAUDE.md` deixou de exigir
  contrato congelado e ownership por frente, a pedido do grupo.
- **Atualização:** 31/10/2026 pela Frente A — o grupo decidiu que as figuras saem do
  repositório (ver `docs/entrega.md`, seção 6): `results/figures/` foi apagada
  da árvore e ignorada. Isso resolve o peso **na árvore** (15 MB) e a ZIP do
  GitHub, mas o **histórico** continua com as versões antigas (14,5 MB de PNG e
  SVG): só a reescrita do histórico, com *force push* em `main`, diminui o
  clone. Essa reescrita **não foi feita**; precisa dos três (decisão 1).
  O sistema também foi verificado sem `data/processed/`: com ou sem ela, a
  API sobe, o laboratório monta a turma de Computação e o explorador lista
  as fixtures (`tests/api/test_raiz_ausente.py`).
- **Atualização:** 04/11/2026 pela Frente A — `scripts/iniciar.py` sobe o projeto
  com um comando e **compila o front quando há Node**, o que atenua a decisão
  (2) mas não a resolve: sem Node, `/` continua mostrando o JSON. Medido num
  clone limpo: 2 min 05 s do clone ao navegador. Ver `docs/entrega.md`,
  seção 9.

### T-OBS-05 · Respostas do orientador na apresentação de novembro

- **De:** Frente A · **Data:** 04/11/2026
- **Onde:** `docs/orientador/estudo-apresentacao-11-2026.md`, seção 6
- **O quê:** levamos três perguntas: (1) entregar o OULAD ou só os
  fictícios — proposta: fictícios + ZIP de 31,5 MB com os resultados,
  instalado por `python scripts/iniciar.py --oulad <zip>`; (2) se uma versão
  online só com os fictícios ajuda (análise da Vercel e da alternativa em
  contêiner em `docs/entrega.md`, seção 9); (3) se o "risco de evasão" cabe
  na regra "sem ML" ou deve ser renomeado.
- **Como resolver:** anotar aqui a resposta de cada uma. A (1) define se a
  release com o ZIP entra na entrega (e depende de A-OBS-11); a (2), se
  alguém prepara a hospedagem; a (3) pode virar ADR (muda a ADR-0013).

### T-OBS-06 · "Ficou num grupo só dele" aparece para grupos de dois alunos

- **De:** preparação da apresentação (contexto) · **Data:** 21/11/2026
- **Onde:** `src/edugraph/lab/signals.py:195` (`alone = group_size <= 2`)
  e `:221` (o texto); teste em `tests/lab/test_signals.py:98`.
- **O quê:** o sinal de vínculo trata grupos de até **dois** alunos como
  "sozinho", mas o motivo escrito diz "ficou num grupo só dele: ninguém
  com o mesmo perfil de matrículas". Em `tiny_v1`, Diego e Elisa (S4 e
  S5) formam um grupo de dois e recebem esse texto:
  `run_lab(source="tiny_v1", students=6)` → `insight.signals.students.S4.why`.
  O texto está errado para o grupo de dois e é justamente o exemplo que
  a apresentação usa.
- **Como resolver:** separar as duas frases (grupo de um: "ficou num grupo
  só dele"; grupo de dois: "ficou num grupo de só dois alunos, quase
  isolado do resto da turma", ou parecido) e ajustar o teste. Não muda o
  cálculo do risco, só o texto. Enquanto não for resolvido, a apresentação
  não mostra esse texto (ver `apresentacao/PLANO-AJUSTE.md`, 4.11).

### T-OBS-07 · Documentos dizem que "sem IA" foi exigência do orientador

- **De:** preparação da apresentação (contexto) · **Data:** 21/11/2026
- **Onde:** `README.md:217`, `CLAUDE.md:65`,
  `docs/adr/ADR-0008-rotulos-fora-do-grafo.md:13`,
  `tests/contract/test_no_ml.py:5`,
  `docs/orientador/estudo-apresentacao-11-2026.md:13`. (A nota do slide
  `objetivos` e o `ROTEIRO.md` gerado já foram corrigidos; ver a
  atualização abaixo.)
- **O quê:** todos dizem que não usar inteligência artificial nem
  aprendizado de máquina foi exigência do orientador. Segundo o grupo, a
  escolha foi do próprio grupo. A nota do slide seria dita em voz alta na
  defesa.
- **Como resolver:** trocar por "escolha do grupo" (ou só dizer que o
  sistema não usa aprendizado de máquina, sem atribuir a decisão). A regra
  em si não muda. A ADR-0008 é registro histórico: corrigir com uma nota
  datada em vez de reescrever. A parte da apresentação entra no ajuste de
  `apresentacao/PLANO-AJUSTE.md`; regenerar o `ROTEIRO.md` depois.
- **Atualização (22/11/2026, Frente C, branch `c/apresentacao-contexto`):**
  a parte da apresentação está resolvida — a nota do slide `objetivos` não
  atribui mais a decisão a ninguém, o slide `solucao` diz "uma escolha do
  grupo" e o `ROTEIRO.md` foi regenerado sem a frase. Continuam abertos
  `README.md`, `CLAUDE.md`, a ADR-0008, `tests/contract/test_no_ml.py` e o
  estudo da apresentação.

### T-OBS-08 · Apresentação HTML fora do formato da defesa e do texto final do TCC

- **De:** preparação da defesa (formato de 12 slides) · **Data:** 30/11/2026
- **Onde:** `apresentacao/index.html`, `apresentacao/README.md:128`,
  `apresentacao/gerar_roteiro.py`, `apresentacao/aplicar_enredo.py:85`
- **O quê:** a faculdade definiu o formato da defesa (07/12/2026, 20 min +
  10 de perguntas, modelo `TCC_SLIDES.pptx`: capa, introdução e conclusão
  com 1 slide cada, ideal de 12 slides). O `ENREDO.md` e o `ROTEIRO.md`
  foram reescritos para esse formato, mas a apresentação HTML ficou como
  estava, por decisão do grupo. Ficaram quatro descompassos:
  (1) `index.html` tem 33 slides principais, com sumário, divisores e
  metodologia, que o modelo não prevê;
  (2) o `ROTEIRO.md` agora é escrito à mão a partir do enredo, mas o
  `README.md` da pasta ainda diz que ele é gerado, e rodar
  `gerar_roteiro.py` o sobrescreve com o roteiro antigo; o enredo novo
  também não usa mais o formato `**Na tela:** \`id\`` do
  `aplicar_enredo.py`;
  (3) números do HTML diferentes do texto final do TCC: o slide `louvain`
  (`index.html:387`) diz "cerca de 1 ms" (o TCC, seção 3.3, diz cerca de
  2 ms); `val-sintetico` e `conclusao` usam NMI 0,82 e "1.453× mais
  lento" de `synthetic_v1`, enquanto o TCC traz a Tabela 4 (mistura de 0
  a 100%); o slide `referencias` tem 12 entradas, e o TCC tem 43;
  (4) `python apresentacao/aplicar_enredo.py --contar` quebra no console
  do Windows (`UnicodeEncodeError: 'charmap' codec can't encode character
  '≈'`), porque imprime "≈" sem reconfigurar a saída.
- **Como resolver:** decidir se a defesa usa o `.pptx` do modelo ou a
  apresentação HTML adaptada. Se for o HTML: reduzir aos 12 slides do
  `ENREDO.md` (o resto vai para o apêndice), corrigir os números de (3) e
  pôr as 43 referências mais o Inep; voltar a gerar o roteiro das notas ou
  atualizar o README. Em qualquer caso, corrigir (4) com
  `sys.stdout.reconfigure(encoding="utf-8")` no início de `main()`.

### T-OBS-09 · `iniciar.py` serve a interface defasada sem avisar

- **De:** Frente C, ajustes de exibição · **Data:** 01/12/2026
- **Onde:** `scripts/iniciar.py:166` (`if STATIC_INDEX.exists()`)
- **O quê:** o script só compila o front quando o build não existe. Depois de
  um `git pull` que muda `frontend/src`, ele diz "interface já compilada" e
  serve a versão antiga. Aconteceu numa máquina com um build de 19/11 e o
  código de 30/11. **Antes da defesa, quem for apresentar precisa recompilar**
  (`cd frontend && npm ci && npm run build`, Node 20 ou mais).
- **Como resolver:** comparar a data (ou um hash) de `frontend/src` com a do
  build e recompilar quando for mais novo; sem Node, avisar que o build está
  defasado.

### T-OBS-10 · Capturas de reserva da apresentação mostram a interface anterior

- **De:** Frente C, ajustes de exibição · **Data:** 01/12/2026
- **Onde:** `apresentacao/img/app/` e a lista em `apresentacao/js/config.js`
- **O quê:** as capturas que aparecem quando o sistema não responde são de
  16/11. A interface mudou: pausa entre etapas, botão *Exibição*, nomes e
  grupos do grafo redesenhados.
- **Como resolver:** depois do merge, regravar com
  `apresentacao/ferramentas/capturar.cjs` (ele precisa passar pelas pausas:
  apertar espaço ao fim de cada etapa, ou desligar a opção antes) e
  conferir a galeria.

## Resolvidas

### T-OBS-03 · Informativo: CI do frontend executa lint e testes

- **De:** correção FIX-C2, Frente C · **Data:** 20/10/2026
- **Onde:** `.github/workflows/ci.yml:96` e `frontend/package.json:14`.
- **O quê:** o job do frontend usa o lockfile como chave de cache e
  instala por `npm ci`; além de tipos e build, passa a executar
  `npm run lint` e `npm test`. A sequência local
  `npm ci && npm run lint && npm test && npm run build` passou, com
  seis testes do cliente. O caráter informativo do job foi preservado.
- **Como resolver:** aviso ao grupo; manter o lockfile e os testes do
  frontend atualizados nas próximas alterações.
- **Resolvida:** 20/10/2026 pela Frente C, branch c/pendencias-frente-c —
  CI atualizada e comandos verificados localmente; item informativo.
