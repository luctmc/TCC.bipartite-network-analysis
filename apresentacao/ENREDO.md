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
> | Modelo | Slide | Assunto | Seção do TCC |
> |---|---|---|---|
> | Capa | 1 | título, grupo, orientador | — |
> | Introdução | 2 | o problema, a ideia e o objetivo | 1 |
> | Fundamentação | 3 | alunos e materiais: grafo bipartido e projeção | 2.1 e 2.2 |
> | | 4 | comunidades e modularidade: o clube de caratê | 2.3 |
> | | 5 | Louvain e Girvan–Newman | 2.3 e 3.3 |
> | | 6 | centralidade: as famílias florentinas | 2.4 e 3.5 |
> | Resultados | 7 | o edugraph ao vivo, com as partes técnicas | 3 a 3.5 |
> | | 8 | turma fictícia: Tabela 4 e o teste contra o acaso | 3.1 e 3.6 |
> | | 9 | a base real: OULAD | 3.6 |
> | | 10 | o desfecho e as disciplinas | 3.4 e 3.6 |
> | Conclusão | 11 | objetivo atendido, limitações e próximos passos | 4 |
> | Referências | 12 | as 43 do TCC | Referências |
> | Encerramento | — | perguntas | — |
>
> **Tudo o que a fala diz está no texto final do TCC**
> (`TCC_Grupo_16.docx`, 28/11/2026). Em 01/12/2026, uma comparação entre
> o enredo, o TCC e o software mostrou trechos que não estavam no texto,
> e o grupo decidiu que a apresentação segue o TCC, que já está fechado.
> Saíram os números do Inep, o exemplo dos seis alunos e os resultados do
> OULAD que o texto não traz (as turmas FFF e DDD, a matrícula 0,773
> contra 0,781, o achado da ponderação, o 94% dos 197 e as faixas do
> meio). O "Na tela" de cada slide diz de que seção do TCC ele vem. A
> única coisa que não está no texto são os nomes dos três alunos da
> demonstração (Alice, Olívia e Hugo): eles aparecem na tela ao vivo e
> conferem com o software.
>
> **O contexto continua vindo primeiro.** A fundamentação usa os
> exemplos do próprio TCC, do mais concreto ao mais técnico: cinco alunos
> e quatro materiais do ambiente virtual (Figuras 1 e 2), o clube de
> caratê de Zachary e as famílias florentinas. Nos resultados, a
> demonstração ao vivo é onde entram as partes técnicas do sistema.
>
> **Tempo:** a fala soma ≈ 2.100 palavras. Contada a **120
> palavras por minuto**. um ritmo bem calmo. e somados os cliques e as
> esperas da demonstração. dá **≈ 19 min 55 s**. No ritmo normal de
> fala. perto de 135 palavras por minuto. fica em **≈ 18 min**. Para
> não depender disso. o roteiro tem um ponto de controle na
> demonstração: se o relógio passar de 11:45 ao chegar no
> painel de resultado. pule a Olívia (≈ 35 s). A conta por slide está no
> fim.
>
> **Como ler:**
> - **Na tela** diz o que o slide precisa mostrar para a fala fazer
>   sentido. As figuras e tabelas citadas são as do TCC; as da
>   demonstração, do próprio sistema.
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
> **Atenção:** a partir de 30/11/2026 este enredo não alimenta mais as
> notas do `index.html`, e não usa o formato ``**Na tela:** `id` `` que o
> `aplicar_enredo.py` lê: rodar o script agora não muda nada. A
> apresentação HTML ainda tem conteúdo que não está no TCC (o Inep, o
> exemplo dos seis alunos e números extras; ver T-OBS-08). Use-a só como
> reserva da demonstração (tecla D), não para mostrar slides.

---

## Quem fala o quê (sugestão)

O texto não depende disso; o grupo decide no ensaio. Uma divisão que
deixa cada um com 5 a 7 minutos e com começo, meio e fim próprios:

| Bloco | Slides | Tempo |
|---|---|---|
| **Primeira voz:** o problema, a ideia e as comunidades | 1 a 5 | ≈ 7 min 10 s |
| **Segunda voz:** a centralidade e o sistema (quem pilota o computador) | 6 e 7 | ≈ 7 min 25 s |
| **Terceira voz:** os resultados e o fecho | 8 a 12 e encerramento | ≈ 5 min 20 s |

A troca de voz é um bom lugar para respirar: quem entra repete a última
ideia de quem saiu ("Falta o lugar de cada vértice…").

---

## Slide 1 · Capa · ≈ 40 s

**Na tela:** título do TCC, os três nomes com RA e o orientador.
*[Se a capa tiver a imagem da rede de alunos (a `synthetic_v1`, Figura 8
do TCC), use a segunda metade da fala; se não, pare em "Valdo".]*

Boa noite a todos. Nós somos o Grupo 16, os nossos nomes estão aí na
tela, e o nosso trabalho é sobre análise topológica e detecção de
comunidades em redes complexas, com orientação do professor Clayton
Valdo. Essa imagem é um mapa de alunos. Cada pontinho é um aluno, e cada
cor é um grupo que o nosso sistema encontrou sozinho. A ideia é que, até
o final, todo mundo aqui consiga ler esse mapa.

---

## Slide 2 · Introdução · ≈ 1 min 20 s

