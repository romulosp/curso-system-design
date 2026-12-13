/* SD.core.random(seed): gerador pseudoaleatório determinístico (mulberry32).
 * Mesma semente => mesma sequência, em qualquer navegador e no Node (restrição R9). */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.SD = root.SD || {};
    root.SD.core = root.SD.core || {};
    root.SD.core.random = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function criar(seed) {
    if (typeof seed !== 'number' || !isFinite(seed)) {
      throw new TypeError('random: a semente precisa ser um número finito');
    }
    var estado = seed >>> 0;
    var gerador = {};

    function next() {
      estado = (estado + 0x6D2B79F5) >>> 0;
      var t = estado;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }

    function int(min, max) {
      if (!Number.isInteger(min) || !Number.isInteger(max) || min > max) {
        throw new RangeError('random.int: use inteiros com min <= max');
      }
      return min + Math.floor(next() * (max - min + 1));
    }

    function pick(lista) {
      if (!Array.isArray(lista) || lista.length === 0) {
        throw new RangeError('random.pick: a lista precisa ter ao menos um item');
      }
      return lista[int(0, lista.length - 1)];
    }

    function shuffle(lista) {
      if (!Array.isArray(lista)) {
        throw new TypeError('random.shuffle: esperado um array');
      }
      var copia = lista.slice();
      for (var i = copia.length - 1; i > 0; i--) {
        var j = int(0, i);
        var tmp = copia[i];
        copia[i] = copia[j];
        copia[j] = tmp;
      }
      return copia;
    }

    gerador.seed = seed;
    gerador.next = next;
    gerador.int = int;
    gerador.pick = pick;
    gerador.shuffle = shuffle;
    return gerador;
  }

  return criar;
});
