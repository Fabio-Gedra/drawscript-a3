# DrawScript — Fase 1 (A3)

## Integrantes
> **Preencher antes da entrega.** Não publicar com placeholders.

| Nome completo | Registro Acadêmico (RA) |
| --- | --- |
| André Stamboni | RA: 822229620 |
| Fábio Gedra Martins | RA: 823133448 |
| Igor Morais Magnani Lopes | RA: 823133187 |
| Luis Eduardo Broti Dente | RA: 82312501 |

## Objetivo
Analisador léxico e sintático em JavaScript puro de uma pequena linguagem de comandos para desenhos. Esta fase reconhece o programa e produz uma Árvore Sintática Abstrata (AST) em JSON. **Ainda não desenha as figuras**; a geração de SVG fica para a Fase 2.

## Tecnologias
HTML, CSS e JavaScript (módulos ES). Sem bibliotecas de parser.

## Como executar
1. Abra esta pasta no VS Code.
2. Instale/ative a extensão **Live Server** e abra `index.html` com **Open with Live Server**.
   - Alternativamente: na pasta do projeto, execute `python -m http.server 8000` e acesse `http://localhost:8000`.
3. Digite um programa e clique em **Analisar**.
4. Veja os tokens, a mensagem de análise e, para programas válidos, a AST em JSON.

## Sintaxe da linguagem

```text
tela(400, 300);
retangulo(50, 150, 200, 60) preencher azul;
grupo mover(70, 190) girar(45) {
  circulo(0, 0, 25) preencher preto;
}
```

Palavras-chave: `tela`, `linha`, `circulo`, `retangulo`, `grupo`, `mover`, `girar`, `preencher`, `traco` e `espessura`.
Cores: `preto`, `branco`, `vermelho`, `azul`, `verde`, `amarelo` ou `#RRGGBB`.
Comentários: `//` até o final da linha. Números: inteiros sem sinal, inclusive zero.

## Estrutura
- `index.html` — interface do usuário.
- `main.js` — coordena lexer, parser e visualização.
- `tokens.js` — lista de tokens e expressões regulares.
- `lexer.js` — análise léxica, linhas e erros.
- `parser.js` — análise sintática descendente recursiva e AST.
- `docs/especificacao.md` — descrição, tokens, gramática, AST e decisões (exportar para PDF ou Word).
- `docs/casos-de-teste.md` — casos de teste e resultados esperados.
- `exemplos/validos` e `exemplos/invalidos` — 8 programas de teste.

## Regras adotadas
- `tela` deve ocorrer exatamente uma vez, no começo.
- Estilos aparecem na ordem `preencher`, `traco`, `espessura` e são opcionais; repetição não é aceita.
- Grupos podem ser vazios; `mover` vem antes de `girar`, ambos opcionais; aninhamento é permitido.
- Números podem ter zeros à esquerda (`05` vira `5` na AST); não se valida o significado geométrico na Fase 1.
- Figuras e a declaração de tela terminam com `;`; grupos não usam `;` após `}`.

## Referência
Tutorial do professor: https://github.com/mmamorim/tutorial-robox-parser
