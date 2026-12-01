# Enredo da apresentação

> **O que é:** o texto que vamos **falar no dia**, slide a slide. Não é
> para decorar palavra por palavra: é o jeito natural de contar cada
> parte, para ensaiar até sair com as próprias palavras. O
> [`ROTEIRO.md`](ROTEIRO.md) é a versão de bolso: tempos, deixas e o que
> precisa estar na tela.
>
> **A defesa (segunda-feira, 07/12/2026):** 20 minutos de apresentação e
> 10 de perguntas da banca, no modelo da faculdade (`TCC_SLIDES.pptx`):
> capa (1 slide), introdução (1), fundamentação (livre), resultados
> (livre, pode mostrar o projeto), conclusão (1) e referências com
> **todas** as referências do TCC. O ideal são 12 slides. O enredo segue
> esse modelo e a ordem do texto do TCC:
>
> | Modelo | Slide | Assunto |
> |---|---|---|
> | Capa | 1 | título, grupo, orientador |
> | Introdução | 2 | a evasão, o problema e o objetivo |
> | Fundamentação | 3 | uma disciplina, uma ligação (grafo bipartido e projeção) |
> | | 4 | os grupos e o lugar de cada aluno (comunidades) |
> | | 5 | modularidade e Louvain |
> | | 6 | centralidade |
> | Resultados | 7 | o edugraph ao vivo, com as partes técnicas |
> | | 8 | turma fictícia: Louvain × Girvan–Newman e o teste contra o acaso |
> | | 9 | a base real: Open University |
> | | 10 | o desfecho que o grafo nunca viu |
> | Conclusão | 11 | objetivo atendido, limitações e próximos passos |
> | Referências | 12 | as 43 do TCC, mais o Inep |
> | Encerramento | — | perguntas (o "?" e o fecho do modelo) |
>
> **A ideia continua a mesma: o contexto vem primeiro.** A fundamentação
> abre com o exemplo dos seis alunos, sem termo técnico, e cada slide
> termina dando o nome técnico do que se viu. Nos resultados, a
> demonstração ao vivo é onde entram as partes técnicas do sistema.
>
> **Tempo:** a fala soma ≈ 2.050 palavras. Contada a **120 palavras por
> minuto**, um ritmo bem calmo, dá ≈ 17 min; com os cliques e as esperas
> da demonstração, **≈ 20 min**. No ritmo normal de fala, 130 a 140
> palavras por minuto, fica perto de **18 min**. Para não depender disso,
> o roteiro tem um ponto de controle na demonstração: se o relógio passar
> de 11:45 ao chegar no painel de resultado, pule a Olívia (≈ 35 s). A
> conta por slide está no fim.
>
> **Como ler:**
> - **Na tela** diz o que o slide precisa mostrar para a fala fazer
>   sentido. As figuras do exemplo dos seis alunos, do Inep e dos
>   resultados já existem na apresentação HTML (`index.html`) e podem ser
>   capturadas de lá.
> - **▸** marca um clique (o próximo item ou animação). Num slide sem
>   animação, é só uma pausa curta.
> - *Itálico entre colchetes* é ação ou lembrete, não se fala.
>
> **Os números são os do texto do TCC** (`TCC_Grupo_16.pdf`, 28/11/2026):
> a Tabela 4, a turma padrão da seção 3 e os resultados do OULAD. A única
> exceção é o "94% dos 197 marcados com risco alto", que vem do estudo do
> grupo (`docs/orientador/estudo-apresentacao-11-2026.md`) e não está no
> texto; ver "Se perguntarem".
>
> **Atenção:** a partir de 30/11/2026 este enredo não alimenta mais as
> notas do `index.html`. Ele foi escrito para os 12 slides do modelo e
> não usa o formato `**Na tela:** \`id\`` que o `aplicar_enredo.py` lê:
> rodar o script agora não muda nada. A apresentação HTML continua como
> estava, com as notas antigas, e serve de apoio para a demonstração e
> para as perguntas (tecla A abre o apêndice técnico).

---

## Quem fala o quê (sugestão)

O texto não depende disso; o grupo decide no ensaio. Uma divisão que
deixa cada um com 5 a 7 minutos e com começo, meio e fim próprios:

