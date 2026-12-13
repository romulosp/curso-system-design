/* SD.progresso.certificado: dados do certificado (nome, data, níveis concluídos). Só disponível com o nível 5 concluído. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.progresso = root.SD.progresso || {};
    root.SD.progresso.certificado = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var CHAVE_NOME = 'progresso.nome';
  var MAX_NOME = 60;

  function limparNome(nome) {
    return String(nome === null || nome === undefined ? '' : nome).replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, MAX_NOME);
  }

  function nome(store) {
    var n = store.get(CHAVE_NOME, '');
    return typeof n === 'string' ? limparNome(n) : '';
  }

  function salvarNome(store, valor) {
    var limpo = limparNome(valor);
    if (limpo) { store.set(CHAVE_NOME, limpo); } else { store.remove(CHAVE_NOME); }
    return limpo;
  }

  var NIVEL_BASE = 5;

  function concluido(n) { return n.estado === 'concluido'; }

  /* niveis: saída de estado.niveis. O certificado do curso continua saindo ao concluir o nível 5. */
  function disponivel(niveis) {
    return niveis.some(function (n) { return n.numero === NIVEL_BASE && concluido(n); });
  }

  /* Certificado avançado: todos os níveis acima do 5 concluídos. */
  function avancado(niveis) {
    var extras = niveis.filter(function (n) { return n.numero > NIVEL_BASE; });
    return extras.length > 0 && disponivel(niveis) && extras.every(concluido);
  }

  function dataBr(agora) {
    function dois(n) { return (n < 10 ? '0' : '') + n; }
    return dois(agora.getDate()) + '/' + dois(agora.getMonth() + 1) + '/' + agora.getFullYear();
  }

  /* titulos: lista de títulos dos níveis, na ordem. */
  function dados(opcoes) {
    var extra = opcoes.avancado === true;
    var concluidos = opcoes.niveis.filter(function (n) { return concluido(n) && (n.numero > NIVEL_BASE) === extra; })
      .map(function (n) { return { numero: n.numero, titulo: opcoes.titulos[n.numero] }; });
    return { nome: opcoes.nome, data: dataBr(opcoes.agora), niveis: concluidos,
      texto: 'Certificamos que ' + (opcoes.nome || 'a pessoa estudante') + ' concluiu ' + (extra ? 'os níveis avançados do ' : 'o ') +
        'Treinamento de System Design. Desenvolvido por: Rômulo Penha.' };
  }

  return { avancado: avancado, nome: nome, salvarNome: salvarNome, disponivel: disponivel, dados: dados, limparNome: limparNome, MAX_NOME: MAX_NOME };
});