**Na tela:** o problema (dados educacionais parados ou lidos só por
estatística descritiva; modelos de previsão como caixas-pretas, Romero;
Ventura, 2010); a ideia (dados educacionais são relações e formam um
grafo bipartido; Barabási, 2016); o objetivo, com os quatro passos; as
duas aplicações (gestão pedagógica e pesquisa). Seção 1 do TCC.

Vou começar pelo problema. As instituições de ensino acumulam muitos
dados, como matrículas, notas e acessos ao ambiente virtual. Mas eles
costumam ficar parados, ou viram só estatística descritiva.

▸ E, quando alguém tenta ir além, usa inteligência artificial, com
modelos de previsão que costumam ser caixas-pretas: dão uma resposta,
mas não dizem por quê.

▸ Só que esses dados são relações: ligam alunos a disciplinas e a
materiais. E relação é o assunto da Teoria dos Grafos. Como diz
Barabási, por trás de todo sistema complexo existe uma rede.

▸ Então o nosso objetivo foi construir um sistema que encontre padrões
nesses dados só com Teoria dos Grafos, sem inteligência artificial, em
quatro passos: modelar como grafo bipartido, projetar, encontrar as
comunidades e medir a centralidade.

▸ Isso serve à gestão pedagógica e à pesquisa. E, para mostrar como
funciona, vamos a um exemplo bem pequeno.

---

## Slide 3 · Fundamentação: grafo bipartido e projeção · ≈ 2 min 10 s

**Na tela:** as Figuras 1 e 2 do TCC. A Figura 1 mostra cinco alunos
(A a E) e quatro materiais do ambiente virtual: r1 fórum (os cinco), r2
vídeo (A e B), r3 quiz (B, C e D) e r4 texto (C, D e E). A Figura 2 mostra
a projeção por contagem simples (C–D = 3) e por alocação de recursos
(A–B = 0,70; C–D = 0,87; só o fórum = 0,2). Seções 2.1 e 2.2; índice de
alocação de recursos (Zhou; Lü; Zhang, 2009).

Pensem numa turma com cinco alunos, de A a E, e quatro materiais no
ambiente virtual: um fórum, um vídeo, um quiz e um texto. ▸ Cada vez que
um aluno acessa um material, a gente traça uma linha entre os dois. Todo
mundo passou pelo fórum. O vídeo, só A e B viram.

▸ Na Teoria dos Grafos, isso tem nome. Um grafo é isso: pontos, os
vértices, ligados por linhas, as arestas. Aqui tem dois tipos de
vértice, alunos e materiais, e a aresta sempre liga um aluno a um
material, nunca dois alunos. Isso é um grafo bipartido.

▸ Para ver quais alunos se parecem, a gente tira os materiais do meio e
liga os alunos direto, sempre que acessaram algo em comum. Isso é a
projeção. E cada ligação ganha um peso. O mais simples é contar os
materiais em comum: C e D dividem três, peso 3. Só que, como todo mundo
passou pelo fórum, todo mundo fica ligado com todo mundo.

▸ A saída é a alocação de recursos: cada material vale um dividido pelo
número de alunos que o acessaram. O fórum, que os cinco viram, vale só
0,2; o vídeo, que só dois viram, vale 0,5. Dividir um material pouco
usado diz mais do que dividir o fórum. Com isso, A e B ficam com 0,70, e
quem só dividiu o fórum, com 0,2. É o índice de Zhou, Lü e Zhang, que o
sistema usa.

---

## Slide 4 · Fundamentação: comunidades e modularidade · ≈ 1 min 30 s

**Na tela:** o que é uma comunidade; a modularidade *Q* (Newman;
Girvan, 2004), que em redes com grupos costuma ficar entre 0,3 e 0,7; o
clube de caratê de Zachary (34 membros, 78 amizades): *Q* real 0,415;
redes sorteadas do mesmo tamanho com média 0,348 e máximo 0,394;
mantendo o grau de cada membro, 0,294 (σ = 0,017); *z* ≈ 7,2 (Guimerà;
Sales-Pardo; Amaral, 2004). Seção 2.3.

Com a rede pronta, a pergunta é: existem grupos? Uma comunidade é um
grupo de vértices com muitas ligações entre si e poucas com o resto.

▸ Para saber se uma divisão é boa, existe uma nota: a modularidade, o Q,
de Newman e Girvan. Ela compara as ligações que ficam dentro dos grupos
com o que se esperaria se elas fossem sorteadas ao acaso. Em redes com
grupos, costuma ficar entre 0,3 e 0,7.

▸ Só que tem uma armadilha. Vejam o clube de caratê de Zachary, um
exemplo clássico: 34 membros e 78 amizades. A rede real tem Q de 0,415.
▸ Mas, em redes sorteadas do mesmo tamanho, o Q médio foi 0,348, e
chegou a 0,394 numa delas. Bem perto.

▸ Então um Q sozinho não prova nada: é preciso comparar com o acaso.
Sorteando de novo, mas mantendo o número de amizades de cada membro, a
média cai para 0,294, e a rede real fica uns sete desvios-padrão acima.
Aí sim, os grupos são de verdade.

---

## Slide 5 · Fundamentação: Louvain e Girvan–Newman · ≈ 1 min 30 s

**Na tela:** a Tabela 2 do TCC (estratégia, critério, complexidade,
reprodutibilidade; no clube, Girvan–Newman com *Q* = 0,401 e 5 grupos,
Louvain com 0,415 e 4 grupos); a Figura 3 (as duas fases do Louvain) ou a
Figura 4 (a partição do clube); embaixo, a turma da demonstração: o
Girvan–Newman ≈ 300 vezes mais lento que o Louvain. Seções 2.3 e 3.3.

