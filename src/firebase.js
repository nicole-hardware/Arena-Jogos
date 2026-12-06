import multiplayer from './logica/multiplayer';
import motores from './logica/motores';
// Conexão com o Firebase pela API REST (sem instalar pacote).
// Firebase Authentication: login, cadastro e recuperação de senha.
// Cloud Firestore: coleções "usuarios" e "partidas".

const API_KEY = 'AIzaSyDQIAf-b8sGQ67OyaiGgeZs_lFSL_yPgbQ';
const PROJETO = 'arena-de-jogos-3dc76';

const AUTH_URL = 'https://identitytoolkit.googleapis.com/v1/accounts:';
const BANCO = `projects/${PROJETO}/databases/(default)/documents`;
const FS_URL = `https://firestore.googleapis.com/v1/${BANCO}`;

// Usuário logado no momento (uid e token de acesso)
let sessao = null;

// ---------- Funções de apoio ----------

async function chamarAuth(acao, corpo) {
  const r = await fetch(`${AUTH_URL}${acao}?key=${API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(corpo),
  });
  const dados = await r.json();
  if (!r.ok) {
    const erro = new Error(dados.error?.message || 'Erro no login');
    erro.code = dados.error?.message || '';
    throw erro;
  }
  return dados;
}

async function chamarBanco(caminho, metodo = 'GET', corpo) {
  const token = await obterToken();
  const r = await fetch(`${FS_URL}${caminho}`, {
    method: metodo,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: corpo ? JSON.stringify(corpo) : undefined,
  });
  const dados = await r.json();
  if (!r.ok) {
    const erro = new Error(dados.error?.message || 'Erro no banco de dados');
    erro.code = dados.error?.status || ''; erro.status = r.status; throw erro;
  }
  return dados;
}

// Campos recursivos para o tabuleiro multiplayer e os documentos existentes.
function campoFirestore(valor) {
  if(valor instanceof Date)return {timestampValue:valor.toISOString()};
  if(Array.isArray(valor))return {arrayValue:{values:valor.map(campoFirestore)}};
  if(typeof valor==='number')return {integerValue:String(Math.round(valor))};
  return {stringValue:String(valor)};
}
function paraFirestore(obj) {return {fields:Object.fromEntries(Object.entries(obj).map(([k,v])=>[k,campoFirestore(v)]))};}
function valorFirestore(v) {
  if(v.arrayValue)return (v.arrayValue.values||[]).map(valorFirestore);
  if(v.integerValue!==undefined)return Number(v.integerValue);
  if(v.doubleValue!==undefined)return v.doubleValue;
  return v.stringValue??v.timestampValue;
}
function deFirestore(doc) {return {id:doc.name.split('/').pop(),...Object.fromEntries(Object.entries(doc.fields||{}).map(([k,v])=>[k,valorFirestore(v)]))};}

let renovando=null;
function definirSessao(conta) {
  sessao={uid:conta.localId,token:conta.idToken,refreshToken:conta.refreshToken,expira:Date.now()+Number(conta.expiresIn||3600)*1000};
}
async function obterToken() {
  if(!sessao?.refreshToken||Date.now()<sessao.expira-60000)return sessao?.token;
  if(!renovando){
    const atual=sessao;
    renovando=(async()=>{
      const r=await fetch(`https://securetoken.googleapis.com/v1/token?key=${API_KEY}`,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:`grant_type=refresh_token&refresh_token=${encodeURIComponent(atual.refreshToken)}`});
      const dados=await r.json();
      if(!r.ok)throw new Error('Sua sessão expirou. Entre novamente.');
      if(sessao===atual)sessao={uid:atual.uid,token:dados.id_token,refreshToken:dados.refresh_token,expira:Date.now()+Number(dados.expires_in)*1000};
    })().finally(()=>{renovando=null;});
  }
  await renovando;return sessao?.token;
}

// ---------- Usuários ----------

export async function cadastrarUsuario(nome, email, senha) {
  const conta = await chamarAuth('signUp', { email, password: senha, returnSecureToken: true });
  definirSessao(conta);
  await chamarBanco(`/usuarios/${conta.localId}`, 'PATCH', paraFirestore({
    nome,
    email,
    pontos: 0,
    partidas: 0,
    criadoEm: new Date(),
  }));
}

export async function logarUsuario(email, senha) {
  const conta = await chamarAuth('signInWithPassword', { email, password: senha, returnSecureToken: true });
  definirSessao(conta);
  let dados = { nome: email, email };
  try {
    dados = deFirestore(await chamarBanco(`/usuarios/${conta.localId}`));
  } catch (e) {
    if(e.status!==404)throw e;
    // usuário sem documento: cria um
    await chamarBanco(`/usuarios/${conta.localId}`, 'PATCH', paraFirestore({
      nome: email, email, pontos: 0, partidas: 0, criadoEm: new Date(),
    }));
  }
  return { uid: conta.localId, nome: dados.nome, email: dados.email };
}

