/* SD.quiz.cronometro: tempo limite das avaliações (Change 43). Tempo por formato no padrão das provas técnicas de
 * seleção (45 a 90 s por questão). Ao zerar, a página envia a prova como está. A hora de início fica salva:
 * recarregar a página não pausa nem reinicia o tempo. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.quiz = root.SD.quiz || {};
    root.SD.quiz.cronometro = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var SEGUNDOS = { multipla: 45, cenario: 45, vf: 45, varias: 60, curta: 60, ordenar: 75, associar: 75, lacunas: 75,
    numerica: 90 };
  var PADRAO = 45;
  var EXTRA_ESTENDIDO = 0.2;
  var AVISOS = [300, 60];
  var CHAVE = 'quiz.cronometro';
  var CHAVE_ESTENDIDO = 'quiz.tempoEstendido';

  function segundosDe(q) { return SEGUNDOS[q && q.tipo] || PADRAO; }

  /* Soma dos tempos das questões, +20% com tempo estendido, arredondada para o minuto de cima. */
  function duracao(prova, estendido) {
    var soma = (prova || []).reduce(function (s, q) { return s + segundosDe(q); }, 0);
    return Math.ceil(soma * (estendido ? 1 + EXTRA_ESTENDIDO : 1) / 60) * 60;
  }

  function formatar(seg) {
    var s = Math.max(0, Math.ceil(seg));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
  }

  function minutos(seg) { return Math.round(seg / 60); }

  function estendido(store) { return store.get(CHAVE_ESTENDIDO, false) === true; }
  function definirEstendido(store, valor) { store.set(CHAVE_ESTENDIDO, valor === true); }

  /* opcoes: {store, etapa, semente, duracao, agora(), aoTick(restante), aoAvisar(seg), aoEsgotar()}.
   * Retoma o tempo salvo da mesma etapa e semente; caso contrário começa agora. */
  function create(opcoes) {
    var agora = opcoes.agora || function () { return Date.now(); };
    var salvo = opcoes.store.get(CHAVE, null);
    var mesmo = salvo && salvo.etapa === opcoes.etapa && salvo.semente === opcoes.semente &&
      typeof salvo.inicio === 'number' && typeof salvo.duracao === 'number';
    var inicio = mesmo ? salvo.inicio : agora();
    var total = mesmo ? salvo.duracao : opcoes.duracao;
    if (!mesmo) { opcoes.store.set(CHAVE, { etapa: opcoes.etapa, semente: opcoes.semente, inicio: inicio, duracao: total }); }
    var avisados = AVISOS.filter(function (a) { return a >= total; });
    var parado = false;

    function restante() { return Math.max(0, total - (agora() - inicio) / 1000); }

    function parar() {
      if (parado) { return; }
      parado = true;
      opcoes.store.remove(CHAVE);
    }

    function tick() {
      if (parado) { return restante(); }
      var r = restante();
      if (opcoes.aoTick) { opcoes.aoTick(r); }
      AVISOS.forEach(function (a) {
        if (r <= a && avisados.indexOf(a) < 0) {
          avisados.push(a);
          if (opcoes.aoAvisar) { opcoes.aoAvisar(a); }
        }
      });
      if (r <= 0) {
        parar();
        if (opcoes.aoEsgotar) { opcoes.aoEsgotar(); }
      }
      return r;
    }

    return { tick: tick, parar: parar, restante: restante, duracao: total, retomado: !!mesmo,
      get parado() { return parado; } };
  }

  return { create: create, duracao: duracao, formatar: formatar, minutos: minutos, segundosDe: segundosDe,
    estendido: estendido, definirEstendido: definirEstendido, SEGUNDOS: SEGUNDOS, AVISOS: AVISOS, CHAVE: CHAVE };
});
