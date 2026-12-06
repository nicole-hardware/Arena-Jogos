const {linhaVencedora}=require('./motores');
function novaSala(usuario,agora=new Date()) {
  return {xUid:usuario.uid,xNome:usuario.nome,oUid:'',oNome:'',tabuleiro:Array(9).fill('.'),vez:usuario.uid,estado:'aguardando',vencedor:'',ultima:-1,criadoEm:agora,atualizadoEm:agora};
}
function validarSala(sala) {
  if(!sala || !Array.isArray(sala.tabuleiro)||sala.tabuleiro.length!==9||sala.tabuleiro.some(c=>!['.','X','O'].includes(c)))throw new Error('Partida inválida. Atualize a lista.');
}
function ocuparSala(sala,usuario,agora=new Date()) {
  validarSala(sala);
  if(sala.xUid===usuario.uid||sala.oUid===usuario.uid)return sala;
  if(sala.estado!=='aguardando'||sala.oUid)throw new Error('Esta sala já tem dois jogadores.');
  return {...sala,oUid:usuario.uid,oNome:usuario.nome,estado:'jogando',atualizadoEm:agora};
}
function aplicarJogada(sala,uid,casa,agora=new Date()) {
  validarSala(sala);
  if(![sala.xUid,sala.oUid].includes(uid))throw new Error('Você não participa desta partida.');
  if(sala.estado!=='jogando')throw new Error('Esta partida não está em andamento.');
  if(sala.vez!==uid)throw new Error('Aguarde a vez do adversário.');
  if(!Number.isInteger(casa)||casa<0||casa>8||sala.tabuleiro[casa]!=='.')throw new Error('Escolha uma casa vazia.');
  const t=[...sala.tabuleiro];t[casa]=uid===sala.xUid?'X':'O';
  const linha=linhaVencedora(t.map(c=>c==='.'?null:c));
  const fim=!!linha||!t.includes('.');
  return {...sala,tabuleiro:t,ultima:casa,estado:fim?'finalizada':'jogando',vencedor:linha?uid:'',vez:fim?'':uid===sala.xUid?sala.oUid:sala.xUid,atualizadoEm:agora};
}
function pontosMultiplayer(sala,uid) {
  if(sala.estado!=='finalizada'||![sala.xUid,sala.oUid].includes(uid))throw new Error('Não há resultado para registrar.');
  return sala.vencedor===uid?50:0;
}
module.exports={novaSala,ocuparSala,aplicarJogada,pontosMultiplayer};
