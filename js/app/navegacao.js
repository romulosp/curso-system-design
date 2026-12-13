/* SD.app.navegacao: modelo puro do menu do cabeçalho.
 * Para publicar uma página nova, mude "disponivel" para true no item dela. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.app = root.SD.app || {};
    root.SD.app.navegacao = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var PAGINAS = [
    { pagina: 'index.html', rotulo: 'Trilha', disponivel: true },
    { pagina: 'quiz.html', rotulo: 'Avaliações', disponivel: true },
    { pagina: 'caderno.html', rotulo: 'Caderno de erros', disponivel: true },
    { pagina: 'guia.html', rotulo: 'Que padrão usar?', disponivel: true },
    { pagina: 'simulador.html', rotulo: 'Simulador', disponivel: true },
    { pagina: 'lab.html', rotulo: 'Laboratórios', disponivel: true },
    { pagina: 'desafio.html', rotulo: 'Desafios', disponivel: true },
    { pagina: 'progresso.html', rotulo: 'Progresso', disponivel: true }
  ];

  function paginaDe(caminho) {
    if (typeof caminho !== 'string' || caminho === '') { return 'index.html'; }
    var limpo = caminho.split(/[?#]/)[0];
    var nome = limpo.slice(limpo.lastIndexOf('/') + 1);
    if (nome === '') { return 'index.html'; }
    try { return decodeURIComponent(nome); } catch (e) { return nome; }
  }

  function itens(paginaAtual, paginas) {
    var atual = paginaDe(paginaAtual);
    return (paginas || PAGINAS).map(function (p) {
      return {
        pagina: p.pagina,
        rotulo: p.rotulo,
        href: p.disponivel ? p.pagina : null,
        emBreve: !p.disponivel,
        atual: p.pagina === atual
      };
    });
  }

  return { PAGINAS: PAGINAS, itens: itens, paginaDe: paginaDe };
});
