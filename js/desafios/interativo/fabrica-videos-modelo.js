/* Modelo do desafio "Fábrica de vídeos" (estilo YouTube): pipeline de upload e conversão com falhas (Change 43). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./base.js'));
  } else {
    root.SD.desafios.fabricaVideos = factory(root.SD.desafios.interativos);
  }
})(typeof self !== 'undefined' ? self : this, function (base) {
  'use strict';

  var BLOCOS = [
    { id: 'armazenamento', nome: 'Armazenamento de objetos', custo: 0.5 },
    { id: 'fila', nome: 'Fila de conversão', custo: 0.3 },
    { id: 'dlq', nome: 'Fila de falhas (DLQ)', custo: 0.1 },
    { id: 'workers', nome: 'Workers de conversão', custo: 0 },
    { id: 'cdn', nome: 'CDN', custo: 1 }];
  var ORDEM = ['armazenamento', 'fila', 'dlq', 'workers', 'cdn'];
  var M = { chegada: 30, cpu: { vazao: 0.5, custo: 0.05, tempo: 60 }, gpu: { vazao: 2, custo: 0.35, tempo: 20 },
    custoBase: 1, semCdn: 3, inicioZona: 360, fimZona: 480, envenenado: 200, intervaloEnvenenado: 20, ultimoEnvenenado: 580,
    travaPorVideo: 0.1, travaMaxima: 0.6, quedaWorker: 30 };

  function nomeBloco(id) { return BLOCOS.filter(function (b) { return b.id === id; })[0].nome; }

  /* O que o pipeline montado realmente faz: blocos fora de ordem não valem. */
  function efetivo(pipeline) {
    var pos = function (id) { return pipeline.indexOf(id); };
    var w = pos('workers');
    return { workers: w >= 0, armazenamento: pos('armazenamento') >= 0 && (w < 0 || pos('armazenamento') < w),
      fila: pos('fila') >= 0 && (w < 0 || pos('fila') < w), cdn: pos('cdn') >= 0 && w >= 0 && pos('cdn') > w,
      dlq: pos('dlq') >= 0 && pos('fila') >= 0 };
  }

  function avisos(pipeline) {
    var e = efetivo(pipeline);
    var a = [];
    if (!e.workers) { a.push('Sem workers, nenhum vídeo é convertido.'); }
    if (pipeline.indexOf('armazenamento') >= 0 && !e.armazenamento) { a.push('O armazenamento precisa vir antes dos workers.'); }
    if (pipeline.indexOf('fila') >= 0 && !e.fila) { a.push('A fila precisa vir antes dos workers.'); }
    if (pipeline.indexOf('cdn') >= 0 && !e.cdn) { a.push('A CDN entrega o vídeo pronto: coloque depois dos workers.'); }
    if (pipeline.indexOf('dlq') >= 0 && !e.dlq) { a.push('A DLQ só funciona junto com uma fila.'); }
    if (pipeline.indexOf('cdn') < 0) { a.push('Sem CDN, o vídeo sai da origem: assistir fica caro.'); }
    return a;
  }

  function p95(amostras) {
    var total = amostras.reduce(function (s, a) { return s + a[1]; }, 0);
    if (!total) { return 0; }
    var ord = amostras.slice().sort(function (x, y) { return x[0] - y[0]; });
    var acc = 0;
    for (var i = 0; i < ord.length; i++) { acc += ord[i][1]; if (acc >= 0.95 * total) { return ord[i][0]; } }
    return ord[ord.length - 1][0];
  }

  function simular(esc) {
    var e = efetivo(esc.pipeline);
    var tipo = M[esc.tipo] || M.cpu;
    var s = { fila: 0, perdidos: 0, duplicados: 0, publicados: 0, workers: e.workers ? esc.workers : 0, pendente: null,
      travada: 0, venenos: [], derrubados: [], somaCusto: 0, amostras: [], dlq: 0, descartados: 0, avisouTrava: false };
    var fixos = esc.pipeline.reduce(function (x, id) { return x + nomeBlocoCusto(id); }, 0) + M.custoBase + (e.cdn ? 0 : M.semCdn);
    function nomeBlocoCusto(id) { return BLOCOS.filter(function (b) { return b.id === id; })[0].custo; }
    var limite = esc.tentativas === 'sem-limite' ? Infinity : Number(esc.tentativas);
    var sim = base.criarSim({
      duracao: 600,
      passo: function (t) {
        var zona = t >= M.inicioZona && t < M.fimZona;
        if (t === M.inicioZona) {
          var emAndamento = s.workers * tipo.vazao * tipo.tempo * 0.5;
          if (e.armazenamento && e.fila) {
            s.fila += emAndamento;
            s.duplicados += esc.idempotencia ? 0 : Math.round(emAndamento * 0.4);
            sim.registrar('Uma zona de máquinas caiu: ' + base.milhar(emAndamento) + ' vídeos em conversão voltaram para a fila.');
          } else {
            s.perdidos += Math.round(emAndamento);
            sim.registrar('Uma zona de máquinas caiu: ' + base.milhar(emAndamento) + ' vídeos em conversão se perderam.');
          }
        }
        if (t === M.fimZona) { sim.registrar('A zona voltou.'); }
        if (e.workers && t >= M.envenenado && t <= M.ultimoEnvenenado && (t - M.envenenado) % M.intervaloEnvenenado === 0) {
          if (t === M.envenenado) { sim.registrar('Começaram a chegar vídeos corrompidos (1 a cada 20 s): cada um derruba o worker que tenta convertê-lo.'); }
          s.venenos.push({ tentativas: 0, proxima: t, travou: false });
        }
        s.derrubados = s.derrubados.filter(function (x) { return x > t; });
        s.venenos = s.venenos.filter(function (v) {
          if (t < v.proxima) { return true; }
          v.tentativas += 1;
          s.derrubados.push(t + M.quedaWorker);
          if (v.tentativas >= limite) {
            if (e.dlq) {
              s.dlq += 1;
              if (s.dlq === 1) { sim.registrar('O primeiro vídeo corrompido foi para a DLQ depois de ' + v.tentativas + ' tentativas, para análise.'); }
            } else {
              s.perdidos += 1; s.descartados += 1;
              if (s.descartados === 1) { sim.registrar('Um vídeo corrompido foi descartado sem análise depois de ' + v.tentativas + ' tentativas.'); }
            }
            return false;
          }
          v.proxima = t + (esc.espera === 'crescente' ? Math.min(300, 5 * Math.pow(2, v.tentativas)) : 5);
          if (limite === Infinity && v.tentativas >= 3 && !v.travou) {
            v.travou = true;
            s.travada = Math.min(M.travaMaxima, s.travada + M.travaPorVideo);
            if (!s.avisouTrava) { s.avisouTrava = true; sim.registrar('Sem limite de tentativas, os vídeos corrompidos voltam para a fila para sempre e começaram a travar partições.'); }
          }
          return true;
        });
        var tempestade = zona && e.fila ? (esc.espera === 'crescente' ? 1.05 : 1.3) : 1;
        if (esc.autoscaling && e.fila && e.workers) {
          var alvo = Math.min(esc.workers * 2, Math.max(esc.workers, Math.ceil((s.fila / 30 + M.chegada) / tipo.vazao)));
          if (t % 60 === 0) { s.workers = alvo; }
        }
        var ativos = Math.max(0, s.workers * (zona ? 0.5 : 1) * (1 - s.travada) - s.derrubados.length);
        var capacidade = ativos * tipo.vazao / tempestade;
        var chegam = M.chegada;
        if (e.fila) {
          s.fila += chegam;
          var feitos = Math.min(s.fila, capacidade);
          s.fila -= feitos;
          s.publicados += feitos;
          s.amostras.push([tipo.tempo + (capacidade > 0 ? s.fila / capacidade : 600), chegam]);
        } else {
          var aceitos = Math.min(chegam, capacidade);
          s.perdidos += chegam - aceitos;
          s.publicados += aceitos;
          s.amostras.push([e.workers ? tipo.tempo : 600, e.workers ? aceitos : chegam]);
        }
        s.somaCusto += fixos + s.workers * tipo.custo;
      },
      estado: function (t) {
        return { t: t, fila: s.fila, workers: s.workers, ativos: s.workers * (t >= M.inicioZona && t < M.fimZona ? 0.5 : 1),
          perdidos: s.perdidos, duplicados: s.duplicados, publicados: s.publicados, dlq: s.dlq, travada: s.travada,
          derrubados: s.derrubados.length, venenos: s.venenos.length, efetivo: e, pipeline: esc.pipeline };
      },
      metricas: function () {
        return { perdidos: s.perdidos, duplicados: s.duplicados, publicarP95: p95(s.amostras), custo: s.somaCusto / 600 };
      }
    });
    return sim;
  }

  return { BLOCOS: BLOCOS, ORDEM: ORDEM, M: M, efetivo: efetivo, avisos: avisos, simular: simular, nomeBloco: nomeBloco, p95: p95 };
});