Achar a divisão de maior Q é um problema NP-completo. Então o trabalho
compara duas heurísticas, com estratégias opostas.

▸ O Girvan–Newman corta. Ele procura as ligações entre os grupos,
aquelas por onde passam mais caminhos. Remove a de maior valor,
recalcula tudo e repete. No fim, fica com o corte de maior Q.

▸ O Louvain junta. Cada vértice começa sozinho e, um de cada vez, vai
para o grupo vizinho onde o Q mais sobe. Quando ninguém mais quer mudar,
cada grupo vira um vértice só, e tudo recomeça um nível acima.

▸ No clube de caratê, a gente sabe a resposta: o clube se dividiu em
dois depois de uma briga entre o instrutor e o presidente. O Louvain, só
com as amizades, encontrou quatro grupos que respeitam essa divisão. Só
um dos 34 membros ficou do outro lado.

▸ E o custo é muito diferente: o Girvan–Newman recalcula tudo a cada
corte; o Louvain é quase linear. Na turma da demonstração, o
Girvan–Newman é umas 300 vezes mais lento.

---

## Slide 6 · Fundamentação: centralidade · ≈ 1 min 20 s

**Na tela:** as três métricas e a pergunta de cada uma (Freeman, 1977;
Bonacich, 1987); a Figura 5 e a Tabela 3 do TCC (famílias florentinas;
Padgett; Ansell, 1993; Breiger; Pattison, 1986): Médici em 1º nas três;
Guadagni e Albizzi com intermediação alta; Strozzi e Ridolfi no topo do
autovetor; os quatro papéis do sistema (seção 3.5). Seção 2.4.

Agora, o lugar de cada vértice: quem é importante nessa rede? As
métricas de centralidade respondem de jeitos diferentes.

▸ O grau é o número de ligações. ▸ A intermediação, de Freeman, mede o
quanto o vértice está no caminho entre os outros: é a ponte, o gargalo.
▸ E o autovetor, de Bonacich, valoriza quem está ligado a vértices
importantes.

▸ Elas nem sempre concordam. No exemplo clássico dos casamentos entre
famílias de Florença, no século XV, os Médici lideram nas três. Mas,
logo depois, as métricas se separam: Guadagni e Albizzi têm
intermediação alta, porque ligam a periferia ao resto; Strozzi e Ridolfi
quase não são passagem, mas estão no topo do autovetor, porque são
ligadas a famílias centrais.

▸ No sistema, essas medidas dão um papel a cada aluno: referência,
conector, ponte ou periférico. E, nas disciplinas, a intermediação mostra os gargalos do currículo.

---

## Slide 7 · Resultados: o edugraph ao vivo · ≈ 6 min 5 s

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
Python com NetworkX, uma API em FastAPI e uma interface em React. São
três módulos, Dados, Comunidades e Centralidade, que não usam o código
um do outro e só conversam por arquivos. Testes garantem essa regra e
que nenhuma biblioteca de aprendizado de máquina entra no projeto.

*[Abra o sistema. No tour, "Pular tour".]* Essa turma é inventada, um
curso de Computação gerado na hora, com três áreas: Desenvolvimento,
Infraestrutura e Dados. A área e o desfecho de cada aluno ficam num
arquivo separado, que o grafo nunca lê.

*[▶ com Louvain; pause na etapa Matrículas.]* Primeira etapa, as
matrículas. É um grafo bipartido como o do exemplo, agora com alunos e
disciplinas: alunos à esquerda, disciplinas à direita, e cada linha é
uma matrícula. Ela só vira aresta se a nota for pelo menos 50. Por isso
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
Dados.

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

> **Se o relógio permitir** (fora da contagem de tempo, nesta ordem):
>
> - *[Em "Os grupos", pare em "Banco de Dados · Modelagem de Dados".]*
>   (≈ 15 s) E este, o de Dados, concentra 5 dos 12 alunos com sinal de
>   afastamento. Se eu fosse da coordenação, começaria por aqui.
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

## Slide 8 · Resultados: turma fictícia · ≈ 1 min 30 s

**Na tela:** a Tabela 4 do TCC (mistura de 0%, 20%, 50% e 100%; *Q*,
grupos, pureza, NMI e tempo dos dois algoritmos); ao lado, o teste contra
o acaso em `synthetic_v1`: *Q* real 0,467 contra 0,208 ± 0,017 nas
redes embaralhadas, 15,4 desvios acima. Seções 3.1 e 3.6.

Nessa turma a gente sabe a resposta certa, então dá para medir o
acerto. ▸ Rodamos os dois algoritmos na mesma turma, mudando só a mistura
entre áreas, que é a chance de um aluno fazer uma disciplina de fora da
área dele. E medimos duas coisas: a pureza, quantos alunos caíram num
grupo da própria área, e a NMI, uma concordância de zero a um entre
grupos e áreas. Até 20% de mistura, o Louvain acerta as três áreas em
cheio. E mantém três grupos em todos os níveis, com pureza entre 86 e
100%, em milissegundos.

▸ O Girvan–Newman se perde antes: com 50% de mistura já faz 7 grupos;
com 100%, 28. É que ele corta só pelo número de caminhos, sem olhar o
peso, e acaba cortando dentro das áreas.

▸ E o teste contra o acaso, o mesmo do clube de caratê: numa turma
inventada maior, de 98 alunos, o Q real é 0,47, e embaralhando quem fez
o quê cai para 0,21. Quinze desvios acima.

