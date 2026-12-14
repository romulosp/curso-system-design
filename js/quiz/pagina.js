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
        Q.motor.NOTA_MINIMA + '%. A cada 3 módulos, na metade e no fim há provas cumulativas. Cada avaliação tem tempo ' +
        'limite, como nas provas técnicas de entrevista: ao zerar, ela é enviada e corrigida como estiver.', doc));
      if (Q.cronometro) { alvo.appendChild(opcaoEstendido()); }
      alvo.appendChild(Q.render.painel({ plano: plano, estados: res.estados(), dadosDe: res.dados, tituloDe: tituloDe }, doc));
    }

    function opcaoEstendido() {
      var caixa = dom.el('input', { type: 'checkbox', id: 'tempo-estendido', checked: Q.cronometro.estendido(SD.core.store) }, [], doc);
      caixa.addEventListener('change', function () { Q.cronometro.definirEstendido(SD.core.store, !!caixa.checked); });
      return dom.el('p', { class: 'opcao-tempo' }, [caixa, dom.el('label', { for: 'tempo-estendido' },
        ' Usar tempo estendido (+20%), para acessibilidade. A nota não muda.', doc)], doc);
    }

    /* Cronômetro da prova (Change 43): mostra o tempo, avisa a 5 min e a 1 min e envia ao zerar. */
    function ligarCronometro(etapa, semente, prova, execucao) {
      var C = Q.cronometro;
      var estendido = C.estendido(SD.core.store);
      var relogio = dom.el('p', { class: 'cronometro', role: 'timer', 'aria-live': 'off' }, '', doc);
      var aviso = dom.el('p', { class: 'aviso-cronometro', role: 'status', 'aria-live': 'polite' }, '', doc);
      var timer = null;
      var c = C.create({ store: SD.core.store, etapa: etapa.id, semente: semente, duracao: C.duracao(prova, estendido),
        agora: function () { return (win.Date || Date).now(); },
        aoTick: function (r) { relogio.textContent = '⏱ Tempo restante: ' + C.formatar(r); },
        aoAvisar: function (a) { aviso.textContent = a >= 60 ? 'Faltam ' + C.minutos(a) + ' minuto' + (a >= 120 ? 's.' : '.') : 'Falta menos de 1 minuto.'; },
        aoEsgotar: function () { parar(); execucao.enviarComoEsta(); } });
      function parar() { if (timer !== null && win.clearInterval) { win.clearInterval(timer); } timer = null; c.parar(); }
      function iniciar() {
        c.tick();
        if (!c.parado && win.setInterval) { timer = win.setInterval(c.tick, 1000); }
      }
      return { relogio: relogio, aviso: aviso, cronometro: c, parar: parar, iniciar: iniciar, estendido: estendido };
    }

    /* Panorama de desempenho com os botões de compartilhar (só quando o domínio progresso está carregado). */
    function panorama(etapa, prova, respostas, r) {
      var P = SD.progresso;
      if (!P) { return; }
      var p = P.panorama.gerar({ etapa: etapa, prova: prova, respostas: respostas, pontuacoes: r.pontuacoes,
        nota: r.nota, minimo: Q.motor.NOTA_MINIMA,
        tituloDe: tituloDe, nivelDe: nivelDe });
      P.historico.salvar(SD.core.store, p);
      var m = P.renderPanorama.montar(p, { win: win, nome: P.certificado.nome(SD.core.store), compartilhar: P.compartilhar,
        imagem: P.imagem, frases: P.frases, salvarNome: function (v) { return P.certificado.salvarNome(SD.core.store, v); } }, doc);
      alvo.appendChild(m.no);
    }

    function aplicar(etapa) {
      var semente = res.proximaSemente(etapa.id);
      var ultima = res.dados(etapa.id).ultima;
      var prova = Q.motor.montar(Q.provas.sortear(etapa, Q.banco, semente, ultima && ultima.questoes), semente);
      dom.clear(alvo);
      alvo.appendChild(dom.el('h1', {}, Q.render.nomeEtapa(etapa, tituloDe), doc));
      var cron = null;
      var execucao = Q.render.montarProva(prova, function (respostas) {
        var esgotado = cron && cron.cronometro.parado && cron.cronometro.restante() <= 0 ?
          { emBranco: prova.filter(function (q, k) { return !Q.formatos.respondida(q, respostas[k]); }).length } : null;
        if (cron) { cron.parar(); }
        var r = Q.motor.corrigir(prova, respostas, nivelDe);
        res.registrar(etapa.id, r.nota, semente, prova.map(function (q) { return q.id; }));
        var i = plano.indexOf(etapa);
        var animar = SD.animacoes ? function (id) { return SD.animacoes.bloco.bloco(SD.animacoes.motor.obter(id), doc); } : null;
        mostrar(Q.render.resultado({ animar: animar, resultado: r, minimo: Q.motor.NOTA_MINIMA, tituloDe: tituloDe, nivelDe: nivelDe,
          esgotado: esgotado, estendido: !!(cron && cron.estendido),
          proxima: plano[i + 1] || null, onRefazer: function () { carregarEtapa(etapa); } }, doc));
        if (SD.caderno && r.erradas.length) {
          SD.caderno.motor.registrarErros(SD.core.store, r.erradas.map(function (e) { return e.id; }), (win.Date || Date).now());
          alvo.appendChild(dom.el('p', { class: 'aviso-caderno' }, [dom.el('a', { href: 'caderno.html' },
            'As questões erradas foram para o seu Caderno de erros', doc)], doc));
        }
        panorama(etapa, prova, respostas, r);
      }, doc);
      cron = Q.cronometro ? ligarCronometro(etapa, semente, prova, execucao) : null;
      alvo.appendChild(dom.el('p', { class: 'introducao' }, prova.length + ' questões' +
        (cron ? ' · ' + Q.cronometro.minutos(cron.cronometro.duracao) + ' min' : '') + '. Nota mínima: ' + Q.motor.NOTA_MINIMA + '%.', doc));
      if (cron) { alvo.appendChild(cron.relogio); alvo.appendChild(cron.aviso); }
      alvo.appendChild(execucao);
      if (cron) { cron.iniciar(); }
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
