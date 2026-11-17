// Cada expressão tem a flag "y" (sticky): tenta casar apenas na posição atual.
// A ordem importa: comentários e espaços são descartados; palavras reservadas
// não podem reconhecer apenas o começo de palavras maiores.
const fimDePalavra = "(?![\\p{L}\\p{N}_])";
const palavra = (texto) => new RegExp(texto + fimDePalavra, "uy");

export const regras = [
  { tipo: "COMENTARIO", padrao: /\/\/[^\r\n]*/y, ignorar: true },
  { tipo: "ESPACO", padrao: /\s+/y, ignorar: true },
  { tipo: "TELA", padrao: palavra("tela") },
  { tipo: "LINHA", padrao: palavra("linha") },
  { tipo: "CIRCULO", padrao: palavra("circulo") },
  { tipo: "RETANGULO", padrao: palavra("retangulo") },
  { tipo: "GRUPO", padrao: palavra("grupo") },
  { tipo: "MOVER", padrao: palavra("mover") },
  { tipo: "GIRAR", padrao: palavra("girar") },
  { tipo: "PREENCHER", padrao: palavra("preencher") },
  { tipo: "TRACO", padrao: palavra("traco") },
  { tipo: "ESPESSURA", padrao: palavra("espessura") },
  { tipo: "COR", padrao: /#[0-9a-fA-F]{6}(?![\p{L}\p{N}_])/uy },
  { tipo: "COR", padrao: palavra("(?:preto|branco|vermelho|azul|verde|amarelo)") },
  { tipo: "NUM", padrao: /[0-9]+(?![\p{L}\p{N}_])/uy },
  { tipo: "ABRE_PAREN", padrao: /\(/y },
  { tipo: "FECHA_PAREN", padrao: /\)/y },
  { tipo: "ABRE_CHAVE", padrao: /\{/y },
  { tipo: "FECHA_CHAVE", padrao: /\}/y },
  { tipo: "VIRG", padrao: /,/y },
  { tipo: "PV", padrao: /;/y }
];
