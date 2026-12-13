/* SD.nuvem.mesclar: junta o progresso deste navegador com o da nuvem sem perder avanço. Lógica pura, sem rede.
 * local e remoto: {dados: {chave: valor}, carimbos: {chave: número}}. base: o que foi visto na última sincronização,
 * {caderno: [ids]}, para saber que uma questão saiu do caderno de propósito (aprendida). */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.nuvem = root.SD.nuvem || {};
    root.SD.nuvem.mesclar = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function objeto(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }
  function numero(v) { return typeof v === 'number' && isFinite(v) ? v : 0; }
  function tem(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }

  /* Texto canônico (chaves em ordem), para comparar valores. */
  function canonico(v) {
    if (Array.isArray(v)) { return '[' + v.map(canonico).join(',') + ']'; }
    if (!objeto(v)) { return String(JSON.stringify(v)); }
    return '{' + Object.keys(v).sort().map(function (k) { return JSON.stringify(k) + ':' + canonico(v[k]); }).join(',') + '}';
  }

  /* Une dois mapas; nos ids presentes nos dois, escolher(a, b) decide. */
  function unir(a, b, escolher) {
    var x = objeto(a) ? a : {};
    var y = objeto(b) ? b : {};
    var saida = {};
    Object.keys(x).concat(Object.keys(y)).forEach(function (id) {
      if (tem(saida, id)) { return; }
      saida[id] = !tem(y, id) ? x[id] : !tem(x, id) ? y[id] : escolher(x[id], y[id]);
    });
    return saida;
  }

  /* Nas regras abaixo, "a" é sempre o lado alterado mais recentemente: vence os empates. */
  var REGRAS = {
    'quiz.resultados': function (a, b) {
      return unir(a, b, function (x, y) {
        var mais = numero(y.tentativas) > numero(x.tentativas) ? y : x;
        return {
          tentativas: Math.max(numero(x.tentativas), numero(y.tentativas)),
          melhorNota: Math.max(numero(x.melhorNota), numero(y.melhorNota)),
          aprovado: x.aprovado === true || y.aprovado === true,
          ultima: mais.ultima || null
        };
      });
    },
    'progresso.xp': function (a, b) {
      return unir(a, b, function (x, y) { return Math.max(numero(x), numero(y)); });
    },
    'desafios.melhores': function (a, b) {
      return unir(a, b, function (x, y) { return numero(y.pontuacao) > numero(x.pontuacao) ? y : x; });
    },
    'progresso.panoramas': function (a, b) {
      return unir(a, b, function (x, y) {
        if (!!x.aprovado !== !!y.aprovado) { return x.aprovado ? x : y; }
        return x.aprovado && numero(y.nota) > numero(x.nota) ? y : x;
      });
    },
    caderno: function (a, b, base) {
      var x = objeto(a) && objeto(a.itens) ? a.itens : {};
      var y = objeto(b) && objeto(b.itens) ? b.itens : {};
      var vistos = base && base.caderno ? base.caderno : [];
      var itens = unir(x, y, function (p) { return p; });
      Object.keys(itens).forEach(function (id) {
        if (vistos.indexOf(id) >= 0 && !(tem(x, id) && tem(y, id))) { delete itens[id]; }
      });
      return { itens: itens, aprendidas: Math.max(numero(a && a.aprendidas), numero(b && b.aprendidas)) };
    }
  };

  /* Devolve {dados, carimbos, mudouLocal: [chaves], mudouRemoto: bool}. */
  function juntar(local, remoto, base) {
    var ld = local.dados || {};
    var rd = remoto.dados || {};
    var lc = local.carimbos || {};
    var rc = remoto.carimbos || {};
    var saida = { dados: {}, carimbos: {}, mudouLocal: [], mudouRemoto: false };
    Object.keys(ld).concat(Object.keys(rd)).forEach(function (k) {
      if (tem(saida.dados, k)) { return; }
      var tl = numero(lc[k]);
      var tr = numero(rc[k]);
      var valor;
      if (!tem(rd, k)) {
        valor = ld[k];
      } else if (!tem(ld, k)) {
        valor = rd[k];
      } else {
        var a = tr > tl ? rd[k] : ld[k];
        var b = tr > tl ? ld[k] : rd[k];
        valor = tem(REGRAS, k) ? REGRAS[k](a, b, base) : a;
      }
      saida.dados[k] = valor;
      saida.carimbos[k] = Math.max(tl, tr);
      if (!tem(ld, k) || canonico(ld[k]) !== canonico(valor)) { saida.mudouLocal.push(k); }
      if (!tem(rd, k) || canonico(rd[k]) !== canonico(valor)) { saida.mudouRemoto = true; }
    });
    return saida;
  }

  return { juntar: juntar, canonico: canonico };
});
