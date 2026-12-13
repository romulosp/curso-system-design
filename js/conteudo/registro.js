/* SD.conteudo.registro: valida, registra e consulta o conteúdo dos níveis.
 * Cada arquivo js/conteudo/nivel-N/<padrao>.js registra um item aqui (no navegador). */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.conteudo = root.SD.conteudo || {};
    root.SD.conteudo.registro = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var LABORATORIOS = ['load-balancer', 'cache', 'replicas', 'rate-limiter', 'fila', 'sharding',
    'circuit-breaker', 'eventos-cqrs'];
  var MINIMOS = { pros: 3, contras: 3, exemplos: 2, errosEntrevista: 3, algoritmos: 2, metricas: 3,
    modosDeFalha: 3, passos: 3, oQueE: 1, conceitos: 8, ideias: 3 };

  function texto(v) { return typeof v === 'string' && v.trim() !== ''; }

  function verificarTexto(item, campo, erros, rotulo) {
    if (!texto(item[campo])) { erros.push((rotulo || campo) + ': texto obrigatório'); }
  }

  function verificarLista(lista, nome, minimo, erros, cada) {
    if (!Array.isArray(lista) || lista.length < minimo) {
      erros.push(nome + ': mínimo de ' + minimo + ' itens');
      return;
    }
    lista.forEach(function (x, i) {
      var ok = cada ? cada(x) : texto(x);
      if (!ok) { erros.push(nome + '[' + i + ']: item incompleto'); }
    });
  }

  function par(a, b) {
    return function (x) { return !!x && texto(x[a]) && texto(x[b]); };
  }

  function validarAprofundamento(ap, erros) {
    if (!ap || typeof ap !== 'object') { erros.push('aprofundamento: obrigatório'); return; }
    verificarLista(ap.algoritmos, 'aprofundamento.algoritmos', MINIMOS.algoritmos, erros, par('nome', 'explicacao'));
    verificarLista(ap.metricas, 'aprofundamento.metricas', MINIMOS.metricas, erros, par('nome', 'explicacao'));
    verificarLista(ap.modosDeFalha, 'aprofundamento.modosDeFalha', MINIMOS.modosDeFalha, erros, par('falha', 'mitigacao'));
    var cap = ap.capacidade;
    if (!cap || !texto(cap.enunciado) || !texto(cap.resultado)) {
      erros.push('aprofundamento.capacidade: enunciado e resultado obrigatórios');
    }
    verificarLista(cap && cap.dados, 'aprofundamento.capacidade.dados', 2, erros, par('valor', 'origem'));
    verificarLista(cap && cap.passos, 'aprofundamento.capacidade.passos', MINIMOS.passos, erros, function (p) {
      return !!p && texto(p.objetivo) && texto(p.conta) && texto(p.porque);
    });
  }

  /* quantidade: mínimo de questões; um módulo aprofundado tem 5 a mais. */
  function validarQuestoes(item, minimo, erros) {
    var quantidade = Array.isArray(item.questoes) && item.questoes.length === minimo + 5 ? minimo + 5 : minimo;
    var esperado = [];
    for (var i = 1; i <= quantidade; i++) { esperado.push(item.id + '-q' + i); }
    if (!Array.isArray(item.questoes) || item.questoes.join(',') !== esperado.join(',')) {
      erros.push('questoes: use ' + esperado[0] + ' a ' + esperado[esperado.length - 1]);
    }
  }

  function validar(item) {
    var erros = [];
    if (!item || typeof item !== 'object') { return ['item: objeto obrigatório']; }
    if (!texto(item.id) || !/^[a-z0-9-]+$/.test(item.id)) { erros.push('id: use letras minúsculas, números e hífen'); }
    if (!Number.isInteger(item.nivel) || item.nivel < 0 || item.nivel > 8) { erros.push('nivel: inteiro de 0 a 8'); }
    ['titulo', 'resumo'].forEach(function (c) { verificarTexto(item, c, erros); });
    verificarLista(item.errosEntrevista, 'errosEntrevista', MINIMOS.errosEntrevista, erros);
    validarAprofundamento(item.aprofundamento, erros);
    var c = item.estudoDeCaso;
    if (c && !['titulo', 'situacao', 'decisao', 'resultado'].every(function (k) { return texto(c[k]); })) {
      erros.push('estudoDeCaso: titulo, situacao, decisao e resultado');
    }
    if (item.tipo === 'conceitos') {
      verificarTexto(item, 'analogia', erros);
      verificarLista(item.conceitos, 'conceitos', MINIMOS.conceitos, erros, function (c) {
        return !!c && texto(c.termo) && texto(c.oQueE) && texto(c.pizzaria);
      });
      verificarLista(item.ideias, 'ideias', MINIMOS.ideias, erros);
      if (item.laboratorio !== null) { erros.push('laboratorio: null no nível 0'); }
      validarQuestoes(item, 10, erros);
    } else if (item.tipo === 'padrao') {
      if (!Number.isInteger(item.ordem) || item.ordem < 1) { erros.push('ordem: inteiro a partir de 1'); }
      if (!Number.isInteger(item.numero) || item.numero < 1 || item.numero > 16) { erros.push('numero: 1 a 16'); }
      ['situacaoIdeal', 'tradeOff'].forEach(function (c) { verificarTexto(item, c, erros); });
      verificarLista(item.oQueE, 'oQueE', MINIMOS.oQueE, erros);
      ['pros', 'contras', 'exemplos'].forEach(function (c) { verificarLista(item[c], c, MINIMOS[c], erros); });
      if (item.laboratorio !== null && LABORATORIOS.indexOf(item.laboratorio) < 0) {
        erros.push('laboratorio: use um de ' + LABORATORIOS.join(', ') + ' ou null');
      }
      validarQuestoes(item, 5, erros);
    } else {
      erros.push('tipo: "padrao" ou "conceitos"');
    }
    return erros;
  }

  function ordenar(a, b) { return a.nivel - b.nivel || (a.ordem || 0) - (b.ordem || 0); }

  function create() {
    var itens = {};
    return {
      validar: validar,
      registrar: function (item) {
        var erros = validar(item);
        if (erros.length) {
          throw new Error('conteudo "' + (item && item.id) + '" inválido: ' + erros.join('; '));
        }
        if (itens[item.id]) { throw new Error('conteudo "' + item.id + '" já registrado'); }
        itens[item.id] = item;
        return item;
      },
      porId: function (id) { return itens[id] || null; },
      todos: function () {
        return Object.keys(itens).map(function (k) { return itens[k]; }).sort(ordenar);
      },
      porNivel: function (n) {
        return this.todos().filter(function (i) { return i.nivel === n; });
      },
      niveis: function () {
        var vistos = [];
        this.todos().forEach(function (i) { if (vistos.indexOf(i.nivel) < 0) { vistos.push(i.nivel); } });
        return vistos;
      }
    };
  }

  var padrao = create();
  padrao.create = create;
  padrao.LABORATORIOS = LABORATORIOS.slice();
  padrao.MINIMOS = MINIMOS;
  return padrao;
});
