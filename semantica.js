// Verificação semântica: recebe a AST e devolve TODOS os erros encontrados.
// Formato: [ { linha, mensagem }, ... ]. Um vetor vazio significa sucesso.
export function verificar(ast) {
  const erros = [];
  const tela = ast.tela;

  if (tela.largura === 0 || tela.altura === 0) {
    erros.push({
      linha: tela.linha,
      mensagem: 'a tela precisa ter largura e altura maiores que zero'
    });
  }

  function visitar(elementos) {
    for (const elemento of elementos) {
      if (elemento.tipo === 'circulo' && elemento.raio === 0) {
        erros.push({ linha: elemento.linha, mensagem: 'o círculo precisa ter raio maior que zero' });
      } else if (elemento.tipo === 'retangulo' && (elemento.largura === 0 || elemento.altura === 0)) {
        erros.push({ linha: elemento.linha, mensagem: 'o retângulo precisa ter largura e altura maiores que zero' });
      } else if (elemento.tipo === 'grupo') {
        visitar(elemento.elementos); // percorre inclusive os grupos aninhados
      }
    }
  }

  visitar(ast.elementos);
  return erros;
}
