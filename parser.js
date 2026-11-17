// Parser descendente recursivo: cada função corresponde a uma regra da gramática.
export function analisarSintatico(tokens) {
  let i = 0;
  const atual = () => tokens[i] ?? { tipo: "EOF", lexema: "", linha: tokens.at(-1)?.linha ?? 1 };

  function esperar(tipo) {
    const encontrado = atual();
    if (encontrado.tipo !== tipo) {
      const descricao = encontrado.tipo === "EOF"
        ? "fim do programa"
        : `${encontrado.tipo} (${JSON.stringify(encontrado.lexema)})`;
      throw new Error(`Erro sintático na linha ${encontrado.linha}: esperado ${tipo}, encontrado ${descricao}.`);
    }
    i++;
    return encontrado;
  }

  function numero() {
    return Number(esperar("NUM").lexema);
  }

  function argumentos(quantidade) {
    esperar("ABRE_PAREN");
    const valores = [numero()];
    for (let n = 1; n < quantidade; n++) {
      esperar("VIRG");
      valores.push(numero());
    }
    esperar("FECHA_PAREN");
    return valores;
  }

  function estilo() {
    // Ordem fixa: preencher -> traco -> espessura; todos opcionais.
    const resultado = { preenchimento: null, traco: null, espessura: null };
    if (atual().tipo === "PREENCHER") {
      esperar("PREENCHER");
      resultado.preenchimento = esperar("COR").lexema;
    }
    if (atual().tipo === "TRACO") {
      esperar("TRACO");
      resultado.traco = esperar("COR").lexema;
    }
    if (atual().tipo === "ESPESSURA") {
      esperar("ESPESSURA");
      resultado.espessura = numero();
    }
    return resultado;
  }

  function figura() {
    const tipo = atual().tipo;
    esperar(tipo);

    if (tipo === "LINHA") {
      const [x1, y1, x2, y2] = argumentos(4);
      const est = estilo();
      esperar("PV");
      return { tipo: "linha", x1, y1, x2, y2, estilo: est };
    }
    if (tipo === "CIRCULO") {
      const [x, y, raio] = argumentos(3);
      const est = estilo();
      esperar("PV");
      return { tipo: "circulo", x, y, raio, estilo: est };
    }
    if (tipo === "RETANGULO") {
      const [x, y, largura, altura] = argumentos(4);
      const est = estilo();
      esperar("PV");
      return { tipo: "retangulo", x, y, largura, altura, estilo: est };
    }
    throw new Error("Tipo de figura desconhecido: " + tipo);
  }

  function grupo() {
    esperar("GRUPO");
    let deslocamento = null;
    let rotacao = null;
    if (atual().tipo === "MOVER") {
      esperar("MOVER");
      const [horizontal, vertical] = argumentos(2);
      deslocamento = { horizontal, vertical };
    }
    if (atual().tipo === "GIRAR") {
      esperar("GIRAR");
      rotacao = argumentos(1)[0];
    }
    esperar("ABRE_CHAVE");
    const elementos = listaDeElementos();
    esperar("FECHA_CHAVE");
    return { tipo: "grupo", modificadores: { deslocamento, rotacao }, elementos };
  }

  function elemento() {
    if (atual().tipo === "GRUPO") return grupo();
    if (["LINHA", "CIRCULO", "RETANGULO"].includes(atual().tipo)) return figura();
    const encontrado = atual();
    throw new Error(
      `Erro sintático na linha ${encontrado.linha}: esperado LINHA, CIRCULO, RETANGULO ou GRUPO, encontrado ${encontrado.tipo} (${JSON.stringify(encontrado.lexema)}).`
    );
  }

  function listaDeElementos() {
    const elementos = [];
    while (atual().tipo !== "EOF" && atual().tipo !== "FECHA_CHAVE") {
      elementos.push(elemento());
    }
    return elementos;
  }

  // A tela é obrigatória, aparece apenas uma vez, no início do programa.
  esperar("TELA");
  const [largura, altura] = argumentos(2);
  esperar("PV");
  const elementos = listaDeElementos();
  esperar("EOF");
  return { tipo: "programa", tela: { largura, altura }, elementos };
}