| Bloco | Slides | Tempo |
|---|---|---|
| **Primeira voz:** o problema, a ideia e os grupos | 1 a 5 | ≈ 7 min 5 s |
| **Segunda voz:** a centralidade e o sistema (quem pilota o computador) | 6 e 7 | ≈ 7 min 40 s |
| **Terceira voz:** os resultados e o fecho | 8 a 12 e encerramento | ≈ 5 min 5 s |

A troca de voz é um bom lugar para respirar: quem entra repete a última
ideia de quem saiu ("Então, como o sistema encontra esses grupos?").

---

## Slide 1 · Capa · ≈ 35 s

**Na tela:** título do TCC, os três nomes com RA e o orientador.
*[Se a capa tiver a imagem da rede de alunos, como na apresentação HTML,
use a segunda metade da fala; se não, pare em "Valdo".]*

Boa noite a todos. Somos o Grupo 16, os nossos nomes estão na tela, e
vamos apresentar o nosso Trabalho de Conclusão de Curso: análise
topológica e detecção de comunidades em redes complexas, orientado pelo
professor Clayton Valdo. Essa imagem é um mapa de alunos. Cada ponto é
um aluno, e as cores são grupos que o nosso sistema encontrou sozinho.
Até o fim da apresentação, todo mundo aqui vai saber ler esse mapa.

---

## Slide 2 · Introdução · ≈ 1 min 35 s

**Na tela:** o número do Inep em destaque (6 de cada 10 deixaram o
curso; 29% até o 2º ano; 65% no ensino a distância), com a fonte; depois,
o problema e o objetivo em uma frase cada.

Começamos pelo problema. Segundo o Censo da Educação Superior, do Inep,
de cada dez alunos que entraram na graduação em 2015, seis deixaram o
curso em que ingressaram, em dez anos.

▸ E quase três em cada dez já tinham saído até o fim do segundo ano. A
saída acontece cedo, justamente quando ainda daria para agir.

▸ No ensino a distância, que é o caso da base real que usamos, chega a
65%.

▸ E a instituição já tem os dados para perceber isso antes: as
matrículas, as notas, os acessos ao ambiente virtual. Mas lê tudo como
uma lista, um aluno por linha, ou usa modelos de previsão que funcionam
como caixa-preta: dão uma resposta, mas não explicam o porquê.

▸ Por isso, o nosso objetivo foi construir um sistema que encontre
grupos de alunos e posições críticas usando apenas Teoria dos Grafos,
sem inteligência artificial, de um jeito que qualquer pessoa consiga
conferir. São quatro passos: modelar, projetar, agrupar e medir. Para
mostrar como, vamos começar por um exemplo pequeno.

---

## Slide 3 · Fundamentação: uma disciplina, uma ligação · ≈ 2 min 5 s

**Na tela:** os seis alunos (Ana, Bruno e Felipe, de ADS; Carla, Diego e
Elisa, de Engenharia Elétrica) e as três disciplinas; as ligações
aparecendo uma a uma, com a espessura pelo peso; no fim, os nomes
técnicos: grafo (vértices, arestas, peso), grafo bipartido (alunos de um
lado, disciplinas do outro, arestas só entre os dois lados), projeção,
peso simples e alocação de recursos (Zhou *et al.*, 2007).

Imaginem uma universidade inventada, com seis alunos de Análise e
Desenvolvimento de Sistemas, a ADS, e de Engenharia Elétrica, em três
disciplinas.

▸ A Ana, de ADS, e a Carla, de Engenharia Elétrica, cursam Sistemas de
Computação. Isso cria uma ligação entre elas. Essa é a ideia central do
trabalho: dividir uma disciplina liga dois alunos. ▸ Bruno e Felipe
também estão nessa disciplina, e todos ficam ligados. Nenhuma ligação é
inventada: cada uma vem de uma matrícula.

▸ Mas nem toda ligação é igual. Ana e Bruno dividem duas disciplinas,
então a ligação deles é mais forte. E dividir uma turma lotada diz menos
do que dividir uma pequena: Sistemas de Computação é a mais cheia, então
as ligações que vêm só dela ficam mais finas.

