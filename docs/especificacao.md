# Especificação — DrawScript (Fase 1)

> Documento de trabalho. Revisar com o grupo e **exportar para PDF ou Word** antes da entrega.

## 1. Descrição da linguagem
DrawScript é uma linguagem textual simples para descrever uma tela com formas geométricas. Na Fase 1, os comandos não são desenhados: lexer e parser verificam o programa e geram uma AST em JSON.

### Programa de exemplo 1
```text
tela(400, 300);
retangulo(50, 150, 200, 60) preencher azul;
circulo(100, 180, 25) traco preto espessura 2;
```

### Programa de exemplo 2
```text
tela(400, 300);
grupo mover(70, 190) {
  circulo(0, 0, 25) preencher preto;
  grupo girar(45) {
    linha(0, 0, 20, 0) traco branco espessura 2;
  }
}
```

## 2. Especificação léxica

Padrões apresentados de forma conceitual; a implementação usa a flag `y` para garantir correspondência na posição atual e final de palavra após palavras-chave.

| Token | Regex / padrão | Descrição |
| --- | --- | --- |
| TELA | `tela` | inicia o programa |
| LINHA | `linha` | linha, com quatro números |
| CIRCULO | `circulo` | círculo, com três números |
| RETANGULO | `retangulo` | retângulo, com quatro números |
| GRUPO | `grupo` | início de agrupamento |
| MOVER | `mover` | deslocamento do grupo |
| GIRAR | `girar` | rotação do grupo |
| PREENCHER | `preencher` | cor de preenchimento |
| TRACO | `traco` | cor do traço |
| ESPESSURA | `espessura` | espessura do traço |
| COR | `preto\|branco\|vermelho\|azul\|verde\|amarelo\|#[0-9A-Fa-f]{6}` | cores aceitas |
| NUM | `[0-9]+` | inteiro sem sinal, incluindo zero |
| ABRE_PAREN | `\(` | abre parêntese |
| FECHA_PAREN | `\)` | fecha parêntese |
| ABRE_CHAVE | `\{` | abre grupo |
| FECHA_CHAVE | `\}` | fecha grupo |
| VIRG | `,` | separa argumentos |
| PV | `;` | encerra declaração/figura |
| COMENTARIO | `//[^\r\n]*` | ignorado pelo lexer |
| ESPACO | `\s+` | espaços, tabulações e quebras, ignorados |
| EOF | fim da entrada | marcador gerado pelo lexer |

Palavras reservadas não podem casar com o começo de palavras maiores. Por exemplo, `linhas` não é token `LINHA` + `s`: é erro léxico. A identificação de cor hexadecimal é feita antes da identificação de números.

## 3. Especificação sintática — gramática livre de contexto

`ε` significa cadeia vazia. Maiúsculas indicam terminais (tokens).

```text
programa       → TELA ABRE_PAREN NUM VIRG NUM FECHA_PAREN PV elementos EOF
elementos      → elemento elementos | ε
elemento       → figura | grupo
figura         → LINHA ABRE_PAREN NUM VIRG NUM VIRG NUM VIRG NUM FECHA_PAREN estilo PV
               | CIRCULO ABRE_PAREN NUM VIRG NUM VIRG NUM FECHA_PAREN estilo PV
               | RETANGULO ABRE_PAREN NUM VIRG NUM VIRG NUM VIRG NUM FECHA_PAREN estilo PV
grupo          → GRUPO deslocamento rotacao ABRE_CHAVE elementos FECHA_CHAVE
deslocamento   → MOVER ABRE_PAREN NUM VIRG NUM FECHA_PAREN | ε
rotacao        → GIRAR ABRE_PAREN NUM FECHA_PAREN | ε
estilo         → preenchimento traco espessura
preenchimento  → PREENCHER COR | ε
traco          → TRACO COR | ε
espessura      → ESPESSURA NUM | ε
```

A gramática não tem recursão à esquerda e pode ser implementada com um parser descendente recursivo. Os FIRSTs das três alternativas de `figura` são distintos; grupos começam com `GRUPO`. Estilos e modificadores usam palavras-chave distintas, evitando decisões ambíguas por token.

## 4. Tipos de nós da AST

| Tipo | Campos | Significado |
| --- | --- | --- |
| programa | `tipo`, `tela`, `elementos` | raiz da AST |
| tela | `largura`, `altura` | dimensões, números |
| linha | `tipo`, `x1`, `y1`, `x2`, `y2`, `estilo` | segmento entre dois pontos |
| circulo | `tipo`, `x`, `y`, `raio`, `estilo` | círculo |
| retangulo | `tipo`, `x`, `y`, `largura`, `altura`, `estilo` | retângulo |
| grupo | `tipo`, `modificadores`, `elementos` | grupo com filhos em ordem |
| modificadores | `deslocamento`, `rotacao` | deslocamento (`horizontal`, `vertical`) e rotação (número), opcionais |
| estilo | `preenchimento`, `traco`, `espessura` | atributos opcionais, `null` se omitidos |

### Exemplo de AST
Para `tela(400, 300); circulo(50, 50, 25) preencher azul;`:

```json
{
  "tipo": "programa",
  "tela": { "largura": 400, "altura": 300 },
  "elementos": [
    {
      "tipo": "circulo", "x": 50, "y": 50, "raio": 25,
      "estilo": { "preenchimento": "azul", "traco": null, "espessura": null }
    }
  ]
}
```

## 5. Decisões de projeto

- **Tela:** uma única declaração, obrigatória no começo, seguida de `;`.
- **Inteiros:** sem sinal, inclusive `0`; zeros à esquerda aceitos (`05` torna-se número `5` na AST).
- **Atributos:** todos opcionais, em ordem fixa `preencher`, `traco`, `espessura`; repetição gera erro sintático.
- **Grupos:** podem ser vazios; não precisam de `;` depois da chave final; podem conter outros grupos.
- **Modificadores:** opcionais, permitidos apenas em grupos, na ordem `mover` e depois `girar`; não podem ser repetidos.
- **Comentários:** começam por `//`, evitando conflito com cor hexadecimal `#RRGGBB`.
- **Semântica:** fase 1 não verifica largura/altura/raio/espessura iguais a zero, nem aplica transformações geométricas.
- **Erros:** erros léxicos são coletados antes de qualquer análise sintática; o parser interrompe no primeiro erro; uma AST só aparece se não houver erros.
- **AST:** números ficam como `number` (não strings); filhos de grupos e modificadores preservam a ordem textual escolhida.

## 6. Referências
- Marcelo Amorim. *Tutorial do analisador Robôx*. https://github.com/mmamorim/tutorial-robox-parser
