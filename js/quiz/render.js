/* SD.quiz.render: painel das etapas, prova e resultado. Só SD.core.dom; estado em texto e ícone (R11). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('../core/dom.js'));
  } else {
    root.SD = root.SD || {};
    root.SD.quiz = root.SD.quiz || {};
    root.SD.quiz.render = factory(root.SD.core.dom);
  }
})(typeof self !== 'undefined' ? self : this, function (dom) {
  'use strict';

  var ESTADOS = {
    aprovada: { rotulo: 'Aprovada', icone: '✔' },
    liberada: { rotulo: 'Liberada', icone: '▶' },
    bloqueada: { rotulo: 'Bloqueada', icone: '🔒' }
  };

  function nomeEtapa(etapa, tituloDe) {
    return etapa.tipo === 'modulo' ? etapa.titulo + ': ' + tituloDe(etapa.modulos[0]) : etapa.titulo;
  }

  function painel(opcoes, doc) {
    var itens = opcoes.plano.map(function (etapa) {
      var estado = opcoes.estados[etapa.id];
      var info = ESTADOS[estado];
      var d = opcoes.dadosDe(etapa.id);
      var filhos = [
        dom.el('h3', {}, nomeEtapa(etapa, opcoes.tituloDe), doc),
        dom.el('p', { class: 'etapa-estado' }, [dom.el('span', { 'aria-hidden': 'true' }, info.icone + ' ', doc), info.rotulo], doc)
      ];
      if (d.tentativas) {
        filhos.push(dom.el('p', { class: 'etapa-nota' }, 'Melhor nota: ' + d.melhorNota + '% em ' + d.tentativas +
          (d.tentativas === 1 ? ' tentativa' : ' tentativas'), doc));
      }
      if (estado !== 'bloqueada') {
        filhos.push(dom.el('a', { class: 'botao', href: 'quiz.html?prova=' + etapa.id },
          estado === 'aprovada' ? 'Refazer' : 'Começar', doc));
      }
      return dom.el('li', { class: ['etapa', 'etapa-' + etapa.tipo, 'estado-' + estado] }, filhos, doc);
    });
    return dom.el('ol', { class: 'etapas', 'aria-label': 'Etapas de avaliação' }, itens, doc);
  }

  function questao(q, i, responder, doc) {
    var grupo = 'q' + i;
    var opcoes = q.alternativas.map(function (alt, j) {
      var id = grupo + '-a' + j;
      var radio = dom.el('input', { type: 'radio', name: grupo, id: id, value: j }, [], doc);
      radio.addEventListener('change', function () { responder(i, j); });
      return dom.el('div', { class: 'alternativa' }, [radio, dom.el('label', { for: id }, alt, doc)], doc);
    });
    return dom.el('fieldset', { class: 'questao', id: 'questao-' + (i + 1), tabindex: '-1' }, [
      dom.el('legend', {}, (i + 1) + '. ' + q.enunciado, doc)
    ].concat(opcoes), doc);
  }

  /* onCorrigir(respostas) só é chamado com todas as respostas; senão mostra quantas faltam. */
  function prova(questoes, onCorrigir, doc, aoResponder) {
    var respostas = [];
    function responder(i, j) {
      respostas[i] = j;
      if (aoResponder) { aoResponder(i, respostas.filter(Number.isInteger).length); }
    }
    var aviso = dom.el('p', { class: 'aviso-prova', role: 'status', 'aria-live': 'polite' }, '', doc);
    var form = dom.el('form', { class: 'prova', novalidate: true }, questoes.map(function (q, i) {
      return questao(q, i, responder, doc);
    }).concat([aviso, dom.el('button', { type: 'submit', class: 'botao' }, 'Corrigir', doc)]), doc);
    form.addEventListener('submit', function (evento) {
      if (evento && evento.preventDefault) { evento.preventDefault(); }
      var faltam = questoes.filter(function (_, i) { return typeof respostas[i] !== 'number'; }).length;
      if (faltam) {
        aviso.textContent = 'Responda todas as questões (faltam ' + faltam + ').';
        return;
      }
      aviso.textContent = '';
      onCorrigir(respostas.slice());
    });
    return form;
  }

  function montarProva(questoes, onCorrigir, doc) {
    var total = questoes.length;
    var status = dom.el('p', { role: 'status' }, '0 de ' + total + ' respondidas', doc);
    var atalhos = questoes.map(function (_, i) {
      var n = i + 1;
      return dom.el('a', { href: '#questao-' + n, 'aria-label': 'Questão ' + n + ', sem resposta' }, n, doc);
    });
    var guia = dom.el('nav', { class: 'guia-prova', 'aria-label': 'Navegação pelas questões' }, [status,
      dom.el('ol', {}, atalhos.map(function (a) { return dom.el('li', {}, a, doc); }), doc)], doc);
    var form = prova(questoes, onCorrigir, doc, function (i, respondidas) {
      atalhos[i].className = 'respondida';
      atalhos[i].setAttribute('aria-label', 'Questão ' + (i + 1) + ', respondida');
      status.textContent = respondidas + ' de ' + total + ' respondidas';
    });
    return dom.el('div', { class: 'execucao-prova' }, [guia, form], doc);
  }

  /* Cada alternativa com a cor e o motivo; o estado também vai em símbolo e palavra (nunca só na cor). */
  function opcao(o, doc) {
    var rotulo = (o.certa ? '✔ Certa' : '✖ Errada') + (o.marcada ? ' · Sua resposta' : '');
    return dom.el('li', { class: ['opcao', o.certa ? 'opcao-certa' : 'opcao-errada'] }, [
      dom.el('p', { class: 'opcao-estado' }, rotulo, doc),
      dom.el('p', { class: 'opcao-texto' }, o.texto, doc),
      dom.el('p', { class: 'opcao-porque' }, o.porque, doc)
    ], doc);
  }

  /* animar(id) devolve o "Ver animação" da questão, ou null quando as animações não estão carregadas. */
  function erro(e, doc, animar) {
    var filhos = [dom.el('p', { class: 'erro-enunciado' }, e.enunciado, doc)];
    if (e.opcoes) {
      if (e.suaResposta === null) { filhos.push(dom.el('p', {}, 'Sua resposta: sem resposta', doc)); }
      filhos.push(dom.el('ul', { class: 'opcoes' }, e.opcoes.map(function (o) { return opcao(o, doc); }), doc));
    } else {
      filhos.push(dom.el('p', {}, 'Sua resposta: ' + (e.suaResposta === null ? 'sem resposta' : e.suaResposta), doc));
      filhos.push(dom.el('p', {}, 'Resposta certa: ' + e.correta, doc));
    }
    filhos.push(dom.el('p', { class: 'erro-explicacao' }, e.explicacao, doc));
    var animacao = animar && e.animacao ? animar(e.animacao) : null;
    if (animacao) { filhos.push(animacao); }
    filhos.push(dom.el('a', { href: e.link }, 'Revisar no conteúdo', doc));
    return dom.el('li', { class: 'erro' }, filhos, doc);
  }

  function resultado(opcoes, doc) {
    var r = opcoes.resultado;
    var filhos = [
      dom.el('h2', {}, 'Resultado: ' + r.nota + '%', doc),
      dom.el('p', { class: 'situacao ' + (r.aprovado ? 'situacao-ok' : 'situacao-falha') },
        (r.aprovado ? '✔ Aprovado' : '✖ Não atingiu a nota mínima') + ' (mínimo ' + opcoes.minimo + '%)', doc),
      dom.el('p', {}, 'Você acertou ' + r.acertos + ' de ' + r.total + ' questões.', doc)
    ];
    if (r.erradas.length) {
      filhos.push(dom.el('h3', {}, 'O que revisar', doc));
      filhos.push(dom.el('ul', { class: 'revisar' }, r.revisar.map(function (m) {
        return dom.el('li', {}, dom.el('a', { href: 'nivel.html?n=' + opcoes.nivelDe(m) + '#' + m }, opcoes.tituloDe(m), doc), doc);
      }), doc));
      filhos.push(dom.el('h3', {}, 'Explicações das questões erradas', doc));
      filhos.push(dom.el('ol', { class: 'erros' }, r.erradas.map(function (e) { return erro(e, doc, opcoes.animar); }), doc));
    }
    var acoes = [dom.el('button', { type: 'button', class: 'botao', onclick: opcoes.onRefazer }, 'Refazer com novas questões', doc)];
    if (r.aprovado && opcoes.proxima) {
      acoes.push(dom.el('a', { class: 'botao', href: 'quiz.html?prova=' + opcoes.proxima.id }, 'Próxima etapa', doc));
    }
    acoes.push(dom.el('a', { href: 'quiz.html' }, 'Voltar ao painel', doc));
    filhos.push(dom.el('div', { class: 'acoes' }, acoes, doc));
    return dom.el('section', { class: 'resultado', 'aria-label': 'Resultado da avaliação' }, filhos, doc);
  }

  function mensagem(titulo, texto, doc) {
    return dom.el('section', { class: 'mensagem' }, [
      dom.el('h2', {}, titulo, doc), dom.el('p', {}, texto, doc),
      dom.el('p', {}, dom.el('a', { href: 'quiz.html' }, 'Voltar ao painel de avaliações', doc), doc)
    ], doc);
  }

  return { erro: erro, painel: painel, prova: prova, montarProva: montarProva, resultado: resultado, mensagem: mensagem, nomeEtapa: nomeEtapa, ESTADOS: ESTADOS };
});
