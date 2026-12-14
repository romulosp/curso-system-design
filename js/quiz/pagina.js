/* SD.quiz.pagina: ponto de entrada do quiz.html. Sem parâmetro mostra o painel; ?prova=<id> aplica a etapa. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.quiz = root.SD.quiz || {};
    root.SD.quiz.pagina = api;
    api.iniciar(root);
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function prefereEscuro(win) {
    try {
      return !!(win.matchMedia && win.matchMedia('(prefers-color-scheme: dark)').matches);
    } catch (e) {
      return false;
    }
  }

  function iniciar(win) {
    var SD = win.SD;
    var doc = win.document;
    var dom = SD.core.dom;
    var Q = SD.quiz;
    var conteudo = SD.conteudo.registro;
    var tema = SD.core.tema.create({
      store: SD.core.store, events: SD.core.events, raiz: doc.documentElement, preferenciaEscura: prefereEscuro(win)
    });
    SD.app.renderCabecalho.montar(dom.byId('cabecalho', doc),
      SD.app.navegacao.itens(win.location ? win.location.pathname : 'quiz.html'), tema, doc);

    var modulos = conteudo.todos().map(function (i) { return i.id; });
    var tituloDe = function (id) { var i = conteudo.porId(id); return i ? i.titulo : id; };
    var nivelDe = function (id) { var i = conteudo.porId(id); return i ? i.nivel : 0; };
    var plano = Q.provas.plano(modulos, nivelDe);
    var res = Q.resultados.create({ store: SD.core.store, events: SD.core.events, plano: plano, nivelDe: nivelDe });
    var alvo = dom.clear(dom.byId('quiz', doc));
    if (SD.progresso) { SD.progresso.contexto.ligar(SD); }
    var idProva = SD.core.router.param('prova', win.location ? win.location.search : '');

    function mostrar(no) { dom.clear(alvo); alvo.appendChild(no); }

    function mostrarPainel() {
      dom.clear(alvo);
      alvo.appendChild(dom.el('h1', {}, 'Avaliações', doc));
      alvo.appendChild(dom.el('p', { class: 'introducao' }, 'Faça os testes em ordem. A nota mínima para avançar é ' +
        Q.motor.NOTA_MINIMA + '%. A cada 3 módulos, na metade e no fim há provas cumulativas.', doc));
      alvo.appendChild(Q.render.painel({ plano: plano, estados: res.estados(), dadosDe: res.dados, tituloDe: tituloDe }, doc));
    }

    /* Panorama de desempenho com os botões de compartilhar (só quando o domínio progresso está carregado). */
    function panorama(etapa, prova, respostas, r) {
      var P = SD.progresso;
      if (!P) { return; }
      var p = P.panorama.gerar({ etapa: etapa, prova: prova, respostas: respostas, pontuacoes: r.pontuacoes,
        nota: r.nota, minimo: Q.motor.NOTA_MINIMA,
        tituloDe: tituloDe, nivelDe: nivelDe });
      P.historico.salvar(SD.core.store, p);
      var m = P.renderPanorama.montar(p, { win: win, nome: P.certificado.nome(SD.core.store), compartilhar: P.compartilhar, imagem: P.imagem }, doc);
      alvo.appendChild(m.no);
    }

    function aplicar(etapa) {
      var semente = res.proximaSemente(etapa.id);
      var ultima = res.dados(etapa.id).ultima;
      var prova = Q.motor.montar(Q.provas.sortear(etapa, Q.banco, semente, ultima && ultima.questoes), semente);
      dom.clear(alvo);
      alvo.appendChild(dom.el('h1', {}, Q.render.nomeEtapa(etapa, tituloDe), doc));
      alvo.appendChild(dom.el('p', { class: 'introducao' }, prova.length + ' questões. Nota mínima: ' + Q.motor.NOTA_MINIMA + '%.', doc));
      alvo.appendChild(Q.render.montarProva(prova, function (respostas) {
        var r = Q.motor.corrigir(prova, respostas, nivelDe);
        res.registrar(etapa.id, r.nota, semente, prova.map(function (q) { return q.id; }));
        var i = plano.indexOf(etapa);
        var animar = SD.animacoes ? function (id) { return SD.animacoes.bloco.bloco(SD.animacoes.motor.obter(id), doc); } : null;
        mostrar(Q.render.resultado({ animar: animar, resultado: r, minimo: Q.motor.NOTA_MINIMA, tituloDe: tituloDe, nivelDe: nivelDe,
          proxima: plano[i + 1] || null, onRefazer: function () { carregarEtapa(etapa); } }, doc));
        if (SD.caderno && r.erradas.length) {
          SD.caderno.motor.registrarErros(SD.core.store, r.erradas.map(function (e) { return e.id; }), (win.Date || Date).now());
          alvo.appendChild(dom.el('p', { class: 'aviso-caderno' }, [dom.el('a', { href: 'caderno.html' },
            'As questões erradas foram para o seu Caderno de erros', doc)], doc));
        }
        panorama(etapa, prova, respostas, r);
      }, doc));
    }

    function carregarEtapa(etapa) {
      if (!Q.carregar || etapa.modulos.every(function (m) { return Q.banco.porModulo(m).length > 0; })) {
        aplicar(etapa);
        return;
      }
      mostrar(dom.el('p', { role: 'status' }, 'Carregando as questões da avaliação…', doc));
      return Q.carregar.carregar(etapa.modulos).then(function () { aplicar(etapa); }).catch(function () {
        mostrar(dom.el('section', { class: 'mensagem' }, [
          dom.el('h1', {}, 'Não foi possível carregar as questões', doc),
          dom.el('button', { type: 'button', class: 'botao', onclick: function () { carregarEtapa(etapa); } }, 'Tentar novamente', doc)
        ], doc));
      });
    }

    var etapa = idProva === null ? null : res.etapa(idProva);
    if (idProva === null) {
      mostrarPainel();
    } else if (!etapa) {
      mostrar(Q.render.mensagem('Avaliação não encontrada', 'O endereço não aponta para uma avaliação do curso.', doc));
    } else if (res.estados()[etapa.id] === 'bloqueada') {
      var falta = res.pendencia(etapa.id);
      mostrar(Q.render.mensagem('Esta avaliação ainda está bloqueada',
        'Antes, aprove: ' + Q.render.nomeEtapa(falta, tituloDe) + '.', doc));
    } else {
      carregarEtapa(etapa);
    }
    return { tema: tema, plano: plano, resultados: res, etapa: etapa };
  }

  return { iniciar: iniciar, prefereEscuro: prefereEscuro };
});
