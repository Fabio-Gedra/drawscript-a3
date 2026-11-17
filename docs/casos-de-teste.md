# Casos de teste — Fase 1

Os arquivos estão em `exemplos/validos/` e `exemplos/invalidos/`.

| Caso | Arquivo | Resultado esperado | Cobertura |
| --- | --- | --- | --- |
| V1 | `validos/valido1.txt` | Programa válido e AST com retângulo | tela e forma simples |
| V2 | `validos/valido2.txt` | Programa válido e AST com três formas | estilos e múltiplos elementos |
| V3 | `validos/valido3.txt` | Programa válido e AST | zero, comentários e hexadecimal |
| V4 | `validos/valido4.txt` | Programa válido e AST | grupos, deslocamento e rotação |
| V5 | `validos/valido5.txt` | Programa válido e AST | grupos aninhados e ordem de elementos |
| I1 | `invalidos/invalido1.txt` | Erro léxico na linha 2: trecho `circulooo(10,` | palavra desconhecida |
| I2 | `invalidos/invalido2.txt` | Erro sintático na linha 2: esperado `VIRG`, encontrado `FECHA_PAREN` | argumento ausente |
| I3 | `invalidos/invalido3.txt` | Erro sintático no fim do programa: esperado `FECHA_CHAVE`, encontrado fim do programa | chave não fechada |

**Importante:** os campos de erro devem ser conferidos executando os testes. A mensagem exata do erro léxico depende dos espaços presentes no arquivo, pois o enunciado exige o trecho até o próximo espaço.

## Conferência dos resultados

| Caso | Resultado obtido | Aprovado? |
| --- | --- | --- |
| V1 | Programa válido; AST gerada | SIM |
| V2 | Programa válido; AST gerada | SIM |
| V3 | Programa válido; AST gerada | SIM |
| V4 | Programa válido; AST gerada | SIM |
| V5 | Programa válido; AST gerada | SIM |
| I1 | Erro léxico identificado; AST não gerada | SIM |
| I2 | Erro sintático: argumento ausente; AST não gerada | SIM |
| I3 | Erro sintático: grupo não fechado; AST não gerada | SIM |

## Testes extras recomendados
- Palavra reservada prefixo de outra palavra (`linhas`).
- Atributos fora de ordem ou duplicados.
- Grupo vazio (aceito).
- Número com sinal negativo (erro léxico).
- Início sem `tela` (erro sintático).
- Cor hexadecimal inválida (erro léxico).
