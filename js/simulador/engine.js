/* SD.simulador.engine: simulação em passos de 0,1 s de tempo simulado. Modelo fluido (quantidades reais, sem
 * objeto por requisição), determinístico pela semente. Sem DOM. Parâmetros em SD.simulador.padroes.BASE. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('../core/random.js'), require('./metricas.js'), require('./padroes.js'), require('./cenarios.js'));
  } else {
    root.SD = root.SD || {};
    root.SD.simulador = root.SD.simulador || {};
    root.SD.simulador.engine = factory(root.SD.core.random, root.SD.simulador.metricas, root.SD.simulador.padroes, root.SD.simulador.cenarios);
  }
})(typeof self !== 'undefined' ? self : this, function (random, metricas, padroes, cenarios) {
  'use strict';

  var B = padroes.BASE;
  var PASSOS_POR_SEGUNDO = Math.round(1 / B.dt);

  function criar(opcoes) {
    var cenario = typeof opcoes.cenario === 'string' ? cenarios.porId(opcoes.cenario) : opcoes.cenario;
    var cfg = padroes.configurar(opcoes.padroes);
    var g = random(opcoes.semente === undefined ? 2026 : opcoes.semente);
    var fracaoLeitura = opcoes.fracaoLeitura !== undefined ? opcoes.fracaoLeitura :
      cenario.fracaoLeitura !== undefined ? cenario.fracaoLeitura : B.fracaoLeitura;
    var total = metricas.criarHistograma();
    var anel = [];
    for (var k = 0; k < 10; k++) { anel.push(metricas.criarHistograma()); }
    var coletor = metricas.criarColetor();
    var s = { passo: 0, fila: 0, espera: 0, backlog: 0, servidores: cfg.servidoresIniciais, pendentes: [],
      aberto: false, abreAte: 0, falhaMedia: 0, ultimaDescida: 0, taxaMedia: 0, degradadas: 0, bots: 0 };
    var c = { chegadas: 0, atendidas: 0, recusadas: 0, erros: 0 };
    var seg = { chegadas: 0, cpu: 0, banco: 0, n: 0 };
    var antes = { atendidas: 0, recusadas: 0, erros: 0 };

    function t() { return s.passo * B.dt; }

    /* Uso de um recurso; com capacidade zero (banco fora do ar), qualquer pedido o satura (Change 43). */
    function uso(pedido, capacidade) { return capacidade > 0 ? pedido / capacidade : (pedido > 0 ? 1 : 0); }

    /* Capacidade de escrita: com chave quente, o shard mais carregado limita o conjunto (Change 43). */
    function fatorShards() {
      if (cfg.shards <= 1) { return 1; }
      var h = cenario.chaveQuente;
      return h ? 1 / (h + (1 - h) / cfg.shards) : cfg.shards * B.desequilibrioShards;
    }

    function amostra(ms, peso) {
      total.adicionar(ms, peso);
      anel[Math.floor(t()) % 10].adicionar(ms, peso);
    }

    function entrada(chegam, capSeg) {
      if (!cfg.limite) { return chegam; }
      var limite = B.fracaoEntrada * capSeg;
      var disponivel = s.espera + chegam;
      var passa = Math.min(disponivel, limite * B.dt);
      var sobra = disponivel - passa;
      s.espera = Math.min(sobra, limite * B.esperaMaxSala);
      c.recusadas += sobra - s.espera;
      return passa;
    }

    function escalar(chegam) {
      if (!cfg.balanceador) { return; }
      s.taxaMedia = s.taxaMedia * 0.9 + (chegam / B.dt) * 0.1;
      s.pendentes = s.pendentes.filter(function (p) {
        if (p.em <= t()) { s.servidores += p.n; return false; }
        return true;
      });
      var andamento = s.pendentes.reduce(function (x, p) { return x + p.n; }, 0);
      var alvo = Math.min(B.servidoresMax, Math.max(cfg.servidoresIniciais,
        Math.ceil(s.taxaMedia / (B.capacidadeServidor * B.utilizacaoAlvo))));
      if (alvo > s.servidores + andamento) {
        s.pendentes.push({ em: t() + B.atrasoEscala, n: alvo - s.servidores - andamento });
      } else if (alvo < s.servidores - 1 && !andamento && t() - s.ultimaDescida >= 30) {
        s.servidores = Math.max(alvo, s.servidores - Math.ceil(s.servidores * 0.05));
        s.ultimaDescida = t();
      }
    }

    function passo() {
      if (s.passo >= cenario.duracao * PASSOS_POR_SEGUNDO) { return false; }
      var ruido = (g.next() * 2 - 1) * B.ruido;
      var chegam = Math.max(0, cenario.taxa(t()) * B.dt * (1 + ruido));
      var bots = cenario.bots ? Math.max(0, cenario.bots(t()) * B.dt * (1 + ruido)) : 0;
      if (cfg.limite) { s.bots += bots; } else { chegam += bots; }
      c.chegadas += chegam;
      var capSeg = s.servidores * B.capacidadeServidor;
      var capApp = capSeg * B.dt;
      s.fila += entrada(chegam, capSeg);
      var servido = Math.min(s.fila, capApp);
      s.fila -= servido;
      var maxFila = capSeg * B.timeout;
      if (s.fila > maxFila) { c.erros += s.fila - maxFila; s.fila = maxFila; }

      var leit = servido * fracaoLeitura;
      var esc = servido - leit;
      var acertos = cfg.cache ? leit * B.acertoCache * Math.min(1, t() / B.aquecimentoCache) *
        (cenario.acertoCache ? cenario.acertoCache(t()) : 1) : 0;
      var leitBanco = leit - acertos;
      var ligado = cenario.bancoFora && cenario.bancoFora(t()) ? 0 : 1;
      var capLeit = (1 + cfg.replicas) * B.bancoLeitura * B.dt * ligado;
      var capEsc = B.bancoEscrita * B.dt * fatorShards() * ligado;
      var degradadas = 0, okL = 0, okE = 0, aceitas = 0, falhas = 0, tentativas = 0, usoL = 0, usoE = 0;

      if (cfg.breaker && s.aberto) {
        degradadas = leitBanco;
        c.erros += esc;
      } else {
        okL = Math.min(leitBanco, capLeit);
        falhas += leitBanco - okL;
        tentativas += leitBanco;
        usoL = uso(leitBanco, capLeit);
        if (cfg.fila) {
          aceitas = Math.min(esc, B.backlogMax - s.backlog);
          c.erros += esc - aceitas;
          s.backlog += aceitas;
          var gravadas = Math.min(s.backlog, capEsc);
          s.backlog -= gravadas;
          usoE = uso(gravadas, capEsc);
        } else {
          okE = Math.min(esc, capEsc);
          falhas += esc - okE;
          tentativas += esc;
          usoE = uso(esc, capEsc);
        }
        c.erros += leitBanco - okL + (cfg.fila ? 0 : esc - okE);
      }
      c.atendidas += acertos + degradadas + okL + okE + aceitas;
      s.degradadas += degradadas;

      if (cfg.breaker) {
        var razao = tentativas > 0 ? falhas / tentativas : 0;
        s.falhaMedia += (razao - s.falhaMedia) * (B.dt / B.janelaBreaker);
        if (!s.aberto && tentativas > 0 && s.falhaMedia > B.limiteBreaker) { s.aberto = true; s.abreAte = t() + B.aberturaBreaker; }
        else if (s.aberto && t() >= s.abreAte) { s.aberto = false; s.falhaMedia = 0.2; }
      }
      escalar(chegam);

      var appMs = B.servicoMs + (s.fila / capSeg) * 1000;
      var bancoMs = 20 / (1 - Math.min(0.95, Math.max(usoL, usoE)));
      amostra(appMs, acertos + degradadas);
      amostra(appMs + bancoMs, okL + okE);
      amostra(appMs + 5, aceitas);

      seg.chegadas += chegam;
      seg.cpu += capApp > 0 ? servido / capApp : 0;
      seg.banco += Math.max(usoL, usoE);
      seg.n += 1;
      s.passo += 1;
      if (s.passo % PASSOS_POR_SEGUNDO === 0) { fechar(); }
      return true;
    }

    function fechar() {
      var janela = metricas.criarHistograma();
      anel.forEach(function (h) { janela.incorporar(h); });
      var segundo = Math.round(t());
      anel[segundo % 10].limpar();
      var custo = s.servidores * B.custo.servidor + (1 + cfg.replicas) * B.custo.noBanco +
        (cfg.shards - 1) * B.custo.shard + (cfg.cache ? B.custo.cache : 0) + (cfg.fila ? B.custo.fila : 0);
      coletor.fechar(segundo, {
        chegadas: seg.chegadas, atendidas: c.atendidas - antes.atendidas, recusadas: c.recusadas - antes.recusadas,
        erros: c.erros - antes.erros, fila: s.fila, espera: s.espera, backlog: s.backlog, servidores: s.servidores,
        cpu: seg.cpu / seg.n, banco: seg.banco / seg.n, p50: janela.quantil(0.5), p95: janela.quantil(0.95),
        p99: janela.quantil(0.99), custo: custo,
        cumulativo: { chegadas: c.chegadas, atendidas: c.atendidas, recusadas: c.recusadas, erros: c.erros }
      });
      antes.atendidas = c.atendidas; antes.recusadas = c.recusadas; antes.erros = c.erros;
      seg.chegadas = 0; seg.cpu = 0; seg.banco = 0; seg.n = 0;
    }

    function avancar(segundos) {
      var n = Math.round(segundos * PASSOS_POR_SEGUNDO);
      for (var i = 0; i < n && passo(); i++) { /* avança */ }
      return t();
    }

    function conservacao() {
      return c.chegadas - (c.atendidas + c.recusadas + c.erros + s.fila + s.espera);
    }

    function resumo(de, ate) {
      var serie = coletor.serie;
      var ini = de === undefined ? 0 : de;
      var fim = ate === undefined ? serie.t.length : ate;
      var jan = coletor.janela(ini, fim);
      var recorte = function (campo) { return serie[campo].slice(Math.max(0, ini - 1), fim); };
      return {
        t: t(), terminou: s.passo >= cenario.duracao * PASSOS_POR_SEGUNDO,
        chegadas: jan.chegadas, atendidas: jan.atendidas, recusadas: jan.recusadas, erros: jan.erros,
        taxaErro: jan.taxaErro, taxaRecusa: jan.taxaRecusa, fila: s.fila, espera: s.espera, backlog: s.backlog,
        servidores: s.servidores, degradadas: s.degradadas, breakerAberto: s.aberto, botsBloqueados: s.bots,
        esperaSegundos: s.espera / (B.fracaoEntrada * s.servidores * B.capacidadeServidor),
        p50: total.quantil(0.5), p95: total.quantil(0.95), p99: total.quantil(0.99),
        picoFila: metricas.maximo(recorte('fila')), picoP95: metricas.maximo(recorte('p95')),
        picoBackend: metricas.maximo(recorte('banco')), custoMedio: metricas.media(recorte('custo'))
      };
    }

    return {
      passo: passo, avancar: avancar, conservacao: conservacao, resumo: resumo, config: cfg, cenario: cenario,
      get t() { return t(); }, get serie() { return coletor.serie; },
      get terminou() { return s.passo >= cenario.duracao * PASSOS_POR_SEGUNDO; },
      get totais() { return { chegadas: c.chegadas, atendidas: c.atendidas, recusadas: c.recusadas, erros: c.erros, fila: s.fila, espera: s.espera }; }
    };
  }

  return { criar: criar, PASSOS_POR_SEGUNDO: PASSOS_POR_SEGUNDO };
});