▸ Na Teoria dos Grafos, tudo isso tem nome. Um grafo é um conjunto de
pontos, os vértices, ligados por linhas, as arestas; cada aresta pode
ter um peso, que diz a força da ligação. Aqui há dois tipos de vértice,
alunos e disciplinas, e cada aresta é uma matrícula: ela sempre liga um
aluno a uma disciplina, nunca dois alunos. Esse é o grafo bipartido.
Ligar os alunos direto, pelas disciplinas em comum, é a projeção. Contar
as disciplinas em comum é o peso simples; dar menos peso à turma lotada,
um dividido pelo número de alunos da disciplina, é a alocação de
recursos, de Zhou e colegas.

---

## Slide 4 · Fundamentação: os grupos e o lugar de cada aluno · ≈ 1 min 20 s

**Na tela:** o mapa dos seis alunos com os dois grupos; a Carla marcada
como ponte, o Felipe como beirada; as médias (Carla 69, Felipe 66).

Juntando todas as ligações, temos o mapa da turma. ▸ E nele aparecem
grupos: alunos muito ligados entre si e pouco ligados ao resto. Cada
grupo desses é uma comunidade. Aqui são duas.

▸ E vem uma surpresa: a Carla é de Engenharia Elétrica, mas ficou no
grupo de ADS. Ninguém disse ao sistema o curso de ninguém nem quantos
grupos existem. Ele mostra com quem cada um estuda de fato.

▸ A Carla também ocupa um lugar especial: ela é ponte. Sem ela, Diego e
Elisa ficam desligados de todo o resto. ▸ Já o Felipe está na beirada:
cursa uma disciplina só, justamente a mais cheia.

▸ E reparem nas notas: a Carla tem média 69, o Felipe, 66. Notas
parecidas, lugares muito diferentes. Agora, como o sistema encontra esses grupos e
esses lugares? Com dois conceitos: modularidade e centralidade.

---

## Slide 5 · Fundamentação: modularidade e Louvain · ≈ 1 min 25 s

**Na tela:** a definição de modularidade *Q* (Newman; Girvan, 2004),
"acima de 0,3, grupos bem definidos"; o Louvain juntando os seis alunos
em quatro movimentos (Blondel *et al.*, 2008); embaixo, "na turma da
demonstração: 41 movimentos, *Q* = 0,53, ≈ 2 ms".

Para encontrar comunidades, primeiro é preciso dar uma nota a uma
divisão em grupos. Essa nota é a modularidade, Q, de Newman e Girvan:
quanto das ligações fica dentro dos grupos, menos o que ficaria ali por
acaso. Acima de 0,3, os grupos costumam ser bem definidos.

▸ O Louvain, de Blondel e colegas, procura a divisão de maior Q
juntando. Cada aluno começa sozinho e, um de cada vez, muda para o grupo
vizinho em que o Q mais sobe. O Diego vai para o grupo da Elisa, o Bruno
para o da Ana, depois a Carla e o Felipe. Ninguém mais quer mudar, e
sobram dois grupos: os mesmos do mapa.

▸ Na turma da demonstração, com 43 alunos, são 41 movimentos em cerca
de dois milissegundos. O Girvan–Newman faz o inverso: em vez de juntar,
corta a ligação por onde passam mais caminhos e repete, umas 300 vezes
mais devagar.

---

## Slide 6 · Fundamentação: centralidade · ≈ 1 min 25 s

**Na tela:** a tabela dos seis alunos com grau, intermediação e
autovetor (Carla 1,00 · 0,60 · 0,56); as três perguntas; os papéis
(Freeman, 1977; Bonacich, 1987).

Falta o lugar de cada aluno. Para isso usamos as métricas de
centralidade, que respondem de jeitos diferentes à pergunta "quem é
importante na rede?".

▸ O grau conta com quantos colegas o aluno está ligado: a Carla se liga
aos outros cinco. ▸ A intermediação, de Freeman, mede por quem os
caminhos passam. Aqui, só pela Carla: todo caminho até Diego e Elisa
passa por ela. Ela é o gargalo. ▸ O autovetor, de Bonacich, valoriza
quem está ligado a alunos bem ligados: Ana, Bruno e Carla quase empatam,
porque formam o bloco mais denso.

