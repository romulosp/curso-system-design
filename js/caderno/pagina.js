/* SD.caderno.pagina: ponto de entrada do caderno.html. Mostra o resumo, aplica a revisão e o retorno de cada erro. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  else {
    root.SD.caderno.pagina = api;
    api.iniciar(root);
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function prefereEscuro(win) {
    try { return !!(win.matchMedia && win.matchMedia('(prefers-color-scheme: dark)').matches); } catch (e) { return false; }
  }

  function iniciar(win) {
    var SD = win.SD;
    var doc = win.document;
    var dom = SD.core.dom;
    var Q = SD.quiz;
    var C = SD.caderno.motor;
    var conteudo = SD.conteudo.registro;
    var tema = SD.core.tema.create({ store: SD.core.store, events: SD.core.events, raiz: doc.documentElement,
      preferenciaEscura: prefereEscuro(win) });
    SD.app.renderCabecalho.montar(dom.byId('cabecalho', doc),
      SD.app.navegacao.itens(win.location ? win.location.pathname : 'caderno.html'), tema, doc);
    var alvo = dom.byId('caderno', doc);
    var nivelDe = function (id) { var i = conteudo.porId(id); return i ? i.nivel : 0; };
    var agora = function () { return (win.Date || Date).now(); };
    var animar = SD.animacoes ? function (id) { return SD.animacoes.bloco.bloco(SD.animacoes.motor.obter(id), doc); } : null;
    var semente = 1;

    function p(texto, classe) { return dom.el('p', { class: classe || null }, texto, doc); }

    function botao(texto, aoClicar) { return dom.el('button', { type: 'button', class: 'botao', onclick: aoClicar }, texto, doc); }

    function mostrar(nos) {
      dom.clear(alvo);
      nos.forEach(function (n) { if (n) { alvo.appendChild(n); } });
    }

    function questoesDe(ids) { return ids.map(Q.banco.porId).filter(Boolean); }

    function painel() {
      var r = C.resumo(SD.core.store, agora());
      var hoje = questoesDe(r.hoje);
      var depois = questoesDe(r.depois.map(function (x) { return x.id; }));
      var nos = [dom.el('h1', {}, 'Caderno de erros', doc),
        p('As questões que você errar voltam depois de 1, 3 e 7 dias. Três acertos no dia marcado tiram a questão daqui.', 'introducao'),
        p('Para hoje: ' + hoje.length + ' · Agendadas: ' + depois.length + ' · Aprendidas: ' + r.aprendidas, 'caderno-resumo')];
      if (hoje.length) { nos.push(botao('Revisar as de hoje (' + hoje.length + ')', function () { aplicar(hoje); })); }
      if (depois.length) {
        nos.push(p('A próxima volta em ' + r.depois[0].dias + (r.depois[0].dias === 1 ? ' dia.' : ' dias.')));
        nos.push(botao('Treinar as agendadas agora (' + depois.length + ')', function () { aplicar(depois); }));
        nos.push(p('No treino antecipado, acertar não adianta a agenda; errar reinicia a questão.', 'caderno-nota'));
      }
      if (!hoje.length && !depois.length) {
        nos.push(p('O caderno está vazio. Faça um teste nas avaliações: o que errar aparece aqui.'));
        nos.push(dom.el('p', {}, dom.el('a', { class: 'botao', href: 'quiz.html' }, 'Ir para as avaliações', doc), doc));
      }
      mostrar(nos);
    }

    function aplicar(questoes) {
      var prova = Q.motor.montar(questoes, semente++);
      mostrar([dom.el('h1', {}, 'Revisão', doc), p(prova.length + (prova.length === 1 ? ' questão.' : ' questões.'), 'introducao'),
        Q.render.montarProva(prova, function (respostas) { corrigir(prova, respostas); }, doc)]);
    }

    function corrigir(prova, respostas) {
      var r = Q.motor.corrigir(prova, respostas, nivelDe);
      C.revisar(SD.core.store, prova.map(function (q, i) { return { id: q.id, acertou: respostas[i] === q.correta }; }), agora());
      mostrar([dom.el('h1', {}, 'Resultado da revisão', doc), p('Você acertou ' + r.acertos + ' de ' + r.total + '.', 'situacao'),
        r.erradas.length ? dom.el('ol', { class: 'erros' }, r.erradas.map(function (e) { return Q.render.erro(e, doc, animar); }), doc) : null,
        botao('Voltar ao caderno', painel)]);
    }

    painel();
    return { painel: painel };
  }

  return { iniciar: iniciar };
});