---

## Slide 9 · Resultados: a base real, OULAD · ≈ 1 min 10 s

**Na tela:** o OULAD (Kuzilek; Hlosta; Zdrahal, 2017), mais de 28 mil
alunos; pela matrícula, 91,8% num módulo só e *Q* no mesmo nível do acaso
(amostra de 3.000 alunos); pelo ambiente virtual, a turma BBB 2013J
(1.870 alunos, 320 recursos): Louvain com alocação de recursos, 4 grupos,
*Q* = 0,08 contra 0,016 ± 0,0003 das réplicas, cerca de 5 vezes, a mais
de 200 desvios. Seção 3.6.

A base real é o OULAD, da Open University, um conjunto público com mais
de 28 mil alunos. ▸ Primeiro, ligando os alunos pela matrícula. Quase
92% deles fazem um módulo só, que é como eles chamam a disciplina. Aí o
Q real fica no mesmo nível do Q das redes sorteadas. Não há comunidades
para mostrar, e o sistema disse isso, em vez de inventar grupo.

▸ Agora, pelo ambiente virtual. Na turma do módulo BBB de 2013, com
1.870 alunos e 320 materiais, o Louvain encontrou quatro grupos, com Q
de 0,08. Parece baixo, e é, porque quase todo par de alunos acessou
algum material em comum. Mas comparado com as redes sorteadas, ele fica
cerca de cinco vezes acima do acaso, a mais de 200 desvios-padrão. Aqui,
os grupos existem.

---

## Slide 10 · Resultados: o desfecho e as disciplinas · ≈ 1 min 15 s

**Na tela:** na turma BBB 2013J, a não conclusão (reprovação ou
desistência) na faixa mais baixa e na mais alta de centralidade de
autovetor: 89% e 10%, com média de 43%; o grupo "pouco engajados", com
941 alunos e 69%; o aviso "não é previsão"; nas disciplinas, as cinco de
maior intermediação com 38,8%, contra 37,6% da base. Seções 3.4 e 3.6.

Só agora entra o desfecho, que o grafo nunca viu: quem foi aprovado,
quem reprovou e quem desistiu. ▸ Na mesma turma BBB, a gente dividiu os
alunos em quatro faixas pela centralidade de autovetor. Na faixa mais
baixa, 89% reprovaram ou desistiram. Na mais alta, 10%. A média da
turma é 43%. E, no grupo de alunos pouco engajados que o Louvain
encontrou, com 941 alunos, 69% reprovaram ou desistiram.

▸ Mas isso não é previsão. Quem desiste para de acessar o ambiente e,
claro, fica com a centralidade menor. Então o que ela mede é o
engajamento acumulado.

▸ E nas disciplinas: as cinco de maior intermediação tiveram 38,8% de
reprovação ou desistência, praticamente a taxa da base, que é 37,6%. Ou
seja, uma disciplina de passagem no currículo não é, necessariamente,
uma disciplina que reprova mais.

---

## Slide 11 · Conclusão · ≈ 1 min 5 s

**Na tela:** "o objetivo foi atendido"; os achados (implementações
conferidas com o NetworkX; Louvain × Girvan–Newman na Tabela 4; 89%
contra 10%; gargalo ≠ disciplina difícil; resultados explicados); as
quatro limitações e os quatro próximos passos da seção 4.

Voltando ao objetivo: encontrar padrões em dados educacionais só com
Teoria dos Grafos, sem inteligência artificial. Ele foi atendido.

▸ Os quatro temas da fundamentação viraram código, conferido com o
NetworkX. O Louvain reproduziu as áreas até 20% de mistura, e o
Girvan–Newman perdeu qualidade. O autovetor separou 89% de 10%. O
gargalo do currículo não é a disciplina que mais reprova. E tudo vem
explicado, com nome, papel e motivo.

▸ Os limites: o laboratório só anima redes pequenas, o Girvan–Newman não
escala, o risco foi conferido numa turma de desfecho sorteado, e a
centralidade no OULAD reflete, em parte, o engajamento. Para frente:
dados de uma instituição brasileira, a centralidade das primeiras
semanas, o peso das arestas no Girvan–Newman e novas relações, como
frequência e entregas.

---

## Slide 12 · Referências · ≈ 5 s

**Na tela:** as 43 referências do TCC, como estão na seção
"Referências bibliográficas" do texto.

Aqui estão as 43 referências do trabalho, as mesmas do texto.

---

## Encerramento · ≈ 15 s

**Na tela:** o slide de perguntas do modelo.

Bom, é isso. Agradecemos a atenção de todos, e em especial ao nosso
orientador. Agora ficamos à disposição para as perguntas.

---

## Se perguntarem

Respostas curtas, no mesmo tom. Entre colchetes, onde está o apoio no
TCC. Os números aqui também são todos do texto; quando uma resposta
precisa de algo do repositório, isso vem dito.

**"Então o sistema diz quem vai desistir?"**
Não. Ele diz quem está se afastando da turma e por quê. Os perfis são
indicadores descritivos, não previsões, e quem decide o que fazer é a
instituição. No OULAD, parte do sinal é mecânica: quem desiste para de
acessar. *[TCC, seções 3.5 e 3.6.]*

**"Por que não usar inteligência artificial, que talvez acertasse mais?"**
Talvez acertasse, mas não explicaria por quê. Os algoritmos que a gente
usa não são treinados nem usam rótulos: cada comunidade pode ser
justificada pelas arestas que a formam. E, para um coordenador chamar
um aluno para conversar, ele precisa saber o motivo. *[TCC, seção 2.3.]*

