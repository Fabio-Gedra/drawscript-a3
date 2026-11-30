# Casos de teste — DrawScript (Fase 2)

## Programas válidos

Cada programa foi analisado, transformado em SVG e exportado para imagem PNG em `exemplos/fase2/resultados/`.

| Caso | Entrada | Recurso coberto | Resultado esperado |
| --- | --- | --- | --- |
| V1 | `validos/valido1.txt` | Tela, retângulo, estilo padrão | SVG e PNG gerados |
| V2 | `validos/valido2.txt` | Três formas, estilos explícitos | SVG e PNG gerados |
| V3 | `validos/valido3.txt` | Coordenadas zero e cores hexadecimais | SVG e PNG gerados |
| V4 | `validos/valido4.txt` | Grupos, deslocamento, rotação e grupo vazio de modificadores | SVG e PNG gerados |
| V5 | `validos/valido5.txt` | Grupos aninhados e ordem dos elementos | SVG e PNG gerados |

**Atenção:** a cópia do V3 nesta fase usa raio 20, pois raio zero é erro semântico. A versão da Fase 1 está preservada em `exemplos/validos/valido3.txt`.

## Programas inválidos (erros semânticos)

| Caso | Entrada | Resultado esperado |
| --- | --- | --- |
| S1 | `invalidos/semantico1.txt` | 2 erros: tela com largura zero (linha 1) e retângulo com largura zero (linha 2); nenhum SVG. |
| S2 | `invalidos/semantico2.txt` | 2 erros em grupo aninhado: círculo de raio zero (linha 4) e retângulo com altura zero (linha 5); nenhum SVG. |

## Testes extras

- `modificadores-e-estilos.txt`: `girar` antes de `mover` e mais um `girar`; no SVG, `transform="rotate(30) translate(80 60) rotate(15)"`.
- Nesse mesmo caso, `preencher azul ... preencher vermelho`: o SVG utiliza `fill="red"` (vence o último).

## Desenho final

- **Programa:** `desenho-final.txt` — um carro azul com janelas, rodas e estrada.
- **Recursos exigidos:** retângulos, linhas, círculos, grupos aninhados, deslocamento e rotação.
- **Artefatos:** `resultados/desenho-final.svg` e `resultados/desenho-final.png`.

## Roteiro de conferência no VS Code

1. Abrir `index.html` com a extensão Live Server.
2. Colar cada programa de `exemplos/fase2/validos/` e clicar em **Analisar e desenhar**.
3. Confirmar ausência de erros e presença do SVG e da imagem; exportar usando os botões.
4. Testar `semantico1.txt` e `semantico2.txt`: conferir os números das linhas e **nenhuma imagem/SVG**.
5. Executar o desenho final e verificar se todas as formas aparecem corretamente.
