// Renderização em memória: não acessa Firebase nem cria usuários remotos.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const Module=require('node:module');
const babel=require('@babel/core');
const React=require('react');
const {create,act}=require('react-test-renderer');
global.IS_REACT_ACT_ENVIRONMENT=true;
const raiz=path.resolve(__dirname,'..');
const carregar=Module._load;
Module._load=function(id,...args){
  if(id==='react-native')return {View:'View',Text:'Text',ScrollView:'ScrollView',TouchableOpacity:'TouchableOpacity',TextInput:'TextInput',StyleSheet:{create:s=>s}};
  return carregar.call(this,id,...args);
};
const original=Module._extensions['.js'];
Module._extensions['.js']=(mod,arquivo)=>{
  if(arquivo.startsWith(raiz+path.sep)&&!arquivo.includes('node_modules')&&!arquivo.includes(`${path.sep}testes${path.sep}`)){
    const {code}=babel.transformSync(fs.readFileSync(arquivo,'utf8'),{filename:arquivo,presets:[[require.resolve('babel-preset-expo',{paths:[require.resolve('expo/package.json')]}),{jsxRuntime:'classic'}]],babelrc:false,configFile:false});
    mod._compile(code,arquivo);
  }else original(mod,arquivo);
};
const PPT=require('../jogos/PPT').default;
const Quiz=require('../jogos/Quiz').default;
const Ranking=require('../componentes/Ranking').default;
const botoes=(t)=>t.root.findAllByType('TouchableOpacity');
function texto(n){if(n===null||n===undefined||typeof n==='boolean')return '';if(typeof n==='string'||typeof n==='number')return String(n);if(Array.isArray(n))return n.map(texto).join('');return texto(n.props?.children??n.children);}
const comTexto=(t,txt)=>botoes(t).find(b=>texto(b).includes(txt));
test('PPT revela escolha anterior, trava clique repetido e registra a série uma vez',async()=>{
  const rng=Math.random;Math.random=()=>0; // PC escolhe Pedra em toda rodada.
  const salvos=[];let tela;
  try{
    await act(()=>{tela=create(React.createElement(PPT,{salvar:(...a)=>salvos.push(a),voltar:()=>{}}));});
    for(let i=0;i<3;i++){
      const papel=botoes(tela).find(b=>b.props.accessibilityLabel==='Papel');
      await act(()=>{papel.props.onPress();papel.props.onPress();});
      assert.ok(texto(tela.toJSON()).includes('Computador: Pedra'));
      if(i<2)await act(()=>comTexto(tela,'Próxima rodada').props.onPress());
    }
    assert.deepEqual(salvos,[['Pedra, Papel e Tesoura',40]]);
    assert.ok(texto(tela.toJSON()).includes('Você venceu a série!'));
  }finally{Math.random=rng;if(tela)await act(()=>tela.unmount());}
});
test('Quiz avança uma vez por resposta e pontua apenas se superar a meta',async()=>{
  const salvos=[];let tela;
  try{
    await act(()=>{tela=create(React.createElement(Quiz,{salvar:(...a)=>salvos.push(a),voltar:()=>{}}));});
    await act(()=>comTexto(tela,'Começar desafio').props.onPress());
    // A interface mostra a alternativa correta após cada erro; a partida pode perder sem pontuar.
    for(let i=0;i<8;i++){
      const op=botoes(tela).find(b=>texto(b).includes('A.'));
      await act(()=>{op.props.onPress();op.props.onPress();});
      if(i<7)await act(()=>comTexto(tela,'Próxima pergunta').props.onPress());
    }
    assert.equal(salvos.length,1);assert.ok([0,60].includes(salvos[0][1]));
  }finally{if(tela)await act(()=>tela.unmount());}
});
test('Ranking preserva linhas durante atualização e erro de conexão',async()=>{
  const props={lista:[{id:'u',nome:'Nicole',posicao:5,pontos:100}],usuario:{uid:'u'},atualizar:()=>{}};let tela;
  try{
    await act(()=>{tela=create(React.createElement(Ranking,props));});
    await act(()=>tela.update(React.createElement(Ranking,{...props,carregando:true})));
    assert.ok(texto(tela.toJSON()).includes('Nicole'));
    await act(()=>tela.update(React.createElement(Ranking,{...props,erro:'Sem conexão'})));
    assert.ok(texto(tela.toJSON()).includes('Nicole'));
  }finally{if(tela)await act(()=>tela.unmount());}
});
test('Firebase grava histórico e incremento em um único commit',async()=>{
  const {salvarPartida}=require('../firebase');const fetchOriginal=global.fetch;const chamadas=[];
  global.fetch=async(url,op)=>{chamadas.push({url,op});return {ok:true,json:async()=>({})};};
  try{
    await salvarPartida({uid:'teste',nome:'Teste'},'Quiz',60);
    assert.equal(chamadas.length,1);assert.ok(chamadas[0].url.endsWith(':commit'));
    const corpo=JSON.parse(chamadas[0].op.body);assert.equal(corpo.writes.length,2);
    assert.equal(corpo.writes[0].update.fields.pontos.integerValue,'60');
    assert.equal(corpo.writes[1].transform.fieldTransforms[0].increment.integerValue,'60');
  }finally{global.fetch=fetchOriginal;}
});

