/* Desafio interativo "A celebridade postou" (estilo Twitter/X): fan-out na escrita, na leitura ou híbrido (Change 43). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('../../core/dom.js'), require('./base.js'), require('./ui.js'));
  } else {
    var D = root.SD.desafios;
    D.interativos.registrar(factory(root.SD.core.dom, D.interativos, D.ui));
  }
})(typeof self !== 'undefined' ? self : this, function (dom, base, ui) {
  'use strict';

  var LIMITES = [1e3, 1e4, 1e5, 1e6, 1e7];
  var NOMES_LIMITE = ['1 mil', '10 mil', '100 mil', '1 milhão', '10 milhões'];
  /* Parte das ligações de seguidor feitas por contas até o limite (copiadas na escrita) e contas acima dele que
   * uma pessoa segue em média (juntadas na leitura). */
  var FRACAO_COPIADA = [0.3, 0.5, 0.7, 0.85, 0.95];
  var CONTAS_JUNTADAS = [60, 25, 8, 4, 1];
  var M = { posts: 2000, seguidoresMedio: 300, leituras: 50000, porWorker: 10000, custoWorker: 0.05, custoBase: 1,
    seguidasMedio: 200, msBase: 15, msPorConta: 2.5, fatorP95: 1.3, custoPorJuncao: 1e-6 };
  var POSTS_GRANDES = [{ t: 180, seguidores: 80e6, quem: 'A celebridade com 80 milhões de seguidores' },
    { t: 300, seguidores: 5e5, quem: 'Um jornal com 500 mil seguidores' },
    { t: 420, seguidores: 5e6, quem: 'Uma cantora com 5 milhões de seguidores' }];

  function perfil(e) {
    if (e.estrategia === 'escrita') { return { copiada: 1, juntadas: 0, limite: Infinity }; }
    if (e.estrategia === 'leitura') { return { copiada: 0, juntadas: M.seguidasMedio, limite: 0 }; }
    var i = Math.max(0, LIMITES.indexOf(e.limite));
    return { copiada: FRACAO_COPIADA[i], juntadas: CONTAS_JUNTADAS[i], limite: LIMITES[i] };
  }

  /* Estimativa sem simular: usada pela prévia que muda junto com os controles. */
  function estimar(e) {
    var p = perfil(e);
    var insercoes = M.posts * M.seguidoresMedio * p.copiada;
    var capacidade = e.workers * M.porWorker;
    return { insercoes: insercoes, capacidade: capacidade, folga: capacidade - insercoes,
      leituraMs: (M.msBase + M.msPorConta * p.juntadas) * M.fatorP95,
      custo: M.custoBase + e.workers * M.custoWorker + M.leituras * p.juntadas * M.custoPorJuncao };
  }

  function simular(e) {
    var p = perfil(e);
    var est = estimar(e);
    var s = { fila: 0, pior: 0, atrasoAgora: 0, picoFila: 0 };
    var sim = base.criarSim({
      duracao: 600,
      passo: function (t) {
        s.fila += est.insercoes;
        POSTS_GRANDES.forEach(function (g) {
          if (g.t !== t) { return; }
          if (g.seguidores <= p.limite) {
            s.fila += g.seguidores;
            sim.registrar(g.quem + ' postou: ' + base.milhar(g.seguidores / 1e3) + ' mil cópias entraram na fila de fan-out.');
          } else {
            sim.registrar(g.quem + ' postou: conta acima do limite, o post é juntado na hora da leitura.');
          }
        });
        s.atrasoAgora = est.capacidade > 0 ? s.fila / est.capacidade : Infinity;
        s.pior = Math.max(s.pior, s.atrasoAgora);
        s.picoFila = Math.max(s.picoFila, s.fila);
        s.fila = Math.max(0, s.fila - est.capacidade);
      },
      estado: function (t) {
        return { t: t, fila: s.fila, picoFila: s.picoFila, atraso: s.atrasoAgora, leituraMs: est.leituraMs, custo: est.custo,
          insercoes: est.insercoes, capacidade: est.capacidade };
      },
      metricas: function () { return { leituraP95: est.leituraMs, atrasoEntrega: Math.min(s.pior, 3600), custo: est.custo }; }
    });
    return sim;
  }

  var REFERENCIA = { estrategia: 'hibrido', limite: 1e5, workers: 60 };

  function nomeLimite(v) { return NOMES_LIMITE[LIMITES.indexOf(v)] || String(v); }
  var NOMES_ESTRATEGIA = { escrita: 'fan-out na escrita', leitura: 'fan-out na leitura', hibrido: 'híbrido' };

  function comparar(e) {
    var r = REFERENCIA;
    var linhas = [{ rotulo: 'Estratégia', sua: NOMES_ESTRATEGIA[e.estrategia], referencia: NOMES_ESTRATEGIA[r.estrategia], igual: e.estrategia === r.estrategia }];
    if (e.estrategia === 'hibrido') {
      linhas.push({ rotulo: 'Limite de celebridade', sua: nomeLimite(e.limite) + ' seguidores', referencia: nomeLimite(r.limite) + ' seguidores', igual: e.limite === r.limite });
    }
    linhas.push({ rotulo: 'Workers de fan-out', sua: String(e.workers), referencia: String(r.workers), igual: e.workers === r.workers });
    return linhas;
  }

  function previa(e, doc) {
    var x = estimar(e);
    var mil = function (n) { return base.milhar(n / 1e3) + ' mil'; };
    return dom.el('div', { class: 'previa-desafio' }, [
      dom.el('h3', {}, 'Prévia (muda enquanto você mexe)', doc),
      ui.barra('Cópias por segundo', x.capacidade ? x.insercoes / x.capacidade : 1, mil(x.insercoes) + ' de ' + mil(x.capacidade) +
        ' por segundo que os workers aguentam', doc, x.insercoes > x.capacidade),
      ui.barra('Abrir a timeline (p95)', x.leituraMs / 400, base.milhar(x.leituraMs) + ' ms', doc, x.leituraMs > 100),
      ui.barra('Custo', x.custo / 12, base.formatar(x.custo, '$'), doc, x.custo > 6)
    ], doc);
  }

  function controles(doc) {
    var area = dom.el('div', { class: 'area-previa' }, [], doc);
    function atualizar() { dom.clear(area); area.appendChild(previa(escolhas(), doc)); }
    var estr = ui.opcoes('estrategia', 'Como entregar os posts', [
      { id: 'escrita', rotulo: 'Fan-out na escrita', dica: 'copia o post para a timeline de cada seguidor.' },
      { id: 'leitura', rotulo: 'Fan-out na leitura', dica: 'monta a timeline quando a pessoa abre o app.' },
      { id: 'hibrido', rotulo: 'Híbrido', dica: 'copia de contas comuns e junta na leitura as contas acima do limite.' }
    ], 'escrita', doc, atualizar);
    var limite = ui.deslizante('limite-celebridade', 'Limite de celebridade (só no híbrido):',
      { min: 0, max: 4, valor: 2, formatar: function (i) { return 'acima de ' + NOMES_LIMITE[i] + ' seguidores'; } }, doc, atualizar);
    var workers = ui.deslizante('workers-fanout', 'Workers de fan-out:',
      { min: 20, max: 150, passo: 10, valor: 70, formatar: function (n) { return n + ' workers (' + base.milhar(n * 10) + ' mil cópias/s)'; } }, doc, atualizar);
    function escolhas() { return { estrategia: estr.valor(), limite: LIMITES[limite.valor()], workers: workers.valor() }; }
    atualizar();
    return { no: dom.el('div', {}, [estr.no, limite.no, workers.no, area], doc), escolhas: escolhas };
  }

  function quadro(st, doc) {
    return dom.el('div', {}, [
      ui.barra('Fila de fan-out', st.picoFila ? st.fila / st.picoFila : 0, base.milhar(st.fila / 1e3) + ' mil cópias esperando', doc, st.atraso > 5),
      ui.barra('Atraso para o post aparecer', st.atraso / 60, base.decimal(Math.min(st.atraso, 3600), 1) + ' s', doc, st.atraso > 5),
      ui.metricas([['Abrir a timeline (p95)', base.milhar(st.leituraMs) + ' ms'], ['Custo', base.formatar(st.custo, '$')]], doc)
    ], doc);
  }

  return {
    id: 'celebridade-postou', titulo: 'A celebridade postou', inspirado: 'Twitter/X', mecanica: 'controle deslizante de fan-out',
    descricao: 'Uma rede com 200 milhões de pessoas. Cada post comum vai para cerca de 300 timelines. Aos 3 minutos, uma conta com 80 milhões de seguidores posta; depois, um jornal e uma cantora. Entregue os posts rápido, com a timeline abrindo rápido e sem estourar o orçamento.',
    comoJogar: ['Escolha como entregar os posts: copiar na escrita, montar na leitura ou híbrido.',
      'No híbrido, mova o limite de celebridade e veja na prévia o custo de copiar contra a lentidão de juntar.',
      'Escolha quantos workers copiam os posts para as timelines.',
      'Rode e acompanhe a fila de cópias quando as contas grandes postarem.'],
    criterios: [
      { id: 'leituraP95', rotulo: 'Abrir a timeline (p95)', tipo: 'maximo', meta: 100, unidade: 'ms', peso: 0.35 },
      { id: 'atrasoEntrega', rotulo: 'Maior atraso para um post aparecer', tipo: 'maximo', meta: 5, unidade: 's', peso: 0.35 },
      { id: 'custo', rotulo: 'Custo médio', tipo: 'custo', unidade: '$', peso: 0.3 }],
    orcamento: 6, passo: 5, niveis: [1, 3],
    referencia: { escolhas: REFERENCIA, passos: [
      { titulo: 'Híbrido', porque: 'Contas comuns têm poucos seguidores: copiar o post na escrita deixa a leitura barata e rápida.', tradeoff: 'Dois caminhos de entrega para manter.' },
      { titulo: 'Limite em 100 mil seguidores', porque: 'Acima disso, copiar um post gera uma avalanche na fila; juntar na leitura custa só algumas contas por timeline.', tradeoff: 'A leitura de quem segue muitas celebridades fica um pouco mais lenta.' },
      { titulo: '60 workers', porque: 'Aguentam as cópias das contas comuns com folga para picos.', tradeoff: 'Workers parados custam nas horas calmas.' }] },
    simular: simular, estimar: estimar, controles: controles, quadro: quadro, comparar: comparar,
    resumir: function (e) { return [e.estrategia, nomeLimite(e.limite), e.workers + ' workers']; }
  };
});
