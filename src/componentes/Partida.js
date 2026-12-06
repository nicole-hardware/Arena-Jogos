import React from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
export const c = { azul:'#15243C', verde:'#087F78', fundo:'#F1F5F9', cinza:'#53657A' };
export const g = StyleSheet.create({
  conteudo:{padding:20,paddingBottom:28,flexGrow:1}, etiqueta:{fontSize:11,letterSpacing:2,fontWeight:'800',color:c.verde,marginBottom:8},
  titulo:{fontSize:28,fontWeight:'800',color:c.azul,marginBottom:8}, texto:{fontSize:14,lineHeight:21,color:c.cinza,marginBottom:12},
  card:{backgroundColor:'#fff',borderRadius:18,padding:18,marginVertical:10,borderWidth:1,borderColor:'#DFE7EF'},
  placar:{fontSize:32,fontWeight:'800',color:c.azul,textAlign:'center'}, resultado:{fontSize:19,fontWeight:'800',color:c.verde,textAlign:'center',marginVertical:8},
  linha:{flexDirection:'row',gap:8,marginVertical:8}, opcao:{flex:1,padding:12,borderRadius:12,borderWidth:1,borderColor:'#CAD5E2',alignItems:'center',justifyContent:'center',backgroundColor:'#fff'},
  ativo:{borderColor:c.verde,backgroundColor:'#E0F4EE'}, escolha:{fontWeight:'700',color:c.azul,textAlign:'center'},
});
export function Dificuldade({valor, alterar, bloqueado=false}) {
  return <View style={g.linha}>{[['normal','Normal'],['dificil','Difícil']].map(([id,nome]) => <TouchableOpacity accessibilityRole="button" accessibilityState={{selected:valor===id,disabled:bloqueado}} disabled={bloqueado} key={id} style={[g.opcao,valor===id&&g.ativo,bloqueado&&{opacity:.6}]} onPress={()=>alterar(id)}><Text style={g.escolha}>{nome}</Text></TouchableOpacity>)}</View>;
}
export default function Partida({titulo,descricao,voltar,children,categoria="DESAFIO SINGLE-PLAYER"}) {
  return <ScrollView style={{flex:1}} contentContainerStyle={g.conteudo}>
    <TouchableOpacity accessibilityRole="button" onPress={voltar}><Text style={[g.texto,{color:c.verde,fontWeight:'700'}]}>‹ Arena de jogos</Text></TouchableOpacity>
    <Text style={g.etiqueta}>{categoria}</Text><Text style={g.titulo}>{titulo}</Text><Text style={g.texto}>{descricao}</Text>{children}
  </ScrollView>;
}