**"Esse cálculo de risco não é aprendizado de máquina?"**
Não. Não há treino: cada sinal (carga, intensidade e vínculo) é medido
em desvios-padrão em relação à turma, e o risco é a média ponderada, com
pesos de 0,35, 0,35 e 0,30 e cortes de 0,25 e 0,50, fixados antes de
olhar o desfecho. *[TCC, seção 3.5.]*

**"Por que vocês escreveram o próprio Louvain, se já existe biblioteca?"**
Porque a biblioteca não mostra o caminho: a python-louvain devolve só o
resultado final. Para a tela mostrar cada troca, escrevemos o mesmo
algoritmo de Blondel, com as duas fases: cada aluno, numa ordem fixada
pela semente, vai para o grupo vizinho que mais aumenta a modularidade;
quando ninguém mais se move, os grupos são agregados e tudo recomeça um
nível acima. A diferença é que cada movimento fica registrado.

Mas ela **não substitui a biblioteca**: nas análises da base completa, o
Louvain é o da python-louvain. A nossa versão anima o laboratório, e a
tela compara a partição dela com a da biblioteca a cada execução; na
turma padrão, a partição e o Q foram os mesmos. O Q mostrado sai sempre
da nossa implementação da modularidade, conferida com o NetworkX.
*[TCC, seção 3.3.]*

- *"E se as partições forem diferentes?"* A tela avisa. O Louvain
  depende da ordem em que visita os vértices; por isso a ordem é fixada
  pela semente, e a mesma turma dá sempre o mesmo resultado.
  *[TCC, seção 2.3.]*
- *"Por que não fizeram o Louvain à mão para tudo, então?"* A otimização
  gulosa é onde erros sutis se escondem, e uma partição errada
  comprometeria os resultados. À mão, fizemos a projeção, a modularidade
  e o autovetor, todos conferidos com o NetworkX. *[TCC, seções 3 e 4;
  a decisão está registrada no repositório, na ADR-0010.]*
- *"E o Girvan–Newman da tela?"* Esse não precisou de versão própria: o
  passo a passo usa o mesmo cálculo da biblioteca.

**"Por que o clube de caratê e as famílias florentinas?"**
São exemplos clássicos da literatura, e os dois têm uma resposta
conhecida para comparar. O clube se dividiu de verdade em dois, depois
de uma briga entre o instrutor e o presidente, então dá para ver se o
algoritmo acerta; e os Médici são conhecidos como os grandes
articuladores de Florença. *[TCC, seções 2.3 e 2.4.]*

**"O jeito de pesar as ligações muda o resultado?"**
Muda, e é por isso que o TCC discute as ponderações. Na contagem
simples, um material que a turma toda acessa conta tanto quanto um que
só dois alunos viram, e a projeção fica muito densa: no exemplo clássico
das 18 mulheres e 14 eventos de Davis, a densidade passa de 0,35 no
bipartido para 0,91 na projeção. Na alocação de recursos, o material
popular pesa menos, e o contraste entre ligações fortes e fracas
aumenta, o que ajuda a encontrar comunidades. *[TCC, seção 2.2.]*

**"Por que o Girvan–Newman se perde com a mistura?"**
Ele escolhe a aresta a cortar só pelo número de caminhos mínimos, sem o
peso; com muita mistura, acaba cortando arestas de dentro das áreas.
Considerar o peso é um dos próximos passos. *[TCC, seções 3.6 e 4.]*

**"A Tabela 4 é de uma execução só?"**
Os tempos são de uma execução, como diz o texto. O Louvain e o gerador
usam semente fixa, então a partição se repete igual; o que pode variar
é o tempo, em milissegundos. *[TCC, seção 3.6.]*

**"Por que nota mínima 50 para virar aresta?"**
É o critério de aresta, um parâmetro do sistema, e não uma regra fixa no
código. Ele faz parte da definição declarada do grafo, não de uma
inferência. Na turma padrão, 43 dos 45 alunos tiveram ao menos uma
matrícula que atendeu ao critério. *[TCC, seções 2.1, 2.4 e 3.2.]*

**"Por que procurar dentro da comunidade, e não só pela nota?"**
A comunidade mostra com quem o aluno estuda de fato e ajuda a decidir
por onde começar: na turma padrão, 5 dos 12 alunos com sinais de
afastamento estão no mesmo grupo. A nota sozinha não diz isso.
*[TCC, seção 3.5.]*

**"Não é injusto marcar um aluno como risco?"**
Por isso o motivo vem escrito, e por isso o texto chama de indicador
descritivo, não de previsão. É um convite para conversar, não um
rótulo. *[TCC, seção 3.5.]*

**"Os sinais usam a nota?"**
Usam a nota de cada matrícula: o sinal de intensidade compara essa nota
com a média da disciplina, e é daí que vem o "nota média 58, abaixo da
turma". O que nunca entra é o desfecho. *[TCC, seção 3.5.]* Se a banca
notar a frase antiga do painel ("nenhuma nota"), ela foi corrigida no
repositório em 30/11/2026 (C-OBS-17) e só aparece se o front não tiver
sido recompilado.

**"Mas a nota não entra no mapa?"**
A nota entra no critério de aresta. O que fica fora é o desfecho: se
aprovou, reprovou ou desistiu. *[TCC, seção 2.4.]*

