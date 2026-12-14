/* SD.progresso.destinos: destinos de compartilhamento. ÚNICO arquivo do produto autorizado a conter URL externa
 * (exceção controlada da R10): as URLs só são abertas quando a pessoa clica em um destino. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.progresso = root.SD.progresso || {};
    root.SD.progresso.destinos = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* tipo "texto": aceita o texto pela URL (use {texto}). tipo "manual": só abre a rede; a pessoa cola o texto
   * copiado e anexa a imagem baixada. curto: usa a legenda curta (limite de 280 caracteres). */
  var LISTA = [
    { id: 'linkedin', nome: 'LinkedIn', tipo: 'texto', url: 'https://www.linkedin.com/feed/?shareActive=true&text={texto}' },
    { id: 'x', nome: 'X', tipo: 'texto', curto: true, url: 'https://twitter.com/intent/tweet?text={texto}' },
    { id: 'whatsapp', nome: 'WhatsApp', tipo: 'texto', url: 'https://wa.me/?text={texto}' },
    { id: 'telegram', nome: 'Telegram', tipo: 'texto', url: 'https://t.me/share/url?url=%20&text={texto}' },
    { id: 'facebook', nome: 'Facebook', tipo: 'manual', url: 'https://www.facebook.com/' },
    { id: 'instagram', nome: 'Instagram', tipo: 'manual', url: 'https://www.instagram.com/' }
  ];

  return { LISTA: LISTA };
});
