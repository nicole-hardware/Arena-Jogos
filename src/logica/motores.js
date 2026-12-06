// Regras puras: também utilizadas pelos testes, sem depender da interface.
const LINHAS = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const OPCOES = ['Pedra', 'Papel', 'Tesoura'];
function linhaVencedora(t) { return LINHAS.find(([a,b,c]) => t[a] && t[a] === t[b] && t[a] === t[c]) || null; }
function livres(t) { return t.map((v,i) => v ? -1 : i).filter(i => i >= 0); }
function minimax(t, pc, profundidade = 0) {
  const linha = linhaVencedora(t);
  if (linha) return t[linha[0]] === 'O' ? 10 - profundidade : profundidade - 10;
  if (!livres(t).length) return 0;
  const notas = livres(t).map(i => { const n = [...t]; n[i] = pc ? 'O' : 'X'; return minimax(n, !pc, profundidade + 1); });
  return pc ? Math.max(...notas) : Math.min(...notas);
}
function jogadaVelha(t, dificuldade = 'dificil', rng = Math.random) {
  const vagas = livres(t);
  if (!vagas.length || linhaVencedora(t)) return null;
  // Normal: ganha ou bloqueia antes de sortear. Difícil: busca todos os desfechos.
  if (dificuldade === 'normal') {
    for (const marca of ['O','X']) for (const i of vagas) {
      const n = [...t]; n[i] = marca; if (linhaVencedora(n)) return i;
    }
    return vagas[Math.floor(rng() * vagas.length)];
  }
  const notas = vagas.map(i => { const n = [...t]; n[i] = 'O'; return minimax(n, false); });
  const melhor = Math.max(...notas);
  const escolhas = vagas.filter((_,i) => notas[i] === melhor);
  return escolhas[Math.floor(rng() * escolhas.length)];
}
function sortearPPT(rng = Math.random) { return OPCOES[Math.floor(rng() * OPCOES.length)]; }
function resultadoPPT(jogador, computador) {
  if (!OPCOES.includes(jogador) || !OPCOES.includes(computador)) throw new Error('Escolha inválida');
  if (jogador === computador) return 0;
  return (OPCOES.indexOf(jogador) - OPCOES.indexOf(computador) + 3) % 3 === 1 ? 1 : -1;
}
function embaralhar(valores, rng = Math.random) {
  const copia = [...valores];
  for (let i = copia.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [copia[i], copia[j]] = [copia[j], copia[i]]; }
  return copia;
}
function selecionarRanking(usuarios, uid) {
  const todos = usuarios.filter(u => u.partidas > 0 || u.id === uid)
    .sort((a,b) => b.pontos - a.pontos || a.nome.localeCompare(b.nome) || a.id.localeCompare(b.id))
    .map((u,i) => ({...u, posicao:i+1}));
  const eu = todos.findIndex(u => u.id === uid);
  const inicio = eu < 0 ? 0 : Math.max(0, Math.min(eu - 4, todos.length - 9));
  return todos.slice(inicio, inicio + 9);
}
module.exports = { LINHAS, OPCOES, linhaVencedora, jogadaVelha, sortearPPT, resultadoPPT, embaralhar, selecionarRanking };
