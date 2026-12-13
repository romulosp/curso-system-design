/* Nível 6 · seguranca: animações dos algoritmos e métricas. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(require('../../motor.js')); }
  else { factory(root.SD.animacoes.motor); }
})(typeof self !== 'undefined' ? self : this, function (m) {
  'use strict';
  var b = m.barra;
  var n = m.no;
  var P = 'seguranca/';
  return m.registrarTodos([
    { id: P + 'alg-0', titulo: 'Token assinado (JWT)',
      nos: [n('c', 'Cliente', 14, 50), n('i', 'Identidade', 50, 18), n('s', 'Serviço', 86, 50)],
      passos: [
        { legenda: 'O cliente faz login no serviço de identidade.', ativos: ['i'], pacotes: [{ de: 'c', para: 'i' }] },
        { legenda: 'Recebe um token assinado que vale 15 minutos.', ativos: ['c'], notas: { c: 'token 15 min' }, pacotes: [{ de: 'i', para: 'c' }] },
        { legenda: 'Envia o token a cada pedido.', ativos: ['s'], pacotes: [{ de: 'c', para: 's' }] },
        { legenda: 'O serviço confere assinatura e validade sem ir ao banco.', ativos: ['s'], notas: { s: 'assinatura ✔' } }
      ] },
    { id: P + 'alg-1', titulo: 'Senha com hash lento e sal',
      nos: [n('u', 'Usuário', 14, 50), n('f', 'Função lenta', 50, 50), n('b', 'Banco', 86, 50)],
      passos: [
        { legenda: 'O usuário cria a senha.', ativos: ['u'], pacotes: [{ de: 'u', para: 'f' }] },
        { legenda: 'A função junta um sal aleatório e calcula o hash, de propósito devagar.', ativos: ['f'], notas: { f: 'sal + 100 ms' } },
        { legenda: 'O banco guarda só o sal e o hash.', ativos: ['b'], notas: { b: 'sem a senha' }, pacotes: [{ de: 'f', para: 'b' }] },
        { legenda: 'Se o banco vazar, cada tentativa do atacante custa o mesmo tempo.', ativos: ['b'], notas: { b: 'vazou: só hashes' } }
      ] },
    { id: P + 'alg-2', titulo: 'Autorização por papel e por dono',
      nos: [n('a', 'Ana', 14, 50), n('s', 'Serviço', 50, 50), n('c1', 'Conta da Ana', 86, 18), n('c2', 'Conta do Beto', 86, 82)],
      passos: [
        { legenda: 'Ana pede a própria conta: é dela, pode.', ativos: ['s', 'c1'], pacotes: [{ de: 'a', para: 's' }, { de: 's', para: 'c1' }] },
        { legenda: 'Ana troca o número na URL e pede a conta do Beto.', ativos: ['s'], pacotes: [{ de: 'a', para: 's' }] },
        { legenda: 'O papel "cliente" permite ver contas, mas esta não é dela.', ativos: ['s'], notas: { s: 'dono?' } },
        { legenda: 'O serviço responde "proibido" e registra a tentativa.', ativos: ['s'], caidos: ['c2'], notas: { s: '403' }, pacotes: [{ de: 's', para: 'a' }] }
      ] },
    { id: P + 'alg-3', titulo: 'TLS entre serviços (mTLS)',
      nos: [n('p', 'Pedidos', 14, 50), n('g', 'Pagamentos', 86, 50), n('x', 'Intruso', 50, 82)],
      passos: [
        { legenda: 'Pedidos chama Pagamentos: os dois mostram certificado.', ativos: ['p', 'g'], pacotes: [{ de: 'p', para: 'g' }] },
        { legenda: 'A conversa segue criptografada.', ativos: ['p', 'g'], notas: { p: 'mTLS', g: 'mTLS' }, pacotes: [{ de: 'g', para: 'p' }] },
        { legenda: 'Um intruso na rede tenta chamar Pagamentos.', ativos: ['x'], pacotes: [{ de: 'x', para: 'g' }] },
        { legenda: 'Sem certificado válido, a conexão é recusada.', ativos: ['g'], caidos: ['x'], notas: { x: 'recusado' } }
      ] },
    { id: P + 'met-0', tipo: 'grafico', titulo: 'Vida útil das credenciais', max: 720, unidade: 'horas',
      passos: [
        { legenda: 'Senha fixa de serviço: vale o mês inteiro ou mais.',
          barras: [b('Fixa', 720, { alerta: true })] },
        { legenda: 'Credencial rotacionada a cada dia: 24 horas.',
          barras: [b('Fixa', 720), b('Diária', 24, { destaque: true })] },
        { legenda: 'Token de 15 minutos: janela mínima.',
          barras: [b('Fixa', 720), b('Diária', 24), b('Token', 1, { texto: '15 min', destaque: true })] }
      ] },
    { id: P + 'met-1', tipo: 'grafico', titulo: 'Tempo para corrigir vulnerabilidades', max: 90, unidade: 'dias',
      passos: [
        { legenda: 'Sem processo, a biblioteca vulnerável fica meses no ar.',
          barras: [b('Sem processo', 90, { alerta: true })] },
        { legenda: 'Com varredura automática e prazo, a correção sai em dias.',
          barras: [b('Sem processo', 90), b('Com processo', 5, { destaque: true })] }
      ] },
    { id: P + 'met-2', tipo: 'grafico', titulo: 'Tentativas de login com falha', max: 5000, unidade: 'falhas/min',
      passos: [
        { legenda: 'Normal: 50 falhas por minuto.',
          barras: [b('Falhas', 50, { destaque: true })] },
        { legenda: 'Ataque com senhas vazadas: 5.000 por minuto.',
          barras: [b('Falhas', 5000, { alerta: true })] },
        { legenda: 'Com limite por origem e segundo fator, o ataque é contido.',
          barras: [b('Falhas', 200, { destaque: true })] }
      ] },
    { id: P + 'met-3', tipo: 'grafico', titulo: 'Cobertura de acesso mínimo', max: 100, unidade: '% dos serviços',
      passos: [
        { legenda: 'No começo, quase todos usam a mesma conta administradora.',
          barras: [b('Acesso mínimo', 10, { alerta: true })] },
        { legenda: 'Cada serviço ganha a própria identidade.',
          barras: [b('Acesso mínimo', 60, { destaque: true })] },
        { legenda: 'As permissões não usadas são removidas.',
          barras: [b('Acesso mínimo', 95, { destaque: true })] }
      ] }
  ]);
});
