import { analisarLexico } from './lexer.js';
import { analisarSintatico } from './parser.js';
import { verificar } from './semantica.js';
import { gerarSVG } from './gerador.js';
import { desenharSVG, baixarSVG, baixarPNG } from './svg.js';

const exemplo = `tela(400, 300);
// Carro simples
retangulo(50, 150, 200, 60) preencher azul;
grupo mover(70, 190) {
  circulo(0, 0, 25) preencher preto;
  grupo girar(45) {
    linha(0, 0, 20, 0) traco branco espessura 2;
  }
}
grupo mover(200, 190) {
  circulo(0, 0, 25) preencher preto;
}`;

const entrada = document.getElementById('entrada');
const tokensEl = document.getElementById('tokens');
const saidaEl = document.getElementById('saida');
const astEl = document.getElementById('ast');
const svgEl = document.getElementById('codigo-svg');
const desenhoEl = document.getElementById('desenho');
const botaoSVG = document.getElementById('baixar-svg');
const botaoPNG = document.getElementById('baixar-png');
let svgAtual = null;

entrada.value = exemplo;

function limparResultadoVisual() {
  svgAtual = null;
  astEl.textContent = '—';
  svgEl.textContent = '—';
  desenhoEl.replaceChildren();
  botaoSVG.disabled = true;
  botaoPNG.disabled = true;
}

function analisar() {
  limparResultadoVisual();
  const texto = entrada.value;
  const { tokens, erros } = analisarLexico(texto);

  tokensEl.textContent = tokens
    .map(t => `linha ${t.linha}  ${t.tipo.padEnd(13)} ${JSON.stringify(t.lexema)}`)
    .join('\n');

  if (erros.length) {
    saidaEl.textContent = erros
      .map(e => `Erro léxico na linha ${e.linha}: trecho inválido ${JSON.stringify(e.lexema)}`)
      .join('\n');
    return;
  }

  try {
    const ast = analisarSintatico(tokens);
    astEl.textContent = JSON.stringify(ast, null, 2);

    const errosSemanticos = verificar(ast);
    if (errosSemanticos.length) {
      saidaEl.textContent = errosSemanticos
        .map(e => `Erro semântico na linha ${e.linha}: ${e.mensagem}.`)
        .join('\n');
      return;
    }

    const gerado = gerarSVG(ast);
    desenharSVG(gerado, desenhoEl);
    svgAtual = gerado;
    svgEl.textContent = gerado;
    botaoSVG.disabled = false;
    botaoPNG.disabled = false;
    saidaEl.textContent = 'Análises léxica, sintática e semântica concluídas: SVG gerado com sucesso.';
  } catch (erro) {
    saidaEl.textContent = erro.message;
  }
}

document.getElementById('botao').addEventListener('click', analisar);
botaoSVG.addEventListener('click', () => {
  if (svgAtual !== null) baixarSVG(svgAtual);
});
botaoPNG.addEventListener('click', async () => {
  if (svgAtual !== null) {
    try {
      await baixarPNG(svgAtual);
    } catch (erro) {
      saidaEl.textContent = `Erro ao exportar PNG: ${erro.message}`;
    }
  }
});

analisar();
