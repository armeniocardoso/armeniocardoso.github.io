---
title: "Lógica para Programadores: Raciocínio Dedutivo, Indutivo e Validação"
description: "Aprenda a aplicar a lógica clássica na programação, distinguindo certezas dedutivas de probabilidades indutivas para validar regras de negócio com segurança."
---

A base da programação segura reside na correta aplicação da lógica clássica. Como Engenheiros de Software, nosso trabalho exige a habilidade de distinguir certezas dedutivas de probabilidades indutivas ao validar dados reais. A lógica não é um conceito abstrato, mas a ferramenta primária para potencializar o raciocínio humano.

Muitas vezes, os dados chegam truncados ou equivocados. Ao investigar *bugs*, é comum descobrirmos que as informações do usuário estão incorretas. A distração humana ou falhas de transmissão exigem que o profissional saiba questionar e filtrar essas informações. O objetivo é produzir um resultado seguro e funcional. Para isso, precisamos dominar a arte de argumentar, deduzir e induzir.

![](./images/slide-002.webp)

## O Conceito de Lógica e as Premissas

A lógica fornece um sistema rigoroso para distinguir argumentos corretos de incorretos. Na construção de um algoritmo, buscamos a validade na estruturação das ideias.

Em um argumento lógico, cada afirmação presumida como verdadeira é chamada de premissa. Uma premissa é um fato que assumimos como verdade para construir o raciocínio. Expressões imperativas ("delete o banco de dados") e perguntas ("que horas são?") não são premissas, pois não são afirmações.

> ### 💡 Silogismo (modelo de raciocínio dedutivo) de Sócrates
>
> Para ilustrar o princípio básico da lógica dedutiva, recorremos à estrutura clássica que encadeia ideias:
>
> 1. **Premissa 1:** Todos os homens são mortais. (Verdadeiro)
> 2. **Premissa 2:** Sócrates é um homem. (Verdadeiro)
> 3. **Conclusão:** Consequentemente, Sócrates é mortal. (Verdadeiro)
>
> Se as duas primeiras frases são verdadeiras, elas levam à dedução inquestionável de que a conclusão também é. Esse é o pilar da lógica aplicada em nossos códigos.

## Validação de Regras de Negócio no Mundo Real

No desenvolvimento de um sistema, uma das fases mais críticas é o levantamento de requisitos. Como Engenheiros de Software, devemos ter atenção especial às afirmações feitas nesse momento, pois elas se transformarão nas regras de negócio da aplicação.

Imagine uma instituição de ensino solicitando um sistema de matrículas com a seguinte regra: **menores de 15 anos não podem fazer cursos noturnos**.

Na lógica de programação, essa afirmação é uma premissa considerada verdadeira. Ao implementar a funcionalidade, o algoritmo precisará validar essa regra. O sistema deve capturar a data de nascimento do aluno e verificar sua idade. Se o aluno for menor de 15 anos e o curso for noturno, a lógica interrompe o processo e exibe um erro baseado estritamente nessa regra de negócio. Aqui não importa se falta apenas um mês para o aluno completar 15 anos: a regra será aplicada.

![](./images/slide-005.webp)

## Argumentos Dedutivos, Falhas e Falácias

Trabalhamos fundamentalmente com dois tipos de raciocínio: dedutivo e indutivo. O **argumento dedutivo** é a forma mais rígida. Nele, a conclusão segue necessariamente as premissas. Se as premissas forem incontestavelmente verdadeiras, a conclusão será uma certeza absoluta.

Contudo, a argumentação dedutiva falha de duas maneiras. A primeira ocorre quando as premissas originais são falsas. Quando uma argumentação é construída sobre premissas falsas para persuadir, chamamos de **falácia**. Construir um sistema baseado em falácias resulta em um produto ineficaz.

> ### 💡 A Cachorrinha Missi
>
> Para demonstrar uma falácia baseada em uma premissa falsa, considere a caricatura lógica:
>
> 1. **Premissa 1:** Missi é o nome de uma cachorrinha.
> 2. **Premissa 2 (Falsa):** Todos os cães são marrons.
> 3. **Conclusão:** Portanto, Missi é marrom.
>
> Como a segunda premissa é factualmente incorreta, a conclusão está errada, mesmo que a estrutura do argumento pareça correta. Devemos ficar atentos a isso na coleta de dados.

A segunda falha dedutiva ocorre quando há um desvio lógico e a conclusão não decorre das premissas.

> ### 💡 A Bola de Tênis e a Terra
>
> Para ilustrar a falha por falta de correlação, analise:
>
> 1. **Premissa 1:** Todas as bolas de tênis são redondas.
> 2. **Premissa 2:** A Terra é redonda.
> 3. **Conclusão:** Portanto, a Terra é uma bola de tênis.
>
> Não há ligação causal entre as premissas, exceto o atributo isolado da forma. A lógica quebra porque a conclusão não é consequência natural das afirmações.

## Raciocínio Indutivo, Probabilidade e a Análise de Dados

Argumentos dedutivos perfeitos são raros no software, pois dependem de conhecimento incontestável. O mundo real é irregular e cheio de nuances. Para lidar com sistemas complexos, utilizamos o **raciocínio indutivo**.

Ao contrário da dedução, a indução lida com *probabilidades*. Ao coletar dados, assumimos que as afirmações têm alto nível de confiança, entrando no campo da estatística. O argumento indutivo não garante verdade absoluta, mas resulta em uma resposta altamente confiável.


Para explicar a probabilidade no raciocínio indutivo, imagine um saco com 99 bolas vermelhas e 1 preta. Tirando uma bola às cegas, a chance de ser preta é de 1%.

Se 100 pessoas tirarem uma bola, e Sara for uma delas, podemos afirmar logicamente que ela *provavelmente* tirou uma bola vermelha. Na dedução, exigiríamos certeza; na indução, operamos com a alta probabilidade de acerto.

![](./images/slide-008.webp)

Essa transição para a probabilidade exige que o programador valide premissas com dados reais, evitando suposições do senso comum.

> ### 💡 A História do Laboratório de Análises Clínicas
>
> Uma discussão em um laboratório ilustra a importância de questionar premissas com dados. Um funcionário afirmou: *"Terça-feira é o dia de maior movimento no laboratório"*.
>
> O raciocínio indutivo dele parecia brilhante: no fim de semana, as pessoas saem da dieta, logo, evitam exames na segunda-feira. Por eliminação, terça-feira seria o pico. Havia alta probabilidade de acerto.
>
> Porém, o chefe exigiu *dados* que comprovassem a afirmação. Ao rodarem *queries* no banco de dados, descobriram que a premissa estava errada. Houve uma mudança de comportamento nos últimos anos: quarta-feira e sábado haviam se tornado os dias de maior movimento.
>
> A lição para programadores é questionar premissas e extrair dados reais que apoiem ou refutem as afirmações do negócio, unindo perfeitamente a análise de dados ao raciocínio indutivo.

![](./images/slide-010.webp)

## Conclusão

A lógica é o alicerce de sistemas confiáveis. Compreender a diferença entre o raciocínio dedutivo (certezas inquestionáveis) e o indutivo (probabilidades do mundo real) é o que separa um mero codificador de um Engenheiro de Software. Nunca aceite premissas cegamente: valide suas regras de negócio, evite falácias lógicas e deixe que os dados guiem suas conclusões.

## Compartilhe Sua Visão nos Comentários

> 🌟 Você já se deparou com alguma "verdade absoluta" no levantamento de requisitos que não resistiu à análise dos dados, provando ser uma grande falácia? Compartilhe sua experiência nos comentários!
