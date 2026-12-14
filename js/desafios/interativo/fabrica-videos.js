/* Desafio interativo "Fábrica de vídeos" (estilo YouTube): montar o pipeline ligando blocos (Change 43). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('../../core/dom.js'), require('./base.js'), require('./ui.js'), require('./fabrica-videos-modelo.js'));
  } else {
    var D = root.SD.desafios;
    D.interativos.registrar(factory(root.SD.core.dom, D.interativos, D.ui, D.fabricaVideos));
  }
})(typeof self !== 'undefined' ? self : this, function (dom, base, ui, modelo) {
  'use strict';

  var REFERENCIA = { pipeline: ['armazenamento', 'fila', 'dlq', 'workers', 'cdn'], tipo: 'cpu', workers: 60, autoscaling: true,
    tentativas: '3', espera: 'crescente', idempotencia: true };

  /* Editor do pipeline: adicionar da paleta, mover para cima ou para baixo e remover, tudo por botão (teclado ok). */
  function editor(doc, aoMudar) {
    var pipeline = [];
    var paleta = dom.el('div', { class: 'paleta-blocos', role: 'group', 'aria-label': 'Paleta de blocos' }, [], doc);
    var lista = dom.el('ol', { class: 'pipeline', 'aria-label': 'Seu pipeline' }, [], doc);
    var avisos = dom.el('ul', { class: 'avisos-pipeline', role: 'status', 'aria-live': 'polite' }, [], doc);
    function mover(i, d) {
      var j = i + d;
      if (j < 0 || j >= pipeline.length) { return; }
      var x = pipeline[i]; pipeline[i] = pipeline[j]; pipeline[j] = x;
      desenhar();
    }
    function botao(texto, rotulo, fn, desligado) {
      return dom.el('button', { type: 'button', class: 'botao-mini', 'aria-label': rotulo, disabled: desligado, onclick: fn }, texto, doc);
    }
    function desenhar() {
      dom.clear(paleta); dom.clear(lista); dom.clear(avisos);
      modelo.BLOCOS.forEach(function (b) {
        paleta.appendChild(botao('+ ' + b.nome, 'Adicionar ' + b.nome, function () { pipeline.push(b.id); desenhar(); }, pipeline.indexOf(b.id) >= 0));
      });
      lista.appendChild(dom.el('li', { class: 'bloco-pipeline bloco-fixo' }, 'Upload (fixo)', doc));
      pipeline.forEach(function (id, i) {
        var nome = modelo.nomeBloco(id);
        lista.appendChild(dom.el('li', { class: 'bloco-pipeline', 'data-bloco': id }, [dom.el('span', {}, nome, doc), ' ',
          botao('↑', 'Mover ' + nome + ' para cima', function () { mover(i, -1); }, i === 0),
          botao('↓', 'Mover ' + nome + ' para baixo', function () { mover(i, 1); }, i === pipeline.length - 1),
          botao('✕', 'Remover ' + nome, function () { pipeline.splice(i, 1); desenhar(); })], doc));
      });
      var a = modelo.avisos(pipeline);
      (a.length ? a : ['✔ Pipeline completo e na ordem.']).forEach(function (t) {
        avisos.appendChild(dom.el('li', {}, (a.length ? '⚠ ' : '') + t, doc));
      });
      if (aoMudar) { aoMudar(); }
    }
    desenhar();
    return { no: dom.el('div', { class: 'editor-pipeline' }, [dom.el('h3', {}, 'Monte o pipeline', doc), paleta, lista, avisos], doc),
      valor: function () { return pipeline.slice(); },
      definir: function (p) { pipeline = p.slice(); desenhar(); } };
  }

  function controles(doc) {
    var ed = editor(doc);
    var tipo = ui.opcoes('tipo-worker', 'Tipo de worker', [
      { id: 'cpu', rotulo: 'CPU', dica: '0,5 vídeo/s cada, $ 0,05 por hora.' },
      { id: 'gpu', rotulo: 'GPU', dica: '2 vídeos/s cada, $ 0,35 por hora.' }], 'cpu', doc);
    var qtd = ui.deslizante('qtd-workers', 'Quantidade de workers:', { min: 10, max: 120, passo: 5, valor: 40,
      formatar: function (n) { return n + ' workers'; } }, doc);
    var auto = ui.caixa('autoscaling', 'Autoscaling pelo tamanho da fila', false, doc, null, 'até o dobro, a cada minuto (precisa da fila).');
    var tent = ui.opcoes('tentativas', 'Tentativas por vídeo antes de desistir', [
      { id: '1', rotulo: '1' }, { id: '3', rotulo: '3' }, { id: '5', rotulo: '5' }, { id: 'sem-limite', rotulo: 'Sem limite' }], 'sem-limite', doc);
    var espera = ui.opcoes('espera', 'Espera entre tentativas', [
      { id: 'fixa', rotulo: 'Fixa (5 s)' }, { id: 'crescente', rotulo: 'Crescente (5, 10, 20 s...)' }], 'fixa', doc);
    var idem = ui.caixa('idempotencia', 'Chave de idempotência por vídeo', false, doc, null, 'um vídeo repetido não é convertido duas vezes.');
    return { no: dom.el('div', {}, [ed.no, dom.el('h3', {}, 'Configure', doc), tipo.no, qtd.no, auto.no, tent.no, espera.no, idem.no], doc),
      editor: ed,
      escolhas: function () {
        return { pipeline: ed.valor(), tipo: tipo.valor(), workers: qtd.valor(), autoscaling: auto.valor(), tentativas: tent.valor(),
          espera: espera.valor(), idempotencia: idem.valor() };
      } };
  }

  function quadro(st, doc) {
    var texto = {
      armazenamento: 'guardando os originais',
      fila: base.milhar(st.fila) + ' vídeos esperando',
      dlq: st.dlq + ' corrompidos para análise',
      workers: base.milhar(Math.max(0, st.ativos - st.derrubados)) + ' de ' + base.milhar(st.workers) + ' ativos' +
        (st.travada ? ' · ' + Math.round(st.travada * 100) + '% travados' : ''),
      cdn: base.milhar(st.publicados) + ' vídeos publicados'
    };
    return dom.el('div', {}, [
      dom.el('ol', { class: 'pipeline pipeline-ao-vivo' }, [dom.el('li', { class: 'bloco-pipeline bloco-fixo' }, 'Upload: 30 vídeos/s', doc)]
        .concat(st.pipeline.map(function (id) {
          var alerta = (id === 'fila' && st.fila > 2000) || (id === 'workers' && (st.travada > 0 || st.derrubados > 0));
          return dom.el('li', { class: ['bloco-pipeline', alerta ? 'bloco-alerta' : null] }, (alerta ? '⚠ ' : '') + modelo.nomeBloco(id) + ': ' + texto[id], doc);
        })), doc),
      ui.metricas([['Vídeos perdidos', base.milhar(st.perdidos)], ['Convertidos duas vezes', base.milhar(st.duplicados)],
        ['Corrompidos circulando', String(st.venenos)]], doc)
    ], doc);
  }

  var ROTULOS = { pipeline: 'Pipeline', tipo: 'Tipo de worker', workers: 'Workers', autoscaling: 'Autoscaling', tentativas: 'Tentativas',
    espera: 'Espera entre tentativas', idempotencia: 'Idempotência' };
  function texto(k, v) {
    if (k === 'pipeline') { return v.length ? v.map(modelo.nomeBloco).join(' → ') : 'vazio'; }
    if (typeof v === 'boolean') { return v ? 'sim' : 'não'; }
    return String(v);
  }
  function comparar(e) {
    return Object.keys(ROTULOS).map(function (k) {
      var igual = k === 'pipeline' ? e.pipeline.join() === REFERENCIA.pipeline.join() : e[k] === REFERENCIA[k];
      return { rotulo: ROTULOS[k], sua: texto(k, e[k]), referencia: texto(k, REFERENCIA[k]), igual: igual };
    });
  }

  return {
    id: 'fabrica-videos', titulo: 'Fábrica de vídeos', inspirado: 'YouTube', mecanica: 'montar o pipeline e sobreviver a falhas',
    descricao: 'Chegam 30 vídeos por segundo (cerca de 500 horas de vídeo por minuto). Cada um precisa ser convertido antes de ir ao ar. No meio do caminho chegam vídeos corrompidos e uma zona de máquinas cai por 2 minutos. Não perca nenhum vídeo e não converta nenhum duas vezes.',
    comoJogar: ['Monte o pipeline com os blocos da paleta e acerte a ordem: os avisos dizem o que está faltando.',
      'Escolha o tipo e a quantidade de workers, o autoscaling e a política de tentativas.',
      'Rode e acompanhe cada bloco: a fila, os workers derrubados e os vídeos perdidos.',
      'Compare com a referência e tente de novo.'],
    criterios: [
      { id: 'perdidos', rotulo: 'Vídeos perdidos', tipo: 'zero', limite: 50, unidade: 'un', peso: 0.3 },
      { id: 'duplicados', rotulo: 'Vídeos convertidos duas vezes', tipo: 'zero', limite: 200, unidade: 'un', peso: 0.15 },
      { id: 'publicarP95', rotulo: 'Do upload até publicar (p95)', tipo: 'maximo', meta: 180, unidade: 's', peso: 0.3 },
      { id: 'custo', rotulo: 'Custo médio', tipo: 'custo', unidade: '$', peso: 0.25 }],
    orcamento: 7.5, passo: 5, niveis: [3, 4],
    referencia: { escolhas: REFERENCIA, passos: [
      { titulo: 'Armazenamento antes de tudo', porque: 'O original fica guardado: se um worker cair, o vídeo é convertido de novo.', tradeoff: 'Custo de guardar os originais.' },
      { titulo: 'Fila entre o upload e a conversão', porque: 'O upload termina na hora e a conversão segue no ritmo dos workers, sem perder nada no pico.', tradeoff: 'O vídeo demora um pouco mais para ir ao ar quando a fila cresce.' },
      { titulo: 'DLQ depois de 3 tentativas, com espera crescente', porque: 'O vídeo corrompido sai do caminho e vai para análise; a espera crescente evita uma tempestade de tentativas.', tradeoff: 'Alguém precisa olhar a DLQ.' },
      { titulo: '60 workers de CPU com autoscaling', porque: 'CPU é mais barata; o autoscaling dobra os workers quando a fila cresce na queda da zona.', tradeoff: 'O autoscaling reage a cada minuto, então a fila cresce antes.' },
      { titulo: 'Idempotência e CDN', porque: 'A chave por vídeo impede conversão dupla quando o trabalho volta para a fila; a CDN entrega o vídeo sem sobrecarregar a origem.', tradeoff: 'Guardar as chaves e pagar a CDN.' }] },
    simular: modelo.simular, controles: controles, quadro: quadro, comparar: comparar,
    resumir: function (e) { return [texto('pipeline', e.pipeline), e.tipo + ' ' + e.workers]; }
  };
});