**"Os dados dos alunos estão expostos?"**
Os dados reais são públicos, do OULAD. Os alunos com nome são
inventados, gerados na hora. *[TCC, seções 2.1 e 3.2.]*

**"Funciona na UniAnchieta?"**
O método funciona com qualquer lista de matrículas. Aplicar o sistema a
dados reais de uma instituição brasileira é o primeiro dos próximos
passos. *[TCC, seção 4.]*

**"Como vocês sabem que a implementação está certa?"**
A projeção, a modularidade e o autovetor feitos pelo grupo são
conferidos com o NetworkX por testes automatizados; na versão atual, 427
testes passaram. E o Louvain da tela é comparado com a biblioteca a cada
execução. *[TCC, seções 3.6 e 4.]*

**"Como o sistema é por dentro?"**
Três módulos de análise, Dados e Modelagem, Comunidades e Centralidade,
que não importam o código uns dos outros e conversam por arquivos num
formato fixo. Em cima deles, o Laboratório; a API em FastAPI só faz a
ponte com a interface. *[TCC, seção 3, Figura 6.]*

---

## Mais perguntas possíveis da banca

Perguntas que a banca pode fazer sobre o projeto, com respostas tiradas
do texto do TCC. Responda curto e ofereça o detalhe só se pedirem.

### Os dados

**"De onde vêm os dados utilizados no projeto?"**
De duas fontes, que nunca se misturam.

- **Dados reais: o OULAD** (*Open University Learning Analytics
  Dataset*), publicado por Kuzilek, Hlosta e Zdrahal em 2017. É público e
  reúne 32.593 estudantes em 22 ofertas de 7 módulos, com 6.364 recursos
  do ambiente virtual e 10.655.280 registros diários de interação. O
  sistema monta dois grafos bipartidos com ele: alunos × recursos do
  ambiente virtual, para os perfis de comportamento, e alunos ×
  disciplinas, para o fluxo curricular.
- **Dados fictícios: o gerador sintético**, que cria turmas com áreas
  conhecidas. A turma da demonstração é gerada na hora, com nomes
  inventados; a `synthetic_v1`, de 98 alunos, é a da Figura 8.

Se perguntarem por que a seção 2.1 diz 32.593 e a fala diz "mais de 28
mil": o 32.593 é o número do artigo do conjunto de dados, que conta
cada aluno em cada oferta; como há alunos em mais de uma oferta, os
alunos distintos passam de 28 mil, que é o número da seção 3.
*[TCC, seções 2.1, 3 e 3.2.]*

**"Por que uma base britânica, e não dados de uma instituição brasileira?"**
Porque precisávamos de uma base pública, com os acessos ao ambiente
virtual e com o desfecho de cada aluno para conferir os resultados no
fim. O OULAD tem tudo isso e é citável. Por isso não afirmamos que os
resultados valem para outras instituições, e aplicar o sistema a dados
brasileiros é o primeiro dos próximos passos. *[TCC, seções 2.1 e 4.]*

**"Vocês usaram o ambiente virtual porque a matrícula não deu grupo. Isso não é escolher o dado que dá resultado?"**
Não. Os dois grafos estavam previstos desde o início: o de alunos ×
recursos do ambiente virtual para os perfis de comportamento, e o de
alunos × disciplinas para o fluxo curricular. O critério de aresta é um
parâmetro, justamente porque critérios diferentes geram grafos
diferentes, que precisam ser comparados. E os dois passaram pelo mesmo
teste contra o acaso: pela matrícula, 91,8% dos alunos cursam um módulo
só, e o Q fica no nível do acaso; pelo ambiente virtual, fica cerca de
cinco vezes acima. O resultado da matrícula não foi escondido: está no
slide 9. *[TCC, seções 2.1 e 3.6.]*

### O método

**"No ambiente virtual o Q é 0,08, muito abaixo dos 0,3 que vocês citaram. Como dizer que há comunidades?"**
A faixa de 0,3 a 0,7 é a de redes típicas. A projeção do ambiente
virtual é quase completa, porque quase todo par de alunos acessou algum
recurso em comum, e nessa rede o Q absoluto é sempre pequeno. O que vale
é comparar com o acaso na mesma rede: 0,08 contra 0,016 ± 0,0003 das
réplicas, cerca de cinco vezes mais e a mais de 200 desvios-padrão.
*[TCC, seções 2.3 e 3.6.]*

**"O que é exatamente uma réplica nula?"**
É a mesma rede com as ligações sorteadas de novo, mantendo o número de
disciplinas de cada aluno e de alunos de cada disciplina; muda só quem
cursou o quê. Roda-se o mesmo Louvain em cada réplica e mede-se a
distância em desvios-padrão: z = (Q real − média do acaso) / desvio do
acaso. Isso é necessário porque a modularidade encontra "grupos" até em
redes aleatórias (Guimerà; Sales-Pardo; Amaral, 2004). No clube de
caratê, z ≈ 7,2; na `synthetic_v1`, 15,4, com cinco réplicas.
*[TCC, seções 2.3 e 3.1.]*

**"Validar o algoritmo numa turma que vocês mesmos geraram não é circular?"**
Seria, se o algoritmo soubesse as áreas, mas ele não sabe: a área de
cada aluno fica fora do grafo e só é cruzada com o resultado depois que
os grupos já foram encontrados. O OULAD não tem uma resposta certa
conhecida, então a turma sintética é o jeito de medir o acerto. E ela
também mostra onde o método falha: com mais mistura, o Girvan–Newman
chega a 28 grupos e a pureza do Louvain cai para 86%. A limitação que
fica, e está no TCC, é que os indicadores de risco foram conferidos numa
turma cujo desfecho também é sorteado. *[TCC, seções 3.6 e 4.]*

