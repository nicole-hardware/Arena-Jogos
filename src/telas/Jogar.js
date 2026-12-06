import React from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';

const jogos = [
  {
    id: 'velha',
    nome: 'Jogo da Velha',
    tipo: 'Individual',
    pontos: '30 / 60 pontos',
    cor: '#5363AF',
    fundo: '#EBEDF8',
  },
  {
    id: 'quiz',
    nome: 'Quiz',
    tipo: 'Individual',
    pontos: '60 / 80 pontos',
    cor: '#8958B5',
    fundo: '#F1EAF8',
  },
  {
    id: 'ppt',
    nome: 'Pedra, Papel e Tesoura',
    tipo: 'Individual',
    pontos: '40 / 60 pontos',
    cor: '#087F78',
    fundo: '#E4F3F1',
  },
  {
    id: 'multi',
    nome: 'Jogo da Velha Online',
    tipo: 'Multiplayer',
    pontos: '50 pontos',
    cor: '#BC6B23',
    fundo: '#FFF0DF',
  },
];

function IconeJogo({jogo}) {
  if (jogo.id === 'velha' || jogo.id === 'multi') {
    const simbolos = [
      '×', '○', '',
      '', '×', '',
      '○', '', '×',
    ];

    return (
      <View style={estilos.tabuleiro}>
        {simbolos.map((simbolo, i) => (
          <View
            key={i}
            style={[
              estilos.celula,
              {borderColor: jogo.cor + '55'},
              i % 3 !== 2 && {borderRightWidth: 1.5},
              i < 6 && {borderBottomWidth: 1.5},
            ]}
          >
            <Text
              style={[
                estilos.simbolo,
                {color: jogo.cor},
              ]}
            >
              {simbolo}
            </Text>
          </View>
        ))}
      </View>
    );
  }

  if (jogo.id === 'quiz') {
    return (
      <View
        style={[
          estilos.iconeQuiz,
          {borderColor: jogo.cor},
        ]}
      >
        <Text
          style={[
            estilos.interrogacao,
            {color: jogo.cor},
          ]}
        >
          ?
        </Text>
      </View>
    );
  }

  return (
    <View style={estilos.iconePpt}>
      <Text style={estilos.mao}>✊</Text>
      <Text style={estilos.mao}>✋</Text>
      <Text style={estilos.mao}>✌️</Text>
    </View>
  );
}

export default function Jogar({usuario, escolher}) {
  const {width} = useWindowDimensions();

  const largura = Math.min(width - 40, 1200);
  const colunas = width >= 1100 ? 4 : width >= 600 ? 2 : 1;
  const espaco = 16;

  const larguraCard =
    (largura - espaco * (colunas - 1)) / colunas;

  return (
    <ScrollView
      style={estilos.tela}
      contentContainerStyle={estilos.scroll}
      showsVerticalScrollIndicator={false}
    >
      <View style={[estilos.conteudo, {width: largura}]}>
        <View style={estilos.cabecalho}>
          <Text style={estilos.titulo}>Jogos</Text>

          <Text style={estilos.subtitulo}>
            Escolha o que deseja jogar.
          </Text>
        </View>

        <View style={estilos.grade}>
          {jogos.map(jogo => (
            <TouchableOpacity
              key={jogo.id}
              accessibilityRole="button"
              activeOpacity={0.85}
              onPress={() => escolher(jogo.id)}
              style={[
                estilos.card,
                {width: larguraCard},
              ]}
            >
              <View
                style={[
                  estilos.ilustracao,
                  {backgroundColor: jogo.fundo},
                ]}
              >
                <IconeJogo jogo={jogo} />
              </View>

              <View style={estilos.informacoes}>
                <Text style={estilos.tipo}>
                  {jogo.tipo}
                </Text>

                <Text style={estilos.nome}>
                  {jogo.nome}
                </Text>

                <Text
                  style={[
                    estilos.pontos,
                    {color: jogo.cor},
                  ]}
                >
                  {jogo.pontos}
                </Text>
              </View>

              <View style={estilos.botao}>
                <Text style={estilos.botaoTexto}>
                  Jogar
                </Text>

                <Text style={estilos.seta}>›</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#EFF3F8',
  },

  scroll: {
    alignItems: 'center',
    paddingTop: 32,
    paddingBottom: 40,
  },

  conteudo: {
    maxWidth: 1200,
  },

  cabecalho: {
    marginBottom: 28,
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

  grade: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DFE5ED',
    padding: 14,
  },

  ilustracao: {
    height: 155,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  informacoes: {
    paddingVertical: 18,
    minHeight: 125,
    flex: 1,
  },

  tipo: {
    fontSize: 12,
    fontWeight: '500',
    color: '#64748B',
    marginBottom: 7,
  },

  nome: {
    fontSize: 18,
    fontWeight: '700',
    color: '#17263E',
    lineHeight: 24,
  },

  pontos: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 10,
  },

  botao: {
    backgroundColor: '#17263E',
    borderRadius: 9,
    paddingVertical: 13,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  botaoTexto: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },

  seta: {
    color: '#FFFFFF',
    fontSize: 22,
    lineHeight: 22,
  },

  tabuleiro: {
    width: 108,
    height: 108,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  celula: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },

  simbolo: {
    fontSize: 28,
    fontWeight: '600',
  },

  iconeQuiz: {
    width: 76,
    height: 100,
    borderWidth: 3,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  interrogacao: {
    fontSize: 64,
    fontWeight: '700',
  },

  iconePpt: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },

  mao: {
    fontSize: 32,
  },
});