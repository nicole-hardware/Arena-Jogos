const {test}=require('node:test');
const assert=require('node:assert/strict');
const {novaSala,ocuparSala,aplicarJogada}=require('../logica/multiplayer');
const host=process.env.FIRESTORE_EMULATOR_HOST;
const projeto='demo-arena';
function token(uid){
  const b=x=>Buffer.from(JSON.stringify(x)).toString('base64url');const agora=Math.floor(Date.now()/1000);
  return `${b({alg:'none',typ:'JWT'})}.${b({sub:uid,user_id:uid,aud:projeto,iss:`https://securetoken.google.com/${projeto}`,iat:agora,exp:agora+3600,auth_time:agora,firebase:{identities:{},sign_in_provider:'custom'}})}.`;
}
function valor(v){if(v instanceof Date)return {timestampValue:v.toISOString()};if(Array.isArray(v))return {arrayValue:{values:v.map(valor)}};if(typeof v==='number')return {integerValue:String(v)};return {stringValue:v};}
const campos=s=>Object.fromEntries(Object.entries(s).map(([k,v])=>[k,valor(v)]));
test('Regras Firestore: convites, turnos, concorrência e recibos de duas contas',{skip:!host},async()=>{
  assert.match(host,/^(127\.0\.0\.1|localhost):\d+$/,'Teste permitido apenas em emulador local');
  const banco=`projects/${projeto}/databases/(default)/documents`;
  const url=`http://${host}/v1/${banco}`;
  const chamar=async(caminho,uid,body,metodo=body?'POST':'GET')=>{
    const r=await fetch(url+caminho,{method:metodo,headers:{Authorization:`Bearer ${token(uid)}`,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});
    const dados=await r.json();return {status:r.status,dados};
  };
  const criar=async(id,s,uid,versao)=>chamar(':commit',uid,{writes:[{update:{name:`${banco}/${id}`,fields:campos(s)},currentDocument:versao?{updateTime:versao}:{exists:false}}]});
  const ok=r=>assert.equal(r.status,200,JSON.stringify(r.dados));
  const negar=r=>assert.equal(r.status,403,JSON.stringify(r.dados));
  const sufixo=Date.now().toString().slice(-6);const a={uid:'ana'+sufixo,nome:'Ana'},b={uid:'bia'+sufixo,nome:'Bia'},c={uid:'carla'+sufixo,nome:'Carla'};
  for(const u of [a,b,c])ok(await criar('usuarios/'+u.uid,{nome:u.nome,email:u.uid+'@teste.com',pontos:0,partidas:0,criadoEm:new Date()},u.uid));
  const id='AB'+sufixo;let s=novaSala(a);
  ok(await criar('multiplayer/'+id,s,a.uid));
  let doc=(await chamar('/multiplayer/'+id,a.uid)).dados;
  ok(await chamar('/multiplayer/'+id,b.uid));
  let n=ocuparSala(s,b);ok(await criar('multiplayer/'+id,n,b.uid,doc.updateTime));s=n;
  doc=(await chamar('/multiplayer/'+id,a.uid)).dados;
  negar(await criar('multiplayer/'+id,{...s,oUid:c.uid,oNome:c.nome},c.uid,doc.updateTime));
  negar(await criar('multiplayer/'+id,{...s,tabuleiro:['O','.','.','.','.','.','.','.','.'],ultima:0,vez:a.uid},b.uid,doc.updateTime));
  negar(await criar('multiplayer/'+id,{...s,tabuleiro:['X','X','.','.','.','.','.','.','.'],ultima:0,vez:b.uid},a.uid,doc.updateTime));
  const antiga=doc.updateTime;
  n=aplicarJogada(s,a.uid,0);ok(await criar('multiplayer/'+id,n,a.uid,doc.updateTime));s=n;
  const conflito=await criar('multiplayer/'+id,aplicarJogada(ocuparSala(novaSala(a),b),a.uid,1),a.uid,antiga);assert.notEqual(conflito.status,200);
  for(const [uid,i] of [[b.uid,3],[a.uid,1],[b.uid,4],[a.uid,2]]){
    doc=(await chamar('/multiplayer/'+id,uid)).dados;n=aplicarJogada(s,uid,i);ok(await criar('multiplayer/'+id,n,uid,doc.updateTime));s=n;
  }
  assert.equal(s.vencedor,a.uid);doc=(await chamar('/multiplayer/'+id,a.uid)).dados;
  negar(await criar('multiplayer/'+id,{...s,tabuleiro:['X','X','X','O','O','O','.','.','.']},b.uid,doc.updateTime));
  const reclamar=(u,pontos)=>chamar(':commit',u.uid,{writes:[
    {update:{name:`${banco}/partidas/multi_${id}_${u.uid}`,fields:campos({uid:u.uid,nome:u.nome,jogo:'Jogo da Velha Multiplayer',salaId:id,pontos,data:new Date()})},currentDocument:{exists:false}},
    {transform:{document:`${banco}/usuarios/${u.uid}`,fieldTransforms:[{fieldPath:'pontos',increment:{integerValue:String(pontos)}},{fieldPath:'partidas',increment:{integerValue:'1'}}]}},
  ]});
  negar(await reclamar(b,50));ok(await reclamar(a,50));ok(await reclamar(b,0));
  assert.notEqual((await reclamar(a,50)).status,200);
  const perfil=(await chamar('/usuarios/'+a.uid,a.uid)).dados;assert.equal(perfil.fields.pontos.integerValue,'50');assert.equal(perfil.fields.partidas.integerValue,'1');
  ok(await chamar(':runQuery',a.uid,{structuredQuery:{from:[{collectionId:'multiplayer'}],where:{fieldFilter:{field:{fieldPath:'xUid'},op:'EQUAL',value:{stringValue:a.uid}}}}}));
  negar(await chamar(':runQuery',c.uid,{structuredQuery:{from:[{collectionId:'multiplayer'}]}}));
});
