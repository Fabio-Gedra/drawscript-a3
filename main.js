import { analisarLexico } from "./lexer.js";
import { analisarSintatico } from "./parser.js";

const exemplo = `tela(400, 300);
// Corpo do carro
retangulo(50, 150, 200, 60) preencher azul;
grupo mover(70, 190) {
  circulo(0, 0, 25) preencher preto;
  grupo girar(45) {
    linha(0, 0, 20, 0) traco branco espessura 2;
  }
}`;

document.getElementById("entrada").value = exemplo;

function analisar() {
  const texto = document.getElementById("entrada").value;
  const tokensEl = document.getElementById("tokens");
  const saidaEl = document.getElementById("saida");
  const astEl = document.getElementById("ast");

  const { tokens, erros } = analisarLexico(texto);
  tokensEl.textContent = tokens
    .map(t => `linha ${t.linha}  ${t.tipo.padEnd(13)} ${JSON.stringify(t.lexema)}`)
    .join("\n");
  astEl.textContent = "—";

  if (erros.length > 0) {
    saidaEl.textContent = erros
      .map(e => `Erro léxico na linha ${e.linha}: trecho inválido ${JSON.stringify(e.lexema)}`)
      .join("\n");
    return; // Não tenta analisar a sintaxe quando existe erro léxico.
  }

  try {
    const ast = analisarSintatico(tokens);
    saidaEl.textContent = "Análise léxica e sintática concluída: programa válido.";
    astEl.textContent = JSON.stringify(ast, null, 2);
  } catch (erro) {
    saidaEl.textContent = erro.message;
  }
}

document.getElementById("botao").addEventListener("click", analisar);
analisar();