test('Multiplayer REST: duas sessões, retomada, disputa de vaga, CAS e resultado idempotente',async()=>{
  const fetchOriginal=global.fetch;
  let versao=0;const docs=new Map();
  const clonar=x=>JSON.parse(JSON.stringify(x));
  const doc=(id,fields)=>({name:`projects/teste/databases/(default)/documents/${id}`,fields,updateTime:new Date(++versao*1000).toISOString()});
  const resposta=(status,body)=>({ok:status<400,status,json:async()=>clonar(body)});
  global.fetch=async(url,op)=>{
    const body=op.body?JSON.parse(op.body):null;
    if(url.includes('accounts:signInWithPassword')){
      const uid=body.email.split('@')[0];return resposta(200,{localId:uid,idToken:uid,expiresIn:3600});
    }
    const rota=url.split('/documents')[1];
    if(rota===':runQuery'){
      const filtro=body.structuredQuery.where.fieldFilter;const col=body.structuredQuery.from[0].collectionId;
      return resposta(200,[...docs.entries()].filter(([k,d])=>k.startsWith(col+'/')&&d.fields[filtro.field.fieldPath]?.stringValue===filtro.value.stringValue).map(([,document])=>({document})));
    }
    if(rota===':commit'){
      for(const w of body.writes){
        const id=(w.update?.name||w.transform.document).split('/documents/')[1];const antes=docs.get(id);
        if(w.currentDocument?.exists===false&&antes)return resposta(409,{error:{status:'ALREADY_EXISTS'}});
        if(w.currentDocument?.updateTime&&antes?.updateTime!==w.currentDocument.updateTime)return resposta(400,{error:{status:'FAILED_PRECONDITION'}});
      }
      for(const w of body.writes){
        const id=(w.update?.name||w.transform.document).split('/documents/')[1];
        if(w.update)docs.set(id,doc(id,w.update.fields));
        else {const novo=clonar(docs.get(id));for(const f of w.transform.fieldTransforms)novo.fields[f.fieldPath]={integerValue:String(Number(novo.fields[f.fieldPath]?.integerValue||0)+Number(f.increment.integerValue))};docs.set(id,novo);}
      }
      return resposta(200,{});
    }
    const id=rota.slice(1);return docs.has(id)?resposta(200,docs.get(id)):resposta(404,{error:{status:'NOT_FOUND'}});
  };
  const cliente=async uid=>{
    docs.set('usuarios/'+uid,doc('usuarios/'+uid,{nome:{stringValue:uid},email:{stringValue:uid+'@teste.com'},pontos:{integerValue:'0'},partidas:{integerValue:'0'}}));
    delete require.cache[require.resolve('../firebase')];const api=require('../firebase');const usuario=await api.logarUsuario(uid+'@teste.com','senha');return {api,usuario};
  };
  try{
    const a=await cliente('a'),b=await cliente('b'),c=await cliente('c');
    const sala=await a.api.criarSala(a.usuario);assert.match(sala.id,/^[A-Z0-9]{8}$/);
    const entrada=await Promise.allSettled([b.api.entrarSala(sala.id,b.usuario),c.api.entrarSala(sala.id,c.usuario)]);
    assert.equal(entrada.filter(r=>r.status==='fulfilled').length,1);
    const rival=entrada[0].status==='fulfilled'?b:c;
    let atual=await a.api.buscarSala(sala.id);
    assert.equal((await rival.api.listarSalas(rival.usuario.uid)).length,1);
    // CriadoEm continua timestamp após entrada e movimentos.
    assert.ok(docs.get('multiplayer/'+sala.id).fields.criadoEm.timestampValue);
    const obsoleta=clonar(atual);
    atual=await a.api.jogarMultiplayer(atual,a.usuario,0);
    await assert.rejects(a.api.jogarMultiplayer(obsoleta,a.usuario,1),/partida mudou/);
    atual=await rival.api.jogarMultiplayer(atual,rival.usuario,3);
    atual=await a.api.jogarMultiplayer(atual,a.usuario,1);
    atual=await rival.api.jogarMultiplayer(atual,rival.usuario,4);
    atual=await a.api.jogarMultiplayer(atual,a.usuario,2);
    assert.equal(atual.vencedor,'a');
    await Promise.all([a.api.registrarResultadoMultiplayer(atual,a.usuario),a.api.registrarResultadoMultiplayer(atual,a.usuario)]);
    assert.equal(docs.get('usuarios/a').fields.pontos.integerValue,'50');assert.equal(docs.get('usuarios/a').fields.partidas.integerValue,'1');
    assert.equal(await a.api.registrarResultadoMultiplayer(atual,a.usuario),false);
    await rival.api.registrarResultadoMultiplayer(atual,rival.usuario);
    assert.equal(docs.get('usuarios/'+rival.usuario.uid).fields.partidas.integerValue,'1');assert.equal(docs.get('usuarios/'+rival.usuario.uid).fields.pontos.integerValue,'0');
    const outra=await a.api.criarSala(a.usuario);assert.notEqual(outra.id,sala.id);assert.equal((await a.api.listarSalas('a')).length,2);
  }finally{global.fetch=fetchOriginal;}
});


