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
> **Tempo:** a fala soma ≈ 2.250 palavras. Contada a **120 palavras por
> minuto**, um ritmo bem calmo, dá ≈ 18 min 30 s; com os cliques e as
> esperas da demonstração, **≈ 21 min**. No ritmo normal de fala, 130 a
> 140 palavras por minuto, fica perto de **19 min**. Para não depender
> disso, o roteiro tem um ponto de controle na demonstração: se o relógio
> passar de 13:00 ao chegar no painel de resultado, pule a Olívia
> (≈ 35 s). Para voltar aos 20 min mesmo no ritmo calmo, há ≈ 70 s de
> cortes, em ordem, no fim. A conta por slide está no fim.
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
> **Como falar sem soar decorado:** o texto já está escrito como se
> fala, com frases curtas e uma ideia por vez. Mesmo assim, não decore as
> frases. Decore a **ordem**, os **números** e os **nomes**; o resto, diga
> com as suas palavras. Na demonstração, narre o que a mão faz ("quando
> eu clico na Alice…"). Se esquecer uma frase, siga em frente: o slide
> segura. "A gente" e "nós" convivem bem na fala; não precisa escolher.
>
> **Os números são os do texto do TCC** (`TCC_Grupo_16.pdf`, 28/11/2026):
> a Tabela 4, a turma padrão da seção 3 e os resultados do OULAD. A única
> exceção é o "94% dos 197 marcados com risco alto", que vem do estudo do
> grupo (`docs/orientador/estudo-apresentacao-11-2026.md`) e não está no
> texto; ver "Se perguntarem".
>
> **Atenção:** a partir de 30/11/2026 este enredo não alimenta mais as
> notas do `index.html`. Ele foi escrito para os 12 slides do modelo e
> não usa o formato ``**Na tela:** `id` `` que o `aplicar_enredo.py` lê:
> rodar o script agora não muda nada. A apresentação HTML continua como
> estava, com as notas antigas, e serve de apoio para a demonstração e
> para as perguntas (tecla A abre o apêndice técnico).

---

## Quem fala o quê (sugestão)

O texto não depende disso; o grupo decide no ensaio. Uma divisão que
deixa cada um com 5 a 7 minutos e com começo, meio e fim próprios:

| Bloco | Slides | Tempo |
|---|---|---|
| **Primeira voz:** o problema, a ideia e os grupos | 1 a 5 | ≈ 7 min 10 s |
| **Segunda voz:** a centralidade e o sistema (quem pilota o computador) | 6 e 7 | ≈ 8 min 55 s |
| **Terceira voz:** os resultados e o fecho | 8 a 12 e encerramento | ≈ 5 min 5 s |

A troca de voz é um bom lugar para respirar: quem entra repete a última
ideia de quem saiu ("Então, como o sistema encontra esses grupos?").

---

## Slide 1 · Capa · ≈ 40 s

**Na tela:** título do TCC, os três nomes com RA e o orientador.
*[Se a capa tiver a imagem da rede de alunos, como na apresentação HTML,
use a segunda metade da fala; se não, pare em "Valdo".]*

Boa noite a todos. Nós somos o Grupo 16, os nossos nomes estão aí na
tela, e o nosso trabalho é sobre análise topológica e detecção de
comunidades em redes complexas, com orientação do professor Clayton
Valdo. Essa imagem é um mapa de alunos. Cada pontinho é um aluno, e cada
cor é um grupo que o nosso sistema encontrou sozinho. A ideia é que, até
o final, todo mundo aqui consiga ler esse mapa.

---

## Slide 2 · Introdução · ≈ 1 min 40 s

**Na tela:** o número do Inep em destaque (6 de cada 10 deixaram o
curso; 29% até o 2º ano; 65% no ensino a distância), com a fonte; depois,
o problema e o objetivo em uma frase cada.

Vou começar pelo problema. O Inep acompanhou quem entrou na graduação em
2015. Dez anos depois, de cada dez alunos, seis tinham deixado o curso.

▸ E quase três em cada dez já tinham saído até o fim do segundo ano. Ou
seja, cedo, quando ainda dava para agir.

▸ No ensino a distância, que é o caso da base real que a gente usou,
chega a 65%.

▸ Só que a instituição já tem os dados para perceber isso antes: as
matrículas, as notas, os acessos ao ambiente virtual. O problema é como
eles são lidos. Ou viram uma lista, um aluno por linha, ou entram num
modelo de previsão que é caixa-preta: dá uma resposta, mas não diz por
quê.

▸ Então o nosso objetivo foi construir um sistema que encontre grupos de
alunos e posições críticas só com Teoria dos Grafos, sem inteligência
artificial, e que qualquer pessoa consiga conferir. São quatro passos:
modelar, projetar, agrupar e medir. E, para mostrar como, vamos começar
por um exemplo bem pequeno.

---

## Slide 3 · Fundamentação: uma disciplina, uma ligação · ≈ 2 min 5 s

**Na tela:** os seis alunos (Ana, Bruno e Felipe, de ADS; Carla, Diego e
Elisa, de Engenharia Elétrica) e as três disciplinas; as ligações
aparecendo uma a uma, com a espessura pelo peso; no fim, os nomes
técnicos: grafo (vértices, arestas, peso), grafo bipartido (alunos de um
lado, disciplinas do outro, arestas só entre os dois lados), projeção,
peso simples e alocação de recursos (Zhou *et al.*, 2007).

Pensem numa universidade inventada, com seis alunos de Análise e
Desenvolvimento de Sistemas, a ADS, e de Engenharia Elétrica, em três
disciplinas.

▸ A Ana, que é de ADS, e a Carla, que é da Elétrica, fazem Sistemas de
Computação. Isso cria uma ligação entre as duas. E essa é a ideia
central do trabalho: dividiu disciplina, ficou ligado. ▸ O Bruno e o
Felipe também fazem essa, então todo mundo ali fica ligado.

▸ Mas nem toda ligação pesa igual. A Ana e o Bruno dividem duas
disciplinas, então a ligação deles é mais forte. E dividir uma turma
lotada diz menos do que dividir uma pequena. Sistemas de Computação é a
mais cheia, por isso as ligações que vêm só dela ficam mais finas.

▸ Tudo isso tem nome na Teoria dos Grafos. Um grafo é isso: pontos, os
vértices, ligados por linhas, as arestas. E cada aresta pode ter um
peso, que é a força da ligação. No nosso caso, tem dois tipos de
vértice, alunos e disciplinas, e cada aresta é uma matrícula. Ela sempre
liga um aluno a uma disciplina, nunca dois alunos. Isso é um grafo
bipartido. Tirar as disciplinas do meio e ligar os alunos direto é a
projeção. Se o peso só conta as disciplinas em comum, é o peso simples.
Se a turma lotada vale menos, é a alocação de recursos, do trabalho de
Zhou e colegas.

---

## Slide 4 · Fundamentação: os grupos e o lugar de cada aluno · ≈ 1 min 15 s

**Na tela:** o mapa dos seis alunos com os dois grupos; a Carla marcada
como ponte, o Felipe como beirada; as médias (Carla 69, Felipe 66).

Juntando todas essas ligações, a gente tem o mapa da turma. ▸ E nele
aparecem grupos: alunos muito ligados entre si e pouco ligados ao resto.
Cada grupo desses é uma comunidade. Aqui são duas.

▸ E vem uma surpresa: a Carla é da Elétrica, mas caiu no grupo de ADS.
Ninguém contou para o sistema o curso de ninguém, nem quantos grupos
existem. Ele mostra com quem cada um estuda de verdade.

▸ A Carla também é a ponte: se ela sai, o Diego e a Elisa ficam
isolados. ▸ Já o Felipe está na beirada. Faz uma disciplina só, e
justamente a mais cheia.

▸ E olhem as notas: Carla, 69; Felipe, 66. Quase a mesma nota, e lugares
completamente diferentes. E como o sistema encontra esses grupos e esses
lugares? Com dois conceitos: modularidade e centralidade.

---

## Slide 5 · Fundamentação: modularidade e Louvain · ≈ 1 min 30 s

**Na tela:** a definição de modularidade *Q* (Newman; Girvan, 2004),
"acima de 0,3, grupos bem definidos"; o Louvain juntando os seis alunos
em quatro movimentos (Blondel *et al.*, 2008); embaixo, "na turma da
demonstração: 41 movimentos, *Q* = 0,53, ≈ 2 ms".

Para achar comunidades, primeiro é preciso uma nota que diga se uma
divisão em grupos é boa. Essa nota é a modularidade, o Q, de Newman e
Girvan: quanto das ligações fica dentro dos grupos,
comparado com o que ficaria ali por acaso. Acima de 0,3, os grupos já
costumam ser bem definidos.

▸ O Louvain, de Blondel e colegas, procura a divisão com o maior Q, e
faz isso juntando. Cada aluno começa sozinho e, um de cada vez, vai para
o grupo vizinho onde o Q mais sobe. O Diego vai para o da Elisa, o Bruno
para o da Ana, depois a Carla e o Felipe. Quando ninguém mais quer
mudar, ele para. E sobram dois grupos, os mesmos do mapa.

▸ Na turma da demonstração, com 43 alunos, são 41 movimentos em uns dois
milissegundos. O Girvan–Newman faz o contrário: em vez de juntar, vai
cortando a ligação por onde passam mais caminhos. E é umas 300 vezes
mais lento.

---

## Slide 6 · Fundamentação: centralidade · ≈ 1 min 25 s

**Na tela:** a tabela dos seis alunos com grau, intermediação e
autovetor (Carla 1,00 · 0,60 · 0,56); o grafo com a Carla marcada como
ponte e o Felipe como periférico; o quadro dos papéis, com a linha das
disciplinas (Freeman, 1977; Bonacich, 1987).

Agora falta o lugar de cada aluno. Para isso servem as métricas de
centralidade: cada uma mede uma coisa, e todas respondem à mesma
pergunta, quem é importante nessa rede?

▸ O grau mede com quantos colegas o aluno está ligado. Vai de 0 a 1, e
quanto mais perto de 1, mais ligações. A Carla tem 1,00: está ligada
aos outros cinco.

▸ A intermediação, de Freeman, mede o quanto o aluno está no meio do
caminho entre os outros. Também vai de 0 a 1, e quanto mais perto de 1,
mais caminhos passam por ele. A Carla tem 0,60: o caminho mais curto de
seis dos dez pares de outros alunos passa por ela. Ela é o gargalo.

▸ O autovetor, de Bonacich, mede a importância pela companhia: vale mais
quem está ligado a gente que também é bem ligada. Ele não tem teto;
quanto maior, mais bem ligados são os colegas do aluno. Por isso Ana,
Bruno e Carla quase empatam: são o bloco mais denso.

▸ Agora, para cada aluno, o sistema faz duas perguntas sobre os grupos:
ele se destaca dentro do próprio grupo? Ele se liga a outros grupos? Se
destaca e quase não liga para fora, é a referência; se também liga para
fora, é o conector. Quem não se destaca, mas liga grupos diferentes, é a
ponte, como a Carla, do grupo de ADS, ligada ao Diego e à Elisa. E quem
não faz nenhuma das duas coisas é o periférico: poucas ligações, só
dentro do grupo, como o Felipe.

A mesma conta serve para as disciplinas: duas ficam ligadas quando têm
alunos em comum. A de intermediação alta faz o papel da Carla: liga
partes do curso que, sem ela, ficariam pouco ligadas. É o gargalo do
currículo.

---

## Slide 7 · Resultados: o edugraph ao vivo · ≈ 6 min 20 s

**Na tela:** antes de entrar, o que é o sistema (Python com NetworkX,
NumPy e pandas · API FastAPI · interface React com Cytoscape.js · três
módulos que não importam um ao outro). Depois, o próprio sistema no
navegador (`http://127.0.0.1:8000/?tour`), ou o slide da demonstração da
apresentação HTML (tecla D, Enter). No painel de resultado, a fala usa
três alunos da turma padrão: **Alice T.** (referência e talento),
**Olívia N.** (ponte, em atenção) e **Hugo G.** (risco alto).
*[Não sorteie outra turma: os números e os nomes abaixo são os da turma
padrão, 45 alunos e 20% de mistura.]*

*[Ainda no slide.]* Então, o resultado prático do trabalho é o
edugraph: Python com NetworkX, uma API em FastAPI e uma interface web em
React. Por dentro são três módulos, Dados, Comunidades e Centralidade, e
um não usa o código do outro: eles só conversam por arquivos, num
formato fixo. E testes automatizados garantem essa regra e que nenhuma
biblioteca de aprendizado de máquina entra no projeto.

*[Abra o sistema. No tour, "Pular tour".]* Essa turma é inventada, um
curso de Computação gerado na hora, com três áreas: Desenvolvimento,
Infraestrutura e Dados. A área e o desfecho de cada aluno ficam num
arquivo separado, que o grafo nunca lê.

*[▶ com Louvain; pause na etapa Matrículas.]* Primeira etapa, as
matrículas. É o mesmo grafo bipartido do exemplo, agora com a turma
inteira: alunos à esquerda, disciplinas à direita, e cada linha é uma
matrícula. Ela só vira aresta se a nota for pelo menos 50. Por isso
aparecem 43 alunos, e não 45: dois não chegaram a 50 em nenhuma
disciplina. São 8 disciplinas e 93 arestas.

*[Etapa Projeção.]* Segunda etapa, a projeção. Essa a gente implementou
do zero, sem a função pronta da biblioteca. O código passa por cada
disciplina e vai somando o peso de cada par de alunos que fez aquela
disciplina, sem montar a matriz inteira. Saem 337 ligações, e reparem
que as mais grossas já ficam dentro das áreas.

*[Etapa Algoritmo; deixe tocar.]* Terceira etapa, o Louvain, movimento
por movimento. A python-louvain, que a gente usa
nas análises, só entrega o resultado pronto, não mostra o caminho. Então
a gente escreveu o mesmo algoritmo de Blondel registrando cada troca de
grupo. É isso que está no painel: os movimentos, os grupos e o Q
subindo.

*[Etapa Resultado; role até "Conferência".]* Só que uma versão nossa
poderia ter erro. Por isso ela só mostra o caminho: os números do
trabalho vêm da biblioteca, e a tela compara as duas toda vez que roda.
Aqui, mesmos grupos e mesmo Q, 0,53.

*[Volte ao topo do painel; em "Os grupos", passe o mouse devagar sobre
cada um.]* Agora, o que o sistema entrega. Quando eu passo o mouse num
grupo, o resto da turma se apaga e ele fica sozinho, com a cor e a forma
dele. O nome vem das disciplinas que o grupo mais faz, por contagem, sem
modelo de linguagem: aqui, 87% fazem Algoritmos e 73%, Estruturas de
Dados. *[Pare em "Banco de Dados · Modelagem de Dados".]* E este, o de
Dados, concentra 5 dos 12 alunos com sinal de afastamento. Se eu fosse
da coordenação, começaria por aqui.

*[Em "Possíveis talentos", clique na Alice T.]* Agora um aluno. Quando
eu clico na Alice, ela cresce, as ligações dela ficam em destaque e o
resto se apaga. Quanto mais grossa a linha, mais disciplinas ela divide
com aquele colega. Quase todas ficam dentro do grupo: 14 dos 18
colegas. E aqui do lado o sistema explica: ela é referência no grupo,
tem média 82, contra 70 da turma, e se destaca em Estruturas de Dados. É
a monitora natural.

*[Primeiro corte se o tempo apertar: ver o ROTEIRO. Clique no filtro "Em
atenção": os quatro se acendem no grafo. Clique na Olívia N.]* Agora
comparem com a Olívia. As ligações dela atravessam para outro grupo:
mais da metade dos 23 colegas dela está fora. Ela é ponte, quem mais
espalha ligações na turma. E, mesmo assim, está em atenção: nota 58 e
pouco ligada ao próprio grupo.

*[Clique no filtro "Risco de evasão": os oito se acendem. Clique no Hugo
G.]* E o Hugo. Ele faz uma disciplina só, e todas as ligações dele são
finas e ficam dentro do grupo. Mesma nota da Olívia, 58, e um lugar
completamente diferente na rede. O risco junta três sinais: quantas
disciplinas o aluno faz, como vai nas notas e o quanto está ligado ao
grupo. Cada um medido em desvios-padrão, ou seja, o quanto ele se afasta
da média da turma. E os pesos foram fixados antes de a gente olhar
qualquer desfecho. *[Desmarque o filtro e clique no fundo do grafo para
limpar a seleção.]*

*[Marque "Revelar".]* Para fechar, a conferência com as áreas que o
gerador criou: o Louvain acertou cem por cento dos alunos, sem saber
nada delas.

*[Volte aos slides.]*

> **Se o relógio permitir** (≈ 40 s cada, nesta ordem; fora da contagem
> de tempo):
>
> - *[Em "Papel de cada nó", clique em Ponte; em "Como ver", escolha
>   Intermediação.]* Se eu filtrar só as pontes e mudar o tamanho para
>   intermediação, as seis pontes acendem e crescem. É a intermediação do
>   slide anterior, numa turma de 43 alunos.
> - *[Troque para Girvan–Newman e aperte ▶.]* E se eu trocar para o
>   Girvan–Newman: essa ligação em vermelho é a próxima que ele vai
>   cortar. A cada corte ele recalcula tudo e, no fim, fica com o corte de
>   maior Q, esse pico da curva. Dá três grupos, Q 0,49, mas leva meio
>   segundo, umas 300 vezes mais que o Louvain.

---

## Slide 8 · Resultados: turma fictícia · ≈ 1 min 35 s

**Na tela:** a Tabela 4 do TCC (mistura de 0%, 20%, 50% e 100%; *Q*,
grupos, pureza, NMI e tempo dos dois algoritmos); ao lado, o teste contra
o acaso em `synthetic_v1`: *Q* real 0,467 contra 0,208 ± 0,017 nas
redes embaralhadas, 15,4 desvios acima.

Nessa turma a gente sabe a resposta certa, então dá para medir o
acerto. ▸ Rodamos os dois algoritmos na mesma turma, mudando só
a mistura entre áreas, que é a chance de um aluno fazer uma disciplina
de fora da área dele. E medimos duas coisas: a pureza, quantos alunos
caíram num grupo da própria área, e a NMI, uma concordância de zero a um
entre grupos e áreas. Até 20% de mistura, o Louvain acerta as três áreas
em cheio. E mantém três grupos em todos os níveis, com pureza entre 86 e
100%, em milissegundos.

▸ O Girvan–Newman se perde antes: com 50% de mistura já faz 7 grupos;
com 100%, 28. É que ele corta só pelo número de caminhos, sem olhar o
peso, e acaba cortando dentro das áreas.

▸ E esses grupos não são acaso. Numa turma inventada maior, de 98
alunos, o Q real é 0,47. Embaralhando quem fez o quê, cai para 0,21. O
real fica quinze desvios acima do acaso. Guardem esse teste, porque na
base real ele vai dizer o contrário.

---

## Slide 9 · Resultados: a base real, Open University · ≈ 55 s

**Na tela:** por matrícula, *Q* real 0,773 contra 0,781 do acaso (91,8%
cursam um módulo só); pelo ambiente virtual, *Q* de 5 a 9 vezes o do
acaso em três turmas (BBB 2013J, FFF 2013J, DDD 2014J). O achado da
ponderação pode ficar no slide, sem fala; ver "Se perguntarem".

Agora a base real, da Open University, do Reino Unido: pública, anônima,
com mais de 28 mil alunos. ▸ Ligando os alunos pela matrícula, o Q dá
0,77. Parece ótimo, só que o acaso dá 0,78. Quase 92% dos alunos fazem
um módulo só, que é como eles chamam a disciplina. Então não tem grupo
nenhum para encontrar. E o sistema disse isso, em vez de inventar
comunidade.

▸ Agora, ligando os alunos pelos materiais que eles acessaram no
ambiente virtual, os grupos aparecem. O Q é baixo, mas fica de cinco a
nove vezes acima do acaso, em três turmas diferentes.

---

## Slide 10 · Resultados: o desfecho que o grafo nunca viu · ≈ 1 min 5 s

**Na tela:** não conclusão por faixa de autovetor na turma BBB 2013J,
1.870 alunos (89,3% · 52,6% · 18,4% · 10,5%; turma 42,7%); o grupo
"pouco engajados" com 69%; o aviso "não é previsão".

Só agora entra o desfecho, que o grafo nunca viu: quem foi aprovado,
quem reprovou e quem desistiu. Na turma do módulo BBB de 2013, com 1.870
alunos, ▸ a gente dividiu os alunos em quatro faixas pela centralidade
de autovetor. Na faixa mais baixa, 89% reprovaram ou desistiram. Na mais
alta, 10%. A média da turma é 43%.

▸ O grupo de pouco engajados que o Louvain encontrou teve 69% de
reprovação ou desistência. E, dos 197 alunos marcados com risco alto,
94%.

▸ Mas isso não é previsão. Quem desiste para de acessar o ambiente e,
claro, fica com a centralidade menor. Então a centralidade mede o
engajamento acumulado. O sistema mostra onde olhar; quem decide o que
fazer é a instituição.

---

## Slide 11 · Conclusão · ≈ 1 min 5 s

**Na tela:** "o objetivo foi atendido"; quatro achados (modelar e
projetar, agrupar, medir, explicar); uma linha de limitações e uma de
próximos passos.

Voltando ao objetivo: encontrar padrões em dados educacionais só com
Teoria dos Grafos, sem inteligência artificial. Ele foi atendido.

▸ Os quatro temas da fundamentação viraram código, conferido com o
NetworkX. O Louvain acertou as áreas criadas. As centralidades separaram
89% de 10% de não conclusão. O gargalo do currículo não é a disciplina
que mais reprova. Tudo vem explicado, com nome, papel e motivo. E,
quando não tinha grupo, o sistema soube dizer.

▸ Agora, os limites. Não é previsão, como a gente viu. O laboratório só anima redes pequenas. E o
Girvan–Newman não dá conta de bases grandes. O próximo passo é testar
com dados de uma instituição brasileira e medir a centralidade só nas
primeiras semanas, para ver se ela antecipa o desfecho.

---

## Slide 12 · Referências · ≈ 10 s

**Na tela:** as 43 referências do TCC (seção "Referências
bibliográficas" do texto), mais o Inep (*Resumo técnico do Censo da
Educação Superior 2024*, 2026), que só aparece na introdução da
apresentação. Se algum slide citar outro autor que não está no texto,
ele também entra aqui.

Aqui estão todas as referências do trabalho, as mesmas do texto, mais o
relatório do Inep da introdução.

---

## Encerramento · ≈ 15 s

**Na tela:** o slide de perguntas do modelo.

Bom, é isso. Agradecemos a atenção de todos, e em especial ao nosso
orientador. Agora ficamos à disposição para as perguntas.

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

**"Como o sistema decide quem é referência, ponte ou periférico?"**
Com duas contas por aluno, sem sorteio e sem modelo. A primeira compara
a força das ligações dele dentro do próprio grupo com a média do grupo,
em desvios-padrão: um desvio acima ou mais, ele "se destaca". A segunda
mede quanto das ligações vai para outros grupos: zero se todas ficam no
grupo. Ele "liga para fora" quando passa de 0,30 e fica acima da média
do grupo por um desvio ou 0,05, o que for maior. Destaque sem ligar para
fora é referência; com ligação para fora, conector; sem destaque e
ligando para fora, ponte; sem nenhum dos dois, periférico. *[Apoio:
`node_roles`, em `lab/insight.py`.]*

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
| 2 · Introdução | ≈ 170 palavras | ≈ 1 min 40 s |
| 3 · Uma disciplina, uma ligação | ≈ 230 palavras | ≈ 2 min 5 s |
| 4 · Os grupos | ≈ 135 palavras | ≈ 1 min 15 s |
| 5 · Modularidade e Louvain | ≈ 160 palavras | ≈ 1 min 30 s |
| 6 · Centralidade | ≈ 295 palavras | ≈ 2 min 35 s |
| 7 · Demonstração | ≈ 605 palavras | ≈ 6 min 20 s |
| 8 · Turma fictícia | ≈ 180 palavras | ≈ 1 min 35 s |
| 9 · Open University | ≈ 100 palavras | ≈ 55 s |
| 10 · O desfecho | ≈ 120 palavras | ≈ 1 min 5 s |
| 11 · Conclusão | ≈ 125 palavras | ≈ 1 min 5 s |
| 12 · Referências e encerramento | ≈ 40 palavras | ≈ 25 s |
| **Total** | **≈ 2.235 palavras** | **≈ 21 min 10 s** |

Na demonstração, ≈ 1 min 20 s são cliques e esperas: pular o tour, a
animação das etapas, passar o mouse nos grupos e abrir os filtros.

**Ensaie com cronômetro.** Os pontos de controle estão no
[`ROTEIRO.md`](ROTEIRO.md). Se no ensaio passar de 20 minutos, corte
nesta ordem: (1) na demonstração, a Olívia (≈ 35 s); no Hugo, diga só
"tem nota 58"; (2) na demonstração, a parada no grupo de Dados (≈ 15 s);
(3) no slide 6, o conector e o parágrafo das disciplinas (≈ 20 s). Os
três juntos tiram ≈ 70 s.
