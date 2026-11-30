# Documento de Semântica — DrawScript (Fase 2)

## 1. Objetivo

A Fase 2 transforma a AST gerada pelo parser em SVG depois de verificar as restrições semânticas. Se houver erro léxico, sintático ou semântico, nenhum SVG é produzido.

## 2. Mapeamento da AST para SVG

| Nó da AST | Conteúdo no SVG | Regras |
| --- | --- | --- |
| `programa` / `tela` | `<svg xmlns="http://www.w3.org/2000/svg" width="L" height="A" viewBox="0 0 L A">` | Usa `largura` e `altura` da tela. |
| `retangulo` | `<rect x="..." y="..." width="..." height="..." />` | Dimensões maiores que zero. |
| `circulo` | `<circle cx="..." cy="..." r="..." />` | Raio maior que zero. |
| `linha` | `<line x1="..." y1="..." x2="..." y2="..." />` | Liga dois pontos. |
| `grupo` | `<g> ... </g>` | Elementos filhos são gerados recursivamente em coordenadas locais. |
| Modificador `deslocamento` | `translate(X Y)` | Valores horizontal e vertical. |
| Modificador `rotacao` | `rotate(N)` | N graus em torno da origem atual do grupo. |
| `estilo` | `fill`, `stroke`, `stroke-width` | Sempre escritos, mesmo quando não declarados pelo usuário. |

## 3. Tabela de cores

| Nome DrawScript | Cor SVG |
| --- | --- |
| `preto` | `black` |
| `branco` | `white` |
| `vermelho` | `red` |
| `azul` | `blue` |
| `verde` | `green` |
| `amarelo` | `yellow` |
| `#RRGGBB` | Usa a própria string hexadecimal, sem conversão |

## 4. Padrões e decisões de projeto

- Sem preenchimento informado: `fill="none"`.
- Sem cor de traço informada: `stroke="black"`.
- Sem espessura informada: `stroke-width="1"`.
- Se o mesmo atributo for escrito várias vezes na figura, prevalece o último valor.
- Modificadores de grupo são armazenados como uma lista ordenada na AST. O `transform` reproduz essa ordem, sem reordenar `rotate` e `translate`.
- Um grupo sem modificadores produz `<g>` sem atributo `transform`.
- Grupos vazios são aceitos e geram `<g></g>` (formatado em linhas diferentes).
- Todos os elementos mantêm a ordem escrita no programa; os últimos aparecem por cima dos primeiros na renderização.
- A tela, as formas e os grupos guardam o número de linha de origem na AST.
- A verificação semântica visita todos os elementos, inclusive grupos em vários níveis, e acumula todos os erros encontrados.
- Só é gerado SVG quando as três análises anteriores terminam sem erros.
- Números inteiros e zero continuam válidos lexical e sintaticamente; a semântica rejeita zero somente nas dimensões de tela, raio de círculo e dimensões de retângulo.

## 5. Verificações semânticas

| Regra | Condição rejeitada | Mensagem |
| --- | --- | --- |
| Tela | `largura === 0` ou `altura === 0` | `linha N: a tela precisa ter largura e altura maiores que zero` |
| Círculo | `raio === 0` | `linha N: o círculo precisa ter raio maior que zero` |
| Retângulo | `largura === 0` ou `altura === 0` | `linha N: o retângulo precisa ter largura e altura maiores que zero` |

Retorno de `verificar(ast)`: `[ { linha, mensagem }, ... ]`. Vetor vazio significa ausência de erros semânticos.

## 6. Modificações em relação à Fase 1

- O `parser.js` passa a guardar `linha` em cada figura, grupo e tela.
- Os estilos podem aparecer em qualquer ordem e se repetir; vence o último.
- Os modificadores podem aparecer em qualquer ordem, inclusive mais de uma vez; a AST os guarda como uma lista para preservar a ordem exata.
- O programa `valido3.txt` da Fase 1 continha `circulo(0, 0, 0)`. Era sintaticamente válido, mas na Fase 2 é semanticamente inválido. Sua cópia na pasta `exemplos/fase2/validos/` foi ajustada para raio 20 para poder gerar SVG; o original da Fase 1 foi preservado.

## 7. Referências

- AMORIM, Marcelo. *Atividade Linguagem de Desenho — Fase 2*. https://github.com/mmamorim/AtividadeLinguagemDesenho
- AMORIM, Marcelo. *Fase 2: da AST ao SVG*. Material de aula disponibilizado em PDF.