export async function recuperarSenha(email) {
  await chamarAuth('sendOobCode', { requestType: 'PASSWORD_RESET', email });
}

export async function sair() {
  sessao = null;
}

// ---------- Partidas e pontuação ----------

export async function salvarPartida(usuario, jogo, pontos) {
  if (!usuario?.uid || !Number.isInteger(pontos) || pontos < 0) throw new Error('Partida inválida');
  // Registro e total são gravados juntos: nenhuma pontuação fica sem histórico.
  const id = `${Date.now()}-${Math.random().toString(36).slice(2,12)}`;
  await chamarBanco(':commit', 'POST', {
    writes: [
      { update: { name: `${BANCO}/partidas/${id}`, ...paraFirestore({uid:usuario.uid,nome:usuario.nome,jogo,pontos,data:new Date()}) }, currentDocument: {exists:false} },
      { transform: { document: `${BANCO}/usuarios/${usuario.uid}`, fieldTransforms: [
        {fieldPath:'pontos',increment:{integerValue:String(pontos)}},
        {fieldPath:'partidas',increment:{integerValue:'1'}},
      ]}, currentDocument:{exists:true} },
    ],
  });
}

export async function buscarRanking(uid) {
  const usuarios=[];
  let pagina='';
  do {
    const resposta=await chamarBanco(`/usuarios?pageSize=300${pagina?`&pageToken=${encodeURIComponent(pagina)}`:''}`);
    usuarios.push(...(resposta.documents||[]).map(deFirestore).map(u=>({...u,pontos:u.pontos||0,partidas:u.partidas||0,nome:u.nome||''})));
    pagina=resposta.nextPageToken;
  } while(pagina);
  return motores.selecionarRanking(usuarios,uid);
}

// Cria 10 jogadores de exemplo para testar o ranking
export async function criarJogadoresExemplo() {
  const nomes = ['Ana', 'Bruno', 'Carla', 'Diego', 'Eduarda', 'Felipe', 'Gabriela', 'Henrique', 'Isabela', 'João'];
  for (let i = 0; i < nomes.length; i++) {
    await chamarBanco(`/usuarios/exemplo${i + 1}`, 'PATCH', paraFirestore({
      nome: `${nomes[i]} (exemplo)`,
      email: `exemplo${i + 1}@teste.com`,
      pontos: (i + 1) * 20,
      partidas: i + 1,
      criadoEm: new Date(),
    }));
  }
}

// Traduz os erros mais comuns do Firebase
export function mensagemErro(e) {
  const codigo = e.code || '';
  if (codigo.startsWith('WEAK_PASSWORD')) return 'A senha precisa ter pelo menos 6 caracteres.';
  const erros = {
    INVALID_EMAIL: 'E-mail inválido.',
    EMAIL_EXISTS: 'Esse e-mail já está cadastrado.',
    INVALID_LOGIN_CREDENTIALS: 'E-mail ou senha incorretos.',
    INVALID_PASSWORD: 'E-mail ou senha incorretos.',
    EMAIL_NOT_FOUND: 'Nenhuma conta com esse e-mail.',
    USER_DISABLED: 'Essa conta foi desativada.',
    TOO_MANY_ATTEMPTS_TRY_LATER: 'Muitas tentativas. Espere um pouco.',
    MISSING_PASSWORD: 'Digite a senha.',
  };
  return erros[codigo] || e.message || 'Algo deu errado. Tente de novo.';
}

// ---------- Perfil (ler, editar e excluir) ----------

export async function buscarPerfil(uid) {
  return deFirestore(await chamarBanco(`/usuarios/${uid}`));
}

// Lista as partidas do usuário, da mais nova para a mais antiga
export async function buscarPartidas(uid) {
  const resposta = await chamarBanco(':runQuery', 'POST', {
    structuredQuery: {
      from: [{ collectionId: 'partidas' }],
      where: {
        fieldFilter: { field: { fieldPath: 'uid' }, op: 'EQUAL', value: { stringValue: uid } },
      },
    },
  });
  return resposta
    .filter((r) => r.document)
    .map((r) => deFirestore(r.document))
    .sort((a, b) => (b.data || '').localeCompare(a.data || ''));
}

export async function atualizarNome(uid, nome) {
  await chamarBanco(`/usuarios/${uid}?updateMask.fieldPaths=nome`, 'PATCH', paraFirestore({ nome }));
}

