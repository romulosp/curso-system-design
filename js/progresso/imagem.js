/* SD.progresso.imagem: desenha a arte do certificado (post, retrato ou stories) em canvas e devolve um PNG.
 * Funciona sem internet. Destaca só o aluno; a marca do treinamento aparece discreta no rodapé. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./frases.js'));
  } else {
    root.SD = root.SD || {}; root.SD.progresso = root.SD.progresso || {};
    root.SD.progresso.imagem = factory(root.SD.progresso.frases);
  }
})(typeof self !== 'undefined' ? self : this, function (frases) {
  'use strict';

  var LARGURA = 1200, ALTURA = 630, VOLTA = Math.PI * 2, TOPO = -Math.PI / 2;
  var FORMATOS = { post: { largura: 1200, altura: 630 }, retrato: { largura: 1080, altura: 1350 }, stories: { largura: 1080, altura: 1920 } };
  var COR = { fundoA: '#0b1020', fundoB: '#1e1b4b', texto: '#f8fafc', claro: '#e2e8f0', suave: '#cbd5e1', apagado: '#94a3b8',
    trilho: 'rgba(255,255,255,0.09)', ok: '#86efac', alerta: '#fcd34d' };
  var MARCA = 'Treinamento de System Design', FAMILIA = 'Inter, system-ui, "Segoe UI", Roboto, Arial, sans-serif';
  /* Padrão de diagrama: nós (0 a 1) e ligações, sempre iguais. */
  var NOS = '6,14 22,8 40,18 60,7 80,15 94,28 12,42 33,50 52,38 72,47 90,60 6,74 26,86 46,72 66,90 86,82'.split(' ')
    .map(function (n) { return n.split(',').map(function (v) { return v / 100; }); });
  var LIGACOES = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [0, 6], [6, 7], [7, 8], [8, 2], [8, 9], [9, 4], [9, 10], [5, 10],
    [6, 11], [11, 12], [12, 13], [13, 7], [13, 14], [14, 15], [15, 10]];
  function fonte(peso, tamanho, familia) { return peso + ' ' + Math.round(tamanho) + 'px ' + familia; }
  function largura(ctx, texto) { return ctx.measureText(texto).width; }
  function letras(t) { return Array.from(String(t)); }
  /* Aplica várias propriedades do ctx de uma vez. */
  function estilo(ctx, props) { Object.keys(props).forEach(function (k) { ctx[k] = props[k]; }); return ctx; }
  function circulo(ctx, x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, VOLTA); return ctx; }
  function linha(ctx, a, b) { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  function escrever(ctx, texto, x, y, f, cor, alinhamento) {
    estilo(ctx, { font: f, fillStyle: cor, textAlign: alinhamento || 'left', textBaseline: 'alphabetic' }).fillText(texto, x, y);
  }
  /* Quebra o texto em linhas que cabem em "larguraMax". */
  function quebrar(ctx, texto, larguraMax) {
    var linhas = [], atual = '';
    String(texto).split(/\s+/).forEach(function (p) {
      if (!p) { return; }
      var tentativa = atual ? atual + ' ' + p : p;
      if (atual && largura(ctx, tentativa) > larguraMax) { linhas.push(atual); atual = p; } else { atual = tentativa; }
    });
    if (atual) { linhas.push(atual); } return linhas;
  }
  /* Corta com reticências, de preferência em palavra inteira e sem preposição solta no fim. */
  function cortar(ctx, linha, larguraMax) {
    var t = linha;
    while (t.length && largura(ctx, t + '…') > larguraMax) { t = t.slice(0, -1); }
    var palavras = t.split(' ');
    if (palavras.length > 2 && t.length < linha.length && linha.charAt(t.length) !== ' ') { palavras.pop(); }
    while (palavras.length > 1 && /^(de|da|do|das|dos|e|a|o|em|com|para)$/i.test(palavras[palavras.length - 1])) { palavras.pop(); }
    return palavras.join(' ').replace(/[\s,.:;·-]+$/, '') + '…';
  }
  /* Reduz a fonte até o texto caber em maxLinhas; no tamanho mínimo, corta com reticências. */
  function ajustar(ctx, texto, larguraMax, maxLinhas, tamanhoMax, tamanhoMin, peso, familia) {
    var cabe = function (l) { return largura(ctx, l) <= larguraMax; };
    for (var tamanho = tamanhoMax; tamanho >= tamanhoMin; tamanho -= 2) {
      var linhas = quebrar(estilo(ctx, { font: fonte(peso, tamanho, familia) }), texto, larguraMax);
      if (linhas.length <= maxLinhas && linhas.every(cabe)) { return { linhas: linhas, tamanho: tamanho }; }
    }
    ctx.font = fonte(peso, tamanhoMin, familia);
    var todas = quebrar(ctx, texto, larguraMax), res = todas.slice(0, maxLinhas), ultima = res[res.length - 1] || '';
    if (todas.length > maxLinhas || !cabe(ultima)) { res[res.length - 1] = cortar(ctx, ultima, larguraMax); }
    return { linhas: res, tamanho: tamanhoMin };
  }
  /* Texto com espaço entre letras (letterSpacing não é universal): escrito letra a letra. */
  function larguraEspacada(ctx, texto, espaco) { return letras(texto).reduce(function (s, c) { return s + largura(ctx, c) + espaco; }, -espaco); }
  function espacado(ctx, texto, x, y, espaco, centro) {
    var total = larguraEspacada(ctx, texto, espaco), cx = centro ? x - total / 2 : x;
    ctx.textAlign = 'left';
    letras(texto).forEach(function (c) { ctx.fillText(c, cx, y); cx += largura(ctx, c) + espaco; });
    return total;
  }
  /* Retângulo de cantos arredondados (só o caminho). */
  function caixa(ctx, x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
    return ctx;
  }
  /* Fundo em gradiente, padrão de diagrama e moldura com cantos na cor da faixa. */
  function fundo(ctx, W, H, cor) {
    var g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, COR.fundoA); g.addColorStop(1, COR.fundoB);
    estilo(ctx, { fillStyle: g }).fillRect(0, 0, W, H);
    ctx.save();
    estilo(ctx, { globalAlpha: 0.06, strokeStyle: '#ffffff', lineWidth: 1.5 });
    LIGACOES.forEach(function (l) { linha(ctx, [NOS[l[0]][0] * W, NOS[l[0]][1] * H], [NOS[l[1]][0] * W, NOS[l[1]][1] * H]); });
    NOS.forEach(function (n, i) {
      estilo(caixa(ctx, n[0] * W - 39, n[1] * H - 17, 78, 34, 9), { globalAlpha: 0.03, fillStyle: '#ffffff' }).fill();
      estilo(ctx, { globalAlpha: i % 3 === 0 ? 0.1 : 0.07 }).stroke();
    });
    estilo(ctx, { globalAlpha: 1, strokeStyle: 'rgba(255,255,255,0.12)', lineWidth: 1 });
    caixa(ctx, 24, 24, W - 48, H - 48, 14).stroke();
    estilo(ctx, { strokeStyle: cor, lineWidth: 3, lineCap: 'round' });
    [[24, 24, 1, 1], [W - 24, 24, -1, 1], [24, H - 24, 1, -1], [W - 24, H - 24, -1, -1]].forEach(function (k) {
      ctx.beginPath(); ctx.moveTo(k[0], k[1] + k[3] * 34); ctx.lineTo(k[0], k[1] + k[3] * 14);
      ctx.quadraticCurveTo(k[0], k[1], k[0] + k[2] * 14, k[1]); ctx.lineTo(k[0] + k[2] * 34, k[1]); ctx.stroke();
    });
    ctx.restore();
  }
  /* Anel de progresso com a nota no centro (ou "Em treinamento", sem arco, quando não aprovado). */
  function anel(ctx, cx, cy, r, espessura, d, escala, familia) {
    var sub = fonte(400, 16 * Math.sqrt(escala), familia); ctx.save();
    estilo(circulo(ctx, cx, cy, r + espessura * 1.5), { globalAlpha: 0.05, fillStyle: d.faixa.cor }).fill();
    estilo(circulo(ctx, cx, cy, r), { globalAlpha: 1, lineWidth: espessura, strokeStyle: COR.trilho }).stroke();
    if (d.aprovado) {
      var fim = TOPO + VOLTA * Math.max(0, Math.min(100, d.nota)) / 100;
      [[0.25, espessura + 8], [1, espessura]].forEach(function (k) {
        estilo(ctx, { lineCap: 'round', strokeStyle: d.faixa.cor, globalAlpha: k[0], lineWidth: k[1] }).beginPath();
        ctx.arc(cx, cy, r, TOPO, fim); ctx.stroke();
      });
      escrever(ctx, d.nota + '%', cx, cy + 20 * escala, fonte(800, 60 * escala, familia), COR.texto, 'center');
      escrever(ctx, 'de aproveitamento', cx, cy + 50 * escala, sub, COR.apagado, 'center');
    } else {
      escrever(ctx, 'Em treinamento', cx, cy + 4 * escala, fonte(800, 24 * escala, familia), COR.claro, 'center');
      escrever(ctx, 'nota atual ' + d.nota + '%', cx, cy + 34 * escala, sub, COR.apagado, 'center');
    }
    ctx.restore();
  }
  /* Medalha (círculo com estrela) + nome do selo + frase da faixa, centralizada em cx. */
  function medalha(ctx, cx, y, e, d, familia) {
    var r = 24 * e, selo = d.faixa.selo.toUpperCase(), fSelo = fonte(800, 13 * e, familia), fFrase = fonte(600, 17 * e, familia);
    var wSelo = larguraEspacada(estilo(ctx, { font: fSelo }), selo, 2.5 * e);
    var x0 = cx - (2 * r + 14 * e + Math.max(wSelo, largura(estilo(ctx, { font: fFrase }), d.faixa.frase))) / 2, mx = x0 + r;
    ctx.save();
    estilo(circulo(ctx, mx, y, r), { fillStyle: d.faixa.cor, strokeStyle: d.faixa.cor, globalAlpha: 0.18 }).fill();
    estilo(ctx, { globalAlpha: 1, lineWidth: 2 * e }).stroke();
    estilo(circulo(ctx, mx, y, r - 5 * e), { globalAlpha: 0.6, lineWidth: 1 }).stroke();
    estilo(ctx, { globalAlpha: 1 }).beginPath();
    for (var i = 0; i < 10; i++) {
      var ang = TOPO + i * Math.PI / 5, raio = r * (i % 2 ? 0.225 : 0.5);
      ctx[i ? 'lineTo' : 'moveTo'](mx + Math.cos(ang) * raio, y + e + Math.sin(ang) * raio);
    }
    ctx.fill();
    estilo(ctx, { font: fSelo, textBaseline: 'alphabetic' });
    espacado(ctx, selo, x0 + 2 * r + 14 * e, y - 4 * e, 2.5 * e, false);
    escrever(ctx, d.faixa.frase, x0 + 2 * r + 14 * e, y + 18 * e, fFrase, COR.texto);
    ctx.restore();
  }
  /* Distribui os chips em até maxLinhas linhas; o que não couber é omitido. */
  function chips(ctx, temas, larguraMax, maxLinhas, tam, familia) {
    var padX = Math.round(tam * 0.95), gap = Math.round(tam * 0.6), alto = Math.round(tam * 2.1), linhas = [[]], usado = 0;
    ctx.font = fonte(600, tam, familia);
    temas.forEach(function (t) {
      var texto = largura(ctx, t) + 2 * padX > larguraMax ? cortar(ctx, t, larguraMax - 2 * padX) : t;
      var w = largura(ctx, texto) + 2 * padX, atual = linhas[linhas.length - 1];
      if (atual.length && usado + gap + w > larguraMax) {
        if (linhas.length >= maxLinhas) { return; }
        linhas.push(atual = []); usado = 0;
      }
      usado += (atual.length ? gap : 0) + w;
      atual.push({ texto: texto, w: w });
    });
    linhas = linhas.filter(function (l) { return l.length; });
    return { linhas: linhas, alto: alto, gap: gap, tam: tam, altura: linhas.length ? linhas.length * (alto + gap) - gap : 0 };
  }
  function desenharChips(ctx, lay, x, y, centro, cor, familia) {
    ctx.save();
    lay.linhas.forEach(function (l, i) {
      var cx = centro ? x - l.reduce(function (s, c) { return s + c.w + lay.gap; }, -lay.gap) / 2 : x, cy = y + i * (lay.alto + lay.gap);
      l.forEach(function (c) {
        estilo(caixa(ctx, cx, cy, c.w, lay.alto, lay.alto / 2), { fillStyle: 'rgba(255,255,255,0.06)' }).fill();
        estilo(ctx, { globalAlpha: 0.55, strokeStyle: cor, lineWidth: 1.5 }).stroke();
        estilo(ctx, { globalAlpha: 1, font: fonte(600, lay.tam, familia), fillStyle: COR.claro, textAlign: 'center', textBaseline: 'middle' })
          .fillText(c.texto, cx + c.w / 2, cy + lay.alto / 2 + 1);
        cx += c.w + lay.gap;
      });
    });
    ctx.restore();
  }
  /* Rodapé: divisória, marca discreta (três nós ligados + nome do treinamento) e "data · código". */
  function rodape(ctx, d, x, y, e, larguraLinha, centro, familia) {
    var f = fonte(600, 16 * e, familia);
    var x0 = centro ? x - (40 * e + largura(estilo(ctx, { font: f }), MARCA)) / 2 : x;
    var pts = [[x0 + 4 * e, y - e], [x0 + 15 * e, y - 12 * e], [x0 + 26 * e, y - e]];
    ctx.save();
    estilo(ctx, { globalAlpha: 0.1, fillStyle: '#ffffff' }).fillRect(centro ? x - larguraLinha / 2 : x, y - (centro ? 54 : 40), larguraLinha, 1);
    estilo(ctx, { globalAlpha: 1, strokeStyle: d.faixa.cor, fillStyle: d.faixa.cor, lineWidth: 1.5 * e });
    pts.forEach(function (p, i) { linha(ctx, p, pts[(i + 1) % 3]); });
    pts.forEach(function (p) { circulo(ctx, p[0], p[1], 3.5 * e).fill(); });
    ctx.restore();
    escrever(ctx, MARCA, x0 + 40 * e, y, f, COR.suave);
    if (centro) { escrever(ctx, d.rodape, x, y + 40, fonte(400, 19, familia), COR.apagado, 'center'); } else {
      escrever(ctx, d.rodape, x + larguraLinha, y, fonte(400, 15, familia), COR.apagado, 'right');
    }
  }
  /* Próximo passo com marcador: verde se sólido, âmbar se há temas a aprofundar. */
  function proximoPasso(ctx, d, x, y, larguraMax, tam, maxLinhas, centro, familia) {
    var aj = ajustar(ctx, d.proximo, larguraMax - tam, maxLinhas, tam, tam - 4, 400, familia), f = fonte(400, aj.tamanho, familia);
    aj.linhas.forEach(function (l, i) {
      var lx = centro ? x - largura(estilo(ctx, { font: f }), l) / 2 : x + tam;
      if (!i) { estilo(circulo(ctx, lx - tam * 0.75, y - aj.tamanho * 0.33, aj.tamanho * 0.22), { fillStyle: d.corProximo }).fill(); }
      escrever(ctx, l, lx, y + i * Math.round(aj.tamanho * 1.4), f, d.corProximo);
    });
  }
  /* Tudo que será escrito, vindo de "frases". */
  function dados(p, opcoes) {
    var data = opcoes.data || new Date();
    return {
      aprovado: !!p.aprovado, nota: p.nota, faixa: frases.faixa(p.nota, p.aprovado), nome: frases.nomeExibido(opcoes.nome),
      etiqueta: frases.etiqueta(p), conquista: frases.conquista(p), destaque: frases.destaque(p), temas: frases.temas(p),
      acertos: frases.acertos(p), proximo: frases.proximoPasso(p), corProximo: p.melhorar && p.melhorar.length ? COR.alerta : COR.ok,
      rodape: frases.dataBr(data) + '  ·  ' + frases.codigo(p, data)
    };
  }
  /* Post 1200x630: texto à esquerda (centralizado na altura do anel) e anel + selo à direita. */
  function post(ctx, d, familia) {
    var x = 72, col = 640, nome = ajustar(ctx, d.nome, col, 1, 52, 28, 800, familia), lay = chips(ctx, d.temas, col, 2, 15, familia);
    var dest = ajustar(ctx, d.destaque, col, 2, 34, 24, 800, familia), lh = Math.round(dest.tamanho * 1.22), relDest = 138 + dest.tamanho;
    var relChips = relDest + (dest.linhas.length - 1) * lh + 30, relProx = relChips + lay.altura + (lay.altura ? 36 : 12);
    var altura = relProx + (Math.min(2, quebrar(estilo(ctx, { font: fonte(400, 17, familia) }), d.proximo, col - 17).length) - 1) * 24 + 14;
    var e = 96 + Math.max(0, Math.min(40, Math.round((392 - altura) / 2)));
    estilo(ctx, { font: fonte(600, 15, familia), fillStyle: d.faixa.cor, textBaseline: 'alphabetic' });
    ctx.fillRect(x, e + 14, Math.min(48, espacado(ctx, d.etiqueta, x, e, 3, false)), 3);
    escrever(ctx, nome.linhas[0], x, e + 76, fonte(800, nome.tamanho, familia), COR.texto);
    escrever(ctx, d.conquista, x, e + 118, fonte(400, 21, familia), COR.suave);
    dest.linhas.forEach(function (l, i) { escrever(ctx, l, x, e + relDest + i * lh, fonte(800, dest.tamanho, familia), COR.claro); });
    desenharChips(ctx, lay, x, e + relChips, false, d.faixa.cor, familia);
    var y = Math.min(e + relProx, 500);
    proximoPasso(ctx, d, x, y, col, 17, y + 24 <= 506 ? 2 : 1, false, familia);
    anel(ctx, 940, 228, 108, 16, d, 1, familia);
    escrever(ctx, d.acertos, 940, 382, fonte(600, 19, familia), COR.claro, 'center');
    if (d.aprovado) { medalha(ctx, 940, 446, 1, d, familia); }
    rodape(ctx, d, x, 578, 1, LARGURA - 2 * x, false, familia);
  }
  /* Retrato e stories: blocos [altura, espaço depois, desenho(yBase)] empilhados e centralizados (g = escala dos espaços). */
  function empilhado(ctx, d, W, topo, base, g, familia) {
    var cx = W / 2, col = W - 200, r = Math.round(140 * Math.sqrt(g)), halo = r + 40, lay = chips(ctx, d.temas, col, 2, 21, familia);
    var nome = ajustar(ctx, d.nome, col, 1, 72, 40, 800, familia), dest = ajustar(ctx, d.destaque, col, 3, 46, 30, 800, familia);
    var lh = Math.round(dest.tamanho * 1.2);
    var nProx = Math.min(2, quebrar(estilo(ctx, { font: fonte(400, 24, familia) }), d.proximo, col - 24).length);
    var blocos = [
      [20, 50, function (y) {
        estilo(ctx, { font: fonte(600, 20, familia), fillStyle: d.faixa.cor }).fillRect(cx - 28, y + 22, 56, 3);
        espacado(ctx, d.etiqueta, cx, y, 4, true);
      }],
      [nome.tamanho * 0.75, 34, function (y) { escrever(ctx, nome.linhas[0], cx, y, fonte(800, nome.tamanho, familia), COR.texto, 'center'); }],
      [21, 28, function (y) { escrever(ctx, d.conquista, cx, y, fonte(400, 28, familia), COR.suave, 'center'); }],
      [dest.tamanho * 0.75 + (dest.linhas.length - 1) * lh, 60, function (y) {
        dest.linhas.forEach(function (l, i) {
          escrever(ctx, l, cx, y - (dest.linhas.length - 1 - i) * lh, fonte(800, dest.tamanho, familia), COR.claro, 'center');
        });
      }],
      [2 * halo, 34, function (y) { anel(ctx, cx, y - halo, r, 22, d, r / 108, familia); }],
      [20, d.aprovado ? 56 : 48, function (y) { escrever(ctx, d.acertos, cx, y, fonte(600, 27, familia), COR.claro, 'center'); }]
    ];
    if (d.aprovado) { blocos.push([34, 54, function (y) { medalha(ctx, cx, y - 17, 1.4, d, familia); }]); }
    if (lay.altura) { blocos.push([lay.altura, 50, function (y) { desenharChips(ctx, lay, cx, y - lay.altura, true, d.faixa.cor, familia); }]); }
    blocos.push([18 + (nProx - 1) * 34, 0, function (y) { proximoPasso(ctx, d, cx, y - (nProx - 1) * 34, col, 24, 2, true, familia); }]);
    // Se não couber, encolhe os espaços (nunca os textos) até 40%.
    var util = base - 220 - topo;
    var somaH = 0, somaGap = 0;
    blocos.forEach(function (b) { somaH += b[0]; somaGap += b[1] * g; });
    var k = somaH + somaGap > util ? Math.max(0.4, (util - somaH) / somaGap) : 1;
    var y = topo + 60 + Math.max(0, (util - somaH - somaGap * k) / 2);
    blocos.forEach(function (b) { y += b[0]; b[2](y); y += b[1] * g * k; });
    rodape(ctx, d, cx, base - 48, 1.3, W - 200, true, familia);
  }
  /* Desenha a arte no ctx. opcoes: { nome, formato ('post'), data (Date), fonte (família) }. Devolve o ctx. */
  function desenhar(ctx, p, opcoes) {
    opcoes = opcoes || {};
    var formato = FORMATOS[opcoes.formato] ? opcoes.formato : 'post', tam = FORMATOS[formato], familia = opcoes.fonte || FAMILIA;
    var d = dados(p, opcoes), folga = formato === 'stories' ? 220 : 40;
    ctx.save(); fundo(ctx, tam.largura, tam.altura, d.faixa.cor);
    if (formato === 'post') { post(ctx, d, familia); } else {
      empilhado(ctx, d, tam.largura, folga, tam.altura - folga, formato === 'stories' ? 1.5 : 1, familia);
    }
    ctx.restore();
    return ctx;
  }
  /* Cria o canvas no documento (sem anexar à página) e devolve o PNG; sem contexto 2D devolve null. */
  function png(doc, p, opcoes) {
    var tam = FORMATOS[(opcoes || {}).formato] || FORMATOS.post, canvas = doc.createElement('canvas');
    canvas.width = tam.largura; canvas.height = tam.altura;
    var ctx = canvas.getContext('2d');
    if (!ctx) { return null; }
    desenhar(ctx, p, opcoes);
    return canvas.toDataURL('image/png');
  }
  /* Registra a Inter (400/600/800) embutida no app. Resolve true se carregou; qualquer falha resolve false. */
  function carregarFonte(doc, base) {
    return new Promise(function (resolve) {
      try {
        var Face = doc.defaultView && doc.defaultView.FontFace;
        if (!doc.fonts || !Face) { resolve(false); return; }
        var faces = [400, 600, 800].map(function (peso) {
          return new Face('Inter', 'url("' + (base || '') + 'fontes/inter-' + peso + '.woff2")', { weight: String(peso), style: 'normal' });
        });
        Promise.all(faces.map(function (f) { return f.load(); })).then(function (prontas) {
          prontas.forEach(function (f) { doc.fonts.add(f); }); resolve(true);
        }, function () { resolve(false); });
      } catch (e) { resolve(false); }
    });
  }
  return { desenhar: desenhar, png: png, quebrar: quebrar, ajustar: ajustar, carregarFonte: carregarFonte,
    FORMATOS: FORMATOS, LARGURA: LARGURA, ALTURA: ALTURA };
});
