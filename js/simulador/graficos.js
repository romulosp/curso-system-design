/* SD.simulador.graficos: desenha séries num contexto 2D recebido (nunca toca o DOM). */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.simulador = root.SD.simulador || {};
    root.SD.simulador.graficos = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var CORES = { fundo: '#ffffff', eixo: '#4a4d55', grade: '#cfd2d8', texto: '#1c1d21' };

  /* Arredonda para cima para 1, 2, 2,5, 5 ou 10 × 10^n, para eixos legíveis. */
  function maximoBonito(v) {
    if (!(v > 0)) { return 1; }
    var exp = Math.pow(10, Math.floor(Math.log(v) / Math.LN10));
    var f = v / exp;
    var n = f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10;
    return n * exp;
  }

  function formatar(v) {
    if (v >= 1000000) { return (v / 1000000).toFixed(v % 1000000 ? 1 : 0).replace('.', ',') + ' mi'; }
    if (v >= 1000) { return (v / 1000).toFixed(v % 1000 ? 1 : 0).replace('.', ',') + ' mil'; }
    return String(Math.round(v * 10) / 10).replace('.', ',');
  }

  /* series: [{rotulo, cor, valores}]. opcoes: largura, altura, titulo, unidade, xMax, cores. */
  function desenhar(ctx, series, opcoes) {
    var o = opcoes || {};
    var L = o.largura || 480;
    var A = o.altura || 220;
    var cor = Object.assign({}, CORES, o.cores || {});
    var m = { e: 58, d: 12, c: 34, b: 26 };
    var w = L - m.e - m.d;
    var h = A - m.c - m.b;
    var pontos = series.reduce(function (n, s) { return Math.max(n, s.valores.length); }, 0);
    var xMax = o.xMax || Math.max(pontos, 1);
    var maximo = series.reduce(function (n, s) { return s.valores.reduce(function (a, v) { return v > a ? v : a; }, n); }, 0);
    var yMax = o.yMax || maximoBonito(maximo);

    ctx.clearRect(0, 0, L, A);
    ctx.fillStyle = cor.fundo;
    ctx.fillRect(0, 0, L, A);
    ctx.fillStyle = cor.texto;
    ctx.font = '600 13px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText((o.titulo || '') + (o.unidade ? ' (' + o.unidade + ')' : ''), m.e, 18);

    ctx.strokeStyle = cor.grade;
    ctx.lineWidth = 1;
    ctx.font = '11px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillStyle = cor.eixo;
    for (var i = 0; i <= 4; i++) {
      var y = m.c + h - (h * i) / 4;
      ctx.beginPath(); ctx.moveTo(m.e, y); ctx.lineTo(m.e + w, y); ctx.stroke();
      ctx.fillText(formatar((yMax * i) / 4), m.e - 6, y + 4);
    }
    ctx.textAlign = 'center';
    ctx.fillText('0 s', m.e, A - 8);
    ctx.fillText(formatar(xMax) + ' s', m.e + w, A - 8);

    ctx.strokeStyle = cor.eixo;
    ctx.beginPath(); ctx.moveTo(m.e, m.c); ctx.lineTo(m.e, m.c + h); ctx.lineTo(m.e + w, m.c + h); ctx.stroke();

    series.forEach(function (s, k) {
      if (s.valores.length) {
        ctx.strokeStyle = s.cor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        s.valores.forEach(function (v, j) {
          var px = m.e + (w * (j + 1)) / xMax;
          var py = m.c + h - h * Math.min(1, v / yMax);
          if (j === 0) { ctx.moveTo(px, py); } else { ctx.lineTo(px, py); }
        });
        ctx.stroke();
      }
      ctx.fillStyle = s.cor;
      ctx.textAlign = 'left';
      ctx.fillText('— ' + s.rotulo, m.e + 8 + k * 120, m.c + 12);
    });
    return { yMax: yMax, xMax: xMax };
  }

  return { desenhar: desenhar, maximoBonito: maximoBonito, formatar: formatar, CORES: CORES };
});
