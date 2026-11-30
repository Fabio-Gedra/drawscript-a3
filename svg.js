// SVG: valida o XML, exibe o desenho e permite baixar o SVG e a imagem PNG.
const SVG_NS = 'http://www.w3.org/2000/svg';

export function validarSVG(texto) {
  const documento = new DOMParser().parseFromString(texto, 'image/svg+xml');
  const erro = documento.querySelector('parsererror');
  if (erro || documento.documentElement.localName !== 'svg' || documento.documentElement.namespaceURI !== SVG_NS) {
    throw new Error('O gerador produziu um SVG inválido. ' + (erro?.textContent ?? 'Elemento <svg> ausente.'));
  }
  return documento.documentElement;
}

export function desenharSVG(texto, area) {
  const svg = validarSVG(texto);
  area.replaceChildren(document.importNode(svg, true));
}

function salvarBlob(blob, nome) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = nome;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function baixarSVG(texto, nome = 'drawscript.svg') {
  validarSVG(texto);
  salvarBlob(new Blob([texto], { type: 'image/svg+xml;charset=utf-8' }), nome);
}

export async function baixarPNG(texto, nome = 'drawscript.png') {
  const raiz = validarSVG(texto);
  const largura = Number(raiz.getAttribute('width'));
  const altura = Number(raiz.getAttribute('height'));
  if (!(largura > 0 && altura > 0) || largura > 10000 || altura > 10000) {
    throw new Error('Dimensões da imagem PNG fora dos limites permitidos.');
  }

  const blobSVG = new Blob([texto], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blobSVG);
  try {
    const imagem = new Image();
    await new Promise((resolve, reject) => {
      imagem.onload = resolve;
      imagem.onerror = () => reject(new Error('Falha ao carregar o SVG para exportar PNG.'));
      imagem.src = url;
    });

    const canvas = document.createElement('canvas');
    canvas.width = largura;
    canvas.height = altura;
    const contexto = canvas.getContext('2d');
    if (!contexto) throw new Error('O navegador não oferece suporte ao canvas 2D.');
    contexto.drawImage(imagem, 0, 0);
    const png = await new Promise((resolve, reject) => {
      canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Falha na exportação PNG.')), 'image/png');
    });
    salvarBlob(png, nome);
  } finally {
    URL.revokeObjectURL(url);
  }
}