**"Por que medir com pureza e NMI? Não basta uma?"**
Porque elas falham em sentidos opostos. A pureza é a porcentagem de
alunos num grupo cuja maioria é da área deles, e ela não cai quando uma
área se parte em vários grupos. A NMI cai. A própria Tabela 4 mostra: com
100% de mistura, o Girvan–Newman faz 28 grupos e ainda tem 83% de
pureza, mas a NMI é de 0,44. Só com a pureza, pareceria que ele foi bem.
As duas são contas sobre partições já prontas; não há treino.
*[TCC, seção 3.6.]*

**"Por que projetar? Não dava para encontrar comunidades direto no grafo bipartido?"**
Os algoritmos de comunidades e de centralidade foram desenvolvidos, em
boa parte, para grafos com um único tipo de vértice, e a projeção é a
forma usual de conciliar as duas representações (Zhou *et al.*, 2007).
Ela tem custo, e o TCC o assume: perde informação, cada recurso vira um
bloco em que todo mundo se liga a todo mundo, e a rede fica densa. Por
isso a projeção é ponderada e todo resultado é comparado com o acaso,
como recomenda Neal (2014). *[TCC, seção 2.2.]*

**"Por que o índice de alocação de recursos, e não outra ponderação?"**
Porque ele dá menos peso ao que todo mundo acessa: cada vizinho comum
contribui com o inverso do seu grau. A alocação de recursos original de
Zhou e colegas (2007) é assimétrica e geraria uma projeção direcionada;
como a modularidade usada pressupõe grafos não direcionados, o sistema
usa a versão simétrica, o índice de Zhou, Lü e Zhang (2009). As duas
ponderações, a simples e essa, foram implementadas à mão e comparadas
com o NetworkX. *[TCC, seção 2.2, Tabela 1.]*

### Algoritmos e métricas

**"Por que o Louvain, e não o Leiden ou outro método mais recente?"**
O Louvain é a referência para otimizar a modularidade (Blondel *et al.*,
2008): é rápido e contrasta bem com o Girvan–Newman, o clássico que
divide. Conhecemos os limites dele, e eles estão no texto: o limite de
resolução, que pode juntar grupos pequenos (Fortunato; Barthélemy,
2007), e comunidades que podem sair mal conectadas, o que motivou o
Leiden (Traag; Waltman; van Eck, 2019). *[TCC, seção 2.3.]*

**"Se eu rodar tudo de novo amanhã, sai o mesmo número?"**
Sai. O Louvain depende da ordem de visita dos vértices, e por isso a
ordem é fixada por uma semente; o gerador da turma também usa semente
fixa (a turma padrão é a da semente 12). Só o tempo, em milissegundos,
muda entre execuções. *[TCC, seções 2.3, 3.3 e 3.6.]*

**"Por que o Girvan–Newman é tão mais lento?"**
Porque, a cada remoção, ele recalcula a intermediação de todas as
arestas, e o algoritmo completo chega a O(*m*²*n*); o Louvain é
aproximadamente linear em redes esparsas. Na turma padrão, ele removeu
as 337 arestas em 0,57 s, umas 300 vezes o tempo do Louvain, e a
diferença cresce com a mistura. Por isso o laboratório limita o
Girvan–Newman a redes de até 1.500 arestas, e, na base completa, a
execução tem tempo máximo e registra a melhor partição encontrada até
ali. *[TCC, seções 2.3, 3.3 e 4.]*

**"Por que a intermediação não usa o peso das ligações direto?"**
Porque, no cálculo de caminho mínimo, o peso é lido como distância, e o
nosso peso é afinidade: usá-lo direto inverteria o sentido da métrica.
O TCC discute as duas saídas (Opsahl; Agneessens; Skvoretz, 2010): contar
os caminhos em saltos ou converter o peso em distância, por exemplo com
1/peso (Newman, 2001). Em redes muito grandes, a intermediação pode ser
estimada com uma amostra de pivôs (Brandes; Pich, 2007).
*[TCC, seção 2.4.]*

**"Por que implementar o autovetor à mão, e o que é esse A + I?"**
O autovetor é uma das três partes feitas à mão, junto com a projeção e a
modularidade, e é conferido com o NetworkX. O cálculo usa o método da
potência. Em grafos com estrutura bipartida, se λ é autovalor, −λ também
é, e a iteração fica oscilando entre dois vetores. Iterar sobre A + I
desloca os autovalores em uma unidade sem mudar os autovetores, e a
iteração converge. *[TCC, seções 2.4 e 3.4.]*

### Resultados e limites

**"As disciplinas de maior intermediação não reprovam mais. Então a métrica falhou?"**
Não. A intermediação mede a posição da disciplina no currículo, não a
dificuldade. Nas cinco de maior intermediação do OULAD, a reprovação ou
desistência foi de 38,8%, praticamente a da base (37,6%). Na turma
padrão, a maior intermediação é a de Sistemas Operacionais (0,18), que
liga a área de Infraestrutura às de Dados e de Desenvolvimento. Um
gargalo estrutural não é uma disciplina difícil. *[TCC, seções 3.4 e 4.]*

