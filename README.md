# DrawScript — Fases 1 e 2 (A3)

## Integrantes

| Nome completo | Registro Acadêmico (RA) |
| --- | --- |
| André Stamboni | RA: 822229620 |
| Fábio Gedra Martins | RA: 823133448 |
| Igor Morais Magnani Lopes | RA: 823133187 |
| Luis Eduardo Broti Dente | RA: 82312501 |

## Objetivo

O **DrawScript** é um projeto acadêmico desenvolvido em JavaScript puro que implementa uma pequena linguagem de comandos para criação de desenhos geométricos.

O projeto foi desenvolvido em duas fases:

**Fase 1 — Análise léxica e sintática:** implementação de um analisador léxico (*lexer*) e um analisador sintático (*parser*) descendente recursivo. O programa reconhece os comandos da linguagem, identifica erros léxicos e sintáticos e gera uma Árvore Sintática Abstrata (AST) em formato JSON.

**Fase 2 — Análise semântica e geração de SVG:** ampliação do compilador com verificação semântica e geração de desenhos vetoriais em SVG a partir da AST. O programa identifica dimensões inválidas, processa formas geométricas, estilos, grupos aninhados e transformações, exibe o resultado no navegador e permite exportá-lo em SVG ou PNG.

## Tecnologias

- HTML5 e CSS3
- JavaScript (módulos ES)
- SVG (*Scalable Vector Graphics*)
- Expressões regulares
- Parser descendente recursivo

O projeto utiliza JavaScript puro, sem bibliotecas externas de análise léxica ou sintática.

## Como executar

1. Abra a pasta do projeto no Visual Studio Code.
2. Instale ou ative a extensão **Live Server**.
3. Abra `index.html` usando **Open with Live Server**.
   - Alternativamente, execute `python -m http.server 8000` na pasta do projeto e acesse `http://localhost:8000`.
4. Digite um programa na linguagem DrawScript.
5. Clique em **Analisar e desenhar**.
6. Visualize os tokens, as mensagens da análise e a AST em JSON.
7. Se o programa for válido nas análises léxica, sintática e semântica, visualize o desenho SVG gerado.
8. Use **Baixar SVG** ou **Baixar PNG** para exportar o resultado.

## Sintaxe da linguagem

Exemplo de programa DrawScript:

```text
tela(400, 300);

// Corpo de um carro
retangulo(50, 150, 200, 60) preencher azul;

grupo mover(70, 190) {
    circulo(0, 0, 25) preencher preto;

    grupo girar(45) {
        linha(0, 0, 20, 0) traco branco espessura 2;
    }
}

grupo mover(200, 190) {
    circulo(0, 0, 25) preencher preto;
}
```

### Elementos da linguagem

- **Tela:** define a largura e a altura do desenho.
- **Linha:** representa um segmento entre dois pontos.
- **Círculo:** definido pelas coordenadas do centro e pelo raio.
- **Retângulo:** definido pela posição, largura e altura.
- **Grupo:** permite reunir formas e outros grupos.
- **Modificadores:** aplicam deslocamento e rotação aos grupos.
- **Estilos:** definem preenchimento, cor e espessura do traço.

**Palavras-chave:** `tela`, `linha`, `circulo`, `retangulo`, `grupo`, `mover`, `girar`, `preencher`, `traco` e `espessura`.

**Cores:** `preto`, `branco`, `vermelho`, `azul`, `verde`, `amarelo` ou cores hexadecimais no formato `#RRGGBB`.

**Comentários:** iniciados por `//` até o final da linha.

**Números:** inteiros sem sinal, incluindo zero.

## Funcionalidades implementadas

### Fase 1

- Reconhecimento de tokens por expressões regulares.
- Identificação de erros léxicos com número da linha.
- Análise sintática utilizando gramática livre de contexto.
- Identificação de erros sintáticos com indicação do token esperado.
- Geração da AST em JSON.
- Suporte a formas geométricas e grupos aninhados.

### Fase 2

