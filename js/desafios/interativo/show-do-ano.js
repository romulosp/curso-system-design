/* Desafio interativo "O show do ano" (venda de ingressos): consistência por operação e decisão na partição (Change 43). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('../../core/dom.js'), require('./base.js'), require('./ui.js'));
  } else {
    var D = root.SD.desafios;
    D.interativos.registrar(factory(root.SD.core.dom, D.interativos, D.ui));
  }
})(typeof self !== 'undefined' ? self : this, function (dom, base, ui) {
  'use strict';

  var LUGARES = 50000;
  var OPERACOES = [
    { id: 'mapa', nome: 'Ver o mapa de lugares' }, { id: 'reservar', nome: 'Reservar um lugar' },
    { id: 'pagar', nome: 'Pagar' }, { id: 'meus', nome: 'Ver "meus ingressos"' }];
  var RESERVAS = { nenhuma: { eficiencia: 0.8, custo: 0, nome: 'nenhuma' }, trava: { eficiencia: 0.6, custo: 0, nome: 'trava no banco' },
    prazo: { eficiencia: 0.95, custo: 0.3, nome: 'reserva com prazo de 10 min' } };
  var M = { fas: 2e6, chegadaAte: 60, capacidade: 120, custoBase: 3, custoForte: 1, custoFila: 1, inicioParticao: 240, fimParticao: 360 };
  var REFERENCIA = { mapa: 'eventual', reservar: 'forte', pagar: 'forte', meus: 'eventual', reserva: 'prazo', filaVirtual: true };

  function simular(e) {
    var s = { vendidos: 0, duplicados: 0, esperando: 0, chegaram: 0, decisao: null, perguntou: false, esgotouEm: null, latencias: [],
      erros: 0, vendasAgora: 0 };
    var forte = function (op) { return e[op] === 'forte'; };
    var cap = M.capacidade * (forte('reservar') ? 0.9 : 1) * (forte('pagar') ? 0.95 : 1);
    var custo = M.custoBase + OPERACOES.filter(function (o) { return forte(o.id); }).length * M.custoForte +
      (e.filaVirtual ? M.custoFila : 0) + RESERVAS[e.reserva].custo;
    var sim = base.criarSim({
      duracao: 600,
      pendente: function (t) {
        if (t < M.inicioParticao || s.perguntou) { return null; }
        return { id: 'particao', pergunta: 'O link entre os dois data centers caiu. O que fazer com as vendas até ele voltar?',
          opcoes: [{ id: 'dois-lados', rotulo: 'Continuar vendendo nos dois lados', detalhe: 'Todo mundo compra, mas os dois lados podem vender o mesmo lugar.' },
            { id: 'maioria', rotulo: 'Vender só no lado com a maioria', detalhe: 'Nada é vendido duas vezes, mas metade das pessoas espera.' }] };
      },
      decidir: function (id) {
        s.perguntou = true; s.decisao = id;
        sim.registrar('Partição de rede: você escolheu ' + (id === 'maioria' ? 'vender só no lado com a maioria.' : 'continuar vendendo nos dois lados.'));
      },
      passo: function (t) {
        if (t === 0) { sim.registrar('10h: 2 milhões de fãs entram ao mesmo tempo para 50 mil lugares.'); }
        if (t === M.fimParticao) { sim.registrar('O link entre os data centers voltou.'); }
        var chegam = t < M.chegadaAte ? M.fas / M.chegadaAte : 0;
        s.chegaram += chegam;
        s.esperando += chegam;
        var particao = t >= M.inicioParticao && t < M.fimParticao;
        var capAgora = cap * (particao && s.decisao === 'maioria' ? 0.5 : 1);
        var sobrecarga = !e.filaVirtual && s.esperando > capAgora * 30;
        var tentativas = Math.min(s.esperando, sobrecarga ? capAgora * 0.6 : capAgora);
        var vendas = Math.min(LUGARES - s.vendidos, tentativas * RESERVAS[e.reserva].eficiencia);
        s.vendasAgora = vendas;
        s.vendidos += vendas;
        s.esperando = Math.max(0, s.esperando - tentativas);
        var dup = (forte('reservar') ? 0 : vendas * (e.filaVirtual ? 0.005 : 0.02)) + (forte('pagar') ? 0 : vendas * 0.003) +
          (particao && s.decisao === 'dois-lados' ? vendas * 0.05 : 0);
        s.duplicados += dup;
        var mapa = (forte('mapa') ? 400 : 60) * (sobrecarga ? 4 : 1);
        s.latencias.push(mapa);
        if (s.vendidos >= LUGARES && s.esgotouEm === null) {
          s.esgotouEm = t;
          sim.registrar('Esgotado! Todos os 50 mil lugares foram vendidos.');
        }
      },
      estado: function (t) {
        return { t: t, vendidos: s.vendidos, esperando: s.esperando, duplicados: s.duplicados, vendasAgora: s.vendasAgora,
          particao: t >= M.inicioParticao && t < M.fimParticao, decisao: s.decisao, mapa: s.latencias[s.latencias.length - 1] || 0, custo: custo };
      },
      metricas: function () {
        var ord = s.latencias.slice().sort(function (a, b) { return a - b; });
        return { vendidos: s.vendidos / LUGARES, mapaP95: ord[Math.floor(0.95 * (ord.length - 1))] || 0,
          duplicados: Math.round(s.duplicados), custo: custo };
      }
    });
    return sim;
  }

  function controles(doc) {
    var grupos = OPERACOES.map(function (o) {
      return { id: o.id, g: ui.opcoes('consistencia-' + o.id, o.nome, [{ id: 'forte', rotulo: 'Forte', dica: 'sempre o dado mais novo; mais lento e caro.' },
        { id: 'eventual', rotulo: 'Eventual', dica: 'rápido; pode mostrar dado de alguns segundos atrás.' }], 'forte', doc) };
    });
    var reserva = ui.opcoes('reserva', 'Como reservar o lugar', [
      { id: 'nenhuma', rotulo: 'Nenhuma', dica: 'o lugar só é seu quando o pagamento passa.' },
      { id: 'trava', rotulo: 'Trava no banco', dica: 'o lugar fica preso até a pessoa pagar ou desistir.' },
      { id: 'prazo', rotulo: 'Reserva com prazo de 10 min', dica: 'se não pagar no prazo, o lugar volta à venda.' }], 'nenhuma', doc);
    var fila = ui.caixa('fila-virtual', 'Fila virtual na entrada', false, doc, null, 'as pessoas entram no ritmo que o sistema aguenta.');
    return { no: dom.el('div', {}, [dom.el('h3', {}, 'Consistência por operação', doc)].concat(grupos.map(function (x) { return x.g.no; }),
      [reserva.no, fila.no]), doc),
      escolhas: function () {
        var e = { reserva: reserva.valor(), filaVirtual: fila.valor() };
        grupos.forEach(function (x) { e[x.id] = x.g.valor(); });
        return e;
      } };
  }

  function quadro(st, doc) {
    return dom.el('div', {}, [
      dom.el('p', { class: st.particao ? 'alerta-ativo' : 'alerta-ok' }, st.particao ? '⚠ Partição de rede: os data centers não se falam' :
        '✔ Os dois data centers estão conectados', doc),
      ui.barra('Lugares vendidos', st.vendidos / LUGARES, base.milhar(st.vendidos) + ' de 50.000', doc),
      ui.barra('Fãs esperando', st.esperando / M.fas, base.milhar(st.esperando), doc),
      ui.barra('Lugares vendidos duas vezes', st.duplicados / 500, base.milhar(st.duplicados), doc, st.duplicados >= 1),
      ui.metricas([['Vendas por segundo', base.milhar(st.vendasAgora)], ['Abrir o mapa', base.milhar(st.mapa) + ' ms'],
        ['Custo', base.formatar(st.custo, '$')]], doc)
    ], doc);
  }

  function nome(k, v) {
    if (k === 'reserva') { return RESERVAS[v].nome; }
    if (k === 'filaVirtual') { return v ? 'com fila virtual' : 'sem fila virtual'; }
    return v;
  }
  function comparar(e) {
    var rot = { mapa: 'Ver o mapa', reservar: 'Reservar', pagar: 'Pagar', meus: 'Meus ingressos', reserva: 'Reserva', filaVirtual: 'Entrada' };
    return Object.keys(rot).map(function (k) {
      return { rotulo: rot[k], sua: nome(k, e[k]), referencia: nome(k, REFERENCIA[k]), igual: e[k] === REFERENCIA[k] };
    });
  }

  return {
    id: 'show-do-ano', titulo: 'O show do ano', inspirado: 'sites de venda de ingressos', mecanica: 'consistência por operação e partição de rede',
    descricao: '50 mil lugares, 2 milhões de fãs entrando às 10h e vendas em dois data centers. Venda tudo, rápido e sem vender o mesmo lugar duas vezes. Aos 4 minutos, a rede entre os data centers cai e você precisa decidir.',
    comoJogar: ['Para cada operação, escolha consistência forte ou eventual.',
      'Escolha como reservar o lugar e se há fila virtual na entrada.',
      'Rode. Quando a rede cair, o jogo pausa e pergunta o que fazer.',
      'Um único lugar vendido duas vezes limita a nota a 60.'],
    criterios: [
      { id: 'vendidos', rotulo: 'Lugares vendidos em 10 min', tipo: 'minimo', meta: 1, piso: 0.5, unidade: '%', peso: 0.3 },
      { id: 'mapaP95', rotulo: 'Abrir o mapa (p95)', tipo: 'maximo', meta: 150, unidade: 'ms', peso: 0.2 },
      { id: 'duplicados', rotulo: 'Lugares vendidos duas vezes', tipo: 'zero', limite: 500, unidade: 'un', peso: 0.3 },
      { id: 'custo', rotulo: 'Custo médio', tipo: 'custo', unidade: '$', peso: 0.2 }],
    orcamento: 7, passo: 5, niveis: [5, 7],
    teto: function (m) { return m.duplicados > 0 ? { valor: 60, motivo: 'Houve lugar vendido duas vezes.' } : null; },
    referencia: { escolhas: REFERENCIA, passos: [
      { titulo: 'Mapa eventual', porque: 'Ver o mapa é a operação mais frequente; um atraso de segundos não vende nada errado.', tradeoff: 'Um lugar pode aparecer livre e já estar reservado.' },
      { titulo: 'Reservar e pagar com consistência forte', porque: 'São as operações que decidem de quem é o lugar: aqui não pode haver duas respostas.', tradeoff: 'Mais lentas e caras, por coordenar os data centers.' },
      { titulo: 'Reserva com prazo e fila virtual', porque: 'O lugar volta à venda se a pessoa desistir, e a fila deixa entrar só o que o sistema aguenta.', tradeoff: 'Os fãs esperam na fila.' },
      { titulo: 'Na partição, vender só no lado com a maioria', porque: 'Com consenso, só quem tem a maioria decide; o outro lado espera. Nenhum lugar sai duas vezes.', tradeoff: 'Metade das vendas para por 2 minutos.' }] },
    simular: simular, controles: controles, quadro: quadro, comparar: comparar, LUGARES: LUGARES,
    resumir: function (e) { return OPERACOES.map(function (o) { return o.id + ':' + e[o.id]; }).concat([e.reserva, e.filaVirtual ? 'fila' : 'sem fila']); }
  };
});
