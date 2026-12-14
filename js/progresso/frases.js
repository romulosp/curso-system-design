/* SD.progresso.frases: textos do certificado de conquista (faixa, etiqueta, destaque, temas, legendas e código).
 * Lógica pura: sem DOM. Entrada: objeto de panorama.gerar. Nenhum texto credita o autor: o destaque é do aluno. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.progresso = root.SD.progresso || {};
    root.SD.progresso.frases = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var MARCA = 'Treinamento de System Design';
  var NOME_PADRAO = 'Estudante de System Design';
  var LIMITE_CURTA = 280;
  var TAGS = '#SystemDesign #ArquiteturaDeSoftware #Backend #EngenhariaDeSoftware';
  var TAGS_CURTAS = '#SystemDesign #Backend';
  var FAIXAS = {
    diamante: { id: 'diamante', selo: 'Diamante', frase: 'Domínio total', cor: '#5eead4' },
    ouro: { id: 'ouro', selo: 'Ouro', frase: 'Aprovado com excelência', cor: '#fbbf24' },
    prata: { id: 'prata', selo: 'Prata', frase: 'Aprovado com destaque', cor: '#cbd5e1' },
    bronze: { id: 'bronze', selo: 'Bronze', frase: 'Aprovado', cor: '#f59e5b' },
    treinando: { id: 'treinando', selo: 'Em treinamento', frase: 'Em treinamento', cor: '#94a3b8' }
  };

  function copia(f) { return { id: f.id, selo: f.selo, frase: f.frase, cor: f.cor }; }
  function minuscula(t) { return t.charAt(0).toLowerCase() + t.slice(1); }
  function maiuscula(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function tamanho(s) { return Array.from(s).length; }

  /* "a, b, c" -> "a, b e c". */
  function juntar(lista) {
    if (lista.length <= 1) { return lista.join(''); }
    return lista.slice(0, -1).join(', ') + ' e ' + lista[lista.length - 1];
  }

  /* Panoramas antigos não têm nomeEtapa/nivel: deriva do título. */
  function nomeEtapa(p) {
    if (p.nomeEtapa) { return p.nomeEtapa; }
    var t = p.titulo || '';
    var i = t.indexOf(': ');
    return p.tipo === 'modulo' && i >= 0 ? t.slice(i + 2) : t;
  }

  function nivel(p) {
    if (p.nivel === null || p.nivel === undefined || p.nivel === '') { return null; }
    var n = Number(p.nivel);
    return isNaN(n) ? null : n;
  }

  function faixa(nota, aprovado) {
    if (!aprovado) { return copia(FAIXAS.treinando); }
    if (nota >= 100) { return copia(FAIXAS.diamante); }
    if (nota >= 90) { return copia(FAIXAS.ouro); }
    if (nota >= 80) { return copia(FAIXAS.prata); }
    return copia(FAIXAS.bronze);
  }

  function etiqueta(p) {
    if (!p.aprovado) { return 'JORNADA EM SYSTEM DESIGN'; }
    var n = nivel(p);
    if (p.tipo === 'modulo' && n !== null) { return 'CERTIFICADO DE CONQUISTA · NÍVEL ' + n; }
    if (p.tipo === 'final') { return 'CERTIFICADO DE CONCLUSÃO'; }
    return 'CERTIFICADO DE CONQUISTA';
  }

  /* Frase entre o nome do aluno e o destaque. */
  function conquista(p) {
    if (!p.aprovado) {
      if (p.tipo === 'modulo') { return 'está em treinamento no módulo'; }
      if (p.tipo === 'final') { return 'está se preparando para a prova final do'; }
      return 'está em treinamento na etapa';
    }
    if (p.tipo === 'modulo') { return 'concluiu com aprovação o módulo'; }
    if (p.tipo === 'final') { return 'concluiu com aprovação o'; }
    return 'concluiu com aprovação a etapa';
  }

  function destaque(p) {
    if (p.tipo === 'final') { return MARCA; }
    var nome = nomeEtapa(p);
    if (p.tipo === 'modulo') {
      var i = nome.lastIndexOf(', ');
      return i >= 0 ? nome.slice(0, i) + ' e ' + nome.slice(i + 2) : nome;
    }
    return nome;
  }

  function temas(p) {
    var cobriu = p.cobriu || [];
    var d = destaque(p);
    var i = d.indexOf(': ');
    if (cobriu.length <= 1 && i >= 0) {
      return d.slice(i + 2).split(/\s*,\s*|\s+e\s+/).filter(function (t) { return t.trim(); })
        .map(function (t) { return maiuscula(t.trim()); }).slice(0, 5);
    }
    return cobriu.slice(0, 5).map(function (c) { return c.titulo; });
  }

  /* Vírgula decimal, até 2 casas. */
  function numero(n) {
    return String(Math.round(Number(n) * 100) / 100).replace('.', ',');
  }

  function acertos(p) {
    var inteiro = Math.floor(p.acertos) === Number(p.acertos);
    return numero(p.acertos) + ' de ' + numero(p.total) + (inteiro ? ' acertos' : ' pontos');
  }

  function proximoPasso(p) {
    var melhorar = p.melhorar || [];
    if (!melhorar.length) { return 'Desempenho sólido em todos os temas avaliados'; }
    return 'Próximo passo: aprofundar ' + juntar(melhorar.slice(0, 3).map(function (m) { return m.titulo; }));
  }

  function nomeExibido(nome) {
    var n = nome === null || nome === undefined ? '' : String(nome).trim();
    return n || NOME_PADRAO;
  }

  function dois(n) { return (n < 10 ? '0' : '') + n; }

  function dataBr(data) {
    return dois(data.getDate()) + '/' + dois(data.getMonth() + 1) + '/' + data.getFullYear();
  }

  function dataIso(data) {
    return data.getFullYear() + '-' + dois(data.getMonth() + 1) + '-' + dois(data.getDate());
  }

  /* FNV-1a de 32 bits. */
  function hash(texto) {
    var h = 0x811c9dc5;
    for (var i = 0; i < texto.length; i++) {
      h ^= texto.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h >>> 0;
  }

  /* Código de verificação curto e determinístico: SD-N3-7K2Q, SD-FINAL-..., SD-ETAPA-... */
  function codigo(p, data) {
    var n = nivel(p);
    var prefixo = p.tipo === 'final' ? 'FINAL' : (n !== null ? 'N' + n : 'ETAPA');
    var h = hash([p.etapaId, p.nota, p.acertos, dataIso(data)].join('|')).toString(36).toUpperCase();
    while (h.length < 4) { h = '0' + h; }
    return 'SD-' + prefixo + '-' + h.slice(-4);
  }

  /* "o teste do módulo X", "a prova dos 3 módulos": cabe depois de "Concluí". */
  function rotulo(p) {
    if (p.rotulo) { return p.rotulo; }
    return 'a ' + minuscula(p.titulo || 'etapa');
  }

  function legenda(p) {
    var nota = p.nota;
    var gabarito = nota >= 100;
    var abertura = gabarito ? '🏆 Gabaritei! 100% de aproveitamento.' : '🚀 Mais um passo na minha jornada em arquitetura de software!';
    var resultado = gabarito ? ' sem errar nenhuma questão.' : ', com ' + nota + '% de aproveitamento.';
    if (!p.aprovado) {
      return '📚 Seguindo firme na minha jornada em arquitetura de software!\n\n' +
        'Estou estudando ' + (p.tipo === 'modulo' ? 'o módulo ' + destaque(p) : (p.tipo === 'final' ? 'para a prova final' : rotulo(p))) +
        ' no ' + MARCA + ' e já alcancei ' + nota + '% de aproveitamento. Cada revisão me deixa mais perto da aprovação.\n\n' + TAGS;
    }
    if (p.tipo === 'final') {
      return (gabarito ? abertura + '\n\n🎓 Concluí o ' + MARCA + ' sem errar nenhuma questão na prova final' : '🎓 Concluí o ' + MARCA + '!\n\nFechei a prova final com ' + nota + '% de aproveitamento') +
        ', passando por balanceamento de carga, cache, filas, sharding, microsserviços, consistência e sistemas multirregião.\n\n' +
        'Pronto para projetar sistemas escaláveis de verdade.\n\n' + TAGS;
    }
    var oque = p.tipo === 'modulo' ? 'o módulo ' + destaque(p) : rotulo(p);
    return abertura + '\n\nConcluí ' + oque + ' do ' + MARCA + resultado + '\n\n' +
      'Sigo estudando como projetar sistemas escaláveis, resilientes e prontos para produção. Bora para o próximo nível!\n\n' + TAGS;
  }

  function montarCurta(p, oque) {
    var nota = p.nota;
    if (!p.aprovado) {
      return '📚 Em treinamento ' + oque + ' do ' + MARCA + ': ' + nota + '% de aproveitamento até aqui. Rumo à aprovação! ' + TAGS_CURTAS;
    }
    if (p.tipo === 'final') {
      return '🎓 Concluí o ' + MARCA + ' com ' + nota + '% de aproveitamento na prova final. Pronto para projetar sistemas escaláveis. ' + TAGS_CURTAS;
    }
    return (nota >= 100 ? '🏆 Gabaritei ' : '🚀 Concluí ') + oque + ' do ' + MARCA + ' com ' + nota +
      '% de aproveitamento. Próximo nível: sistemas escaláveis. ' + TAGS_CURTAS;
  }

  /* O que foi concluído, já com a preposição certa para a frase curta. */
  function alvoCurto(p, nome) {
    if (p.tipo === 'modulo') { return (p.aprovado ? 'o módulo ' : 'no módulo ') + nome; }
    if (!p.aprovado) { return p.tipo === 'final' ? 'na prova final' : 'na etapa ' + nome; }
    return nome;
  }

  /* Versão para o X: no máximo 280 caracteres (encurta o destaque se precisar). */
  function legendaCurta(p) {
    var nome = p.tipo === 'modulo' || !p.aprovado ? destaque(p) : rotulo(p);
    var s = montarCurta(p, alvoCurto(p, nome));
    var i = nome.indexOf(': ');
    if (tamanho(s) > LIMITE_CURTA && i >= 0) {
      nome = nome.slice(0, i);
      s = montarCurta(p, alvoCurto(p, nome));
    }
    if (tamanho(s) > LIMITE_CURTA) {
      var letras = Array.from(nome);
      nome = letras.slice(0, Math.max(0, letras.length - (tamanho(s) - LIMITE_CURTA) - 1)).join('').replace(/\s+$/, '') + '…';
      s = montarCurta(p, alvoCurto(p, nome));
    }
    return s;
  }

  return { faixa: faixa, etiqueta: etiqueta, conquista: conquista, destaque: destaque, temas: temas, acertos: acertos,
    proximoPasso: proximoPasso, nomeExibido: nomeExibido, codigo: codigo, dataBr: dataBr, legenda: legenda,
    legendaCurta: legendaCurta, FAIXAS: FAIXAS, MARCA: MARCA, NOME_PADRAO: NOME_PADRAO };
});