▸ Combinando o quanto o aluno se liga dentro do próprio grupo e o quanto
se espalha para fora, o sistema dá um papel a cada um: referência, muito
ligado dentro do grupo; ponte, que liga grupos; e periférico, com poucas
ligações. Aqui, a Carla é ponte, e o Felipe, periférico. Nas
disciplinas, a mesma intermediação aponta os gargalos do currículo.

---

## Slide 7 · Resultados: o edugraph ao vivo · ≈ 6 min 15 s

**Na tela:** antes de entrar, o que é o sistema (Python com NetworkX,
NumPy e pandas · API FastAPI · interface React com Cytoscape.js · três
módulos que não importam um ao outro). Depois, o próprio sistema no
navegador (`http://127.0.0.1:8000/?tour`), ou o slide da demonstração da
apresentação HTML (tecla D, Enter). No painel de resultado, a fala usa
três alunos da turma padrão: **Alice T.** (referência e talento),
**Olívia N.** (ponte, em atenção) e **Hugo G.** (risco alto).
*[Não sorteie outra turma: os números e os nomes abaixo são os da turma
padrão, 45 alunos e 20% de mistura.]*

*[Ainda no slide.]* O resultado prático do trabalho é o edugraph:
Python com NetworkX, uma API em FastAPI e uma interface web em React. Por
dentro, são três módulos, Dados, Comunidades e Centralidade, que não
importam o código um do outro e conversam por arquivos num formato fixo.
Testes automatizados garantem essa regra e que nenhuma biblioteca de
aprendizado de máquina entra no projeto.

*[Abra o sistema. No tour, "Pular tour".]* A turma é inventada, de um
curso de Computação, gerada na hora pelo servidor, com três áreas:
Desenvolvimento, Infraestrutura e Dados. A área e o desfecho de cada
aluno ficam num arquivo separado, que o grafo nunca lê.

*[▶ com Louvain; pause na etapa Matrículas.]* Primeira etapa, as
matrículas: é o grafo bipartido do exemplo, agora com a turma inteira.
Os alunos ficam à esquerda, as disciplinas à direita, e cada linha é uma
matrícula. Ela só vira aresta quando a nota é pelo menos 50. Por isso aparecem 43 dos 45 alunos: dois
não passaram de 50 em nenhuma disciplina. São 8 disciplinas e 93
arestas.

*[Etapa Projeção.]* Segunda etapa, a projeção, que o grupo implementou
sem usar a função pronta da biblioteca. O código percorre cada disciplina
e soma o peso para cada par de alunos que a cursaram, sem montar a
matriz inteira. Saem 337 ligações, e as mais grossas já ficam dentro das
áreas.

*[Etapa Algoritmo; deixe tocar.]* Terceira etapa, o Louvain, movimento
por movimento. A biblioteca python-louvain, que usamos nas análises, só
devolve o resultado pronto, sem o meio do caminho. Então escrevemos o
mesmo algoritmo de Blondel registrando cada troca de grupo. É isso que o
painel mostra: os movimentos, os grupos e o Q subindo.

*[Etapa Resultado; role até "Conferência".]* Mas uma versão nossa
poderia errar. Por isso ela só mostra o caminho: os números do trabalho
vêm da biblioteca, e a tela confere as duas a cada execução. Aqui, os
mesmos grupos e o mesmo Q, 0,53.

*[Volte ao topo do painel; em "Os grupos", passe o mouse devagar
sobre cada um.]* Agora, o que o sistema entrega. Ao passar o
mouse num grupo, o resto da turma se apaga e ele fica sozinho no grafo,
com a sua cor e a sua forma. O nome vem das disciplinas que o grupo mais
cursa, por contagem, sem modelo de linguagem: neste, 87% cursam
Algoritmos e 73%, Estruturas de Dados. *[Pare em "Banco de Dados · Modelagem de Dados".]* E este, o de Dados,
concentra 5 dos 12 alunos com sinais de afastamento. Para a
coordenação, é por onde começar.

*[Em "Possíveis talentos", clique na Alice T.]* Ao clicar na Alice,
ela cresce no grafo, as ligações dela se destacam e o
resto se apaga. Quanto mais grossa a linha, mais disciplinas ela divide
com aquele colega. Quase todas ficam dentro do próprio grupo: 14 dos
18 colegas dela. No painel ao lado, o sistema explica: ela
é referência no grupo, tem média 82, contra 70 da turma, e se destaca em
Estruturas de Dados. É a monitora natural.

