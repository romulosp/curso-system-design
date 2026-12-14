/* Desafio interativo "Estreia mundial da série" (estilo Netflix): posicionar CDNs num mapa-múndi (Change 43). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('../../core/dom.js'), require('./base.js'), require('./ui.js'), require('./estreia-modelo.js'));
  } else {
    var D = root.SD.desafios;
    D.interativos.registrar(factory(root.SD.core.dom, D.interativos, D.ui, D.estreia));
  }
})(typeof self !== 'undefined' ? self : this, function (dom, base, ui, modelo) {
  'use strict';

  var REFERENCIA = { nos: { an: 2, eu: 2, as: 1, asia: 1, oc: 0 }, preaquecer: { an: true, eu: true, as: true, asia: false, oc: false }, abr: true };

  function mapa(doc, aoMudar) {
    var nos = {};
    var pre = {};
    modelo.REGIOES.forEach(function (r) { nos[r.id] = 0; pre[r.id] = false; });
    var total = dom.el('p', { class: 'total-nos', role: 'status', 'aria-live': 'polite' }, '', doc);
    var tela = dom.el('div', { class: 'mapa-mundi', role: 'group', 'aria-label': 'Mapa-múndi com as regiões' }, [], doc);
    function soma() { return Object.keys(nos).reduce(function (s, k) { return s + nos[k]; }, 0); }
    function desenhar() {
      dom.clear(tela);
      modelo.REGIOES.forEach(function (r) {
        var caixa = ui.caixa('pre-' + r.id, 'Pré-aquecer o episódio 1', pre[r.id], doc, function (v) { pre[r.id] = v; desenhar(); },
          '$ ' + base.decimal(modelo.M.custoPreaquecer, 2) + ' por hora');
        if (!nos[r.id]) { caixa.input.disabled = true; caixa.input.setAttribute('disabled', ''); }
        tela.appendChild(dom.el('div', { class: 'regiao regiao-' + r.id, 'data-regiao': r.id }, [
          dom.el('h4', {}, r.nome, doc),
          dom.el('p', {}, base.milhar(r.publico / 1e3) + ' mil pessoas', doc),
          dom.el('p', { class: 'nos-regiao' }, [
            dom.el('button', { type: 'button', class: 'botao-mini', 'aria-label': 'Tirar um ponto de CDN de ' + r.nome, disabled: nos[r.id] === 0,
              onclick: function () { nos[r.id] -= 1; if (!nos[r.id]) { pre[r.id] = false; } desenhar(); } }, '−', doc),
            ' ' + nos[r.id] + (nos[r.id] === 1 ? ' ponto de CDN ' : ' pontos de CDN '),
            dom.el('button', { type: 'button', class: 'botao-mini', 'aria-label': 'Pôr um ponto de CDN em ' + r.nome,
              disabled: soma() >= modelo.M.maxNos || nos[r.id] >= modelo.M.maxPorRegiao,
              onclick: function () { nos[r.id] += 1; desenhar(); } }, '+', doc)], doc),
          caixa.no], doc));
      });
      total.textContent = soma() + ' de ' + modelo.M.maxNos + ' pontos de CDN usados (cada um atende 1,5 milhão de pessoas e custa $ 1,00 por hora).';
      if (aoMudar) { aoMudar(); }
    }
    desenhar();
    return { no: dom.el('div', {}, [total, tela], doc),
      valor: function () { return { nos: Object.assign({}, nos), preaquecer: Object.assign({}, pre) }; },
      definir: function (n, p) { Object.assign(nos, n); Object.assign(pre, p); desenhar(); } };
  }

  function controles(doc) {
    var m = mapa(doc);
    var abr = ui.caixa('abr', 'Bitrate adaptativo', false, doc, null, 'a qualidade cai um pouco em vez de travar.');
    return { no: dom.el('div', {}, [dom.el('h3', {}, 'Posicione a CDN', doc), m.no, abr.no], doc), mapa: m,
      escolhas: function () { var v = m.valor(); return { nos: v.nos, preaquecer: v.preaquecer, abr: abr.valor() }; } };
  }

  function quadro(st, doc) {
    var a = st.aval;
    return dom.el('div', {}, [
      dom.el('div', { class: 'mapa-mundi mapa-ao-vivo' }, a.regioes.map(function (r) {
        var ruim = r.inicio > 2 || r.trava > 0.01;
        return dom.el('div', { class: ['regiao', 'regiao-' + r.id, ruim ? 'regiao-alerta' : null] }, [
          dom.el('h4', {}, (ruim ? '⚠ ' : '✔ ') + r.nome, doc),
          dom.el('p', {}, base.milhar(r.n / 1e3) + ' mil assistindo', doc),
          dom.el('p', {}, 'Começa em ' + base.decimal(r.inicio, 1) + ' s · ' + base.decimal(r.trava * 100, 2) + '% travando', doc)], doc);
      }), doc),
      ui.barra('Banda da origem', a.cargaOrigem / 2, Math.round(a.cargaOrigem * 100) + '% da capacidade', doc, a.cargaOrigem > 1),
      ui.metricas([['Custo agora', base.formatar(a.custo, '$')]], doc)
    ], doc);
  }

  function comparar(e) {
    var linhas = modelo.REGIOES.map(function (r) {
      var sua = (e.nos[r.id] || 0) + ' ponto(s)' + (e.preaquecer[r.id] && e.nos[r.id] ? ', pré-aquecido' : '');
      var ref = REFERENCIA.nos[r.id] + ' ponto(s)' + (REFERENCIA.preaquecer[r.id] ? ', pré-aquecido' : '');
      return { rotulo: r.nome, sua: sua, referencia: ref, igual: sua === ref };
    });
    linhas.push({ rotulo: 'Bitrate adaptativo', sua: e.abr ? 'sim' : 'não', referencia: 'sim', igual: !!e.abr });
    return linhas;
  }

  return {
    id: 'estreia-mundial', titulo: 'Estreia mundial da série', inspirado: 'Netflix', mecanica: 'mapa-múndi de CDN',
    descricao: 'Uma série estreia à 00h em 5 regiões e, em 2 minutos, 8 milhões de pessoas apertam play. A origem fica na América do Norte e aguenta 1,5 milhão de pessoas. Use até 6 pontos de CDN para o vídeo começar rápido em todo lugar, sem travar e sem estourar o orçamento.',
    comoJogar: ['No mapa, ponha e tire pontos de CDN em cada região (até 6 no total).',
      'Escolha onde pré-aquecer o episódio 1: custa antes da estreia, mas evita buscar na origem.',
      'Ligue ou não o bitrate adaptativo.',
      'Rode e veja cada região: quanto o vídeo demora para começar e quantos travam.'],
    criterios: [
      { id: 'inicioP95', rotulo: 'Tempo para o vídeo começar (p95)', tipo: 'maximo', meta: 1.5, folga: 0.6, unidade: 's', peso: 0.3 },
      { id: 'piorRegiao', rotulo: 'Pior região (média)', tipo: 'maximo', meta: 2, folga: 0.5, unidade: 's', peso: 0.2 },
      { id: 'travamentos', rotulo: 'Sessões travando', tipo: 'maximo', meta: 0.002, folga: 1, unidade: '%', peso: 0.25 },
      { id: 'custo', rotulo: 'Custo médio', tipo: 'custo', unidade: '$', peso: 0.25 }],
    orcamento: 9, passo: 3, niveis: [1, 5],
    referencia: { escolhas: REFERENCIA, passos: [
      { titulo: 'CDN onde está o público', porque: '2 pontos na América do Norte e na Europa, 1 na América do Sul e 1 na Ásia: cada região grande é atendida perto de casa.', tradeoff: 'A Oceania é atendida pela Ásia, um pouco mais longe.' },
      { titulo: 'Pré-aquecer só onde o público é grande', porque: 'Nas 3 maiores regiões o episódio 1 já está na borda à 00h; o resto aquece nos primeiros minutos.', tradeoff: 'Pré-aquecer tudo em todo lugar estoura o orçamento.' },
      { titulo: 'Bitrate adaptativo', porque: 'Quando a rede aperta, a qualidade cai um pouco em vez de o vídeo parar.', tradeoff: 'A imagem fica menos nítida por alguns segundos.' }] },
    simular: modelo.simular, controles: controles, quadro: quadro, comparar: comparar,
    resumir: function (e) { return modelo.REGIOES.map(function (r) { return r.id + ':' + (e.nos[r.id] || 0); }).concat([e.abr ? 'abr' : 'sem abr']); }
  };
});
