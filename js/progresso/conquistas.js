/* SD.progresso.conquistas: lista de conquistas e quais já foram desbloqueadas. Lógica pura. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.progresso = root.SD.progresso || {};
    root.SD.progresso.conquistas = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function algum(fontes, prefixo) {
    return Object.keys(fontes).some(function (k) { return k.indexOf(prefixo) === 0; });
  }

  var LISTA = [
    { id: 'primeira-leitura', titulo: 'Primeira leitura', descricao: 'Concluir a leitura de um nível.',
      ok: function (f) { return algum(f.fontes, 'leitura-'); } },
    { id: 'primeiro-teste', titulo: 'Primeiro teste aprovado', descricao: 'Ser aprovado em um teste de módulo.',
      ok: function (f) { return algum(f.fontes, 'teste-'); } },
    { id: 'primeira-prova', titulo: 'Primeira prova cumulativa', descricao: 'Ser aprovado em uma prova cumulativa.',
      ok: function (f) { return algum(f.fontes, 'prova-'); } },
    { id: 'primeiro-lab', titulo: 'Mão na massa', descricao: 'Concluir um laboratório.',
      ok: function (f) { return algum(f.fontes, 'lab-'); } },
    { id: 'primeiro-desafio', titulo: 'Arquiteto em ação', descricao: 'Ser aprovado em um desafio de arquitetura.',
      ok: function (f) { return algum(f.fontes, 'desafio-'); } },
    { id: 'desafio-perfeito', titulo: 'Solução de referência', descricao: 'Fazer 100 pontos em um desafio.',
      ok: function (f) { return f.desafio100 === true; } },
    { id: 'nivel-1', titulo: 'Fundamentos dominados', descricao: 'Concluir o nível 1.',
      ok: function (f) { return f.aprovados[1] === true; } },
    { id: 'metade', titulo: 'Metade da trilha', descricao: 'Concluir o nível 3.',
      ok: function (f) { return f.aprovados[3] === true; } },
    { id: 'curso-completo', titulo: 'Expert em escala global', descricao: 'Concluir o nível 5.',
      ok: function (f) { return f.aprovados[5] === true; } },
    { id: 'alem-do-expert', titulo: 'Além do expert', descricao: 'Concluir os níveis 6, 7 e 8.',
      ok: function (f) { return f.aprovados[6] === true && f.aprovados[7] === true && f.aprovados[8] === true; } }
  ];

  /* fatos: {fontes: {chave: pontos}, aprovados: {nivel: bool}, desafio100: bool}. */
  function avaliar(fatos) {
    var f = { fontes: fatos.fontes || {}, aprovados: fatos.aprovados || {}, desafio100: fatos.desafio100 === true };
    return LISTA.map(function (c) {
      return { id: c.id, titulo: c.titulo, descricao: c.descricao, desbloqueada: !!c.ok(f) };
    });
  }

  return { avaliar: avaliar, LISTA: LISTA };
});