*[Primeiro corte se o tempo apertar: ver o ROTEIRO. Clique no filtro
"Em atenção": os quatro se acendem no grafo. Clique na Olívia N.]* Agora a Olívia. As ligações dela atravessam para outro
grupo: mais da metade dos 23 colegas dela está fora do próprio grupo.
Ela é ponte, a aluna que mais espalha ligações na turma. E, mesmo assim,
aparece em atenção: nota 58 e pouco ligada ao próprio grupo.

*[Clique no filtro "Risco de evasão": os oito se acendem. Clique no
Hugo G.]* E o Hugo. Ele cursa uma disciplina só, e todas as ligações
dele são finas e ficam no próprio grupo. Tem a mesma nota da Olívia, 58,
e um lugar completamente diferente na rede. O risco junta três sinais,
disciplinas cursadas, notas e vínculo com o grupo, cada um medido em
desvios-padrão, ou seja, o quanto o aluno se afasta da média da turma. Os
pesos foram fixados antes de olhar o desfecho. *[Desmarque o filtro e clique
no fundo do grafo para limpar a seleção.]*

*[Marque "Revelar".]* Por fim, a conferência, com as áreas que o gerador
criou: o Louvain acertou cem por cento dos alunos, sem saber de nada.

*[Volte aos slides.]*

> **Se o relógio permitir** (≈ 40 s cada, nesta ordem; fora da contagem
> de tempo):
>
> - *[Em "Papel de cada nó", clique em Ponte; em "Como ver", escolha
>   Intermediação.]* As seis pontes se acendem e crescem: é a
>   intermediação do slide anterior, agora numa turma de 43 alunos.
> - *[Troque para Girvan–Newman e aperte ▶.]* O Girvan–Newman na mesma
>   turma. A ligação em vermelho é a próxima a ser cortada. Ele recalcula
>   tudo a cada corte e fica com o corte de maior Q, o pico da curva: três
>   grupos, Q 0,49, mas em meio segundo, umas 300 vezes mais lento que o
>   Louvain.

---

## Slide 8 · Resultados: turma fictícia · ≈ 1 min 35 s

**Na tela:** a Tabela 4 do TCC (mistura de 0%, 20%, 50% e 100%; *Q*,
grupos, pureza, NMI e tempo dos dois algoritmos); ao lado, o teste contra
o acaso em `synthetic_v1`: *Q* real 0,467 contra 0,208 ± 0,017 nas
redes embaralhadas, 15,4 desvios acima.

Como a turma fictícia tem a resposta conhecida, dá para medir o acerto.
▸ Rodamos os dois algoritmos na mesma turma, mudando só a mistura entre
áreas, que é a chance de um aluno cursar uma disciplina de fora da sua
área. Medimos a pureza, a fração de alunos que caiu num grupo da
própria área, e a NMI, uma concordância de zero a um entre os grupos e as
áreas. Até 20% de mistura, o Louvain reproduz exatamente as três
áreas. E mantém três grupos em todos os níveis, com pureza entre 86 e
100%, sempre em milissegundos.

▸ O Girvan–Newman se perde antes: com 50% de mistura já faz 7 grupos;
com 100%, 28. Ele escolhe o corte pelo número de caminhos, sem olhar o
peso, e acaba cortando dentro das áreas.

▸ E esses grupos não são acaso. Numa turma fictícia maior, de 98
alunos, o Q real é 0,47. Embaralhando quem cursou o quê, cai para 0,21.
São quinze desvios acima. Guardem esse teste, porque na base real ele
vai dizer o contrário.

---

## Slide 9 · Resultados: a base real, Open University · ≈ 55 s

**Na tela:** por matrícula, *Q* real 0,773 contra 0,781 do acaso (91,8%
cursam um módulo só); pelo ambiente virtual, *Q* de 5 a 9 vezes o do
acaso em três turmas (BBB 2013J, FFF 2013J, DDD 2014J). O achado da
ponderação pode ficar no slide, sem fala; ver "Se perguntarem".

