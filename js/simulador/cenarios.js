/* SD.simulador.cenarios: curvas de carga (req/s) ao longo de 600 s de tempo simulado. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.simulador = root.SD.simulador || {};
    root.SD.simulador.cenarios = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var DURACAO = 600;

  function linha(t, t0, v0, t1, v1) {
    return v0 + (v1 - v0) * ((t - t0) / (t1 - t0));
  }

  var CENARIOS = [
    { id: 'black-friday', titulo: 'Black Friday: pico à meia-noite', pico: 12000,
      descricao: 'Tráfego tranquilo de 300 req/s e, à meia-noite, salto em um minuto para 12.000 req/s, que dura 4 minutos.',
      taxa: function (t) {
        if (t < 120) { return 300; }
        if (t < 180) { return linha(t, 120, 300, 180, 12000); }
        if (t < 420) { return 12000; }
        if (t < 480) { return linha(t, 420, 12000, 480, 1500); }
        return 1500;
      } },
    { id: 'mega-da-virada', titulo: 'Mega da Virada: subida nas últimas horas', pico: 100000,
      descricao: 'Sobe de 500 para 100.000 req/s de forma suave até o encerramento das apostas.',
      taxa: function (t) { return 500 + 99500 * Math.pow(t / DURACAO, 2); } },
    { id: 'viral', titulo: 'Viralização em rede social', pico: 30000,
      descricao: 'Cresce de forma exponencial de 200 para 30.000 req/s em 300 s e depois cai devagar.',
      taxa: function (t) {
        if (t < 300) { return 200 * Math.pow(150, t / 300); }
        return Math.max(1000, 30000 * Math.exp(-(t - 300) / 200));
      } },
    { id: 'constante', titulo: 'Carga constante', pico: 3000,
      descricao: 'Tráfego estável de 3.000 req/s, para ver o efeito de cada padrão sem picos.',
      taxa: function () { return 3000; } }
  ];

  function lista() {
    return CENARIOS.map(function (c) {
      return { id: c.id, titulo: c.titulo, descricao: c.descricao, duracao: DURACAO, pico: c.pico, taxa: c.taxa };
    });
  }

  function porId(id) {
    var c = lista().filter(function (x) { return x.id === id; })[0];
    if (!c) { throw new RangeError('simulador: cenário desconhecido "' + id + '"'); }
    return c;
  }

  return { lista: lista, porId: porId, DURACAO: DURACAO };
});
