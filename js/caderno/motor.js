/* SD.caderno.motor: agenda de revisão das questões erradas. Cada erro volta depois de 1, 3 e 7 dias; três acertos
 * no dia certo tiram a questão do caderno. Única gravação: sd.v1.caderno (via SD.core.store). Sem DOM. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  else {
    root.SD = root.SD || {};
    root.SD.caderno = root.SD.caderno || {};
    root.SD.caderno.motor = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var CHAVE = 'caderno';
  var INTERVALOS = [1, 3, 7];
  var DIA = 86400000;

  function inteiro(v) { return typeof v === 'number' && isFinite(v) && v >= 0 && Math.floor(v) === v; }

  /* Sempre devolve um estado utilizável, mesmo com dado ausente ou adulterado. */
  function ler(store) {
    var bruto = store.get(CHAVE, null);
    var itens = {};
    var origem = bruto && typeof bruto === 'object' && bruto.itens && typeof bruto.itens === 'object' ? bruto.itens : {};
    Object.keys(origem).forEach(function (id) {
      var x = origem[id];
      if (x && inteiro(x.etapa) && x.etapa < INTERVALOS.length && inteiro(x.proxima)) { itens[id] = { etapa: x.etapa, proxima: x.proxima }; }
    });
    return { itens: itens, aprendidas: bruto && inteiro(bruto.aprendidas) ? bruto.aprendidas : 0 };
  }

  function novo(agora) { return { etapa: 0, proxima: agora + INTERVALOS[0] * DIA }; }

  function registrarErros(store, ids, agora) {
    if (!ids.length) { return ler(store); }
    var estado = ler(store);
    ids.forEach(function (id) { estado.itens[id] = novo(agora); });
    store.set(CHAVE, estado);
    return estado;
  }

  /* respostas: [{id, acertou}]. Acerto antes do dia marcado é treino e não avança. */
  function revisar(store, respostas, agora) {
    var estado = ler(store);
    respostas.forEach(function (r) {
      var item = estado.itens[r.id];
      if (!item) { return; }
      if (!r.acertou) { estado.itens[r.id] = novo(agora); return; }
      if (item.proxima > agora) { return; }
      var etapa = item.etapa + 1;
      if (etapa >= INTERVALOS.length) {
        delete estado.itens[r.id];
        estado.aprendidas++;
      } else {
        estado.itens[r.id] = { etapa: etapa, proxima: agora + INTERVALOS[etapa] * DIA };
      }
    });
    store.set(CHAVE, estado);
    return estado;
  }

  /* hoje: ids vencidos; depois: os demais, do mais próximo ao mais distante. */
  function resumo(store, agora) {
    var estado = ler(store);
    var ids = Object.keys(estado.itens).sort(function (a, b) { return estado.itens[a].proxima - estado.itens[b].proxima; });
    return {
      hoje: ids.filter(function (id) { return estado.itens[id].proxima <= agora; }),
      depois: ids.filter(function (id) { return estado.itens[id].proxima > agora; })
        .map(function (id) { return { id: id, dias: Math.ceil((estado.itens[id].proxima - agora) / DIA) }; }),
      aprendidas: estado.aprendidas
    };
  }

  return { CHAVE: CHAVE, INTERVALOS: INTERVALOS, DIA: DIA, ler: ler, registrarErros: registrarErros, revisar: revisar, resumo: resumo };
});
