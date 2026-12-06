import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Ranking from '../componentes/Ranking';
import useRanking from '../componentes/useRanking';

export default function Rank({usuario}) {
  const ranking = useRanking(usuario.uid);

  return (
    <View style={estilos.tela}>
      <View style={estilos.conteudo}>
        <View style={estilos.cabecalho}>
          <Text style={estilos.titulo}>Ranking</Text>
          <Text style={estilos.subtitulo}>
            Classificação dos jogadores
          </Text>
        </View>

        <View style={estilos.card}>
          <Ranking {...ranking} usuario={usuario} />
        </View>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#EFF3F8',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 16,
  },

  conteudo: {
    flex: 1,
    width: '100%',
    maxWidth: 900,
  },

  cabecalho: {
    marginBottom: 24,
  },

  titulo: {
    fontSize: 30,
    fontWeight: '700',
    color: '#17263E',
  },

  subtitulo: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 6,
  },

  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DFE5ED',
    padding: 16,
    overflow: 'hidden',
  },
});