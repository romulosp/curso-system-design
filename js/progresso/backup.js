/* SD.progresso.backup: exportar e importar o progresso (todas as chaves sd.v1.*) como arquivo JSON.
 * Importar valida o arquivo inteiro antes de gravar: arquivo inválido nunca altera o progresso atual. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('../core/tema.js'), require('../core/versao.js'));
  } else {
    root.SD = root.SD || {};
    root.SD.progresso = root.SD.progresso || {};
    root.SD.progresso.backup = factory(root.SD.core.tema, root.SD.core.versao);
  }
})(typeof self !== 'undefined' ? self : this, function (temas, versao) {
  'use strict';

  var APP = 'curso-system-design';
  var VERSAO = 1;
  var MAX_CHAVES = 200;
  var MAX_TEXTO = 1000000;
  var CHAVE_VALIDA = /^[a-z0-9][a-z0-9._-]{0,99}$/i;

  function objeto(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }
  function nota(v) { return Number.isFinite(v) && v >= 0 && v <= 100; }
  function contagem(v) { return Number.isSafeInteger(v) && v >= 0; }
  function textos(v) { return Array.isArray(v) && v.every(function (s) { return typeof s === 'string'; }); }
  function mapa(v, validarItem) {
    return objeto(v) && Object.keys(v).every(function (id) {
      return /^[a-z0-9-]+$/i.test(id) && validarItem(v[id], id);
    });
  }

  function resultado(v) {
    return objeto(v) && contagem(v.tentativas) && nota(v.melhorNota) && typeof v.aprovado === 'boolean' &&
      (v.ultima === null || (objeto(v.ultima) && nota(v.ultima.nota) && contagem(v.ultima.semente)));
  }

  function desempenho(v) { return objeto(v) && typeof v.titulo === 'string' && nota(v.percentual); }

  function panorama(v, id) {
    return objeto(v) && v.etapaId === id && typeof v.titulo === 'string' && typeof v.rotulo === 'string' && nota(v.nota) &&
      contagem(v.acertos) && contagem(v.total) && typeof v.aprovado === 'boolean' &&
      (v.aprovado ? typeof v.texto === 'string' : v.texto === null) && textos(v.fortes) &&
      Array.isArray(v.cobriu) && v.cobriu.every(function (c) { return desempenho(c) && contagem(c.acertos) && contagem(c.total); }) &&
      Array.isArray(v.melhorar) && v.melhorar.every(desempenho) && Array.isArray(v.estudar) && v.estudar.every(function (e) {
        return objeto(e) && typeof e.titulo === 'string' && typeof e.link === 'string' && /^nivel\.html\?n=[0-8]#[a-z0-9-]+$/.test(e.link);
      });
  }

  var VALIDADORES = Object.assign(Object.create(null), {
    tema: temas.valido,
    'quiz.resultados': function (v) { return mapa(v, resultado); },
    'desafios.melhores': function (v) {
      return mapa(v, function (m) { return objeto(m) && nota(m.pontuacao) && textos(m.padroes); });
    },
    'progresso.xp': function (v) { return mapa(v, function (p) { return Number.isFinite(p) && p > 0 && p <= 1000; }); },
    caderno: function (v) {
      return objeto(v) && contagem(v.aprendidas) && mapa(v.itens, function (x) { return objeto(x) && contagem(x.etapa) && contagem(x.proxima); });
    },
    'progresso.nome': function (v) { return typeof v === 'string' && v.length <= 60; },
    'progresso.panoramas': function (v) { return mapa(v, panorama); }
  });

  function exportar(store, agora) {
    var dados = {};
    store.keys().forEach(function (k) { dados[k] = store.get(k, null); });
    return JSON.stringify({ app: APP, versao: VERSAO, versaoCurso: versao ? versao.NUMERO : null, exportadoEm: agora || null, dados: dados }, null, 1);
  }

  /* {ok: true, dados} ou {ok: false, erro}. */
  function validar(texto) {
    if (typeof texto !== 'string' || texto.length === 0) { return { ok: false, erro: 'O arquivo está vazio.' }; }
    if (texto.length > MAX_TEXTO) { return { ok: false, erro: 'O arquivo é grande demais.' }; }
    var obj;
    try { obj = JSON.parse(texto); } catch (e) { return { ok: false, erro: 'O arquivo não é um JSON válido.' }; }
    if (!obj || typeof obj !== 'object' || Array.isArray(obj) || obj.app !== APP) {
      return { ok: false, erro: 'O arquivo não é um backup deste curso.' };
    }
    if (obj.versao !== VERSAO) { return { ok: false, erro: 'Versão de backup não suportada.' }; }
    var d = obj.dados;
    if (!objeto(d)) { return { ok: false, erro: 'O backup não tem dados.' }; }
    var chaves = Object.keys(d);
    if (chaves.length > MAX_CHAVES) { return { ok: false, erro: 'O backup tem chaves demais.' }; }
    for (var i = 0; i < chaves.length; i++) {
      var chave = chaves[i];
      if (!CHAVE_VALIDA.test(chave)) { return { ok: false, erro: 'O backup tem uma chave inválida.' }; }
      if (VALIDADORES[chave] && !VALIDADORES[chave](d[chave])) {
        return { ok: false, erro: 'O backup tem dados inválidos em ' + chave + '.' };
      }
    }
    return { ok: true, dados: d };
  }

  /* Sobrescreve as chaves do arquivo e mantém as demais. */
  function importar(store, texto) {
    var v = validar(texto);
    if (!v.ok) { return { ok: false, erro: v.erro, importadas: 0 }; }
    var chaves = Object.keys(v.dados);
    chaves.forEach(function (k) { store.set(k, v.dados[k]); });
    return { ok: true, importadas: chaves.length };
  }

  return { exportar: exportar, validar: validar, importar: importar, APP: APP, VERSAO: VERSAO };
});
