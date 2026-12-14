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
      taxa: function () { return 3000; } },
    /* Change 43: seis casos com descida, ataque, falha, chave quente, escrita pesada e estouro de cache. */
    { id: 'dia-inteiro', titulo: 'Um dia inteiro de app de transporte', pico: 7350,
      descricao: '24 horas comprimidas em 10 minutos: madrugada quase vazia, pico às 8h e outro maior às 18h. Veja o autoscaling subir e descer e o custo cair no vale.',
      taxa: function (t) {
        var h = t / DURACAO * 24;
        return 300 + 5500 * Math.exp(-Math.pow(h - 8, 2) / 2) + 7000 * Math.exp(-Math.pow(h - 18, 2) / 3) +
          1200 * Math.exp(-Math.pow(h - 13, 2) / 8);
      } },
    { id: 'ataque-bots', titulo: 'Ataque de bots', pico: 42000,
      descricao: 'Pessoas reais mandam 2.000 req/s o tempo todo. Em duas rajadas de 1 minuto, bots somam 40.000 req/s. O rate limiting bloqueia os bots antes de chegarem aos servidores.',
      taxa: function () { return 2000; },
      bots: function (t) { return (t >= 120 && t < 180) || (t >= 360 && t < 420) ? 40000 : 0; } },
    { id: 'banco-fora', titulo: 'O banco cai no meio', pico: 3000,
      descricao: 'Carga constante de 3.000 req/s e o banco fora do ar entre os minutos 4 e 6. Compare com e sem circuit breaker e fila.',
      taxa: function () { return 3000; },
      bancoFora: function (t) { return t >= 240 && t < 360; } },
    { id: 'chave-quente', titulo: 'Conta famosa num shard só', pico: 4000,
      descricao: '4.000 req/s com metade de escritas, e 30% delas na mesma conta. O sharding ajuda menos que o esperado, porque o shard da conta famosa satura primeiro.',
      fracaoLeitura: 0.5, chaveQuente: 0.3,
      taxa: function () { return 4000; } },
    { id: 'sensores', titulo: 'Sensores enviando dados', pico: 4000,
      descricao: 'Milhares de sensores mandam 4.000 req/s, 90% escritas. Cache e réplicas quase não ajudam; fila e sharding fazem a diferença.',
      fracaoLeitura: 0.1,
      taxa: function () { return 4000; } },
    { id: 'cache-estoura', titulo: 'O cache expira todo de uma vez', pico: 6000,
      descricao: '6.000 req/s quase só de leitura. A cada minuto todas as chaves do cache expiram juntas por 5 segundos e as leituras batem no banco ao mesmo tempo.',
      fracaoLeitura: 0.95,
      taxa: function () { return 6000; },
      acertoCache: function (t) { return t % 60 < 5 ? 0 : 1; } }
  ];

  function lista() {
    return CENARIOS.map(function (c) {
      var copia = { id: c.id, titulo: c.titulo, descricao: c.descricao, duracao: DURACAO, pico: c.pico, taxa: c.taxa };
      ['fracaoLeitura', 'chaveQuente', 'bots', 'bancoFora', 'acertoCache'].forEach(function (k) {
        if (c[k] !== undefined) { copia[k] = c[k]; }
      });
      return copia;
    });
  }

  function porId(id) {
    var c = lista().filter(function (x) { return x.id === id; })[0];
    if (!c) { throw new RangeError('simulador: cenário desconhecido "' + id + '"'); }
    return c;
  }

  return { lista: lista, porId: porId, DURACAO: DURACAO };
});
