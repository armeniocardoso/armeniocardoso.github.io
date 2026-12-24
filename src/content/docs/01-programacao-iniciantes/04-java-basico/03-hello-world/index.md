---
title: "Java na Prática: Entendendo a JVM e Criando o Seu Primeiro Projeto"
description: "Descubra como o Java funciona nos bastidores, desde o Bytecode e a JVM, até a criação passo a passo do seu primeiro projeto interativo com Scanner."
---

Como Engenheiros de Software frequentemente conhecemos ferramentas com a promessa de resolver todos os problemas. Entretanto, o verdadeiro domínio tecnológico exige compreender a arquitetura que sustenta o código. Hoje desmistificaremos o funcionamento interno de Java, explorando a jornada do código da escrita à execução. Entenderemos a arquitetura da linguagem e aplicaremos essa teoria na construção do seu primeiro projeto prático e interativo.

## A Arquitetura do Java: Compilação, Bytecode e a JVM


Para compreender o valor de Java, precisamos analisar seu processo de compilação. Diferente de linguagens compiladas diretamente para código de máquina nativo (específico para cada processador e sistema operacional) Java adota um código intermediário.

Nós escrevemos o código-fonte em arquivos `.java`. Na compilação, o código passa pelo `javac` (Java Compiler). Em vez de gerar um executável engessado para Windows, Linux ou macOS, o compilador gera o **Bytecode**, armazenado em arquivos `.class`.

A grande sacada é que o arquivo `.class` contém bytecode, que não é executado diretamente pelo sistema operacional. Ele é processado pela Máquina Virtual Java (JVM - Java Virtual Machine), que pode interpretar as instruções ou compilá-las dinamicamente para código nativo por meio do compilador JIT. Assim, a JVM adapta a execução às características do ambiente em que a aplicação está rodando. 

James Gosling e sua equipe perceberam que, em vez de criar compiladores para cada sistema, poderiam criar uma máquina virtual específica para cada um. Essa máquina virtual roda exatamente o mesmo código binário (Bytecode). Existe uma JVM para Windows, Mac, Linux e Mainframes, mas o código executável gerado é único. Essa arquitetura sustenta o lema: *"Write Once, Run Anywhere"* (Escreva uma vez, rode em qualquer lugar).

### O Ecossistema: JDK e o Ambiente de Execução

Para isso tudo funcionar precisamos do **JDK - Java Development Kit**: ele traz embutido o *Runtime* (Ambiente de Execução), que interage com a JVM e faz o programa rodar. O padrão ouro na Engenharia de Software é utilizar versões de suporte prolongado e dessa forma focaremos no JDK 21 LTS (*Long-Term Support*), que garante estabilidade, atualizações de segurança e confiabilidade por vários anos.

## Criando o Primeiro Projeto no IntelliJ IDEA

Com o JDK 21 instalado, utilizaremos a IDE IntelliJ IDEA. Clique em *New Project*. Defina o nome do projeto e o local de salvamento (pasta no seu computador).

No campo *Build System*, selecione **Maven** (gerenciador de dependências e construção). A IDE gerará o arquivo `pom.xml` que representa o núcleo das configurações do projeto: ele guarda a versão do Java, o encoding e as futuras bibliotecas externas. Padronizar projetos com Maven é uma excelente prática.

Certifique-se de selecionar o JDK 21 e clique em *Create*. No painel esquerdo, navegue pela estrutura: `src > main > java`. É neste diretório que o código-fonte residirá. O `pom.xml` pode ser fechado por enquanto.

## A Estrutura de uma Classe Java

Crie o primeiro arquivo clicando com o botão direito na pasta `java`, selecione *New > Java Class* e nomeie como `Teste`. Faremos a estrutura mais simples possível, sem pacotes (packages) agora. No código gerado, notamos o uso de chaves `{ e }`, herança da linguagem C criada por Dennis Ritchie.

> ### 💡 Conjuntos Matemáticos
>
> Para compreender o uso das chaves `{}` na sintaxe do Java, basta lembrarmos das aulas de matemática na escola. Como aprendemos, as chaves são utilizadas para representar e delimitar **conjuntos**.
>
> No Java, uma classe nada mais é do que um conjunto de propriedades e métodos. Por isso, utilizamos a chave abrindo `{` para indicar o exato início da classe e a chave fechando `}` para indicar o seu fim. Todo o código que pertence àquela classe deve ser escrito estritamente dentro desse "conjunto". Esse é o seu primeiro contato prático com o conceito de encapsulamento: a delimitação clara e lógica de onde o código e os comportamentos de uma entidade começam e terminam.

