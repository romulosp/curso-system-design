/* SD.quiz.formatos: contrato e correção dos formatos de questão, sem acesso ao DOM. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.SD = root.SD || {};
    root.SD.quiz = root.SD.quiz || {};
    root.SD.quiz.formatos = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var ESCOLHA = ['multipla', 'cenario', 'vf', 'varias'];
  var TIPOS = ESCOLHA.concat(['ordenar', 'associar', 'lacunas', 'numerica', 'curta']);
  var OPERACOES = ['soma', 'subtracao', 'multiplicacao', 'divisao', 'potencia', 'arredondar',
    'arredondar-cima', 'arredondar-baixo'];

  function texto(v) { return typeof v === 'string' && v.trim() !== ''; }
  function indice(v, total) { return Number.isInteger(v) && v >= 0 && v < total; }
  function escolha(tipo) { return ESCOLHA.indexOf(tipo) >= 0; }
  function listaTextos(v) { return Array.isArray(v) && Array.from(v).every(texto); }
  function distintos(v) { return new Set(v).size === v.length; }

  function normalizar(v) {
    return v.trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ');
  }

  /* Uma vírgula ou um ponto decimal. A unidade fica no enunciado e fora do valor digitado. */
  function numero(v) {
    if (typeof v === 'number') { return Number.isFinite(v) ? v : null; }
    if (typeof v !== 'string' || !/^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)(?:[eE][+-]?\d+)?$/.test(v.trim())) { return null; }
    var n = Number(v.trim().replace(',', '.'));
    return Number.isFinite(n) ? n : null;
  }

  function validarEscolha(q) {
    var erros = [];
    var alt = q.alternativas;
    if (!listaTextos(alt)) {
      erros.push('alternativas inválidas');
    } else if (q.tipo === 'vf') {
      if (alt.length !== 2 || alt[0] !== 'Verdadeiro' || alt[1] !== 'Falso') {
        erros.push('vf exige Verdadeiro e Falso');
      }
    } else if (alt.length < 3 || alt.length > 5) {
      erros.push('exige de 3 a 5 alternativas');
    }
    var total = Array.isArray(alt) ? alt.length : 0;
    if (q.tipo === 'varias') {
      var cs = q.corretas;
      if (!Array.isArray(cs) || cs.length < 2 || cs.length > 4 || cs.length >= total || !distintos(cs) ||
        !Array.from(cs).every(function (i) { return indice(i, total); })) {
        erros.push('corretas: use de 2 a 4 índices distintos e deixe pelo menos uma alternativa errada');
      }
    } else if (!indice(q.correta, total)) {
      erros.push('correta fora da faixa');
    }
    if ((q.tipo === 'varias' || q.porque !== undefined) && (!listaTextos(q.porque) || !total || q.porque.length !== total)) {
      erros.push('porque: use uma frase por alternativa');
    }
    return erros;
  }

  function associacaoValida(q) {
    if (!Array.isArray(q.pares) || q.pares.length < 2 ||
      !Array.from(q.pares).every(function (p) { return p && texto(p.de) && texto(p.para); }) || !listaTextos(q.distratores)) {
      return false;
    }
    return distintos(q.pares.map(function (p) { return p.de; })) &&
      distintos(q.pares.map(function (p) { return p.para; }).concat(q.distratores));
  }

  function lacunasValidas(q) {
    if (!texto(q.texto) || !listaTextos(q.respostas) || !q.respostas.length ||
      !listaTextos(q.banco) || !distintos(q.banco)) { return false; }
    var marcadores = q.texto.match(/\{\d+\}/g) || [];
    return marcadores.length === q.respostas.length && q.respostas.every(function (palavra, i) {
      return marcadores.indexOf('{' + (i + 1) + '}') >= 0 && q.banco.indexOf(palavra) >= 0;
    });
  }

  function passosValidos(passos) {
    return Array.isArray(passos) && passos.length > 0 && Array.from(passos).every(function (p, i) {
      return p && texto(p.rotulo) && OPERACOES.indexOf(p.operacao) >= 0 &&
        Array.isArray(p.operandos) && p.operandos.length > 0 && Array.from(p.operandos).every(function (v) {
          return Number.isFinite(v) || (v && Number.isInteger(v.etapa) && v.etapa >= 1 && v.etapa <= i);
        });
    });
  }

  function validar(q) {
    if (!q || typeof q !== 'object') { return ['questão ausente']; }
    if (escolha(q.tipo)) { return validarEscolha(q); }
    switch (q.tipo) {
      case 'ordenar':
        return listaTextos(q.itens) && q.itens.length >= 2 && distintos(q.itens) && listaTextos(q.porque) &&
          q.porque.length === q.itens.length ? [] : ['ordenar exige itens distintos e um porquê por item'];
      case 'associar':
        return associacaoValida(q) ? [] : ['associar exige pares distintos e distratores diferentes das respostas'];
      case 'lacunas':
        return lacunasValidas(q) ? [] : ['lacunas exige um marcador por resposta e todas as respostas no banco'];
      case 'numerica':
        return Number.isFinite(q.resposta) && Number.isFinite(q.tolerancia) && q.tolerancia >= 0 && q.tolerancia <= 100 &&
          texto(q.unidade) && passosValidos(q.passos) ? [] : ['numérica exige valor, tolerância percentual, unidade e passos válidos'];
      case 'curta':
        return listaTextos(q.aceitas) && q.aceitas.length && (q.dica === undefined || texto(q.dica)) ?
          [] : ['curta exige respostas aceitas e texto na dica opcional'];
      default: return ['tipo desconhecido'];
    }
  }

  function respostaCerta(q) {
    switch (q.tipo) {
      case 'varias': return q.corretas;
      case 'ordenar': return q.itens;
      case 'associar': return q.pares.map(function (p) { return p.para; });
      case 'lacunas': return q.respostas;
      case 'numerica': return q.resposta;
      case 'curta': return q.aceitas;
      default: return q.correta;
    }
  }

  function porPosicao(certas, resposta) {
    if (!Array.isArray(resposta) || resposta.length > certas.length) { return 0; }
    return certas.filter(function (v, i) { return v === resposta[i]; }).length / certas.length;
  }

  function selecoes(q, resposta) {
    return Array.isArray(resposta) ? Array.from(new Set(resposta.filter(function (i) {
      return indice(i, q.alternativas.length);
    }))) : [];
  }

  function pontuar(q, resposta) {
    var certas = respostaCerta(q);
    switch (q.tipo) {
      case 'varias':
        var saldo = selecoes(q, resposta).reduce(function (soma, i) {
          return soma + (certas.indexOf(i) >= 0 ? 1 : -1);
        }, 0);
        return Math.max(0, saldo / certas.length);
      case 'ordenar':
      case 'associar':
      case 'lacunas': return porPosicao(certas, resposta);
      case 'numerica':
        var lido = numero(resposta);
        if (lido === null) { return 0; }
        if (lido === certas) { return 1; }
        var tolerancia = Math.abs(certas) * (q.tolerancia / 100);
        var margem = Number.EPSILON * Math.max(Math.abs(lido), Math.abs(certas));
        return tolerancia > 0 && Math.abs(lido - certas) <= tolerancia + margem ? 1 : 0;
      case 'curta':
        return texto(resposta) && certas.some(function (v) { return normalizar(v) === normalizar(resposta); }) ? 1 : 0;
      default: return Number.isInteger(resposta) && resposta === certas ? 1 : 0;
    }
  }

  function respondida(q, resposta) {
    switch (q.tipo) {
      case 'varias': return selecoes(q, resposta).length > 0;
      case 'ordenar':
      case 'associar':
      case 'lacunas': return Array.isArray(resposta) && resposta.some(texto);
      case 'numerica': return numero(resposta) !== null;
      case 'curta': return texto(resposta);
      default: return indice(resposta, q.alternativas.length);
    }
  }

  function descreverResposta(q, resposta) {
    if (!respondida(q, resposta)) { return null; }
    switch (q.tipo) {
      case 'varias': return selecoes(q, resposta).map(function (i) { return q.alternativas[i]; }).join(' · ');
      case 'ordenar':
        return q.itens.map(function (_, i) { return texto(resposta[i]) ? resposta[i] : '—'; }).join(' → ');
      case 'associar':
        return q.pares.map(function (p, i) { return p.de + ' → ' + (texto(resposta[i]) ? resposta[i] : '—'); }).join(' · ');
      case 'lacunas':
        return q.respostas.map(function (_, i) { return (i + 1) + '. ' + (texto(resposta[i]) ? resposta[i] : '—'); }).join(' · ');
      case 'numerica': return String(resposta).trim() + ' ' + q.unidade;
      case 'curta': return resposta.trim();
      default: return q.alternativas[resposta];
    }
  }

  function descreverGabarito(q) {
    return q.tipo === 'curta' ? q.aceitas.join(' · ') : descreverResposta(q, respostaCerta(q));
  }

  function opcoes(q, resposta) {
    if (!escolha(q.tipo) || !q.porque) { return null; }
    var marcas = q.tipo === 'varias' ? selecoes(q, resposta) : [resposta];
    var certas = q.tipo === 'varias' ? q.corretas : [q.correta];
    return q.alternativas.map(function (v, i) {
      return { texto: v, porque: q.porque[i], certa: certas.indexOf(i) >= 0, marcada: marcas.indexOf(i) >= 0 };
    });
  }

  return { TIPOS: TIPOS, escolha: escolha, validar: validar, pontuar: pontuar, respondida: respondida,
    respostaCerta: respostaCerta, descreverResposta: descreverResposta, descreverGabarito: descreverGabarito, opcoes: opcoes };
});
