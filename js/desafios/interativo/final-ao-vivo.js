/* Desafio interativo "Final ao vivo" (estilo Twitch / YouTube Live): mesa de controle com ajustes durante a
 * transmissão (Change 43). Diferente da estreia, nada pode ser carregado antes: o vídeo nasce na hora. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('../../core/dom.js'), require('./base.js'), require('./ui.js'));
  } else {
    var D = root.SD.desafios;
    D.interativos.registrar(factory(root.SD.core.dom, D.interativos, D.ui));
  }
})(typeof self !== 'undefined' ? self : this, function (dom, base, ui) {
  'use strict';

  var M = { antes: 5e4, depois: 5e6, gol: 360, subida: 30, cdnCap: 3e6, custoBase: 1, custoPorMilhaoReq: 1.2,
    conversao: { perto: { atraso: 1, custo: 0.8 }, central: { atraso: 2.5, custo: 0.5 } }, msgPorPessoa: 0.04,
    chat: { 'um-servidor': { cap: 2e4, custo: 0.3 }, salas: { cap: 5e5, custo: 1 } }, amostra: 5e4, custoReserva: 0.5,
    quedaInicio: 540, quedaFim: 560, reconexao: 10 };
  var REFERENCIA = { pedaco: 2, qualidades: 3, conversao: 'perto', chat: 'salas', amostragem: true, reserva: true };

  function pessoas(t) {
    if (t < M.gol) { return M.antes; }
    return M.antes + (M.depois - M.antes) * Math.min(1, (t - M.gol) / M.subida);
  }

  function instantaneo(c, n) {
    var req = n / c.pedaco;
    var excesso = Math.max(0, req / M.cdnCap - 1);
    var abr = c.qualidades >= 3 ? 0.3 : c.qualidades === 2 ? 0.6 : 1;
    var msgs = n * M.msgPorPessoa;
    var exibidas = c.amostragem ? Math.min(msgs, M.amostra) : msgs;
    var conv = M.conversao[c.conversao];
    var chat = M.chat[c.chat];
    return { atraso: 3 * c.pedaco + conv.atraso + 1, trava: Math.min(0.5, (0.02 / c.pedaco) * abr + excesso * 0.1), req: req, msgs: msgs,
      exibidas: exibidas, capChat: chat.cap,
      custo: M.custoBase + req / 1e6 * M.custoPorMilhaoReq + c.qualidades * conv.custo + chat.custo + (c.chat === 'salas' ? exibidas / 1e5 * 0.5 : 0) +
        (c.reserva ? M.custoReserva : 0) };
  }

  function simular(e) {
    var c = Object.assign({}, e);
    var s = { filaChat: 0, chatMax: 0, telaPreta: 0, somaAtraso: 0, somaTrava: 0, somaPessoas: 0, custoPos: 0, nPos: 0, agora: null, preta: false };
    var sim = base.criarSim({
      duracao: 600,
      passo: function (t) {
        if (t === 0) { sim.registrar('No ar: 50 mil pessoas assistindo à final.'); }
        if (t === M.gol) { sim.registrar('GOL! Em 30 segundos, 5 milhões de pessoas entram e o chat explode.'); }
        if (t === M.quedaInicio) {
          sim.registrar(c.reserva ? 'A conexão do streamer caiu: o servidor de entrada reserva assumiu em 2 s.' :
            'A conexão do streamer caiu e não há servidor reserva: tela preta até reconectar.');
        }
        var n = pessoas(t);
        var x = instantaneo(c, n);
        s.agora = x;
        s.preta = t >= M.quedaInicio && (c.reserva ? t < M.quedaInicio + 2 : t < M.quedaFim + M.reconexao);
        if (s.preta) { s.telaPreta += 1; }
        s.filaChat = Math.max(0, s.filaChat + x.exibidas - x.capChat);
        s.chatMax = Math.max(s.chatMax, s.filaChat / x.capChat);
        s.somaAtraso += x.atraso * n; s.somaTrava += x.trava * n; s.somaPessoas += n;
        if (t >= 300) { s.custoPos += x.custo; s.nPos += 1; }
      },
      acoes: function () {
        return [
          { id: 'pedaco-menos', rotulo: 'Pedaço −1 s', detalhe: 'agora ' + c.pedaco + ' s', disponivel: c.pedaco > 1 },
          { id: 'pedaco-mais', rotulo: 'Pedaço +1 s', detalhe: 'agora ' + c.pedaco + ' s', disponivel: c.pedaco < 10 },
          { id: 'qual-menos', rotulo: 'Uma qualidade a menos', detalhe: 'agora ' + c.qualidades, disponivel: c.qualidades > 1 },
          { id: 'qual-mais', rotulo: 'Uma qualidade a mais', detalhe: 'agora ' + c.qualidades, disponivel: c.qualidades < 5 },
          { id: 'amostragem', rotulo: c.amostragem ? 'Mostrar todas as mensagens do chat' : 'Mostrar só uma amostra do chat', disponivel: true }];
      },
      agir: function (id) {
        if (id === 'pedaco-menos') { c.pedaco -= 1; } else if (id === 'pedaco-mais') { c.pedaco += 1; }
        else if (id === 'qual-menos') { c.qualidades -= 1; } else if (id === 'qual-mais') { c.qualidades += 1; }
        else { c.amostragem = !c.amostragem; }
        sim.registrar('Ajuste ao vivo: pedaço de ' + c.pedaco + ' s, ' + c.qualidades + ' qualidade(s), chat ' + (c.amostragem ? 'com amostra.' : 'completo.'));
      },
      estado: function (t) {
        var x = s.agora || instantaneo(c, pessoas(t));
        return { t: t, pessoas: pessoas(t), x: x, preta: s.preta, chatAtraso: x.capChat ? s.filaChat / x.capChat : 0, config: Object.assign({}, c) };
      },
      metricas: function () {
        return { atraso: s.somaAtraso / s.somaPessoas, travamentos: s.somaTrava / s.somaPessoas, telaPreta: s.telaPreta,
          chatAtraso: s.chatMax, custo: s.nPos ? s.custoPos / s.nPos : 0 };
      }
    });
    return sim;
  }

  function controles(doc) {
    var pedaco = ui.deslizante('pedaco', 'Tamanho do pedaço de vídeo:', { min: 1, max: 10, valor: 6,
      formatar: function (v) { return v + ' s (atraso mínimo de ' + 3 * v + ' s)'; } }, doc);
    var qual = ui.deslizante('qualidades', 'Qualidades geradas ao vivo:', { min: 1, max: 5, valor: 1,
      formatar: function (v) { return v + (v === 1 ? ' qualidade' : ' qualidades') + (v >= 3 ? ' (bitrate adaptativo completo)' : ''); } }, doc);
    var conv = ui.opcoes('conversao', 'Onde converter o vídeo', [
      { id: 'perto', rotulo: 'Perto do streamer', dica: 'menos atraso, mais caro.' }, { id: 'central', rotulo: 'Na nuvem central', dica: 'mais barato, +1,5 s.' }], 'central', doc);
    var chat = ui.opcoes('chat', 'Como montar o chat', [
      { id: 'um-servidor', rotulo: 'Um servidor só', dica: 'aguenta 20 mil mensagens/s.' },
      { id: 'salas', rotulo: 'Salas por grupo (pub/sub em camadas)', dica: 'aguenta 500 mil mensagens/s.' }], 'um-servidor', doc);
    var amostra = ui.caixa('amostragem', 'Mostrar só uma amostra do chat no pico', false, doc, null, 'até 50 mil mensagens/s na tela.');
    var reserva = ui.caixa('reserva', 'Servidor de entrada reserva', false, doc, null, '$ 0,50 por hora.');
    return { no: dom.el('div', { class: 'mesa-controle' }, [pedaco.no, qual.no, conv.no, chat.no, amostra.no, reserva.no], doc),
      escolhas: function () {
        return { pedaco: pedaco.valor(), qualidades: qual.valor(), conversao: conv.valor(), chat: chat.valor(), amostragem: amostra.valor(),
          reserva: reserva.valor() };
      } };
  }

  function quadro(st, doc) {
    var x = st.x;
    return dom.el('div', {}, [
      dom.el('p', { class: st.preta ? 'alerta-ativo' : 'alerta-ok' }, st.preta ? '⚠ TELA PRETA: sem sinal do streamer' : '✔ Transmitindo', doc),
      dom.el('p', { class: 'espectador-teste' }, 'Espectador de teste: vê o lance ' + base.decimal(x.atraso, 1) + ' s depois de acontecer.', doc),
      ui.barra('Pessoas assistindo', st.pessoas / M.depois, base.milhar(st.pessoas / 1e3) + ' mil', doc),
      ui.barra('Pedidos à CDN', x.req / (2 * M.cdnCap), base.milhar(x.req / 1e3) + ' mil por segundo (aguenta 3 milhões)', doc, x.req > M.cdnCap),
      ui.barra('Sessões travando', x.trava / 0.1, base.decimal(x.trava * 100, 2) + '%', doc, x.trava > 0.01),
      ui.barra('Atraso do chat', st.chatAtraso / 30, base.decimal(st.chatAtraso, 1) + ' s', doc, st.chatAtraso > 2),
      ui.metricas([['Configuração agora', 'pedaço de ' + st.config.pedaco + ' s · ' + st.config.qualidades + ' qualidade(s)'],
        ['Custo agora', base.formatar(x.custo, '$')]], doc)
    ], doc);
  }

  var ROT = { pedaco: 'Pedaço de vídeo', qualidades: 'Qualidades', conversao: 'Conversão', chat: 'Chat', amostragem: 'Amostra no pico', reserva: 'Entrada reserva' };
  function txt(k, v) {
    if (k === 'pedaco') { return v + ' s'; }
    if (k === 'chat') { return v === 'salas' ? 'salas por grupo' : 'um servidor'; }
    if (k === 'conversao') { return v === 'perto' ? 'perto do streamer' : 'nuvem central'; }
    if (typeof v === 'boolean') { return v ? 'sim' : 'não'; }
    return String(v);
  }
  function comparar(e) {
    return Object.keys(ROT).map(function (k) { return { rotulo: ROT[k], sua: txt(k, e[k]), referencia: txt(k, REFERENCIA[k]), igual: e[k] === REFERENCIA[k] }; });
  }

  return {
    id: 'final-ao-vivo', titulo: 'Final ao vivo', inspirado: 'Twitch e YouTube Live', mecanica: 'mesa de controle ao vivo',
    descricao: 'Um canal transmite a final ao vivo para 50 mil pessoas. Aos 6 minutos sai o gol: em 30 segundos são 5 milhões assistindo, e o chat recebe 200 mil mensagens por segundo. Aos 9 minutos, a conexão do streamer cai. Equilibre atraso, travamentos, chat e custo, e ajuste a mesa durante a transmissão.',
    comoJogar: ['Antes de entrar no ar, ajuste o tamanho do pedaço, as qualidades, onde converter e o chat.',
      'Rode. Os botões da mesa continuam ativos: mude o pedaço, as qualidades e a amostra do chat durante a transmissão.',
      'Acompanhe o espectador de teste: quantos segundos ele vê o gol depois de acontecer.',
      'Prepare-se para a queda do streamer: sem servidor reserva, a tela fica preta.'],
    criterios: [
      { id: 'atraso', rotulo: 'Atraso do ao vivo (média por pessoa)', tipo: 'maximo', meta: 8, folga: 1, unidade: 's', peso: 0.25 },
      { id: 'travamentos', rotulo: 'Sessões travando', tipo: 'maximo', meta: 0.01, folga: 1, unidade: '%', peso: 0.25 },
      { id: 'telaPreta', rotulo: 'Tela preta', tipo: 'maximo', meta: 3, unidade: 's', peso: 0.15 },
      { id: 'chatAtraso', rotulo: 'Maior atraso do chat', tipo: 'maximo', meta: 2, folga: 2, unidade: 's', peso: 0.1 },
      { id: 'custo', rotulo: 'Custo médio depois do gol', tipo: 'custo', unidade: '$', peso: 0.25 }],
    orcamento: 10, passo: 5, niveis: [1, 3, 4],
    referencia: { escolhas: REFERENCIA, passos: [
      { titulo: 'Pedaços de 2 s', porque: 'O player guarda 3 pedaços: com 2 s, o atraso fica perto de 8 s sem sobrecarregar a CDN no pico.', tradeoff: 'Com 1 s o atraso cai, mas os pedidos à CDN passam do limite e o vídeo trava.' },
      { titulo: '3 qualidades convertidas perto do streamer', porque: 'O bitrate adaptativo tem opções para cair de qualidade em vez de travar, com pouco atraso de conversão.', tradeoff: 'Cada qualidade a mais custa conversão.' },
      { titulo: 'Chat em salas, com amostra no pico', porque: 'Salas por grupo aguentam a explosão de mensagens; ninguém lê 200 mil por segundo, então a amostra corta custo.', tradeoff: 'Nem toda mensagem aparece para todos no pico.' },
      { titulo: 'Servidor de entrada reserva', porque: 'Quando a conexão do streamer cai, a reserva assume em 2 s em vez de 30 s de tela preta.', tradeoff: 'Paga-se um servidor parado quase sempre.' }] },
    simular: simular, controles: controles, quadro: quadro, comparar: comparar, instantaneo: instantaneo,
    resumir: function (e) { return ['pedaço ' + e.pedaco + ' s', e.qualidades + ' qualidades', e.chat]; }
  };
});