## O Ponto de Partida: O Método Main

Dentro da classe `Teste`, definimos o ponto de entrada do programa: o método `main`. No IntelliJ, digite `psvm` e pressione `Tab`. A IDE escreverá a assinatura: `public static void main(String[] args)`. Não se preocupe agora com `public`, `static` ou `void`. O importante é que, dentro deste método (também delimitado por `{}`), colocaremos as primeiras instruções executadas pela JVM.

Para exibir uma mensagem, usamos `System.out.println`. O `System` representa o sistema, `out` a saída padrão (monitor) e `println` imprime a mensagem pulando uma linha.

Digite `sout` e pressione `Tab`. Dentro dos parênteses, abra aspas duplas (representando uma *String*) e digite: `"Hello Java World"`.

Clique no ícone verde de execução ou use `Shift + F10`. A IDE acionará o processo de compilação, que utilizará o `javac` para gerar o bytecode. Em seguida, a JVM carregará e executará o programa, interpretando as instruções e podendo compilá-las dinamicamente para código nativo. O resultado será exibido no terminal inferior.

```java

public class Teste {

    public static void main(String[] args) {

        //Primeiro programa
        System.out.println("Hello Java World!");

    }

}
```

## Interatividade: Capturando Dados com Scanner

Para tornar o projeto interativo, comente a linha do `System.out.println` com `//`. O compilador a ignorará.

Para ler dados do teclado, usaremos a classe `Scanner`. Digite `Scanner` no `main` e pressione `Ctrl + Barra de Espaço`. A IDE completará a palavra e adicionará a importação (`import java.util.Scanner;`) no topo. Toda vez que você precisar da "ajuda" da IDE, basta pressionar `Ctrl + Barra de Espaço` que algo vai acontecer no contexto que você estiver. No caso do `Scanner` era para autocompletar com o código e o `import java.util.Scanner;` no topo.

Crie a variável `entrada`: `Scanner entrada = new Scanner(System.in);`. Enquanto `System.out` é a saída, `System.in` é a entrada padrão (teclado). O `Scanner` gerencia esse fluxo.

Interaja com o usuário usando `System.out.print("Digite seu nome: ");` (sem o `ln`). O cursor aguardará na mesma linha.

Armazene a digitação declarando: `String nome = entrada.nextLine();`. O método `nextLine()` pausa o programa até o usuário pressionar `Enter`, guardando o texto na variável `nome`.

Exiba uma mensagem concatenando o texto fixo com a variável: `System.out.println("Bem-vindo ao mundo Java, " + nome);`.

Execute com `Shift + F10`. O terminal pedirá seu nome e responderá com a saudação. Você criou um fluxo completo de entrada, processamento e saída!

```java
import java.util.Scanner;

public class Teste {

    public static void main(String[] args) {

        //Primeiro programa
        //System.out.println("Hello Java World!");

        //Segundo programa
        Scanner entrada = new Scanner(System.in);
        System.out.print("Digite seu nome: ");
        String nome = entrada.nextLine();
        System.out.println("Seja muito bem vindo, " + nome);
    }

}
```

## Conclusão

Fomos além do "Hello World". Compreendemos que o Java compila para bytecode, executado pela JVM por meio de interpretação e compilação dinâmica. Essa arquitetura permite a portabilidade das aplicações entre diferentes sistemas operacionais e plataformas compatíveis. Vimos a importância do JDK e do Maven. Na prática, usamos a analogia dos conjuntos matemáticos para entender classes, dominamos o método `main` e criamos interatividade com `Scanner` e `System.in`. Com essa base, você está pronto para lógicas complexas. A Engenharia de Software recompensa quem entende os fundamentos.

## Compartilhe Sua Experiência nos Comentários

> 🌟 **E agora, um desafio para você:** Pensando no conceito de "Write Once, Run Anywhere" e no uso do Bytecode, qual você imagina ser o principal desafio de performance que os engenheiros de Java tiveram que superar ao longo dos anos em comparação com linguagens compiladas nativamente (como C++)? Compartilhe sua visão e raciocínio nos comentários abaixo!


