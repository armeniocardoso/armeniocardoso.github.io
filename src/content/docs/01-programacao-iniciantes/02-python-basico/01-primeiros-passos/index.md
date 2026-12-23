---
title: "Primeiros Passos em Python: Ambientes de Desenvolvimento e Entrada/Saída de Dados"
description: "Aprenda a configurar seu ambiente de desenvolvimento com Thonny e Google Colab, e domine os conceitos iniciais de variáveis, print e input em Python."
---

A jornada na programação começa com um passo fundamental: a transição da teoria para a prática. Antes de instruirmos o computador a resolver problemas, precisamos preparar o terreno, escolhendo as ferramentas adequadas e compreendendo como a máquina recebe, processa e devolve informações.

Neste artigo, exploraremos os alicerces do Python. Iniciaremos desmistificando ambientes de desenvolvimento acessíveis, como o Thonny e o Google Colaboratory (Colab). Em seguida, mergulharemos na sintaxe básica, entendendo como capturar dados, armazená-los em variáveis e exibi-los formatados, colocando a lógica sempre em primeiro plano.

## O Palco do Código: Escolhendo seu Ambiente de Desenvolvimento

A primeira decisão prática na programação é onde escrever o código. Entre inúmeros editores e ambientes de desenvolvimento integrados (IDE - Integrated Development Environment), a simplicidade é um requisito fundamental para iniciantes.