A base real é a da Open University, do Reino Unido: pública, anônima, com
mais de 28 mil alunos. ▸ Ligando os alunos pela matrícula, o Q é 0,77,
que parece ótimo. Mas o acaso dá 0,78. Quase 92% dos alunos cursam um
módulo só, que é como eles chamam a disciplina, então não há grupo para
encontrar. E o sistema disse isso, em
vez de inventar comunidades.

▸ Ligando os alunos pelos materiais que acessaram no ambiente virtual,
os grupos aparecem. O Q é baixo, mas fica de cinco a nove vezes acima do
acaso, em três turmas diferentes.

---

## Slide 10 · Resultados: o desfecho que o grafo nunca viu · ≈ 1 min 5 s

**Na tela:** não conclusão por faixa de autovetor na turma BBB 2013J,
1.870 alunos (89,3% · 52,6% · 18,4% · 10,5%; turma 42,7%); o grupo
"pouco engajados" com 69%; o aviso "não é previsão".

Só agora entra o desfecho, que o grafo nunca viu: quem foi aprovado,
reprovado ou desistiu. Na turma BBB de 2013, com 1.870 alunos, ▸
dividimos os alunos em quatro faixas pela centralidade de autovetor. Na
faixa mais baixa, 89% reprovaram ou desistiram; na mais alta, 10%. A
média da turma é 43%.

▸ O grupo de alunos pouco engajados que o Louvain encontrou teve 69% de
reprovação ou desistência. E, dos 197 alunos que o sistema marcou com
risco alto, 94%.

▸ Mas isso não é previsão. Quem desiste para de
acessar o ambiente e fica com a centralidade menor. A centralidade mede o
engajamento acumulado. O sistema aponta onde olhar; quem decide o que
fazer é a instituição.

---

## Slide 11 · Conclusão · ≈ 1 min 5 s

**Na tela:** "o objetivo foi atendido"; quatro achados (modelar e
projetar, agrupar, medir, explicar); uma linha de limitações e uma de
próximos passos.

Voltando ao objetivo: construir um sistema que encontre padrões em dados
educacionais só com Teoria dos Grafos, sem inteligência artificial. Ele
foi atendido.

▸ Os quatro temas da fundamentação viraram código, conferido com o
NetworkX. O Louvain reproduziu as áreas criadas; as centralidades
separaram 89% de 10% de não conclusão; o gargalo do currículo não é a
disciplina que mais reprova; e tudo vem explicado, com nome, papel e
motivo. Quando não havia grupo, o sistema soube dizer.

▸ Os limites: não é previsão, porque a centralidade mede o engajamento
acumulado; o laboratório anima só redes pequenas; e o Girvan–Newman não
escala. Como próximos passos: dados de uma instituição brasileira e a
centralidade medida só nas primeiras semanas, para testar se ela
antecipa o desfecho.

---

## Slide 12 · Referências · ≈ 10 s

**Na tela:** as 43 referências do TCC (seção "Referências
bibliográficas" do texto), mais o Inep (*Resumo técnico do Censo da
Educação Superior 2024*, 2026), que só aparece na introdução da
apresentação. Se algum slide citar outro autor que não está no texto,
ele também entra aqui.

Aqui estão todas as referências do trabalho, as mesmas do texto, mais o
relatório do Inep que usamos na introdução.

---

## Encerramento · ≈ 15 s

**Na tela:** o slide de perguntas do modelo.

Agradecemos a atenção de todos e ao nosso orientador. Ficamos à
disposição para as perguntas.

---

## Se perguntarem

Respostas curtas, no mesmo tom. O detalhe técnico está no apêndice da
apresentação HTML (tecla A); entre colchetes, o slide de apoio.

**"Então o sistema diz quem vai desistir?"**
Não. Ele diz quem está se afastando da turma e por quê. Quem decide o que
fazer é a instituição. E, no OULAD, parte do sinal é mecânica: quem
desiste para de acessar.

**"Por que não usar inteligência artificial, que talvez acertasse mais?"**
Talvez acertasse, mas não explicaria por quê. Para um coordenador chamar
um aluno para conversar, ele precisa saber o motivo.

