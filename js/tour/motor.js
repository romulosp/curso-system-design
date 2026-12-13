/* SD.tour.motor: regras puras do tour. O passo vai no endereço (?tour=N, &so=salvar no atalho);
 * a única gravação é sd.v1.tour: o passo do primeiro acesso, que é obrigatório, e depois o "já visto". */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./passos.js'));
  } else {
    root.SD = root.SD || {};
    root.SD.tour = root.SD.tour || {};
    root.SD.tour.motor = factory(root.SD.tour.passos);
  }
})(typeof self !== 'undefined' ? self : this, function (passos) {
  'use strict';

  var CHAVE = 'tour';
  var TOTAL = passos.LISTA.length;

  function faixa(salvar) { return salvar ? passos.SALVAR : { primeiro: 1, ultimo: TOTAL }; }

  /* {n, salvar} do endereço, ou null quando não há tour ou o número não existe. */
  function ler(busca) {
    var m = /[?&]tour=(\d+)(?=&|$)/.exec(String(busca || ''));
    if (!m) { return null; }
    var salvar = /[?&]so=salvar(?=&|$)/.test(busca);
    var n = Number(m[1]);
    var f = faixa(salvar);
    return n >= f.primeiro && n <= f.ultimo ? { n: n, salvar: salvar } : null;
  }

  function endereco(n, salvar) {
    var p = passos.LISTA[n - 1];
    return p.pagina + '?' + (p.consulta ? p.consulta + '&' : '') + 'tour=' + n + (salvar ? '&so=salvar' : '');
  }

  /* Tira os parâmetros do tour e mantém os demais. */
  function semTour(busca) {
    var resto = String(busca || '').replace(/^\?/, '').split('&').filter(function (p) {
      return p && !/^(tour|so)=/.test(p);
    });
    return resto.length ? '?' + resto.join('&') : '';
  }

  /* Dados do passo para a tela; semNuvem troca texto e alvo onde o login não funciona. */
  function passo(n, salvar, comNuvem) {
    var base = passos.LISTA[n - 1];
    var troca = comNuvem ? null : base.semNuvem;
    var f = faixa(salvar);
    return {
      n: n,
      titulo: base.titulo,
      pagina: base.pagina,
      texto: troca && troca.texto ? troca.texto : base.texto,
      alvo: troca && troca.alvo ? troca.alvo : base.alvo,
      secao: troca && troca.alvo ? !!troca.secao : !!base.secao,
      posicao: n - f.primeiro + 1,
      total: f.ultimo - f.primeiro + 1,
      anterior: n > f.primeiro ? n - 1 : null,
      proximo: n < f.ultimo ? n + 1 : null
    };
  }

  function visto(store) {
    var v = store.get(CHAVE, null);
    return !!v && v.visto === true;
  }

  function marcarVisto(store) {
    if (!visto(store)) { store.set(CHAVE, { visto: true }); }
  }

  /* Onde o tour obrigatório parou (1 quando ainda não começou). */
  function passoSalvo(store) {
    var v = store.get(CHAVE, null);
    var n = v && v.passo;
    return typeof n === 'number' && n % 1 === 0 && n >= 1 && n <= TOTAL ? n : 1;
  }

  function guardarPasso(store, n) {
    if (!visto(store)) { store.set(CHAVE, { visto: false, passo: n }); }
  }

  return { CHAVE: CHAVE, TOTAL: TOTAL, faixa: faixa, ler: ler, endereco: endereco, semTour: semTour, passo: passo,
    visto: visto, marcarVisto: marcarVisto, passoSalvo: passoSalvo, guardarPasso: guardarPasso };
});
