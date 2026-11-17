import { regras } from "./tokens.js";

export function analisarLexico(texto) {
  const tokens = [];
  const erros = [];
  let pos = 0;
  let linha = 1;

  while (pos < texto.length) {
    let achou = false;

    for (const regra of regras) {
      regra.padrao.lastIndex = pos;
      const resultado = regra.padrao.exec(texto);
      if (resultado === null) continue;

      const lexema = resultado[0];
      if (!regra.ignorar) {
        tokens.push({ tipo: regra.tipo, lexema, linha });
      }
      // Continua contando linhas mesmo nos comentários e espaços ignorados.
      linha += (lexema.match(/\n/g) || []).length;
      pos += lexema.length;
      achou = true;
      break;
    }

    if (!achou) {
      const inicio = pos;
      const linhaErro = linha;
      // Regra solicitada: registrar o trecho inteiro até o próximo espaço.
      while (pos < texto.length && !/\s/.test(texto[pos])) pos++;
      erros.push({ linha: linhaErro, lexema: texto.slice(inicio, pos) });
    }
  }

  tokens.push({ tipo: "EOF", lexema: "", linha });
  return { tokens, erros };
}
