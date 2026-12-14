/* SD.progresso.renderPanorama: mostra o panorama de uma avaliação e a tela de compartilhar o certificado.
 * Nada é enviado sem clique. Só SD.core.dom; estado em texto e ícone (R11). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('../core/dom.js'));
  } else {
    root.SD = root.SD || {};
    root.SD.progresso = root.SD.progresso || {};
    root.SD.progresso.renderPanorama = factory(root.SD.core.dom);
  }
})(typeof self !== 'undefined' ? self : this, function (dom) {
  'use strict';

  /* Formatos da arte, na ordem do seletor. */
  var FORMATOS = [
    { id: 'post', rotulo: 'Post (LinkedIn, X)', medida: '1200 × 630' },
    { id: 'retrato', rotulo: 'Retrato (Instagram)', medida: '1080 × 1350' },
    { id: 'stories', rotulo: 'Stories', medida: '1080 × 1920' }
  ];
  var NOME_PADRAO = 'Estudante de System Design';
  var MAX_NOME = 60;

  function lista(titulo, itens, doc) {
    if (!itens.length) { return null; }
    return dom.el('div', {}, [dom.el('h4', {}, titulo, doc), dom.el('ul', {}, itens, doc)], doc);
  }

  function pontos(valor) { return Number(valor.toFixed(2)).toLocaleString('pt-BR'); }

  function tabela(p, parcial, doc) {
    var cab = dom.el('tr', {}, ['Módulo', parcial ? 'Pontos' : 'Acertos', 'Aproveitamento'].map(function (c) {
      return dom.el('th', { scope: 'col' }, c, doc);
    }), doc);
    var linhas = p.cobriu.map(function (c) {
      return dom.el('tr', {}, [c.titulo, pontos(c.acertos) + ' de ' + c.total, c.percentual + '%'].map(function (v) {
        return dom.el('td', {}, v, doc);
      }), doc);
    });
    return dom.el('table', { class: 'tabela-panorama' }, [dom.el('thead', {}, [cab], doc), dom.el('tbody', {}, linhas, doc)], doc);
  }

  /* Legenda longa e curta (X) vêm de frases. Nunca usa p.texto: panoramas antigos guardam o texto com autor. */
  function legendas(p, F) {
    if (F && typeof F.legenda === 'function') {
      return { longa: F.legenda(p), curta: typeof F.legendaCurta === 'function' ? F.legendaCurta(p) : F.legenda(p) };
    }
    var t = 'Concluí ' + (p.rotulo || p.titulo) + ' do Treinamento de System Design com ' + p.nota + '% de aproveitamento.';
    return { longa: t, curta: t };
  }

  function limpar(valor) { return String(valor === null || valor === undefined ? '' : valor).trim().slice(0, MAX_NOME); }

  function nomeExibido(F, nome) {
    return F && typeof F.nomeExibido === 'function' ? F.nomeExibido(nome) : (limpar(nome) || NOME_PADRAO);
  }

  function formatoPorId(id) { return FORMATOS.filter(function (f) { return f.id === id; })[0] || FORMATOS[0]; }

  /* Texto alternativo da prévia: diz o que a arte mostra, sem depender de ver a imagem. */
  function textoAlt(p, F, nome, formato) {
    var f = formatoPorId(formato);
    var feito = F && typeof F.conquista === 'function' && typeof F.destaque === 'function' ? F.conquista(p) + ' ' + F.destaque(p) : p.titulo;
    return 'Prévia da arte do certificado, formato ' + f.rotulo + ' (' + f.medida + '): ' + nomeExibido(F, nome) + ', ' +
      feito + ', ' + p.nota + '% de aproveitamento.';
  }

  /* deps: {win, nome, compartilhar, imagem, frases, salvarNome, agora}. Devolve {no, estado, copiar, baixar, ...}. */
  function compartilhamento(p, deps, doc) {
    var C = deps.compartilhar;
    var F = deps.frases;
    var I = deps.imagem;
    /* Uma só data para a prévia e o download (o código do certificado depende dela). Sem Date real, imagem usa o padrão. */
    var data = typeof deps.agora === 'function' ? deps.agora() : (typeof Date === 'function' ? new Date() : undefined);
    var texto = legendas(p, F);
    var base = String(p.etapaId).replace(/[^a-z0-9-]+/gi, '-').toLowerCase();
    var atual = { formato: 'post', nome: limpar(deps.nome) };
    var fonte = null;

    var estado = dom.el('p', { class: 'estado-compartilhar', role: 'status', 'aria-live': 'polite' }, '', doc);
    function aviso(t) { estado.textContent = t; }
    function botao(rotulo, aoClicar, id) {
      var b = dom.el('button', { type: 'button', class: 'botao', id: id }, rotulo, doc);
      b.addEventListener('click', aoClicar);
      return b;
    }

    /* Seletor de formato: radios num fieldset com legend. */
    var radios = FORMATOS.map(function (f) {
      var id = 'formato-' + base + '-' + f.id;
      var r = dom.el('input', { type: 'radio', name: 'formato-' + base, id: id, value: f.id, checked: f.id === atual.formato }, [], doc);
      r.addEventListener('change', function () { escolherFormato(f.id); });
      return dom.el('span', { class: 'opcao-formato' }, [r, dom.el('label', { for: id }, ' ' + f.rotulo + ' · ' + f.medida, doc)], doc);
    });
    var seletor = dom.el('fieldset', { class: 'seletor-formato' }, [dom.el('legend', {}, 'Formato da imagem', doc)].concat(radios), doc);

    /* Campo do nome que aparece na arte. */
    var idNome = 'nome-certificado-' + base;
    var campo = dom.el('input', { type: 'text', id: idNome, maxlength: MAX_NOME, autocomplete: 'name', value: atual.nome }, [], doc);
    campo.value = atual.nome;
    var dicaNome = dom.el('p', { class: 'dica dica-nome', id: idNome + '-dica' }, '', doc);
    campo.setAttribute('aria-describedby', idNome + '-dica');
    function atualizarDica() {
      dicaNome.textContent = atual.nome ? '' : 'Digite seu nome para ele aparecer na arte. Sem nome, a imagem mostra "' + NOME_PADRAO + '".';
    }
    function salvarNome() {
      var valor = limpar(campo.value === undefined ? campo.getAttribute('value') : campo.value);
      if (typeof deps.salvarNome === 'function') {
        var salvo = deps.salvarNome(valor);
        if (typeof salvo === 'string') { valor = salvo; }
      }
      atual.nome = valor;
      campo.value = valor;
      atualizarDica();
      aviso(valor ? '✔ Nome salvo: ' + valor + '. A prévia foi atualizada.' : 'Nome removido. A arte vai mostrar "' + NOME_PADRAO + '".');
      return previa();
    }
    campo.addEventListener('change', salvarNome);
    var campoNome = dom.el('div', { class: 'campo-nome' }, [
      dom.el('label', { for: idNome }, 'Seu nome no certificado', doc),
      dom.el('div', { class: 'campo-nome-linha' }, [campo, botao('Salvar nome', salvarNome, 'btn-salvar-nome-' + base)], doc),
      dicaNome], doc);
    atualizarDica();

    /* Prévia da arte gerada. */
    var img = dom.el('img', { class: 'previa-arte', alt: textoAlt(p, F, atual.nome, atual.formato) }, [], doc);
    var semPrevia = dom.el('p', { class: 'dica' }, '', doc);
    var quadro = dom.el('figure', { class: 'previa-compartilhar' }, [img, semPrevia], doc);

    function gerar(formato) {
      if (!I || typeof I.png !== 'function') { return null; }
      try { return I.png(doc, p, { nome: atual.nome, formato: formato, data: data }); } catch (e) { return null; }
    }
    /* Carrega a fonte uma vez; qualquer falha segue com a fonte do sistema. */
    function carregarFonte() {
      if (!fonte) {
        fonte = Promise.resolve().then(function () {
          return I && typeof I.carregarFonte === 'function' ? I.carregarFonte(doc) : false;
        }).then(function (ok) { return !!ok; }, function () { return false; });
      }
      return fonte;
    }
    function previa() {
      return carregarFonte().then(function () {
        var url = gerar(atual.formato);
        img.setAttribute('alt', textoAlt(p, F, atual.nome, atual.formato));
        if (url) {
          img.setAttribute('src', url);
          semPrevia.textContent = '';
        } else {
          semPrevia.textContent = 'Este navegador não conseguiu desenhar a prévia da imagem.';
        }
        return url;
      });
    }
    function escolherFormato(id) {
      atual.formato = formatoPorId(id).id;
      radios.forEach(function (s) {
        var r = s.children[0];
        r.checked = r.getAttribute('value') === atual.formato;
      });
      return previa();
    }

    function copiar() {
      return C.copiar(deps.win, texto.longa, doc).then(function (r) {
        aviso(r === 'copiado' ? '✔ Legenda copiada. Cole na rede que você escolher.' : 'Selecione a legenda acima e copie com Ctrl+C.');
        return r;
      });
    }
    function baixar() {
      var url = gerar(atual.formato);
      if (!url) { aviso('✖ Este navegador não conseguiu gerar a imagem.'); return; }
      var arquivo = C.nomeArquivo(p, atual.formato);
      C.baixar(doc, url, arquivo);
      aviso('✔ Imagem baixada: ' + arquivo + '. Anexe na rede que você escolher.');
    }

    var acoes = [botao('Baixar imagem (PNG)', baixar, 'btn-baixar'), botao('Copiar legenda', copiar, 'btn-copiar')];
    if (deps.win.navigator && typeof deps.win.navigator.share === 'function') {
      acoes.push(botao('Compartilhar pelo navegador', function () {
        C.compartilharNativo(deps.win, texto.longa).then(function (ok) { aviso(ok ? '✔ Compartilhado.' : 'Compartilhamento cancelado.'); });
      }, 'btn-nativo'));
    }
    var redes = C.links(texto.longa, texto.curta).map(function (l) {
      if (l.tipo === 'texto') {
        return dom.el('li', {}, dom.el('a', { class: 'botao', href: l.url, target: '_blank', rel: 'noopener noreferrer',
          'aria-label': 'Compartilhar no ' + l.nome + ' (abre em nova aba)' }, l.nome, doc), doc);
      }
      return dom.el('li', {}, botao(l.nome + ': copiar legenda e abrir', function () {
        copiar().then(function () { C.abrirNovaAba(deps.win, l.url); aviso('Legenda copiada. No ' + l.nome + ', cole a legenda e anexe a imagem baixada.'); });
      }, 'btn-' + l.id), doc);
    });

    var idLegenda = 'legenda-' + base;
    var legenda = dom.el('textarea', { class: 'texto-compartilhar', id: idLegenda, readonly: true, rows: 9 }, texto.longa, doc);
    legenda.value = texto.longa;

    var no = dom.el('div', { class: 'compartilhar' }, [
      dom.el('h4', {}, 'Compartilhar seu certificado', doc),
      campoNome,
      seletor,
      quadro,
      dom.el('div', { class: 'acoes' }, acoes, doc),
      dom.el('label', { for: idLegenda, class: 'rotulo-legenda' }, 'Legenda para a publicação', doc),
      legenda,
      dom.el('ul', { class: 'redes' }, redes, doc),
      dom.el('p', { class: 'dica' }, 'Nada é enviado sozinho: cada rede só abre quando você clica. Instagram e Facebook não aceitam texto pelo link: baixe a imagem (Retrato ou Stories para o Instagram) e cole a legenda copiada.', doc),
      estado], doc);
    var pronto = previa();
    return { no: no, estado: estado, copiar: copiar, baixar: baixar, previa: previa, pronto: pronto,
      escolherFormato: escolherFormato, salvarNome: salvarNome, campo: campo, imagem: img, legendas: texto, data: data,
      formato: function () { return atual.formato; } };
  }

  function montar(p, deps, doc) {
    var parcial = Array.isArray(p.respostas) && p.respostas.some(function (r) { return r.pontuacao > 0 && r.pontuacao < 1; });
    var filhos = [
      dom.el('h3', {}, 'Panorama de desempenho: ' + p.titulo, doc),
      dom.el('p', { class: 'nota-panorama' }, 'Nota ' + p.nota + '% · ' + pontos(p.acertos) + ' de ' + p.total +
        (parcial ? ' pontos · ' : ' questões · ') +
        (p.aprovado ? '✔ Aprovado' : '✖ Abaixo da nota mínima'), doc),
      dom.el('h4', {}, 'O que foi cobrado', doc), tabela(p, parcial, doc),
      lista('Pontos fortes', p.fortes.map(function (t) { return dom.el('li', {}, '✔ ' + t, doc); }), doc),
      lista('O que melhorar', p.melhorar.map(function (m) { return dom.el('li', {}, '✖ ' + m.titulo + ' (' + m.percentual + '%)', doc); }), doc),
      lista('O que estudar', p.estudar.map(function (e) { return dom.el('li', {}, dom.el('a', { href: e.link }, e.titulo, doc), doc); }), doc)
    ];
    var comp = null;
    if (p.aprovado) {
      comp = compartilhamento(p, deps, doc);
      filhos.push(comp.no);
    } else {
      filhos.push(dom.el('p', { class: 'dica' }, 'O compartilhamento fica disponível quando você for aprovado nesta avaliação.', doc));
    }
    return { no: dom.el('section', { class: 'panorama', 'aria-label': 'Panorama de desempenho' }, filhos, doc), comp: comp };
  }

  return { montar: montar, FORMATOS: FORMATOS, textoAlt: textoAlt };
});
