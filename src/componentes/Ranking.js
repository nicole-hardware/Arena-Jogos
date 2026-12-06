import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const podio = {
  1: {
    fundo: '#FFF5DA',
    borda: '#E8CE88',
    cor: '#A87912',
    medalha: '🥇',
  },
  2: {
    fundo: '#EEF1F5',
    borda: '#CBD5E1',
    cor: '#64748B',
    medalha: '🥈',
  },
  3: {
    fundo: '#F9EDE3',
    borda: '#E5C3A9',
    cor: '#A36539',
    medalha: '🥉',
  },
};

export default function Ranking({
  lista = [],
  usuario,
  carregando,
  erro,
  atualizar,
  compacto = false,
}) {
  return (
    <View style={[r.painel, compacto && r.compacto]}>
      <View style={r.cabecalho}>
        <Text style={r.titulo}>Classificação</Text>

        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Atualizar ranking"
          disabled={carregando}
          onPress={atualizar}
          style={r.botaoAtualizar}
        >
          <Text style={r.link}>
            {carregando ? 'Atualizando...' : 'Atualizar'}
          </Text>
        </TouchableOpacity>
      </View>

      {!!erro && (
        <Text style={r.erro}>{erro}</Text>
      )}

      <View style={r.cabecalhoTabela}>
        <Text style={r.colunaPosicao}>Pos.</Text>
        <Text style={r.colunaJogador}>Jogador</Text>
        <Text style={r.colunaPontos}>Pontos</Text>
      </View>

      <ScrollView
        style={r.lista}
        nestedScrollEnabled
        showsVerticalScrollIndicator={false}
      >
        {lista.map(item => {
          const eu = item.id === usuario.uid;
          const destaque = podio[item.posicao];

          const fundo = destaque
            ? destaque.fundo
            : eu
              ? '#E4F3F1'
              : '#FFFFFF';

          const borda = destaque
            ? destaque.borda
            : eu
              ? '#83C5BE'
              : '#E0E7EF';

          const cor = destaque
            ? destaque.cor
            : eu
              ? '#087F78'
              : '#53657A';

          return (
            <View
              key={item.id}
              style={[
                r.linha,
                {
                  backgroundColor: fundo,
                  borderColor: borda,
                },
                compacto && r.linhaCompacta,
              ]}
            >
              <View style={r.posicao}>
                {destaque ? (
                  <Text style={r.medalha}>
                    {destaque.medalha}
                  </Text>
                ) : (
                  <Text style={[r.numero, {color: cor}]}>
                    {item.posicao}º
                  </Text>
                )}
              </View>

              <View style={r.jogador}>
                <Text
                  numberOfLines={1}
                  style={[
                    r.nome,
                    (eu || destaque) && r.nomeDestaque,
                  ]}
                >
                  {item.nome}
                </Text>

                {(destaque || eu) && (
                  <View style={r.identificacao}>
                    {destaque && (
                      <Text
                        style={[
                          r.lugar,
                          {color: destaque.cor},
                        ]}
                      >
                        {item.posicao}º lugar
                      </Text>
                    )}

                    {eu && (
                      <Text style={r.voce}>Você</Text>
                    )}
                  </View>
                )}
              </View>

              <Text style={[r.pontos, {color: cor}]}>
                {item.pontos}
              </Text>
            </View>
          );
        })}

        {!lista.length && (
          <View style={r.vazio}>
            <Text style={r.vazioTexto}>
              {carregando
                ? 'Carregando ranking...'
                : 'Nenhum jogador disponível.'}
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const r = StyleSheet.create({
  painel: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 8,
  },

  compacto: {
    padding: 4,
  },

  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    gap: 10,
  },

  titulo: {
    fontSize: 18,
    fontWeight: '700',
    color: '#17263E',
  },

  botaoAtualizar: {
    backgroundColor: '#E4F3F1',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },

  link: {
    fontSize: 12,
    fontWeight: '600',
    color: '#087F78',
  },

  cabecalhoTabela: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingBottom: 12,
  },

  colunaPosicao: {
    width: 54,
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },

  colunaJogador: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },

  colunaPontos: {
    width: 76,
    textAlign: 'right',
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },

  lista: {
    flex: 1,
  },

  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 10,
    minHeight: 68,
  },

  linhaCompacta: {
    paddingVertical: 9,
    paddingHorizontal: 10,
    minHeight: 52,
    marginBottom: 7,
  },

  posicao: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  medalha: {
    fontSize: 26,
  },

  numero: {
    fontSize: 15,
    fontWeight: '700',
  },

  jogador: {
    flex: 1,
    paddingRight: 10,
  },

  nome: {
    fontSize: 14,
    fontWeight: '500',
    color: '#17263E',
  },

  nomeDestaque: {
    fontWeight: '700',
  },

  identificacao: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 5,
  },

  lugar: {
    fontSize: 11,
    fontWeight: '600',
  },

  voce: {
    fontSize: 10,
    fontWeight: '700',
    color: '#087F78',
    backgroundColor: '#D5EDE8',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 5,
  },

  pontos: {
    width: 76,
    textAlign: 'right',
    fontSize: 18,
    fontWeight: '700',
  },

  vazio: {
    paddingVertical: 32,
    alignItems: 'center',
  },

  vazioTexto: {
    fontSize: 13,
    color: '#64748B',
  },

  erro: {
    backgroundColor: '#FCE7EA',
    color: '#B5364C',
    fontSize: 12,
    padding: 12,
    borderRadius: 8,
    marginBottom: 14,
  },
});