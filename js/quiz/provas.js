/* SD.quiz.provas: plano das etapas (testes de módulo e provas cumulativas) e sorteio. Lógica pura. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('../core/random.js'));
  } else {
    root.SD = root.SD || {};
    root.SD.quiz = root.SD.quiz || {};
    root.SD.quiz.provas = factory(root.SD.core.random);
  }
})(typeof self !== 'undefined' ? self : this, function (random) {
  'use strict';

  var PESO = { bloco3: 1, bloco6: 2, metade: 3, final: 4 };
  var NOMES = { bloco3: 'Prova dos 3 módulos', bloco6: 'Prova dos 6 módulos', metade: 'Prova da metade do curso', final: 'Prova final' };

  function cumulativa(tipo, id, modulos, ate) {
    var n = tipo === 'bloco3' ? 3 : tipo === 'bloco6' ? 6 : ate;
    var ini = tipo === 'bloco3' || tipo === 'bloco6' ? ate - n : 0;
    return { id: id, tipo: tipo, titulo: NOMES[tipo] + (tipo === 'bloco3' || tipo === 'bloco6' ? ' (módulos ' + (ini + 1) + ' a ' + ate + ')' : ''),
      modulos: modulos.slice(ini, ate) };
  }

  var NIVEL_BASE = 5;

  /* Os níveis acima do 5 entram depois da prova final, cada um com os testes dos módulos e uma prova do nível.
   * Assim as provas já feitas não mudam quando entram módulos novos. */
  function plano(modulos, nivelDe) {
    if (typeof nivelDe !== 'function') { return planoBase(modulos); }
    var etapas = planoBase(modulos.filter(function (m) { return nivelDe(m) <= NIVEL_BASE; }));
    var extras = modulos.filter(function (m) { return nivelDe(m) > NIVEL_BASE; });
    var niveis = [];
    extras.forEach(function (m) { if (niveis.indexOf(nivelDe(m)) < 0) { niveis.push(nivelDe(m)); } });
    niveis.forEach(function (n) {
      var doNivel = extras.filter(function (m) { return nivelDe(m) === n; });
      doNivel.forEach(function (m) {
        etapas.push({ id: 'modulo-' + m, tipo: 'modulo', titulo: 'Teste do módulo ' + (modulos.indexOf(m) + 1), modulos: [m] });
      });
      etapas.push({ id: 'nivel-' + n, tipo: 'nivel', titulo: 'Prova do Nível ' + n, modulos: doNivel });
    });
    return etapas;
  }

  /* modulos: lista ordenada de IDs. Devolve a sequência de etapas, sem aleatoriedade (D4: iguais viram uma). */
  function planoBase(modulos) {
    var n = modulos.length;
    var etapas = [];
    modulos.forEach(function (m, i) {
      var pos = i + 1;
      etapas.push({ id: 'modulo-' + m, tipo: 'modulo', titulo: 'Teste do módulo ' + pos, modulos: [m] });
      var novas = [];
      if (pos % 3 === 0) { novas.push(cumulativa('bloco3', 'bloco3-' + (pos / 3), modulos, pos)); }
      if (pos % 6 === 0) { novas.push(cumulativa('bloco6', 'bloco6-' + (pos / 6), modulos, pos)); }
      if (pos === Math.ceil(n / 2) && n > 1) { novas.push(cumulativa('metade', 'metade', modulos, pos)); }
      if (pos === n) { novas.push(cumulativa('final', 'final', modulos, pos)); }
      var unicas = [];
      novas.filter(function (e) { return e.modulos.length >= 2; }).forEach(function (e) {
        var chave = e.modulos.join('|');
        var j = unicas.findIndex(function (u) { return u.modulos.join('|') === chave; });
        if (j < 0) { unicas.push(e); } else if (PESO[e.tipo] > PESO[unicas[j].tipo]) { unicas[j] = e; }
      });
      unicas.sort(function (a, b) { return a.modulos.length - b.modulos.length || PESO[a.tipo] - PESO[b.tipo]; });
      /* uma etapa nova que cobre exatamente os mesmos módulos de outra já emitida substitui a anterior */
      unicas.forEach(function (e) {
        var chave = e.modulos.join('|');
        var j = etapas.findIndex(function (u) { return u.tipo !== 'modulo' && u.modulos.join('|') === chave; });
        if (j < 0) { etapas.push(e); } else if (PESO[e.tipo] > PESO[etapas[j].tipo]) { etapas[j] = e; }
      });
    });
    return etapas.map(function (e) { return { id: e.id, tipo: e.tipo, titulo: e.titulo, modulos: e.modulos }; });
  }

  /* Hash de texto determinístico (djb2), sem relógio. */
  function hash(texto) {
    var h = 5381;
    for (var i = 0; i < texto.length; i++) { h = ((h * 33) ^ texto.charCodeAt(i)) >>> 0; }
    return h;
  }

  function semente(etapaId, tentativa) { return (hash(etapaId) + tentativa * 7919) >>> 0; }

  function quantidade(tipo) { return tipo === 'modulo' ? 15 : tipo === 'bloco3' || tipo === 'nivel' ? 3 : 2; }

  var FAIXAS = { facil: 1, media: 2, dificil: 3 };
  var CATEGORIAS = { ordenar: 1, associar: 1, lacunas: 1, numerica: 2, curta: 2, varias: 4 };
  var VARIEDADE = 7; // pelo menos uma questão de arrastar, de escrita e de várias corretas

  function legado(etapa, bancos, g) {
    if (etapa.tipo === 'modulo') { return [].concat.apply([], bancos); }
    return bancos.reduce(function (saida, todas) {
      return saida.concat(g.shuffle(todas).slice(0, quantidade(etapa.tipo)));
    }, []);
  }

  function ficha(questao, anteriores) {
    return {
      questao: questao,
      grupo: questao.grupo,
      formato: questao.tipo === 'cenario' ? 'multipla' : questao.tipo,
      categoria: CATEGORIAS[questao.tipo] || 0,
      facil: questao.dificuldade === 'facil',
      leve: questao.dificuldade !== 'dificil',
      anterior: anteriores.has(questao.id)
    };
  }

  function montarVagas(bancos, porModulo, leves, sem) {
    var vagas = [];
    var inicio = sem % bancos.length;
    var minimo = Math.floor(leves / bancos.length);
    var resto = leves % bancos.length;
    bancos.forEach(function (_, i) {
      var banco = bancos[(inicio + i) % bancos.length];
      var baixas = minimo + (i < resto ? 1 : 0);
      for (var j = 0; j < porModulo; j++) {
        vagas.push({ banco: banco, leve: j < baixas });
      }
    });
    return vagas;
  }

  function candidatos(vaga, somenteNovas, respeitarFaixa) {
    var banco = vaga.banco.filter(function (item) { return !somenteNovas || !item.anterior; });
    var faixa = banco.filter(function (item) { return item.leve === vaga.leve; });
    if (respeitarFaixa) { return faixa; }
    return faixa.concat(banco.filter(function (item) { return item.leve !== vaga.leve; }));
  }

  function opcoes(vagas, somenteNovas, respeitarFaixa) {
    return vagas.map(function (vaga) { return candidatos(vaga, somenteNovas, respeitarFaixa); })
      .sort(function (a, b) { return a.length - b.length; });
  }

  function ofertasRestantes(listas) {
    var ofertas = [0];
    for (var i = listas.length - 1; i >= 0; i--) {
      ofertas.unshift(listas[i].reduce(function (mask, item) { return mask | item.categoria; }, ofertas[0]));
    }
    return ofertas;
  }

  /* Busca com retrocesso. O limite de verificações permite degradar de forma determinística
   * quando a distribuição editorial impede uma combinação ou cria muitas alternativas equivalentes. */
  function escolher(listas, obrigatorias, limiteFormato, maxFacil, maxMedia, maxDificil) {
    var ofertas = ofertasRestantes(listas);
    var grupos = new Set();
    var formatos = Object.create(null);
    var resposta = [];
    var faceis = 0;
    var medias = 0;
    var dificeis = 0;
    var verificacoes = 20000;
    var universo = new Set([].concat.apply([], listas).map(function (item) { return item.grupo; }));
    if (universo.size < listas.length) { return null; }

    function preencher(pos, faltam) {
      if (pos === listas.length) { return faltam === 0; }
      var faltantes = (faltam & 1) + ((faltam & 2) >> 1) + ((faltam & 4) >> 2);
      if ((faltam & ~ofertas[pos]) || faltantes > listas.length - pos) { return false; }
      var itens = listas[pos];
      // Primeiro tenta preencher uma das categorias ainda ausentes.
      for (var passo = faltam ? 0 : 1; passo < 2; passo++) {
        for (var i = 0; i < itens.length; i++) {
          var item = itens[i];
          if (Boolean(faltam & item.categoria) !== (passo === 0)) { continue; }
          if (--verificacoes < 0) { return false; }
          if (grupos.has(item.grupo) || (formatos[item.formato] || 0) >= limiteFormato) { continue; }
          var facil = item.facil ? 1 : 0;
          var media = item.leve && !item.facil ? 1 : 0;
          var dificil = item.leve ? 0 : 1;
          if (faceis + facil > maxFacil || medias + media > maxMedia || dificeis + dificil > maxDificil) { continue; }
          grupos.add(item.grupo);
          formatos[item.formato] = (formatos[item.formato] || 0) + 1;
          faceis += facil;
          medias += media;
          dificeis += dificil;
          resposta.push(item.questao);
          if (preencher(pos + 1, faltam & ~item.categoria)) { return true; }
          resposta.pop();
          medias -= media;
          dificeis -= dificil;
          faceis -= facil;
          formatos[item.formato]--;
          grupos.delete(item.grupo);
        }
      }
      return false;
    }

    return preencher(0, obrigatorias) ? resposta : null;
  }

  // Quando a etapa não pode ser preenchida, maximiza a seleção mantendo os grupos únicos.
  function preencherDisponiveis(listas) {
    var donos = new Map();
    var escolhidos = [];
    function obter(vaga, visitados) {
      return listas[vaga].some(function (item) {
        if (visitados.has(item.grupo)) { return false; }
        visitados.add(item.grupo);
        if (donos.has(item.grupo) && !obter(donos.get(item.grupo), visitados)) { return false; }
        donos.set(item.grupo, vaga);
        escolhidos[vaga] = item.questao;
        return true;
      });
    }
    listas.forEach(function (_, vaga) { obter(vaga, new Set()); });
    return escolhidos.filter(Boolean);
  }

  function sortear(etapa, banco, sem, idsAnteriores) {
    var g = random(sem);
    var bancos = etapa.modulos.map(function (modulo) { return banco.porModulo(modulo); });
    var classificados = bancos.length && bancos.every(function (lista) {
      return lista.every(function (q) { return Object.hasOwn(FAIXAS, q.dificuldade) && q.grupo; });
    });
    if (!classificados) { return legado(etapa, bancos, g); }

    var porModulo = quantidade(etapa.tipo);
    var total = bancos.length * porModulo;
    var leves = Math.round(total * 0.35);
    var faceis = Math.floor(leves / 2);
    var medias = leves - faceis;
    var variedade = total >= 9 ? VARIEDADE : 0;
    var limite = Math.max(1, Math.floor(total * 0.4));
    var anteriores = new Set(idsAnteriores || []);
    var catalogo = bancos.map(function (lista) {
      var itens = g.shuffle(lista).map(function (q) { return ficha(q, anteriores); });
      return itens.filter(function (q) { return !q.anterior; }).concat(itens.filter(function (q) { return q.anterior; }));
    });
    var vagas = montarVagas(catalogo, porModulo, leves, sem >>> 0);
    var dificeis = total - leves;
    var resposta = escolher(opcoes(vagas, true, true), variedade, limite, faceis, medias, dificeis);
    if (!resposta) {
      var exatas = opcoes(vagas, false, true);
      resposta = escolher(exatas, variedade, limite, faceis, medias, dificeis) ||
        escolher(exatas, variedade, limite, leves, leves, dificeis) ||
        escolher(exatas, 0, total, leves, leves, dificeis);
    }
    if (!resposta) {
      var vizinhas = opcoes(vagas, false, false);
      resposta = escolher(vizinhas, variedade, limite, faceis, medias, dificeis) ||
        escolher(vizinhas, variedade, limite, total, total, total) ||
        escolher(vizinhas, 0, total, total, total, total) || preencherDisponiveis(vizinhas);
    }
    return g.shuffle(resposta);
  }

  return { plano: plano, sortear: sortear, semente: semente, hash: hash, quantidade: quantidade };
});
