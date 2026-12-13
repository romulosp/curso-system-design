/* Nível 5 · arquitetura celular e multirregião: animações dos algoritmos e métricas (Change 19). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (m) {
  'use strict';
  var b = m.barra;
  var n = m.no;
  var P = 'cache-cdn/';
  var P = 'celular-multirregiao/';
  var celulas = [n('r', 'Roteador', 14, 50), n('c1', 'Célula 1', 70, 18), n('c2', 'Célula 2', 70, 50), n('c3', 'Célula 3', 70, 82)];
  var regioes = [n('u', 'Usuários', 14, 50), n('sp', 'Região São Paulo', 62, 22), n('va', 'Região Virgínia', 62, 78)];
  return m.registrarTodos([
    { id: P + 'alg-0', titulo: 'Roteamento por partição', nos: celulas,
      passos: [
        { legenda: 'O hash do ID do cliente manda a loja "Ana" sempre para a célula 2.', ativos: ['c2'], notas: { c2: 'Ana' }, pacotes: [{ de: 'r', para: 'c2' }] },
        { legenda: 'Em toda visita, "Ana" volta à mesma célula.', ativos: ['c2'], notas: { c2: 'Ana' }, pacotes: [{ de: 'r', para: 'c2' }] },
        { legenda: 'Um cliente enorme pode ser movido pela tabela de mapeamento para a célula 3, sem mudar o hash dos outros.',
          ativos: ['c3'], notas: { c2: 'Ana', c3: 'cliente grande' }, pacotes: [{ de: 'r', para: 'c3' }] }
      ] },
    { id: P + 'alg-1', titulo: 'Shuffle sharding', nos: [n('s1', 'S1', 15, 30), n('s2', 'S2', 38, 30), n('s3', 'S3', 62, 30), n('s4', 'S4', 85, 30),
      n('s5', 'S5', 27, 75), n('s6', 'S6', 50, 75), n('s7', 'S7', 73, 75)],
      passos: [
        { legenda: 'Cliente A usa a combinação S1, S4 e S6.', ativos: ['s1', 's4', 's6'] },
        { legenda: 'Cliente B usa S2, S4 e S7. Compartilham só um servidor.', ativos: ['s2', 's4', 's7'] },
        { legenda: 'O cliente A manda tráfego venenoso e derruba S1, S4 e S6.', caidos: ['s1', 's4', 's6'] },
        { legenda: 'B ainda tem S2 e S7 funcionando. É improvável que outro cliente tenha exatamente a mesma combinação.',
          caidos: ['s1', 's4', 's6'], ativos: ['s2', 's7'] }
      ] },
    { id: P + 'alg-2', titulo: 'Ativo-passivo e ativo-ativo', nos: regioes,
      passos: [
        { legenda: 'Ativo-passivo: São Paulo atende tudo; Virgínia só espera.', ativos: ['sp'], notas: { va: 'em espera' }, pacotes: [{ de: 'u', para: 'sp' }] },
        { legenda: 'São Paulo cai: o failover leva minutos e os últimos dados podem se perder.', caidos: ['sp'], ativos: ['va'],
          notas: { va: 'assumindo' }, pacotes: [{ de: 'u', para: 'va' }] },
        { legenda: 'Ativo-ativo: as duas atendem ao mesmo tempo. A troca é rápida, mas escritas simultâneas geram conflitos a resolver.',
          ativos: ['sp', 'va'], pacotes: [{ de: 'u', para: 'sp' }, { de: 'u', para: 'va' }] }
      ] },
    { id: P + 'alg-3', titulo: 'Resolução de conflitos entre regiões', nos: [n('sp', 'Região São Paulo', 16, 22), n('va', 'Região Virgínia', 16, 78), n('reg', 'Registro: endereço', 80, 50)],
      passos: [
        { legenda: 'Ao mesmo tempo, São Paulo grava "Rua A" e Virgínia grava "Rua B" no mesmo endereço.', ativos: ['sp', 'va'],
          notas: { sp: 'Rua A', va: 'Rua B' } },
        { legenda: '"Última escrita vence": fica a de relógio mais recente. Simples, mas pode perder uma escrita.', ativos: ['reg'],
          notas: { reg: 'Rua B' }, pacotes: [{ de: 'va', para: 'reg' }] },
        { legenda: 'Alternativas: CRDTs que fundem sozinhos, ou uma região dona do registro (home region) que decide.', ativos: ['sp', 'reg'],
          notas: { sp: 'dona do registro', reg: 'decidido por SP' }, pacotes: [{ de: 'sp', para: 'reg' }] }
      ] },
    { id: P + 'alg-4', tipo: 'grafico', titulo: 'Implantação por ondas', max: 100, unidade: '% das células',
      passos: [
        { legenda: 'A versão nova vai primeiro para uma célula canária.', barras: [b('Com a versão nova', 5, { destaque: true })] },
        { legenda: 'As métricas ficam boas: avança para 10% e depois 50% das células.', barras: [b('Com a versão nova', 50, { destaque: true })] },
        { legenda: 'Se o erro subisse, o rollback seria automático. Tudo bem: chega a 100%.', barras: [b('Com a versão nova', 100, { destaque: true })] }
      ] },
    { id: P + 'met-0', tipo: 'grafico', titulo: 'Raio de explosão', max: 100, unidade: '% dos usuários',
      passos: [
        { legenda: 'Sem células, uma falha atinge todos os usuários.', barras: [b('1 célula', 100, { alerta: true })] },
        { legenda: 'Com 4 células, atinge 25%.', barras: [b('1 célula', 100), b('4 células', 25)] },
        { legenda: 'Com 20 células: 1 ÷ 20 = 5% dos usuários.', barras: [b('1 célula', 100), b('4 células', 25), b('20 células', 5, { destaque: true })] }
      ] },
    { id: P + 'met-1', tipo: 'grafico', titulo: 'RPO e RTO entre regiões', max: 300, unidade: 's',
      passos: [
        { legenda: 'A replicação para Virgínia está 3 s atrás: se São Paulo sumir agora, perdem-se até 3 s (RPO).', barras: [b('RPO', 3, { alerta: true })] },
        { legenda: 'Migrar o tráfego leva 4 minutos (RTO).', barras: [b('RPO', 3), b('RTO', 240, { alerta: true })] }
      ] },
    { id: P + 'met-2', tipo: 'grafico', titulo: 'Latência entre regiões', max: 150, unidade: 'ms',
      passos: [
        { legenda: 'Escrita confirmada só em São Paulo: cerca de 5 ms.', barras: [b('Só local', 5, { destaque: true })] },
        { legenda: 'Com consistência forte global, cada escrita espera a ida e volta até Virgínia: 110 a 130 ms.',
          barras: [b('Só local', 5), b('Global (SP–Virgínia)', 120, { alerta: true })] }
      ] },
    { id: P + 'met-3', tipo: 'grafico', titulo: 'Folga de capacidade por região', max: 100, unidade: '% de uso',
      passos: [
        { legenda: 'Três regiões, cada uma a 60% de uso.', barras: [b('São Paulo', 60), b('Virgínia', 60), b('Irlanda', 60)] },
        { legenda: 'São Paulo cai; o tráfego dela se divide entre as outras duas: 90% cada. Aguentam, por pouco.',
          barras: [b('São Paulo', 0, { texto: 'fora' }), b('Virgínia', 90, { alerta: true }), b('Irlanda', 90, { alerta: true })] },
        { legenda: 'Rodando a 45% no dia a dia, a perda de uma região leva as outras a 67%, com folga.',
          barras: [b('São Paulo', 0, { texto: 'fora' }), b('Virgínia', 67, { destaque: true }), b('Irlanda', 67, { destaque: true })] }
      ] },
    { id: 'celular-multirregiao/alg-5', titulo: 'Célula canário',
      nos: [n('d2', 'Publicação', 14, 50), n('a', 'Célula canário', 55, 18), n('c', 'Demais células', 84, 82)],
      passos: [
        { legenda: 'A versão nova vai só à célula canário.', ativos: ['a'], pacotes: [{ de: 'd2', para: 'a' }] },
        { legenda: 'As métricas são comparadas com as outras.', ativos: ['a', 'c'] },
        { legenda: 'Se piorar, volta atrás e poucos foram afetados.', ativos: ['a'], notas: { a: 'voltar' } },
        { legenda: 'Se estiver bem, segue para as demais.', ativos: ['c'], notas: { c: 'nova versão' }, pacotes: [{ de: 'd2', para: 'c' }] }
      ] },
    { id: 'celular-multirregiao/alg-6', tipo: 'grafico', titulo: 'Estabilidade estática', max: 150, unidade: '% da capacidade necessária',
      passos: [
        { legenda: 'Três zonas, cada uma com metade do necessário.',
          barras: [b('Zona A', 50), b('Zona B', 50), b('Zona C', 50)] },
        { legenda: 'Uma zona cai: as outras duas já somam 100%.',
          barras: [b('Zona A', 50), b('Zona B', 50), b('Zona C', 0, { alerta: true })] },
        { legenda: 'Nada precisou ser criado durante a falha.',
          barras: [b('Disponível', 100, { destaque: true })] }
      ] },
    { id: 'celular-multirregiao/met-4', tipo: 'grafico', titulo: 'Usuários por célula', max: 100, unidade: '% do limite testado',
      passos: [
        { legenda: 'Células com folga.',
          barras: [b('C1', 60), b('C2', 55)] },
        { legenda: 'Uma passa de 90%: criar nova célula.',
          barras: [b('C1', 92, { alerta: true }), b('C2', 55), b('C3', 0, { texto: 'nova' })] }
      ] },
    { id: 'celular-multirregiao/met-5', tipo: 'grafico', titulo: 'Tempo para esvaziar uma região', max: 60, unidade: 'minutos',
      passos: [
        { legenda: 'Nunca ensaiado: decisões na hora.',
          barras: [b('Sem ensaio', 50, { alerta: true })] },
        { legenda: 'Com ensaio e botão pronto: poucos minutos.',
          barras: [b('Sem ensaio', 50), b('Ensaiado', 5, { destaque: true })] }
      ] }
  ]);
});