**"Esse cálculo de risco não é aprendizado de máquina?"**
Não. Não há treino: é o escore z, quantos desvios o aluno está da média
da turma, com pesos de 0,35, 0,35 e 0,30 e cortes de 0,25 e 0,50
fixados antes de olhar o desfecho. *[Apoio: `escore-z` e `a-sinais`.]*

**"De onde vem o 94% dos 197?"**
Do estudo do grupo sobre o OULAD, com os resultados completos
(`docs/orientador/estudo-apresentacao-11-2026.md`, seção 5). Não está no
texto do TCC, que traz as faixas de autovetor e o grupo de pouco
engajados; se a banca preferir, ficamos com esses dois.

**"Por que vocês escreveram o próprio Louvain, se já existe biblioteca?"**
Porque a biblioteca não mostra o caminho. A python-louvain devolve só o
resultado: numa turma pequena, um retrato com todo mundo sozinho e outro
com os grupos finais. A do NetworkX entrega, no máximo, um retrato por
nível. Para a tela mostrar cada troca, escrevemos o mesmo algoritmo de
Blondel, com as duas fases: cada aluno, numa ordem fixada pela semente,
vai para o grupo vizinho em que o Q mais sobe; quando ninguém mais se
move, cada grupo vira um nó só e tudo recomeça um nível acima. A
diferença é que cada movimento fica registrado.

Mas ela **não substitui a biblioteca**. Os resultados do trabalho, a
Tabela 4 e o OULAD, vêm da python-louvain; a nossa versão só anima o
laboratório. E ela é conferida de dois jeitos: um teste automatizado
exige que o Q dela fique a menos de 0,02 do da biblioteca, e a própria
tela compara as duas partições a cada execução. Nesta turma, são
idênticas. O Q mostrado sai sempre da nossa implementação da
modularidade, que é conferida com o NetworkX.
*[Apoio: `src/edugraph/lab/trace.py`; TCC, seção 3.3.]*

- *"E se as partições forem diferentes?"* A tela avisa: "as partições
  diferem em alguns nós". O Louvain depende da ordem em que visita os
  alunos; por isso a ordem é fixada pela semente, e a mesma turma dá
  sempre o mesmo resultado.
- *"Por que não fizeram o Louvain à mão para tudo, então?"* Foi uma
  decisão registrada (ADR-0010): a otimização gulosa é onde erros sutis
  se escondem, e uma partição errada comprometeria os resultados. Para
  os números, preferimos a biblioteca; à mão, fizemos a projeção, a
  modularidade e o autovetor, todos conferidos com o NetworkX.
- *"E o Girvan–Newman da tela?"* Esse não precisou de versão própria: o
  passo a passo usa o mesmo cálculo da biblioteca, e um teste confere que
  a partição final é idêntica.

**"De onde vêm os seis alunos do exemplo?"**
Os nomes e os cursos são inventados; as matrículas e as notas são do caso
de teste `tiny_v1`, que o grupo resolveu à mão. Os testes automatizados
comparam o sistema com esses valores calculados no papel.

**"O jeito de pesar as ligações muda o resultado?"**
Na base real, muda. Pelo ambiente virtual, com o peso simples, que premia
quem acessa muitos materiais, o sinal de grupo cai abaixo do acaso; com a
alocação de recursos, ele se mantém. A escolha da ponderação decide se o
sinal aparece. *[Apoio: `docs/artigo/decisoes-metodologicas.md`.]*

**"Por que o Girvan–Newman se perde com a mistura?"**
Ele escolhe a aresta a cortar só pelo número de caminhos mínimos, sem o
peso; com muita mistura, as arestas de dentro das áreas também viram
passagem. Considerar o peso é um dos próximos passos.
*[Apoio: `girvan-newman` e `a-gn`.]*

**"A Tabela 4 é de uma execução só?"**
Sim, os tempos são de uma execução. O Louvain e o gerador usam semente
fixa, então a partição se repete igual; o que pode variar é o tempo, em
milissegundos.

**"Por que nota mínima 50 para virar aresta?"**
É o critério de aresta declarado do grafo, um parâmetro do sistema que
pode ser ajustado, não uma inferência. O efeito é tirar do grafo quem não
passou do limite: na turma da demonstração, dois dos 45 alunos; no OULAD,
mais gente, e isso está entre as limitações. *[Apoio: `limites-futuro`.]*