// Apaga as partidas, o documento do usuário e a conta de login
export async function excluirConta(uid) {
  const partidas = await buscarPartidas(uid);
  for (const p of partidas) {
    if(!p.salaId)await chamarBanco(`/partidas/${p.id}`, 'DELETE');
  }
  await chamarBanco(`/usuarios/${uid}`, 'DELETE');
  await chamarAuth('delete', { idToken: sessao.token });
  sessao = null;
}
// ---------- Multiplayer por turnos ----------
// updateTime funciona como controle de versão: só uma entrada/jogada vence.
function camposSala(sala) {
  const {id,versao,...campos}=sala;return {...campos,criadoEm:new Date(campos.criadoEm),atualizadoEm:new Date(campos.atualizadoEm)};
}
function usuarioDaSessao(usuario) {
  if(!sessao||sessao.uid!==usuario.uid)throw new Error('Entre novamente antes de jogar.');
}
export async function buscarSala(codigo) {
  const id=codigo.trim().toUpperCase();
  if(!/^[A-Z0-9]{8}$/.test(id))throw new Error('Digite o código de 8 caracteres da sala.');
  const doc=await chamarBanco(`/multiplayer/${id}`);
  return {...deFirestore(doc),versao:doc.updateTime};
}
async function gravarSala(sala) {
  try {
    await chamarBanco(':commit','POST',{writes:[{update:{name:`${BANCO}/multiplayer/${sala.id}`,...paraFirestore(camposSala(sala))},currentDocument:{updateTime:sala.versao}}]});
  }catch(e){
    if(['FAILED_PRECONDITION','ABORTED'].includes(e.code))throw new Error('A partida mudou em outro dispositivo. Atualize e tente novamente.');
    throw e;
  }
  return buscarSala(sala.id);
}
export async function criarSala(usuario) {
  usuarioDaSessao(usuario);
  for(let tentativa=0;tentativa<3;tentativa++){
    const codigo=Array.from({length:8},()=> 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random()*'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'.length)]).join('');
    try {
      await chamarBanco(':commit','POST',{writes:[{update:{name:`${BANCO}/multiplayer/${codigo}`,...paraFirestore(multiplayer.novaSala(usuario))},currentDocument:{exists:false}}]});
      return buscarSala(codigo);
    }catch(e){if(e.code!=='ALREADY_EXISTS')throw e;}
  }
  throw new Error('Não foi possível gerar um código. Tente novamente.');
}
export async function entrarSala(codigo,usuario) {
  usuarioDaSessao(usuario);
  const sala=await buscarSala(codigo);
  const ocupada=multiplayer.ocuparSala(sala,usuario);
  return ocupada===sala?sala:gravarSala(ocupada);
}
export async function jogarMultiplayer(sala,usuario,casa) {
  usuarioDaSessao(usuario);
  return gravarSala(multiplayer.aplicarJogada(sala,usuario.uid,casa));
}
export async function listarSalas(uid) {
  if(sessao?.uid!==uid)throw new Error('Entre novamente antes de consultar partidas.');
  const consultar=async(campo)=>{
    const resultado=await chamarBanco(':runQuery','POST',{structuredQuery:{from:[{collectionId:'multiplayer'}],where:{fieldFilter:{field:{fieldPath:campo},op:'EQUAL',value:{stringValue:uid}}}}});
    return resultado.filter(r=>r.document).map(r=>({...deFirestore(r.document),versao:r.document.updateTime}));
  };
  const grupos=await Promise.all([consultar('xUid'),consultar('oUid')]);
  return [...new Map(grupos.flat().map(s=>[s.id,s])).values()].sort((a,b)=>String(b.atualizadoEm).localeCompare(String(a.atualizadoEm)));
}
export async function registrarResultadoMultiplayer(sala,usuario) {
  usuarioDaSessao(usuario);
  const pontos=multiplayer.pontosMultiplayer(sala,usuario.uid);
  const id=`multi_${sala.id}_${usuario.uid}`;
  try {await chamarBanco(`/partidas/${id}`);return false;}catch(e){if(e.status!==404)throw e;}
  try {
    await chamarBanco(':commit','POST',{writes:[
      {update:{name:`${BANCO}/partidas/${id}`,...paraFirestore({uid:usuario.uid,nome:usuario.nome,jogo:'Jogo da Velha Multiplayer',salaId:sala.id,pontos,data:new Date()})},currentDocument:{exists:false}},
      {transform:{document:`${BANCO}/usuarios/${usuario.uid}`,fieldTransforms:[{fieldPath:'pontos',increment:{integerValue:String(pontos)}},{fieldPath:'partidas',increment:{integerValue:'1'}}]},currentDocument:{exists:true}},
    ]});
    return true;
  }catch(e){
    if(e.code==='ALREADY_EXISTS')return false;
    throw e;
  }
}