Uma das ferramentas mais recomendadas é o **[Thonny](https://thonny.org/)**. Trata-se de um editor Python extremamente simples, leve e fácil de instalar. Ele possui uma área principal para a escrita do script e um terminal inferior onde os resultados são exibidos imediatamente após clicar no botão "play". Essa resposta visual rápida é essencial para o aprendizado.

Se você busca flexibilidade, o **[Google Colaboratory](https://colab.research.google.com/)** (ou **Colab**) é uma alternativa revolucionária. Integrado ao seu Google Drive, ele opera inteiramente na nuvem.

A grande vantagem do Google Colab é não precisar de instalações locais. Você pode programar até pelo celular — seja no ônibus, na barca Rio-Niterói ou durante um voo. A ferramenta permite mesclar blocos de código executável com texto no mesmo documento. Se tiver dúvidas, basta gerar um link de compartilhamento e enviar para um colega ou professor, que poderá comentar diretamente no arquivo.

Para quem tem mais bagagem técnica, o **Jupyter** também é excelente. Contudo, lembre-se: nunca use o conhecimento como instrumento de vaidade. Compartilhe, ensine e ajude seus colegas a evoluírem, garantindo que sempre terá com quem trocar ideias.

## A Porta de Entrada e Saída: Comunicando-se com o Computador

Com o ambiente configurado, o próximo passo é interagir com o computador. Todo programa recebe dados (entrada), realiza operações (processamento) e devolve um resultado (saída).

O programa mais simples envolve a função `print`, o comando de saída padrão do Python. Dentro dos parênteses, colocamos uma *string* (texto). Ao executarmos o comando abaixo, o ambiente processa a instrução e exibe a mensagem na tela, validando que tudo está funcionando.

```python
print("Sejam bem vindos à CulturaTEC")
```

Porém, um programa estático tem pouca utilidade. Para torná-lo dinâmico, utilizamos a função de entrada de dados: o `input`. Enquanto o `print` mostra informações na tela, o `input` injeta dados no sistema.


Podemos usar `print("Informe seu nome: ")` e, logo abaixo, chamar o `input()`. Contudo, o dado digitado precisa ser guardado, caso contrário, será perdido. É para isso que servem as variáveis.

> ### 💡 O Conceito de Variável
>
> A variável serve para guardar um estado ou etapa do processamento para uso futuro. Quando criamos uma variável `nome` que recebe o resultado da função `input()`, obtemos o nome da pessoa e o guardamos na memória para a etapa seguinte. A função `input` captura o que foi digitado e envia para a variável até que se pressione *Enter*, encerrando a entrada de dados.

```python
#Função print: serve para exibir a saída de dados
print("Sejam bem vindos à CulturaTEC")

#Função input: serve para obter dados de entrada
print("Informe seu nome:")
nome = input()

#Função de formatação do texto de saída (resultado)
print(f"Olá, {nome}.")
```

## Manipulando Textos: Formatação em Python

Resumindo a estrutura do nosso programa:

1. primeiro, mostramos uma mensagem.
2. segundo, capturamos e armazenamos um dado.
3. terceiro, usamos o comando de exibição para processar a variável.

Para combinar textos fixos com variáveis, o Python oferece recursos poderosos. O método mais moderno e recomendado é a **F-String**. Basta colocar a letra `f` (ou `F`) imediatamente antes das aspas da *string*. Esse "F" avisa ao interpretador para processar o conteúdo, buscando variáveis isoladas entre chaves `{}`.

Se escrevermos `print(f"Olá, {nome}")`, o programa pegará o conteúdo da variável `nome` e o colocará ao lado da palavra "Olá". Se o usuário informar **Machado de Assis**, o console retornará: `Olá, Machado de Assis`.

Podemos expandir essa lógica para múltiplas variáveis, trabalhando com nome e sobrenome separadamente para combiná-los no final.

Criamos uma estrutura rápida no editor:

1. Uma variável `nome` recebe o `input` com "Informe o primeiro nome: ".
2. Uma variável `sobrenome` recebe o `input` com "Informe seu sobrenome: ".
3. Um `print` com formatação: `print(f"O escritor é {nome} {sobrenome}")`.

Para exibir o conteúdo, é obrigatório usar as chaves e o prefixo `f`. Usando o escritor **Rubem Fonseca** como exemplo, o primeiro nome vai para a variável `nome`, o sobrenome para `sobrenome`, e o `print` formata a saída substituindo as chaves pelo conteúdo exato.

```python
# A função input admite parâmetro - uma string que serve como tílulo
nome = input("Informe seu primeiro nome: ")
sobrenome = input("Informe seu sobrenome: ")

print(f"Olá, {nome} {sobrenome}")
```
Outro recurso importante é a função `format`. Em vez do `f` antes da string, utilizamos chaves vazias `{}` como marcadores de posição (*placeholders*). A leitura é feita da esquerda para a direita, associando as variáveis aos marcadores no final da string: `.format(variavel1, variavel2)`.

```python
# A função input admite parâmetro - uma string que serve como tílulo
nome = input("Informe seu primeiro nome: ")
sobrenome = input("Informe seu sobrenome: ")

#print(f"Olá, {nome} {sobrenome}")
print("Olá, {} {}".format(nome, sobrenome))
```



É preciso cuidado com a sintaxe: não é possível usar os dois métodos simultaneamente. Misturar o `f` inicial com o `.format()` final gerará um erro (que ambientes como Thonny e Colab destacam para facilitar a correção). A F-String torna o código mais simples e claro, mas a escolha fica a critério do programador.

## Por que Python? O Protagonismo do Algoritmo

Ao longo desses primeiros passos, nota-se que o Python não é complicado. Aos poucos, a linguagem deixa de estar em primeiro plano para que o **Algoritmo** assuma o protagonismo, servindo como suporte invisível para o seu raciocínio.

Escolhemos o Python por ser uma linguagem simples e ideal para praticar a lógica. Além disso, é extremamente versátil. O domínio de variáveis e formatação de dados é útil para engenheiros e analistas, sendo amplamente utilizado em scripts de sistemas operacionais, *data science*, banco de dados e desenvolvimento de software.

## Conclusão

Dar os primeiros passos na programação exige escolher um ambiente de desenvolvimento adequado à sua realidade — seja a simplicidade local do Thonny ou a mobilidade em nuvem do Google Colab. Independentemente da ferramenta, os princípios permanecem os mesmos. Compreender como capturar dados com `input`, armazená-los em variáveis e exibi-los de forma formatada com `print` e F-Strings é o alicerce sobre o qual todo software moderno é construído. A tecnologia é apenas o meio; o seu raciocínio lógico é o verdadeiro motor da inovação.

## Compartilhe Sua Experiência nos Comentários

> 🌟 Qual foi o seu maior desafio ao tentar escrever e formatar suas primeiras linhas de código em Python?








