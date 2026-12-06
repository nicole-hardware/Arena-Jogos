import React from 'react';
import {ScrollView, View, Text, StyleSheet} from 'react-native';
import {s} from '../estilos';
import Botao from '../componentes/Botao';

export default function Sobre({usuario, sair}) {
  return (
    <ScrollView
      contentContainerStyle={[s.tela, estilos.container]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={s.titulo}>Sobre</Text>

      <View style={estilos.cabecalho}>
        <Text style={estilos.cabecalhoTitulo}>Minijogos</Text>

        <Text style={estilos.cabecalhoTexto}>
          Jogos individuais e multiplayer, com ranking e histórico
          de partidas.
        </Text>

        <View style={estilos.tags}>
          <Text style={estilos.tag}>React Native</Text>
          <Text style={estilos.tag}>Expo</Text>
          <Text style={estilos.tag}>Firebase</Text>
        </View>
      </View>

      <Text style={estilos.secao}>Pontuação</Text>

      <View style={estilos.card}>
        <View style={estilos.linhaCabecalho}>
          <Text style={[estilos.colunaJogo, estilos.rotulo]}>
            Jogo
          </Text>
          <Text style={estilos.rotulo}>Normal</Text>
          <Text style={estilos.rotulo}>Difícil</Text>
        </View>

        <View style={estilos.linha}>
          <Text style={estilos.colunaJogo}>Jogo da Velha</Text>
          <Text style={estilos.pontos}>30</Text>
          <Text style={estilos.pontos}>60</Text>
        </View>

        <View style={estilos.linha}>
          <Text style={estilos.colunaJogo}>
            Pedra, Papel e Tesoura
          </Text>
          <Text style={estilos.pontos}>40</Text>
          <Text style={estilos.pontos}>60</Text>
        </View>

        <View style={estilos.linha}>
          <Text style={estilos.colunaJogo}>Quiz</Text>
          <Text style={estilos.pontos}>60</Text>
          <Text style={estilos.pontos}>80</Text>
        </View>

        <View style={estilos.linhaFinal}>
          <Text style={estilos.colunaJogo}>Multiplayer</Text>
          <Text style={estilos.pontosMultiplayer}>
            50 pontos
          </Text>
        </View>

        <Text style={estilos.observacao}>
          Apenas vitórias somam pontos ao ranking.
        </Text>
      </View>

      <Text style={estilos.secao}>Projeto acadêmico</Text>

      <View style={estilos.card}>
        <Text style={estilos.instituicao}>PUC Minas</Text>
        <Text style={estilos.secundario}>Poços de Caldas</Text>

        <View style={estilos.divisor} />

        <Text style={estilos.rotuloInterno}>Disciplina</Text>
        <Text style={estilos.informacao}>
          Engenharia de Aplicações Móveis
        </Text>

        <Text style={estilos.rotuloInterno}>Professor</Text>
        <Text style={estilos.informacao}>Will Machado</Text>
      </View>

      <Text style={estilos.secao}>Desenvolvedoras</Text>

      <View style={estilos.card}>
        {[
          {
            iniciais: 'ES',
            nome: 'Ellen Stefany da Silva',
          },
          {
            iniciais: 'AM',
            nome: 'Aline Maria de Miranda Pereira',
          },
          {
            iniciais: 'NC',
            nome: 'Nicole Cristina dos Santos',
          },
        ].map((pessoa, index) => (
          <View
            key={pessoa.iniciais}
            style={[
              estilos.integrante,
              index !== 2 && estilos.bordaInferior,
            ]}
          >
            <View style={estilos.avatar}>
              <Text style={estilos.iniciais}>
                {pessoa.iniciais}
              </Text>
            </View>

            <Text style={estilos.nome}>
              {pessoa.nome}
            </Text>
          </View>
        ))}
      </View>

      <Text style={estilos.secao}>Minha conta</Text>

      <View style={estilos.card}>
        <Text style={estilos.rotuloInterno}>
          E-mail
        </Text>

        <Text style={estilos.email}>
          {usuario?.email}
        </Text>

        <View style={estilos.botaoSair}>
          <Botao
            titulo="Sair da conta"
            onPress={sair}
            cor="#B5364C"
          />
        </View>
      </View>

      <Text style={estilos.rodape}>
        PUC Minas · 2026
      </Text>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  container: {
    paddingBottom: 32,
  },

  cabecalho: {
    backgroundColor: '#17263E',
    borderRadius: 16,
    padding: 22,
    marginTop: 8,
    marginBottom: 8,
  },

  cabecalhoTitulo: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: '700',
    marginBottom: 8,
  },

  cabecalhoTexto: {
    color: '#CBD5E1',
    fontSize: 14,
    lineHeight: 22,
  },

  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 18,
    gap: 8,
  },

  tag: {
    backgroundColor: '#2C405B',
    color: '#E2E8F0',
    fontSize: 11,
    fontWeight: '600',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 6,
  },

  secao: {
    fontSize: 17,
    fontWeight: '700',
    color: '#17263E',
    marginTop: 24,
    marginBottom: 12,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E0E7EF',
    padding: 18,
  },

  linhaCabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E7EF',
  },

  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#EDF1F5',
  },

  linhaFinal: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
  },

  colunaJogo: {
    flex: 1,
    fontSize: 13,
    fontWeight: '500',
    color: '#17263E',
    paddingRight: 10,
  },

  rotulo: {
    width: 62,
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
    textAlign: 'center',
  },

  pontos: {
    width: 62,
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '700',
    color: '#087F78',
  },

  pontosMultiplayer: {
    width: 124,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '700',
    color: '#087F78',
  },

  observacao: {
    fontSize: 12,
    color: '#64748B',
    lineHeight: 18,
    marginTop: 4,
  },

  instituicao: {
    fontSize: 22,
    fontWeight: '700',
    color: '#17263E',
  },

  secundario: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
  },

  divisor: {
    height: 1,
    backgroundColor: '#E0E7EF',
    marginVertical: 16,
  },

  rotuloInterno: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
    marginBottom: 5,
  },

  informacao: {
    fontSize: 14,
    fontWeight: '500',
    color: '#17263E',
    marginBottom: 16,
  },

  integrante: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },

  bordaInferior: {
    borderBottomWidth: 1,
    borderBottomColor: '#EDF1F5',
  },

  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#E4F3F1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  iniciais: {
    fontSize: 13,
    fontWeight: '700',
    color: '#087F78',
  },

  nome: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: '#17263E',
  },

  email: {
    fontSize: 14,
    color: '#17263E',
    fontWeight: '500',
  },

  botaoSair: {
    marginTop: 20,
  },

  rodape: {
    fontSize: 12,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 28,
    marginBottom: 8,
  },
});