import React, {useEffect, useState} from 'react';
import {
  ScrollView,
  View,
  Text,
  TextInput,
  Alert,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import {s} from '../estilos';
import Botao from '../componentes/Botao';

import {
  buscarPerfil,
  buscarPartidas,
  atualizarNome,
  excluirConta,
} from '../firebase';

export default function Perfil({usuario, atualizarUsuario, sair}) {
  const [perfil, setPerfil] = useState(null);
  const [partidas, setPartidas] = useState([]);
  const [nome, setNome] = useState(usuario.nome || '');
  const [editando, setEditando] = useState(false);
  const [confirmar, setConfirmar] = useState(false);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [excluindo, setExcluindo] = useState(false);
  const [aviso, setAviso] = useState('');
  const [erro, setErro] = useState(false);

  const carregar = async () => {
    setCarregando(true);
    setAviso('');

    try {
      setPerfil(await buscarPerfil(usuario.uid));
      setPartidas(await buscarPartidas(usuario.uid));
    } catch (e) {
      setErro(true);
      setAviso('Não foi possível carregar o perfil.');
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    carregar();
  }, []);

  const salvarNome = async () => {
    if (salvando) return;

    if (!nome.trim()) {
      setErro(true);
      return setAviso('Informe seu nome.');
    }

    setSalvando(true);

    try {
      await atualizarNome(usuario.uid, nome.trim());

      atualizarUsuario({
        ...usuario,
        nome: nome.trim(),
      });

      setPerfil(atual => ({
        ...atual,
        nome: nome.trim(),
      }));

      setEditando(false);
      setErro(false);
      setAviso('Nome atualizado.');
    } catch (e) {
      setErro(true);
      setAviso('Erro ao salvar o nome.');
    } finally {
      setSalvando(false);
    }
  };

  const excluir = async () => {
    if (excluindo) return;

    setExcluindo(true);

    try {
      await excluirConta(usuario.uid);
      Alert.alert('Conta excluída', 'Sua conta foi excluída.');
      sair();
    } catch (e) {
      setErro(true);
      setAviso('Não foi possível excluir a conta.');
      setExcluindo(false);
    }
  };

  const nomeUsuario = perfil?.nome || usuario.nome || 'Jogador';

  const iniciais = nomeUsuario
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(p => p.charAt(0))
    .join('')
    .toUpperCase();

  const formatarData = data => {
    if (!data) return '';

    const d = typeof data.toDate === 'function'
      ? data.toDate()
      : new Date(data);

    if (isNaN(d.getTime())) return '';

    return d.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (carregando) {
    return (
      <View style={s.centro}>
        <ActivityIndicator
          size="large"
          color="#087F78"
        />
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={[s.tela, estilos.container]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={s.titulo}>Meu perfil</Text>

      {!!aviso && (
        <View
          style={[
            estilos.aviso,
            erro && estilos.avisoErro,
          ]}
        >
          <Text
            style={[
              estilos.avisoTexto,
              erro && estilos.avisoTextoErro,
            ]}
          >
            {aviso}
          </Text>
        </View>
      )}

      <View style={estilos.cabecalho}>
        <View style={estilos.avatar}>
          <Text style={estilos.iniciais}>
            {iniciais}
          </Text>
        </View>

        <Text style={estilos.nome}>
          {nomeUsuario}
        </Text>

        <Text style={estilos.email}>
          {perfil?.email || usuario.email}
        </Text>

        {!editando && (
          <TouchableOpacity
            style={estilos.editar}
            onPress={() => {
              setNome(nomeUsuario);
              setAviso('');
              setEditando(true);
            }}
          >
            <Text style={estilos.editarTexto}>
              Editar perfil
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {editando && (
        <View style={estilos.card}>
          <Text style={estilos.rotulo}>Nome</Text>

          <TextInput
            style={estilos.input}
            value={nome}
            onChangeText={setNome}
            placeholder="Seu nome"
            placeholderTextColor="#94A3B8"
            editable={!salvando}
          />

          {salvando ? (
            <ActivityIndicator color="#087F78" />
          ) : (
            <>
              <Botao
                titulo="Salvar"
                onPress={salvarNome}
                cor="#087F78"
              />

              <TouchableOpacity
                style={estilos.cancelar}
                onPress={() => {
                  setNome(nomeUsuario);
                  setEditando(false);
                  setAviso('');
                }}
              >
                <Text style={estilos.cancelarTexto}>
                  Cancelar
                </Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      )}

      <View style={estilos.indicadores}>
        <View style={estilos.indicador}>
          <Text style={estilos.indicadorValor}>
            {perfil?.pontos || 0}
          </Text>

          <Text style={estilos.indicadorRotulo}>
            Pontos
          </Text>
        </View>

        <View style={estilos.indicador}>
          <Text style={estilos.indicadorValor}>
            {perfil?.partidas || 0}
          </Text>

          <Text style={estilos.indicadorRotulo}>
            Partidas
          </Text>
        </View>
      </View>

      <View style={estilos.secaoLinha}>
        <Text style={estilos.secao}>
          Histórico de partidas
        </Text>

        <TouchableOpacity onPress={carregar}>
          <Text style={estilos.atualizar}>
            Atualizar
          </Text>
        </TouchableOpacity>
      </View>

      <View style={estilos.card}>
        {partidas.length === 0 ? (
          <Text style={estilos.vazio}>
            Nenhuma partida registrada.
          </Text>
        ) : (
          partidas.slice(0, 10).map((p, index, lista) => (
            <View
              key={p.id}
              style={[
                estilos.partida,
                index !== lista.length - 1 &&
                  estilos.bordaInferior,
              ]}
            >
              <View style={estilos.partidaInfo}>
                <Text style={estilos.jogo}>
                  {p.jogo}
                </Text>

                <Text style={estilos.data}>
                  {formatarData(p.data)}
                </Text>
              </View>

              <View
                style={[
                  estilos.pontuacao,
                  !p.pontos && estilos.pontuacaoNeutra,
                ]}
              >
                <Text
                  style={[
                    estilos.pontuacaoTexto,
                    !p.pontos &&
                      estilos.pontuacaoTextoNeutra,
                  ]}
                >
                  {p.pontos > 0 ? '+' : ''}
                  {p.pontos || 0} pts
                </Text>
              </View>
            </View>
          ))
        )}
      </View>

      <Text style={estilos.secao}>
        Gerenciar conta
      </Text>

      <View style={estilos.card}>
        {confirmar ? (
          <>
            <Text style={estilos.excluirTitulo}>
              Excluir conta?
            </Text>

            <Text style={estilos.excluirDescricao}>
              Esta ação é permanente e não pode ser desfeita.
            </Text>

            {excluindo ? (
              <ActivityIndicator color="#B5364C" />
            ) : (
              <>
                <Botao
                  titulo="Confirmar exclusão"
                  onPress={excluir}
                  cor="#B5364C"
                />

                <TouchableOpacity
                  style={estilos.cancelar}
                  onPress={() => setConfirmar(false)}
                >
                  <Text style={estilos.cancelarTexto}>
                    Cancelar
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </>
        ) : (
          <TouchableOpacity
            style={estilos.excluirBotao}
            onPress={() => setConfirmar(true)}
          >
            <Text style={estilos.excluirTexto}>
              Excluir conta
            </Text>

            <Text style={estilos.excluirTexto}>
              ›
            </Text>
          </TouchableOpacity>
        )}
      </View>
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
    padding: 26,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 16,
  },

  avatar: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: '#2C405B',
    borderWidth: 2,
    borderColor: '#5DACA6',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },

  iniciais: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  nome: {
    fontSize: 23,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
  },

  email: {
    fontSize: 13,
    color: '#CBD5E1',
    marginTop: 6,
    textAlign: 'center',
  },

  editar: {
    borderWidth: 1,
    borderColor: '#64748B',
    borderRadius: 8,
    paddingVertical: 9,
    paddingHorizontal: 22,
    marginTop: 18,
  },

  editarTexto: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },

  indicadores: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 4,
  },

  indicador: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E7EF',
    borderRadius: 14,
    paddingVertical: 24,
    alignItems: 'center',
  },

  indicadorValor: {
    fontSize: 32,
    fontWeight: '700',
    color: '#087F78',
  },

  indicadorRotulo: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 5,
    fontWeight: '500',
  },

  secao: {
    fontSize: 17,
    fontWeight: '700',
    color: '#17263E',
    marginTop: 24,
    marginBottom: 12,
  },

  secaoLinha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },

  atualizar: {
    color: '#087F78',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 12,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E0E7EF',
    padding: 18,
    marginBottom: 4,
  },

  rotulo: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
    marginBottom: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    backgroundColor: '#F8FAFC',
    padding: 14,
    fontSize: 15,
    color: '#17263E',
    marginBottom: 16,
  },

  partida: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
  },

  partidaInfo: {
    flex: 1,
    paddingRight: 12,
  },

  bordaInferior: {
    borderBottomWidth: 1,
    borderBottomColor: '#EDF1F5',
  },

  jogo: {
    fontSize: 14,
    fontWeight: '600',
    color: '#17263E',
  },

  data: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 5,
  },

  pontuacao: {
    backgroundColor: '#E4F3F1',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    minWidth: 68,
    alignItems: 'center',
  },

  pontuacaoTexto: {
    fontSize: 13,
    fontWeight: '700',
    color: '#087F78',
  },

  pontuacaoNeutra: {
    backgroundColor: '#F1F5F9',
  },

  pontuacaoTextoNeutra: {
    color: '#64748B',
  },

  vazio: {
    color: '#64748B',
    fontSize: 14,
    textAlign: 'center',
    paddingVertical: 20,
  },

  excluirBotao: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },

  excluirTexto: {
    color: '#B5364C',
    fontSize: 14,
    fontWeight: '600',
  },

  excluirTitulo: {
    color: '#B5364C',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },

  excluirDescricao: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 20,
    marginBottom: 18,
  },

  cancelar: {
    alignItems: 'center',
    paddingVertical: 14,
  },

  cancelarTexto: {
    color: '#64748B',
    fontSize: 14,
    fontWeight: '600',
  },

  aviso: {
    backgroundColor: '#E4F3F1',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },

  avisoTexto: {
    color: '#087F78',
    fontSize: 13,
  },

  avisoErro: {
    backgroundColor: '#FCE7EA',
  },

  avisoTextoErro: {
    color: '#B5364C',
  },
});