**"Por que procurar dentro da comunidade, e não só pela nota?"**
A comunidade dá o contexto que a nota não dá, mostra o isolamento, que
costuma vir antes da desistência, e permite agir no grupo inteiro.
*[Apoio: `por-que-comunidade`.]*

**"Não é injusto marcar um aluno como risco?"**
Por isso a palavra na tela é "atenção", e por isso o motivo vem escrito.
É um convite para conversar, não um rótulo.

**"Os sinais usam a nota?"**
Usam a nota de cada matrícula, que é o peso da aresta: o sinal de
intensidade compara essa nota com a média da disciplina, e é daí que vem
o "nota média 58, abaixo da turma". O que nunca entra é o desfecho. A
frase do painel dizia "nenhuma nota", e foi corrigida em 30/11/2026
(C-OBS-17); se o sistema da defesa for compilado antes disso, ela ainda
aparece, e a resposta é esta.

**"Mas a nota não entra no mapa?"**
A nota de cada disciplina entra, no critério de aresta. O que fica fora
é o desfecho: se aprovou, reprovou ou desistiu.

**"60% de evasão não é exagero?"**
É o número do Inep para quem entrou em 2015, acompanhado por dez anos, e
conta quem deixou o curso em que entrou, inclusive quem só trocou de
curso. Por isso falamos em "deixaram o curso".

**"Os dados dos alunos estão expostos?"**
Os dados reais são públicos e anônimos, da Open University. Os alunos com
nome são inventados.

**"Funciona na UniAnchieta?"**
O método funciona com qualquer lista de matrículas. Testar com dados de
uma instituição brasileira é o próximo passo natural.

**"Como vocês sabem que a implementação está certa?"**
A projeção, a modularidade e o autovetor feitos pelo grupo são conferidos
com o NetworkX por testes automatizados; na versão atual, 427 testes
passaram. E o Louvain da tela é comparado com a biblioteca a cada
execução. *[Apoio: `verificacao` e `testes`.]*

**"Como o sistema é por dentro?"**
Três módulos que não usam o código um do outro e conversam por arquivos
num formato fixo; o laboratório os compõe e a API só faz a ponte com a
tela. *[Apoio: `arquitetura` e `clique`.]*

---

## Tempo estimado

Fala contada a 120 palavras por minuto; somam-se ≈ 2 s por clique e, na
demonstração, os cliques e as esperas do sistema.

| Slide | Fala | Com cliques e esperas |
|---|---|---|
| 1 · Capa | ≈ 75 palavras | ≈ 40 s |
| 2 · Introdução | ≈ 170 palavras | ≈ 1 min 35 s |
| 3 · Uma disciplina, uma ligação | ≈ 230 palavras | ≈ 2 min 5 s |
| 4 · Os grupos | ≈ 135 palavras | ≈ 1 min 20 s |
| 5 · Modularidade e Louvain | ≈ 150 palavras | ≈ 1 min 25 s |
| 6 · Centralidade | ≈ 155 palavras | ≈ 1 min 25 s |
| 7 · Demonstração | ≈ 590 palavras | ≈ 6 min 15 s |
| 8 · Turma fictícia | ≈ 175 palavras | ≈ 1 min 35 s |
| 9 · Open University | ≈ 100 palavras | ≈ 55 s |
| 10 · O desfecho | ≈ 115 palavras | ≈ 1 min 5 s |
| 11 · Conclusão | ≈ 125 palavras | ≈ 1 min 5 s |
| 12 · Referências e encerramento | ≈ 35 palavras | ≈ 25 s |
| **Total** | **≈ 2.055 palavras** | **≈ 19 min 50 s** |

Na demonstração, ≈ 1 min 20 s são cliques e esperas: pular o tour, a
animação das etapas, passar o mouse nos grupos e abrir os filtros.

**Ensaie com cronômetro.** Os pontos de controle estão no
[`ROTEIRO.md`](ROTEIRO.md). Se no ensaio passar de 20 minutos, corte
nesta ordem: (1) na demonstração, a Olívia (≈ 35 s); no Hugo, diga só
"tem nota 58"; (2) na demonstração, a parada no grupo de Dados (≈ 15 s);
(3) no slide 6, a frase sobre os gargalos do currículo (≈ 5 s).
