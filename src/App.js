import React, { useState } from 'react';
import { View, Text, TouchableOpacity, useWindowDimensions, StatusBar, Platform } from 'react-native';
import { salvarPartida, sair as sairFirebase } from './firebase';
import { s } from './estilos';
import Login from './telas/Login';
import Cadastro from './telas/Cadastro';
import Esqueci from './telas/Esqueci';
import Jogar from './telas/Jogar';
import Rank from './telas/Rank';
import Sobre from './telas/Sobre';
import Perfil from './telas/Perfil';
import Quiz from './jogos/Quiz';
import Velha from './jogos/Velha';
import PPT from './jogos/PPT';
import Multiplayer from './jogos/Multiplayer';
import Ranking from './componentes/Ranking';
import useRanking from './componentes/useRanking';

export default function App() {
  const [tela, setTela] = useState('login'); // login | cadastro | esqueci | app
  const [usuario, setUsuario] = useState(null);
  const [aba, setAba] = useState('jogar'); // rank | jogar | perfil | sobre
  const [jogo, setJogo] = useState(null); // quiz | velha | ppt

  const [erroSalvar, setErroSalvar] = useState('');
  const [salvando, setSalvando] = useState(0);
  const [revisao, setRevisao] = useState(0);

  // Grava a partida no Firestore e soma os pontos do usuário
  const salvarPontos = async (nomeJogo, pontos) => {
    setSalvando(n => n + 1);
    setErroSalvar('');
    try {
      await salvarPartida(usuario, nomeJogo, pontos);
      setRevisao(n => n + 1);
    } catch (e) {
      setErroSalvar('Não foi possível confirmar o registro desta partida. Confira sua conexão e o perfil antes de jogar novamente.');
    } finally { setSalvando(n => n - 1); }
  };

  const entrar = (u) => {
    setErroSalvar('');
    setUsuario(u);
    setAba('jogar');
    setJogo(null);
    setTela('app');
  };

  const sair = async () => {
    await sairFirebase();
    setUsuario(null);
    setTela('login');
  };

  // Telas de autenticação (sem rodapé)
  if (tela === 'login') return <Login irPara={setTela} entrar={entrar} />;
  if (tela === 'cadastro') return <Cadastro irPara={setTela} />;
  if (tela === 'esqueci') return <Esqueci irPara={setTela} />;

  // Conteúdo da área logada
  const voltar = () => setJogo(null);
  let conteudo;
  if (jogo === 'multi') conteudo = <Multiplayer usuario={usuario} voltar={voltar} aoPontuar={() => setRevisao(n => n + 1)} />;
  else if (jogo === 'quiz') conteudo = <Quiz salvar={salvarPontos} voltar={voltar} />;
  else if (jogo === 'velha') conteudo = <Velha salvar={salvarPontos} voltar={voltar} />;
  else if (jogo === 'ppt') conteudo = <PPT salvar={salvarPontos} voltar={voltar} />;
  else if (aba === 'rank') conteudo = <Rank usuario={usuario} />;
  else if (aba === 'perfil') conteudo = <Perfil usuario={usuario} atualizarUsuario={setUsuario} sair={sair} />;
  else if (aba === 'sobre') conteudo = <Sobre usuario={usuario} sair={sair} />;
  else conteudo = <Jogar usuario={usuario} escolher={setJogo} />;

  const abas = [
    { id: 'rank', nome: 'Rank' },
    { id: 'jogar', nome: 'Jogar' },
    { id: 'perfil', nome: 'Perfil' },
    { id: 'sobre', nome: 'Sobre' },
  ];

  return (
    <View style={[s.app,{paddingTop:Platform.OS==='android'?StatusBar.currentHeight||24:44,paddingBottom:Platform.OS==='ios'?20:0}]}>
      <StatusBar barStyle="dark-content"/>
      {!!erroSalvar && <Text accessibilityLiveRegion="polite" style={{padding:12,backgroundColor:'#FCE7EA',color:'#A23144'}}>{erroSalvar}</Text>}
      {salvando > 0 && <Text style={{padding:6,textAlign:'center'}}>Salvando resultado…</Text>}
      <AreaLogada usuario={usuario} revisao={revisao} jogo={jogo}>{conteudo}</AreaLogada>

      {/* Rodapé: Rank | Jogar | Perfil | Sobre */}
      <View style={s.rodape}>
        {abas.map((a) => (
          <TouchableOpacity
            key={a.id}
            style={[s.aba, aba === a.id && !jogo && s.abaAtiva]}
            onPress={() => { setJogo(null); setAba(a.id); }}
          >
            <Text style={s.abaTxt}>{a.nome}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

function AreaLogada({usuario,revisao,jogo,children}) {
  const ranking = useRanking(usuario.uid);
  const {width,height} = useWindowDimensions();
  const largo = width >= 820;
  React.useEffect(() => {if(revisao) ranking.atualizar();},[revisao,ranking.atualizar]);
  return <View style={{flex:1,flexDirection:largo?'row':'column'}}>
    <View style={{flex:1,minHeight:0}}>{children}</View>
    {!!jogo&&<View style={largo?{width:310,borderLeftWidth:1,borderColor:'#DCE4ED'}:{height:Math.min(260,Math.max(150,height*.31)),borderTopWidth:1,borderColor:'#DCE4ED'}}>
      <Ranking {...ranking} usuario={usuario} compacto={!largo}/>
    </View>}
  </View>;
}