- Verificação semântica da AST.
- Identificação de dimensões inválidas com número da linha.
- Verificação de elementos dentro de grupos aninhados.
- Conversão da AST para SVG.
- Aplicação de estilos e valores padrão.
- Suporte a atributos de estilo repetidos, prevalecendo o último valor.
- Preservação da ordem dos modificadores de grupo.
- Renderização do desenho no navegador.
- Exportação dos desenhos em SVG e PNG.

## Regras adotadas

- A declaração `tela` deve ocorrer exatamente uma vez, no início do programa.
- Figuras e a declaração de tela terminam com `;`.
- Grupos utilizam `{` e `}` e não exigem `;` após o fechamento.
- Grupos podem ser vazios e permitem aninhamento.
- Os modificadores `mover` e `girar` podem ser combinados, respeitando a ordem em que foram escritos.
- Atributos de estilo podem ser repetidos, sendo considerado o último valor informado.
- Números podem conter zeros à esquerda, sendo convertidos para valores numéricos na AST.
- A análise semântica rejeita telas com largura ou altura zero, círculos com raio zero e retângulos com largura ou altura zero.
- Quando existem erros léxicos, sintáticos ou semânticos, o desenho SVG não é gerado.
- Estilos ausentes utilizam traço preto, espessura 1 e preenchimento `none`.

## Estrutura do projeto

### Arquivos principais

| Arquivo | Função |
| --- | --- |
| `index.html` | Interface do usuário e visualização do desenho |
| `main.js` | Coordenação das etapas do compilador |
| `tokens.js` | Definição dos tokens e expressões regulares |
| `lexer.js` | Análise léxica |
| `parser.js` | Análise sintática e construção da AST |
| `semantica.js` | Verificação semântica |
| `gerador.js` | Conversão da AST para SVG |
| `svg.js` | Visualização e exportação dos desenhos |

### Documentação

- `docs/especificacao.md` — especificação da linguagem da Fase 1.
- `docs/especificacao.pdf` — versão PDF da especificação.
- `docs/casos-de-teste.md` — documentação dos testes da Fase 1.
- `docs/semantica.md` — especificação semântica da Fase 2.
- `docs/semantica.pdf` — versão PDF da especificação semântica.
- `docs/casos-de-teste-fase2.md` — documentação dos testes da Fase 2.

### Exemplos e testes

**Fase 1:**
- `exemplos/validos/` — cinco programas válidos.
- `exemplos/invalidos/` — três programas inválidos.

**Fase 2:**
- `exemplos/fase2/validos/` — cinco programas válidos.
- `exemplos/fase2/invalidos/` — dois programas com erros semânticos.
- `exemplos/fase2/resultados/` — arquivos SVG e PNG gerados.
- `exemplos/fase2/desenho-final.txt` — programa do desenho final.
- `exemplos/fase2/modificadores-e-estilos.txt` — exemplo de modificadores e estilos.

## Testes

**Fase 1:** cinco programas válidos e três inválidos, contemplando reconhecimento de tokens, geração da AST e identificação de erros léxicos e sintáticos.

**Fase 2:** cinco programas válidos e dois com erros semânticos, contemplando geração de SVG, formas geométricas, estilos, grupos aninhados e validação de dimensões.

Os resultados e comportamentos esperados estão registrados nos arquivos de documentação.

## Desenho final

O projeto inclui um desenho de carro produzido com comandos DrawScript, utilizando retângulos, círculos, linhas, estilos, grupos aninhados e modificadores geométricos.

O programa-fonte e os arquivos SVG e PNG correspondentes estão disponíveis na pasta `exemplos/fase2/`.

## Referências

- [Tutorial Robôx Parser](https://github.com/mmamorim/tutorial-robox-parser)
- [Atividade Linguagem de Desenho](https://github.com/mmamorim/AtividadeLinguagemDesenho)
- [Documentação SVG — MDN](https://developer.mozilla.org/pt-BR/docs/Web/SVG)
