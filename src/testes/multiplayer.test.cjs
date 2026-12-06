const {test}=require('node:test');
const assert=require('node:assert/strict');
const {novaSala,ocuparSala,aplicarJogada,pontosMultiplayer}=require('../logica/multiplayer');
const a={uid:'a',nome:'Ana'},b={uid:'b',nome:'Bia'},c={uid:'c',nome:'Carla'};
const preparar=()=>ocuparSala(novaSala(a),b);
test('Multiplayer: duas contas distintas, vaga única e criador começa',()=>{
  const s=novaSala(a);assert.equal(s.estado,'aguardando');assert.equal(ocuparSala(s,a),s);
  const p=ocuparSala(s,b);assert.equal(p.vez,'a');assert.equal(p.oUid,'b');
  assert.throws(()=>ocuparSala(p,c));assert.equal(ocuparSala(p,b),p);
});
test('Multiplayer: alterna turnos e rejeita turno indevido, terceiro jogador e casa ocupada',()=>{
  const p=preparar();assert.throws(()=>aplicarJogada(p,'b',0));assert.throws(()=>aplicarJogada(p,'c',0));
  const n=aplicarJogada(p,'a',0);assert.equal(n.vez,'b');assert.equal(n.tabuleiro[0],'X');assert.equal(p.tabuleiro[0],'.');
  assert.throws(()=>aplicarJogada(n,'a',1));assert.throws(()=>aplicarJogada(n,'b',0));assert.throws(()=>aplicarJogada(n,'b',9));
});
test('Multiplayer: vitória X, vitória O e empate encerram tabuleiro e pontuam só vencedor',()=>{
  for(const [jogadas,vencedor] of [[[0,3,1,4,2],'a'],[[0,3,1,4,8,5],'b'],[[0,1,2,4,3,5,7,6,8],'']]){
    let s=preparar();for(const i of jogadas)s=aplicarJogada(s,s.vez,i);
    assert.equal(s.estado,'finalizada');assert.equal(s.vencedor,vencedor);assert.equal(s.vez,'');
    assert.equal(pontosMultiplayer(s,'a'),vencedor==='a'?50:0);assert.equal(pontosMultiplayer(s,'b'),vencedor==='b'?50:0);
    assert.throws(()=>aplicarJogada(s,'a',6));
  }
});
test('Multiplayer: N partidas independentes com diferentes adversários',()=>{
  const p1=preparar(),p2=ocuparSala(novaSala(a),c);
  const n=aplicarJogada(p1,'a',0);assert.equal(n.tabuleiro[0],'X');assert.equal(p2.tabuleiro[0],'.');assert.equal(p2.oUid,'c');
});
