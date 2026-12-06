const {test}=require('node:test');
const assert=require('node:assert/strict');
const {linhaVencedora,jogadaVelha,OPCOES,sortearPPT,resultadoPPT,embaralhar,selecionarRanking}=require('../logica/motores');
test('PPT: todas as nove combinações, inclusive empates legítimos',()=>{
  for(const a of OPCOES) for(const b of OPCOES){const r=resultadoPPT(a,b);if(a===b)assert.equal(r,0);else assert.equal(r,-resultadoPPT(b,a));}
  assert.equal(resultadoPPT('Papel','Pedra'),1);assert.equal(resultadoPPT('Pedra','Tesoura'),1);assert.equal(resultadoPPT('Tesoura','Papel'),1);
});
test('PPT: sorteio tem três saídas e não depende da escolha do usuário',()=>{
  assert.deepEqual([0,.4,.9].map(n=>sortearPPT(()=>n)),OPCOES);
  let estado=42;const rng=()=>{estado=(1664525*estado+1013904223)>>>0;return estado/2**32;};
  const contagens=Object.fromEntries(OPCOES.map(op=>[op,0]));for(let i=0;i<30000;i++)contagens[sortearPPT(rng)]++;
  for(const n of Object.values(contagens))assert.ok(n>9500&&n<10500);
});
test('Velha normal ganha e bloqueia ameaças',()=>{
  assert.equal(jogadaVelha(['O','O',null,'X',null,null,'X',null,null],'normal'),2);
  assert.equal(jogadaVelha(['X','X',null,null,'O',null,null,null,null],'normal'),2);
});
test('Velha difícil nunca perde contra qualquer sequência de jogadas humanas',()=>{
  let finais=0;
  function visitar(t){
    for(let i=0;i<9;i++){
      if(t[i])continue;
      const n=[...t];n[i]='X';
      assert.equal(linhaVencedora(n),null,'A IA permitiu vitória humana');
      if(!n.includes(null)){finais++;continue;}
      n[jogadaVelha(n,'dificil',()=>0)]='O';
      if(linhaVencedora(n)||!n.includes(null)){finais++;continue;}
      visitar(n);
    }
  }
  visitar(Array(9).fill(null));assert.ok(finais>100);
});
test('Ranking mantém jogador e nove posições no centro, topo, fim e empates',()=>{
  const users=Array.from({length:20},(_,i)=>({id:String(i),nome:`User ${i}`,pontos:200-i*10,partidas:1}));
  assert.deepEqual(selecionarRanking(users,'10').map(u=>u.posicao),[7,8,9,10,11,12,13,14,15]);
  for(const id of ['0','19']){const r=selecionarRanking(users,id);assert.equal(r.length,9);assert.ok(r.some(u=>u.id===id));}
  const empatados=users.map(u=>({...u,pontos:0,nome:'Mesmo nome'}));assert.equal(new Set(selecionarRanking(empatados,'5').map(u=>u.id)).size,9);
  assert.equal(selecionarRanking(users.slice(0,3),'1').length,3);
});
test('Quiz: perguntas consistentes e embaralhamento preserva itens',()=>{
  const banco=require('../logica/perguntas');assert.equal(banco.length,24);assert.equal(new Set(banco.map(q=>q.p)).size,24);
  for(const q of banco){assert.equal(q.o.length,4);assert.ok(q.c>=0&&q.c<4);}
  const a=[1,2,3,4];assert.deepEqual(embaralhar(a,()=>0).sort(),a);assert.deepEqual(a,[1,2,3,4]);
});
