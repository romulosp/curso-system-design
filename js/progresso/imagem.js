/* SD.progresso.imagem: desenha o panorama em um canvas e devolve um PNG (data URL). Funciona sem internet. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.progresso = root.SD.progresso || {};
    root.SD.progresso.imagem = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var LARGURA = 1200;
  var ALTURA = 630;
  var COR = { fundo: '#0f172a', faixa: '#1d4ed8', texto: '#f8fafc', suave: '#cbd5e1', ok: '#4ade80', alerta: '#fbbf24' };

  /* Quebra o texto em linhas que cabem em "largura". */
  function quebrar(ctx, texto, largura) {
    var linhas = [];
    var atual = '';
    String(texto).split(/\s+/).forEach(function (p) {
      var tentativa = atual ? atual + ' ' + p : p;
      if (atual && ctx.measureText(tentativa).width > largura) { linhas.push(atual); atual = p; } else { atual = tentativa; }
    });
    if (atual) { linhas.push(atual); }
    return linhas;
  }

  function escrever(ctx, texto, x, y, fonte, cor) {
    ctx.font = fonte;
    ctx.fillStyle = cor;
    ctx.fillText(texto, x, y);
  }

  function desenhar(ctx, p, opcoes) {
    var nome = opcoes && opcoes.nome ? opcoes.nome : '';
    ctx.fillStyle = COR.fundo;
    ctx.fillRect(0, 0, LARGURA, ALTURA);
    ctx.fillStyle = COR.faixa;
    ctx.fillRect(0, 0, LARGURA, 90);
    escrever(ctx, 'Treinamento de System Design', 48, 58, 'bold 34px sans-serif', COR.texto);
    escrever(ctx, p.titulo, 48, 150, 'bold 40px sans-serif', COR.texto);
    escrever(ctx, 'Nota ' + p.nota + '%', 48, 235, 'bold 72px sans-serif', p.aprovado ? COR.ok : COR.alerta);
    escrever(ctx, (p.aprovado ? '✔ Aprovado' : '✖ Abaixo da nota mínima') + ' · ' + p.acertos + ' de ' + p.total + ' questões', 48, 280, '28px sans-serif', COR.suave);
    var y = 335;
    escrever(ctx, 'O que foi cobrado', 48, y, 'bold 26px sans-serif', COR.texto);
    p.cobriu.slice(0, 5).forEach(function (c) {
      y += 34;
      escrever(ctx, c.titulo + ': ' + c.percentual + '%', 70, y, '24px sans-serif', COR.suave);
    });
    var melhorar = p.melhorar.map(function (m) { return m.titulo; });
    if (melhorar.length) {
      escrever(ctx, 'A melhorar: ' + melhorar.join(', '), 48, 560, '24px sans-serif', COR.alerta);
    } else {
      escrever(ctx, 'Sem pontos fracos nesta avaliação.', 48, 560, '24px sans-serif', COR.ok);
    }
    if (nome) { escrever(ctx, 'Aluno: ' + nome, 700, 235, '28px sans-serif', COR.texto); }
    var linhas = quebrar(ctx, p.texto || 'Treinamento de System Design. Desenvolvido por: Rômulo Penha.', LARGURA - 96);
    linhas.slice(0, 2).forEach(function (l, i) { escrever(ctx, l, 48, 598 + i * 28, '22px sans-serif', COR.texto); });
    return ctx;
  }

  /* Cria o canvas no documento (sem anexar à página) e devolve o PNG. */
  function png(doc, p, opcoes) {
    var canvas = doc.createElement('canvas');
    canvas.width = LARGURA;
    canvas.height = ALTURA;
    var ctx = canvas.getContext('2d');
    if (!ctx) { return null; }
    desenhar(ctx, p, opcoes);
    return canvas.toDataURL('image/png');
  }

  return { desenhar: desenhar, png: png, quebrar: quebrar, LARGURA: LARGURA, ALTURA: ALTURA };
});