**"Um recurso acessado por mil alunos gera meio milhão de ligações. Como o sistema aguenta?"**
A projeção percorre só os pares que de fato têm algo em comum, sem
montar a matriz inteira, que seria inviável para dezenas de milhares de
alunos. A base completa é processada fora da interface, porque leva
horas e gera milhões de arestas. Na tela, grafos muito grandes são
reduzidos às ligações mais fortes de cada vértice, e a interface avisa
quando fez esse corte; acima de 450 arestas, ela sugere manter só as
30% mais fortes. *[TCC, seções 2.2, 3, 3.1 e 3.2.]*

**"A nota mínima não deixa de fora justamente quem reprova?"**
No grafo de alunos × disciplinas, quem não atinge a nota mínima fica
fora daquele grafo, e isso faz parte da definição declarada do grafo,
não de uma inferência. O resultado de 89% contra 10% não depende desse
corte: no grafo do ambiente virtual, a aresta é o acesso ao recurso, sem
nota. *[TCC, seções 2.1, 2.4 e 3.6.]*

**"Como vocês garantem que o desfecho não vazou para dentro do grafo?"**
O desfecho de cada aluno fica num arquivo separado, que nunca é lido na
construção do grafo e só é usado depois, para conferir os resultados. Um
teste automatizado confere essa separação. A nota pode entrar como
critério de aresta; o desfecho final (aprovado, reprovado, desistente),
nunca. *[TCC, seções 2.4, 3 e 3.6.]*

**"Por que os pesos 0,35, 0,35 e 0,30 e os cortes 0,25 e 0,50? Eles não deveriam ser calibrados com os dados?"**
Calibrar com o desfecho seria treinar um modelo com rótulos, que é o que
o trabalho deixou de fora. Os pesos e os limites foram fixados antes de
olhar os desfechos, e nenhum parâmetro é ajustado a partir deles. Por
isso os perfis são indicadores descritivos, e não previsões. Eles
apontam onde olhar; a decisão é da coordenação. *[TCC, seção 3.5.]*

**"Louvain, Girvan–Newman e centralidade já existem. Qual é a contribuição de vocês?"**
A contribuição não está em criar um algoritmo novo. Está em:

- um caminho completo, do dado educacional à explicação, com as partes
  feitas à mão (projeção, modularidade e autovetor) conferidas com o
  NetworkX;
- a validação contra o acaso, que mostrou quando não há grupo (a
  matrícula do OULAD) e quando há (o ambiente virtual);
- a comparação entre Louvain e Girvan–Newman com níveis crescentes de
  mistura (Tabela 4);
- a constatação de que um gargalo do currículo não é uma disciplina que
  reprova mais;
- resultados interpretáveis: grupos com nome, papéis e sinais com o
  motivo escrito, num laboratório que mostra o algoritmo passo a passo.

*[TCC, seções 3.6 e 4.]*

**"Por que Python e NetworkX, e não um banco de grafos ou uma biblioteca mais rápida?"**
O NetworkX é a referência acadêmica (Hagberg; Schult; Swart, 2008) e
permitiu conferir as nossas implementações contra a dele. Um banco de
grafos guarda e consulta dados; o nosso problema era a análise, e os
algoritmos seriam os mesmos. O gargalo foi a complexidade do
Girvan–Newman, não a linguagem: uma biblioteca mais rápida empurraria o
limite, mas não mudaria o O(*m*²*n*). *[TCC, seções 2.2, 2.3 e 3.]*

---

## Tempo estimado

Fala contada a 120 palavras por minuto; somam-se ≈ 2 s por clique e, na
demonstração, os cliques e as esperas do sistema.

| Slide | Fala | Com cliques e esperas |
|---|---|---|
| 1 · Capa | ≈ 75 palavras | ≈ 40 s |
| 2 · Introdução | ≈ 145 palavras | ≈ 1 min 20 s |
| 3 · Grafo bipartido e projeção | ≈ 240 palavras | ≈ 2 min 10 s |
| 4 · Comunidades e modularidade | ≈ 165 palavras | ≈ 1 min 30 s |
| 5 · Louvain e Girvan–Newman | ≈ 170 palavras | ≈ 1 min 30 s |
| 6 · Centralidade | ≈ 140 palavras | ≈ 1 min 20 s |
| 7 · Demonstração | ≈ 575 palavras | ≈ 6 min 5 s |
| 8 · Turma fictícia | ≈ 170 palavras | ≈ 1 min 30 s |
| 9 · OULAD | ≈ 130 palavras | ≈ 1 min 10 s |
| 10 · O desfecho e as disciplinas | ≈ 135 palavras | ≈ 1 min 15 s |
| 11 · Conclusão | ≈ 125 palavras | ≈ 1 min 5 s |
| 12 · Referências e encerramento | ≈ 30 palavras | ≈ 20 s |
| **Total** | **≈ 2.103 palavras** | **≈ 19 min 55 s** |

Na demonstração, ≈ 1 min 20 s são cliques e esperas: pular o tour, a
animação das etapas, passar o mouse nos grupos e abrir os filtros.

**Ensaie com cronômetro.** Os pontos de controle estão no
[`ROTEIRO.md`](ROTEIRO.md). Se no ensaio passar de 20 minutos, corte
nesta ordem: (1) na demonstração, a Olívia (≈ 35 s); no Hugo, diga só
"tem nota 58"; (2) no slide 2, a frase de Barabási (≈ 8 s); (3) no
slide 9, a explicação de por que o Q é baixo (≈ 8 s).
