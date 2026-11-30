// Gerador recursivo de SVG a partir da AST do DrawScript.
// Deve ser chamado apenas após verificar(ast) retornar um vetor vazio.
const CORES = {
  preto: 'black',
  branco: 'white',
  vermelho: 'red',
  azul: 'blue',
  verde: 'green',
  amarelo: 'yellow'
};

function corSVG(cor, padrao) {
  if (cor == null) return padrao;
  if (/^#[0-9A-Fa-f]{6}$/.test(cor)) return cor;
  if (Object.hasOwn(CORES, cor)) return CORES[cor];
  throw new Error(`Cor não reconhecida na AST: ${cor}`);
}

function atributosEstilo(elemento) {
  const estilo = elemento.estilo ?? {};
  const fill = corSVG(estilo.preenchimento, 'none');
  const stroke = corSVG(estilo.traco, 'black');
  const espessura = estilo.espessura ?? 1;
  return `fill="${fill}" stroke="${stroke}" stroke-width="${espessura}"`;
}

function transformacao(modificadores) {
  return modificadores.map(mod => {
    if (mod.tipo === 'deslocamento') {
      return `translate(${mod.horizontal} ${mod.vertical})`;
    }
    if (mod.tipo === 'rotacao') {
      return `rotate(${mod.angulo})`;
    }
    throw new Error(`Modificador desconhecido: ${mod.tipo}`);
  }).join(' ');
}

function gerarElemento(elemento, nivel) {
  const recuo = '  '.repeat(nivel);
  const estilo = elemento.tipo !== 'grupo' ? atributosEstilo(elemento) : '';

  switch (elemento.tipo) {
    case 'linha':
      return `${recuo}<line x1="${elemento.x1}" y1="${elemento.y1}" x2="${elemento.x2}" y2="${elemento.y2}" ${estilo}/>`;
    case 'circulo':
      return `${recuo}<circle cx="${elemento.x}" cy="${elemento.y}" r="${elemento.raio}" ${estilo}/>`;
    case 'retangulo':
      return `${recuo}<rect x="${elemento.x}" y="${elemento.y}" width="${elemento.largura}" height="${elemento.altura}" ${estilo}/>`;
    case 'grupo': {
      const transform = transformacao(elemento.modificadores);
      const atributo = transform ? ` transform="${transform}"` : '';
      const filhos = elemento.elementos.map(filho => gerarElemento(filho, nivel + 1));
      return [`${recuo}<g${atributo}>`, ...filhos, `${recuo}</g>`].join('\n');
    }
    default:
      throw new Error(`Tipo de nó desconhecido: ${elemento.tipo}`);
  }
}

export function gerarSVG(ast) {
  const { largura, altura } = ast.tela;
  const cabecalho = `<svg xmlns="http://www.w3.org/2000/svg" width="${largura}" height="${altura}" viewBox="0 0 ${largura} ${altura}">`;
  const elementos = ast.elementos.map(elemento => gerarElemento(elemento, 1));
  return [cabecalho, ...elementos, '</svg>'].join('\n');
}