test('Tela multiplayer: convite, espera, entrada do rival e bloqueio após jogar',async()=>{
  const api=require('../firebase');const nomes=['listarSalas','criarSala','buscarSala','jogarMultiplayer','registrarResultadoMultiplayer'];
  const antes=Object.fromEntries(nomes.map(n=>[n,api[n]]));
  const regras=require('../logica/multiplayer');const usuario={uid:'a',nome:'Ana'};
  let sala={...regras.novaSala(usuario),id:'ABCD1234',versao:'1'};
  api.listarSalas=async()=>[];api.criarSala=async()=>sala;api.buscarSala=async()=>sala;
  api.jogarMultiplayer=async(s,u,i)=>{sala={...regras.aplicarJogada(s,u.uid,i),versao:'3'};return sala;};
  api.registrarResultadoMultiplayer=async()=>true;
  const Multiplayer=require('../jogos/Multiplayer').default;let tela;
  try{
    await act(async()=>{tela=create(React.createElement(Multiplayer,{usuario,voltar:()=>{},aoPontuar:()=>{}}));});
    await act(async()=>comTexto(tela,'Criar partida').props.onPress());
    assert.ok(texto(tela.toJSON()).includes('ABCD1234'));
    const casas=()=>botoes(tela).filter(b=>b.props.accessibilityLabel?.startsWith('Casa '));
    assert.ok(casas().every(b=>b.props.disabled));
    sala={...regras.ocuparSala(sala,{uid:'b',nome:'Bia'}),versao:'2'};
    await act(async()=>comTexto(tela,'Atualizar partida').props.onPress());
    assert.ok(texto(tela.toJSON()).includes('Sua vez de jogar'));assert.ok(casas().every(b=>!b.props.disabled));
    await act(async()=>casas()[0].props.onPress());
    assert.ok(texto(tela.toJSON()).includes('Aguardando a jogada do adversário'));assert.ok(casas().every(b=>b.props.disabled));
  }finally{if(tela)await act(()=>tela.unmount());for(const n of nomes)api[n]=antes[n];}
});
