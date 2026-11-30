// Parser descendente recursivo da linguagem DrawScript.
// Fase 2: inclui linhas na AST, estilos repetidos (último prevalece)
// e uma lista de modificadores de grupo na ordem em que foram escritos.
export function analisarSintatico(tokens) {
  let i = 0;
  const atual = () => tokens[i] ?? { tipo: 'EOF', lexema: '', linha: tokens.at(-1)?.linha ?? 1 };

  function esperar(tipo) {
    const encontrado = atual();
    if (encontrado.tipo !== tipo) {
      const descricao = encontrado.tipo === 'EOF'
        ? 'fim do programa'
        : `${encontrado.tipo} (${JSON.stringify(encontrado.lexema)})`;
      throw new Error(`Erro sintático na linha ${encontrado.linha}: esperado ${tipo}, encontrado ${descricao}.`);
    }
    i++;
    return encontrado;
  }

  function numero() {
    return Number(esperar('NUM').lexema);
  }

  function argumentos(quantidade) {
    esperar('ABRE_PAREN');
    const valores = [numero()];
    for (let n = 1; n < quantidade; n++) {
      esperar('VIRG');
      valores.push(numero());
    }
    esperar('FECHA_PAREN');
    return valores;
  }

  function estilo() {
    const resultado = { preenchimento: null, traco: null, espessura: null };
    // Estilos opcionais, em qualquer ordem, podendo se repetir.
    // Para cada atributo, prevalece o último valor escrito.
    while (['PREENCHER', 'TRACO', 'ESPESSURA'].includes(atual().tipo)) {
      switch (atual().tipo) {
        case 'PREENCHER':
          esperar('PREENCHER');
          resultado.preenchimento = esperar('COR').lexema;
          break;
        case 'TRACO':
          esperar('TRACO');
          resultado.traco = esperar('COR').lexema;
          break;
        case 'ESPESSURA':
          esperar('ESPESSURA');
          resultado.espessura = numero();
          break;
      }
    }
    return resultado;
  }

  function figura() {
    const token = atual();
    esperar(token.tipo);
    if (token.tipo === 'LINHA') {
      const [x1, y1, x2, y2] = argumentos(4);
      const est = estilo();
      esperar('PV');
      return { tipo: 'linha', linha: token.linha, x1, y1, x2, y2, estilo: est };
    }
    if (token.tipo === 'CIRCULO') {
      const [x, y, raio] = argumentos(3);
      const est = estilo();
      esperar('PV');
      return { tipo: 'circulo', linha: token.linha, x, y, raio, estilo: est };
    }
    if (token.tipo === 'RETANGULO') {
      const [x, y, largura, altura] = argumentos(4);
      const est = estilo();
      esperar('PV');
      return { tipo: 'retangulo', linha: token.linha, x, y, largura, altura, estilo: est };
    }
    throw new Error(`Tipo de figura desconhecido: ${token.tipo}`);
  }

  function grupo() {
    const token = esperar('GRUPO');
    const modificadores = [];
    // MOVER e GIRAR podem ocorrer em qualquer ordem e se repetir.
    while (atual().tipo === 'MOVER' || atual().tipo === 'GIRAR') {
      if (atual().tipo === 'MOVER') {
        esperar('MOVER');
        const [horizontal, vertical] = argumentos(2);
        modificadores.push({ tipo: 'deslocamento', horizontal, vertical });
      } else {
        esperar('GIRAR');
        const [angulo] = argumentos(1);
        modificadores.push({ tipo: 'rotacao', angulo });
      }
    }
    esperar('ABRE_CHAVE');
    const elementos = listaDeElementos();
    esperar('FECHA_CHAVE');
    return { tipo: 'grupo', linha: token.linha, modificadores, elementos };
  }

  function elemento() {
    if (atual().tipo === 'GRUPO') return grupo();
    if (['LINHA', 'CIRCULO', 'RETANGULO'].includes(atual().tipo)) return figura();
    const encontrado = atual();
    throw new Error(`Erro sintático na linha ${encontrado.linha}: esperado LINHA, CIRCULO, RETANGULO ou GRUPO, encontrado ${encontrado.tipo} (${JSON.stringify(encontrado.lexema)}).`);
  }

  function listaDeElementos() {
    const elementos = [];
    while (atual().tipo !== 'EOF' && atual().tipo !== 'FECHA_CHAVE') {
      elementos.push(elemento());
    }
    return elementos;
  }

  const inicio = esperar('TELA');
  const [largura, altura] = argumentos(2);
  esperar('PV');
  const elementos = listaDeElementos();
  esperar('EOF');
  return {
    tipo: 'programa',
    linha: inicio.linha,
    tela: { linha: inicio.linha, largura, altura },
    elementos
  };
}
