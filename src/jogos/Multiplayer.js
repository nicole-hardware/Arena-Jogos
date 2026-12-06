import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  StyleSheet,
  ActivityIndicator,
  Share,
} from 'react-native';

import Partida from '../componentes/Partida';
import Botao from '../componentes/Botao';

import {
  criarSala,
  entrarSala,
  buscarSala,
  listarSalas,
  jogarMultiplayer,
  registrarResultadoMultiplayer,
} from '../firebase';

const LINHAS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function resultadoDaSala(sala, uid) {
  if (!sala) return null;

  const t = sala.tabuleiro || [];

  const linha = LINHAS.find(
    ([a, b, c]) =>
      ['X', 'O'].includes(t[a]) &&
      t[a] === t[b] &&
      t[a] === t[c],
  );

  const cheio =
    t.length === 9 &&
    t.every(c => c === 'X' || c === 'O');

  if (sala.estado !== 'finalizada' && !linha && !cheio) {
    return null;
  }

  const vencedor = linha
    ? t[linha[0]] === 'X'
      ? sala.xUid
      : sala.oUid
    : sala.vencedor;

  const venceu = vencedor === uid;

  return {
    linha: linha || [],
    titulo: !vencedor
      ? 'Empate'
      : venceu
        ? 'Vitória!'
        : 'Derrota',

    pontos: venceu ? 50 : 0,

    cor: !vencedor
      ? '#A87912'
      : venceu
        ? '#087F78'
        : '#B5364C',

    fundo: !vencedor
      ? '#FFF5DA'
      : venceu
        ? '#E4F3F1'
        : '#FCE7EA',

    simbolo: !vencedor
      ? '='
      : venceu
        ? '✓'
        : '×',
  };
}

function comPrazo(promessa) {
  let timer;

  return Promise.race([
    promessa,
    new Promise((_, rejeitar) => {
      timer = setTimeout(() => {
        rejeitar(new Error('Tempo de conexão excedido.'));
      }, 12000);
    }),
  ]).finally(() => clearTimeout(timer));
}

function mensagem(e) {
  if (e.status === 403) {
    return 'Acesso não autorizado.';
  }

  if (e.status === 404) {
    return 'Partida não encontrada.';
  }

  return e.message || 'Não foi possível conectar.';
}

export default function Multiplayer({
  usuario,
  voltar,
  aoPontuar,
}) {
  const [sala, setSala] = useState(null);
  const [salas, setSalas] = useState([]);
  const [codigo, setCodigo] = useState('');
  const [ocupado, setOcupado] = useState(false);
  const [erro, setErro] = useState('');
  const [registros, setRegistros] = useState({});
  const [fechados, setFechados] = useState({});

  const trava = useRef(false);
  const vivo = useRef(true);
  const revisao = useRef(0);

  const confirmados = useRef(new Set());
  const registrando = useRef(new Set());
  const falhas = useRef(new Set());

  const notificar = useRef(aoPontuar);
  notificar.current = aoPontuar;

  const salaId = sala?.id;
  const resultado = resultadoDaSala(sala, usuario.uid);

  const minhaVez =
    !resultado &&
    sala?.estado === 'jogando' &&
    sala.vez === usuario.uid;

  const modalAberto =
    !!resultado && !fechados[salaId];

  const registro = registros[salaId];

  useEffect(() => {
    vivo.current = true;

    return () => {
      vivo.current = false;
      revisao.current++;
    };
  }, []);

  const mudarRegistro = (id, valor) => {
    if (!vivo.current) return;

    setRegistros(anteriores => ({
      ...anteriores,
      [id]: valor,
    }));
  };

  const registrar = async (s, tentarNovamente = false) => {
    if (
      s.estado !== 'finalizada' ||
      confirmados.current.has(s.id) ||
      registrando.current.has(s.id)
    ) {
      return;
    }

    if (!tentarNovamente && falhas.current.has(s.id)) {
      return;
    }

    falhas.current.delete(s.id);
    registrando.current.add(s.id);

    mudarRegistro(s.id, {
      estado: 'pendente',
    });

    try {
      const novo = await comPrazo(
        registrarResultadoMultiplayer(s, usuario),
      );

      confirmados.current.add(s.id);

      mudarRegistro(s.id, {
        estado: 'confirmado',
      });

      if (vivo.current && novo) {
        notificar.current?.();
      }
    } catch (e) {
      falhas.current.add(s.id);

      mudarRegistro(s.id, {
        estado: 'erro',
        texto: mensagem(e),
      });
    } finally {
      registrando.current.delete(s.id);
    }
  };

  const receberSala = atual => {
    if (!vivo.current) return;

    setSala(atual);
    void registrar(atual);
  };

  const executar = async (tarefa, receber) => {
    if (trava.current) return;

    const ticket = ++revisao.current;

    trava.current = true;

    setOcupado(true);
    setErro('');

    try {
      const dados = await comPrazo(tarefa());

      if (
        vivo.current &&
        ticket === revisao.current
      ) {
        receber?.(dados);
      }
    } catch (e) {
      if (
        vivo.current &&
        ticket === revisao.current
      ) {
        setErro(mensagem(e));
      }
    } finally {
      if (ticket === revisao.current) {
        trava.current = false;

        if (vivo.current) {
          setOcupado(false);
        }
      }
    }
  };

  useEffect(() => {
    let cancelado = false;
    let consultando = false;

    const atualizar = async () => {
      if (consultando || trava.current) return;

      consultando = true;

      const ticket = revisao.current;

      try {
        const dados = await comPrazo(
          salaId
            ? buscarSala(salaId)
            : listarSalas(usuario.uid),
        );

        if (
          cancelado ||
          !vivo.current ||
          ticket !== revisao.current
        ) {
          return;
        }

        setErro('');

        if (salaId) {
          receberSala(dados);
        } else {
          setSalas(dados);

          dados.forEach(s => {
            void registrar(s);
          });
        }
      } catch (e) {
        if (
          !cancelado &&
          vivo.current &&
          ticket === revisao.current
        ) {
          setErro(mensagem(e));
        }
      } finally {
        consultando = false;
      }
    };

    void atualizar();

    const timer = setInterval(atualizar, 3000);

    return () => {
      cancelado = true;
      clearInterval(timer);
    };
  }, [salaId, usuario.uid]);

  const abrir = cod =>
    executar(
      () => entrarSala(cod, usuario),
      receberSala,
    );

  const novaPartida = () =>
    executar(
      () => criarSala(usuario),
      receberSala,
    );

  const atualizarAgora = () =>
    executar(
      () =>
        salaId
          ? buscarSala(salaId)
          : listarSalas(usuario.uid),

      dados => {
        if (salaId) {
          receberSala(dados);
          void registrar(dados, true);
        } else {
          setSalas(dados);

          dados.forEach(s => {
            void registrar(s, true);
          });
        }
      },
    );

  const sairSala = () => {
    revisao.current++;
    trava.current = false;

    setOcupado(false);
    setSala(null);
    setErro('');
  };

  const voltarArena = () => {
    revisao.current++;
    voltar();
  };

  const fecharResultado = () => {
    setFechados(anteriores => ({
      ...anteriores,
      [salaId]: true,
    }));
  };

  const compartilharCodigo = async () => {
    try {
      await Share.share({
        message: `Jogo da Velha Online\nCódigo: ${sala.id}`,
      });
    } catch (e) {
      setErro('Não foi possível compartilhar. Selecione o código para copiar.');
    }
  };

  const ativas = salas.filter(
    s => !resultadoDaSala(s, usuario.uid),
  );

  const encerradas = salas.filter(
    s => !!resultadoDaSala(s, usuario.uid),
  );

  const renderizarSala = s => {
    const rival =
      s.xUid === usuario.uid
        ? s.oNome
        : s.xNome;

    const fim = resultadoDaSala(s, usuario.uid);

    const minhaJogada =
      !fim &&
      s.estado === 'jogando' &&
      s.vez === usuario.uid;

    const status = fim
      ? fim.titulo
      : s.estado === 'aguardando'
        ? 'Aguardando jogador'
        : minhaJogada
          ? 'Sua vez'
          : 'Vez do adversário';

    const cor = fim
      ? fim.cor
      : minhaJogada
        ? '#087F78'
        : '#64748B';

    const fundo = fim
      ? fim.fundo
      : minhaJogada
        ? '#E4F3F1'
        : '#F1F5F9';

    return (
      <TouchableOpacity
        key={s.id}
        accessibilityRole="button"
        activeOpacity={0.8}
        disabled={ocupado}
        onPress={() => abrir(s.id)}
        style={estilos.salaItem}
      >
        <View style={estilos.salaIcone}>
          <Text style={estilos.salaSimbolo}>
            × ○
          </Text>
        </View>

        <View style={estilos.salaInfo}>
          <Text
            style={estilos.salaNome}
            numberOfLines={1}
          >
            {rival || 'Sem adversário'}
          </Text>

          <Text style={estilos.salaCodigo}>
            {s.id}
          </Text>

          <View
            style={[
              estilos.status,
              {backgroundColor: fundo},
            ]}
          >
            <Text
              style={[
                estilos.statusTexto,
                {color: cor},
              ]}
            >
              {status}
            </Text>
          </View>
        </View>

        <Text style={estilos.seta}>›</Text>
      </TouchableOpacity>
    );
  };

  const resumoResultado = () => (
    <View style={estilos.resumo}>
      <View
        style={[
          estilos.resultadoIcone,
          {backgroundColor: resultado.fundo},
        ]}
      >
        <Text
          style={[
            estilos.resultadoSimbolo,
            {color: resultado.cor},
          ]}
        >
          {resultado.simbolo}
        </Text>
      </View>

      <Text
        accessibilityLiveRegion="polite"
        style={[
          estilos.resultadoTitulo,
          {color: resultado.cor},
        ]}
      >
        {resultado.titulo}
      </Text>

      <Text style={estilos.resultadoPontos}>
        {resultado.pontos > 0 ? '+' : ''}
        {resultado.pontos} pontos
      </Text>

      <Text style={estilos.registro}>
        {registro?.estado === 'confirmado'
          ? 'Resultado registrado'
          : registro?.estado === 'erro'
            ? 'Falha ao registrar resultado'
            : sala?.estado !== 'finalizada'
              ? 'Aguardando confirmação'
              : 'Registrando resultado...'}
      </Text>

      {registro?.estado === 'erro' && (
        <TouchableOpacity
          style={estilos.botaoSecundario}
          onPress={() => void registrar(sala, true)}
        >
          <Text style={estilos.botaoSecundarioTexto}>
            Tentar novamente
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <Partida
      categoria=""
      titulo="Jogo da Velha Online"
      descricao=""
      voltar={voltarArena}
    >
      <View style={estilos.conteudo}>
        {!!erro && (
          <View style={estilos.erro}>
            <Text
              accessibilityLiveRegion="polite"
              style={estilos.erroTexto}
            >
              {erro}
            </Text>
          </View>
        )}

        {!sala ? (
          <>
            <View style={estilos.acoes}>
              <View style={estilos.novaSala}>
                <View style={estilos.novaSalaIcone}>
                  <Text style={estilos.novaSalaSimbolo}>
                    +
                  </Text>
                </View>

                <Text style={estilos.novaSalaTitulo}>
                  Nova partida
                </Text>

                <Text style={estilos.novaSalaDescricao}>
                  50 pontos por vitória
                </Text>

                <Botao
                  titulo="Criar partida"
                  disabled={ocupado}
                  onPress={novaPartida}
                  cor="#087F78"
                />
              </View>

              <View style={estilos.entrarSala}>
                <Text style={estilos.cardTitulo}>
                  Entrar em uma partida
                </Text>

                <TextInput
                  accessibilityLabel="Código da partida"
                  placeholder="Código da partida"
                  placeholderTextColor="#94A3B8"
                  value={codigo}
                  autoCapitalize="characters"
                  autoCorrect={false}
                  maxLength={8}
                  editable={!ocupado}
                  onChangeText={t =>
                    setCodigo(
                      t
                        .toUpperCase()
                        .replace(/[^A-Z0-9]/g, ''),
                    )
                  }
                  style={estilos.input}
                />

                <Botao
                  titulo="Entrar"
                  disabled={
                    ocupado || codigo.length !== 8
                  }
                  onPress={() => abrir(codigo)}
                  cor="#17263E"
                />
              </View>
            </View>

            <View style={estilos.secaoCabecalho}>
              <Text style={estilos.secao}>
                Minhas partidas
              </Text>

              <TouchableOpacity
                accessibilityRole="button"
                onPress={atualizarAgora}
                disabled={ocupado}
                style={estilos.atualizar}
              >
                <Text style={estilos.atualizarTexto}>
                  {ocupado ? 'Aguarde...' : 'Atualizar'}
                </Text>
              </TouchableOpacity>
            </View>

            {ocupado && (
              <ActivityIndicator
                color="#087F78"
                style={{marginVertical: 12}}
              />
            )}

            {!salas.length && (
              <View style={estilos.vazio}>
                <Text style={estilos.vazioIcone}>
                  × ○
                </Text>

                <Text style={estilos.vazioTexto}>
                  Nenhuma partida registrada
                </Text>
              </View>
            )}

            {ativas.length > 0 && (
              <>
                <Text style={estilos.subsecao}>
                  Em andamento ({ativas.length})
                </Text>

                {ativas.map(renderizarSala)}
              </>
            )}

            {encerradas.length > 0 && (
              <>
                <Text style={estilos.subsecao}>
                  Encerradas ({encerradas.length})
                </Text>

                {encerradas.map(renderizarSala)}
              </>
            )}
          </>
        ) : (
          <>
            <View style={estilos.codigoCard}>
              <View style={estilos.codigoInfo}>
                <Text style={estilos.codigoRotulo}>
                  Código da partida
                </Text>

                <Text
                  selectable
                  style={estilos.codigoValor}
                >
                  {sala.id}
                </Text>
              </View>

              {!resultado && (
                <TouchableOpacity
                  accessibilityRole="button"
                  style={estilos.compartilhar}
                  onPress={compartilharCodigo}
                >
                  <Text style={estilos.compartilharTexto}>
                    Compartilhar
                  </Text>
                </TouchableOpacity>
              )}
            </View>

            <View style={estilos.jogadores}>
              <View
                style={[
                  estilos.jogador,
                  !resultado &&
                    sala.vez === sala.xUid &&
                    estilos.jogadorAtivoX,
                ]}
              >
                <View
                  style={[
                    estilos.jogadorAvatar,
                    {backgroundColor: '#E4F3F1'},
                  ]}
                >
                  <Text
                    style={[
                      estilos.jogadorSimbolo,
                      {color: '#087F78'},
                    ]}
                  >
                    X
                  </Text>
                </View>

                <Text
                  numberOfLines={2}
                  style={estilos.jogadorNome}
                >
                  {sala.xNome}
                </Text>

                <Text style={estilos.jogadorLegenda}>
                  {sala.xUid === usuario.uid
                    ? 'Você'
                    : 'Adversário'}
                </Text>
              </View>

              <Text style={estilos.versus}>VS</Text>

              <View
                style={[
                  estilos.jogador,
                  !resultado &&
                    sala.oUid &&
                    sala.vez === sala.oUid &&
                    estilos.jogadorAtivoO,
                ]}
              >
                <View
                  style={[
                    estilos.jogadorAvatar,
                    {backgroundColor: '#F1EAF8'},
                  ]}
                >
                  <Text
                    style={[
                      estilos.jogadorSimbolo,
                      {color: '#7957BB'},
                    ]}
                  >
                    O
                  </Text>
                </View>

                <Text
                  numberOfLines={2}
                  style={estilos.jogadorNome}
                >
                  {sala.oNome || 'Aguardando'}
                </Text>

                <Text style={estilos.jogadorLegenda}>
                  {sala.oUid === usuario.uid
                    ? 'Você'
                    : sala.oUid
                      ? 'Adversário'
                      : 'Sem jogador'}
                </Text>
              </View>
            </View>

            <View style={estilos.tabuleiroCard}>
              <View
                style={[
                  estilos.turno,
                  {
                    backgroundColor: resultado
                      ? resultado.fundo
                      : minhaVez
                        ? '#E4F3F1'
                        : '#F1F5F9',
                  },
                ]}
              >
                <View
                  style={[
                    estilos.turnoPonto,
                    {
                      backgroundColor: resultado
                        ? resultado.cor
                        : minhaVez
                          ? '#087F78'
                          : '#94A3B8',
                    },
                  ]}
                />

                <Text
                  accessibilityLiveRegion="polite"
                  style={[
                    estilos.turnoTexto,
                    {
                      color: resultado
                        ? resultado.cor
                        : minhaVez
                          ? '#087F78'
                          : '#64748B',
                    },
                  ]}
                >
                  {resultado
                    ? resultado.titulo
                    : sala.estado === 'aguardando'
                      ? 'Aguardando jogador'
                      : minhaVez
                        ? 'Sua vez'
                        : 'Vez do adversário'}
                </Text>
              </View>

              <View style={estilos.tabuleiro}>
                {sala.tabuleiro.map((v, i) => {
                  const destaque =
                    resultado?.linha.includes(i);

                  const cor =
                    v === 'X'
                      ? '#087F78'
                      : '#7957BB';

                  return (
                    <TouchableOpacity
                      key={i}
                      accessibilityRole="button"
                      accessibilityLabel={
                        `Casa ${i + 1}: ${
                          v === '.' ? 'vazia' : v
                        }`
                      }
                      activeOpacity={0.7}
                      disabled={
                        ocupado ||
                        !minhaVez ||
                        v !== '.'
                      }
                      onPress={() =>
                        executar(
                          () =>
                            jogarMultiplayer(
                              sala,
                              usuario,
                              i,
                            ),
                          receberSala,
                        )
                      }
                      style={[
                        estilos.celula,
                        v === 'X' && estilos.celulaX,
                        v === 'O' && estilos.celulaO,
                        destaque && {
                          backgroundColor:
                            v === 'X'
                              ? '#C4EDDC'
                              : '#E2D4F5',
                          borderColor: cor,
                          borderWidth: 2,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          estilos.celulaTexto,
                          {color: cor},
                        ]}
                      >
                        {v === '.' ? '' : v}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {ocupado && (
                <ActivityIndicator
                  color="#087F78"
                  style={{marginTop: 14}}
                />
              )}
            </View>

            {resultado && (
              <View style={estilos.cardResultado}>
                {resumoResultado()}

                <Botao
                  titulo="Jogar novamente"
                  disabled={ocupado}
                  onPress={novaPartida}
                  cor="#087F78"
                />
              </View>
            )}

            <View style={estilos.acoesPartida}>
              <TouchableOpacity
                accessibilityRole="button"
                disabled={ocupado}
                onPress={atualizarAgora}
                style={estilos.botaoSecundario}
              >
                <Text style={estilos.botaoSecundarioTexto}>
                  Atualizar partida
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                accessibilityRole="button"
                onPress={sairSala}
                style={estilos.botaoSecundario}
              >
                <Text style={estilos.botaoSecundarioTexto}>
                  Minhas partidas
                </Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>

      {modalAberto && (
        <Modal
          visible
          transparent
          animationType="fade"
          onRequestClose={fecharResultado}
        >
          <View style={estilos.modalFundo}>
            <View
              accessibilityViewIsModal
              style={estilos.modal}
            >
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel="Fechar resultado"
                style={estilos.fechar}
                onPress={fecharResultado}
              >
                <Text style={estilos.fecharTexto}>
                  ×
                </Text>
              </TouchableOpacity>

              {resumoResultado()}

              {!!erro && (
                <Text style={estilos.erroTexto}>
                  {erro}
                </Text>
              )}

              <Botao
                titulo="Jogar novamente"
                disabled={ocupado}
                onPress={novaPartida}
                cor="#087F78"
              />

              <TouchableOpacity
                style={estilos.botaoSecundario}
                onPress={sairSala}
              >
                <Text style={estilos.botaoSecundarioTexto}>
                  Minhas partidas
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={estilos.verTabuleiro}
                onPress={fecharResultado}
              >
                <Text style={estilos.verTabuleiroTexto}>
                  Ver tabuleiro
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      )}
    </Partida>
  );
}

const estilos = StyleSheet.create({
  conteudo: {
    width: '100%',
    maxWidth: 960,
    alignSelf: 'center',
    paddingBottom: 28,
  },

  acoes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 12,
  },

  novaSala: {
    flexGrow: 1,
    flexBasis: 280,
    backgroundColor: '#17263E',
    borderRadius: 16,
    padding: 22,
    justifyContent: 'space-between',
  },

  novaSalaIcone: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#2C405B',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },

  novaSalaSimbolo: {
    fontSize: 30,
    fontWeight: '500',
    color: '#FFFFFF',
  },

  novaSalaTitulo: {
    fontSize: 23,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  novaSalaDescricao: {
    fontSize: 13,
    color: '#CBD5E1',
    marginTop: 7,
    marginBottom: 20,
  },

  entrarSala: {
    flexGrow: 1,
    flexBasis: 280,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E0E7EF',
    padding: 22,
    justifyContent: 'center',
  },

  cardTitulo: {
    fontSize: 19,
    fontWeight: '700',
    color: '#17263E',
    marginBottom: 18,
  },

  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 15,
    fontSize: 17,
    fontWeight: '600',
    letterSpacing: 2,
    color: '#17263E',
    marginBottom: 14,
  },

  secaoCabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 24,
    marginBottom: 16,
  },

  secao: {
    fontSize: 20,
    fontWeight: '700',
    color: '#17263E',
  },

  atualizar: {
    backgroundColor: '#E4F3F1',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },

  atualizarTexto: {
    color: '#087F78',
    fontSize: 12,
    fontWeight: '600',
  },

  subsecao: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 14,
    marginBottom: 12,
  },

  salaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E7EF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
  },

  salaIcone: {
    width: 52,
    height: 52,
    borderRadius: 10,
    backgroundColor: '#E8EDF5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  salaSimbolo: {
    fontSize: 22,
    fontWeight: '700',
    color: '#53657A',
  },

  salaInfo: {
    flex: 1,
    paddingRight: 10,
  },

  salaNome: {
    fontSize: 16,
    fontWeight: '700',
    color: '#17263E',
  },

  salaCodigo: {
    fontSize: 12,
    color: '#64748B',
    letterSpacing: 1,
    marginTop: 4,
  },

  status: {
    alignSelf: 'flex-start',
    borderRadius: 6,
    paddingHorizontal: 9,
    paddingVertical: 5,
    marginTop: 9,
  },

  statusTexto: {
    fontSize: 11,
    fontWeight: '600',
  },

  seta: {
    fontSize: 28,
    color: '#94A3B8',
  },

  vazio: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E7EF',
    borderRadius: 14,
    padding: 36,
    alignItems: 'center',
  },

  vazioIcone: {
    fontSize: 36,
    fontWeight: '600',
    color: '#CBD5E1',
    marginBottom: 12,
  },

  vazioTexto: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
  },

  codigoCard: {
    backgroundColor: '#17263E',
    borderRadius: 14,
    padding: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 14,
    marginBottom: 18,
  },

  codigoInfo: {
    flexGrow: 1,
  },

  codigoRotulo: {
    fontSize: 12,
    color: '#CBD5E1',
    marginBottom: 6,
  },

  codigoValor: {
    fontSize: 25,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 3,
  },

  compartilhar: {
    borderWidth: 1,
    borderColor: '#64748B',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
  },

  compartilharTexto: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },

  jogadores: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 18,
  },

  jogador: {
    flex: 1,
    minWidth: 0,
    minHeight: 150,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#E0E7EF',
    alignItems: 'center',
    padding: 16,
  },

  jogadorAtivoX: {
    borderColor: '#087F78',
  },

  jogadorAtivoO: {
    borderColor: '#7957BB',
  },

  jogadorAvatar: {
    width: 54,
    height: 54,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },

  jogadorSimbolo: {
    fontSize: 30,
    fontWeight: '700',
  },

  jogadorNome: {
    fontSize: 14,
    fontWeight: '700',
    color: '#17263E',
    textAlign: 'center',
  },

  jogadorLegenda: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 5,
  },

  versus: {
    fontSize: 13,
    fontWeight: '700',
    color: '#94A3B8',
  },

  tabuleiroCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E0E7EF',
    padding: 20,
    alignItems: 'center',
  },

  turno: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginBottom: 24,
  },

  turnoPonto: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },

  turnoTexto: {
    fontSize: 13,
    fontWeight: '700',
  },

  tabuleiro: {
    width: '100%',
    maxWidth: 330,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 8,
  },

  celula: {
    width: '31.5%',
    aspectRatio: 1,
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E7EF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  celulaX: {
    backgroundColor: '#E4F3F1',
    borderColor: '#B6DCD6',
  },

  celulaO: {
    backgroundColor: '#F1EAF8',
    borderColor: '#D8C8EB',
  },

  celulaTexto: {
    fontSize: 44,
    fontWeight: '700',
  },

  acoesPartida: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 18,
  },

  botaoSecundario: {
    flexGrow: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 9,
    paddingVertical: 13,
    paddingHorizontal: 16,
    alignItems: 'center',
    marginTop: 8,
  },

  botaoSecundarioTexto: {
    fontSize: 13,
    fontWeight: '600',
    color: '#53657A',
  },

  cardResultado: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E7EF',
    borderRadius: 16,
    padding: 22,
    marginTop: 18,
  },

  resumo: {
    alignItems: 'center',
    paddingVertical: 18,
  },

  resultadoIcone: {
    width: 84,
    height: 84,
    borderRadius: 42,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },

  resultadoSimbolo: {
    fontSize: 48,
    fontWeight: '700',
  },

  resultadoTitulo: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 8,
  },

  resultadoPontos: {
    fontSize: 23,
    fontWeight: '700',
    color: '#17263E',
  },

  registro: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 10,
    textAlign: 'center',
  },

  modalFundo: {
    flex: 1,
    backgroundColor: 'rgba(15,23,42,0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  modal: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
  },

  fechar: {
    alignSelf: 'flex-end',
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },

  fecharTexto: {
    fontSize: 24,
    color: '#64748B',
  },

  verTabuleiro: {
    alignItems: 'center',
    paddingVertical: 16,
  },

  verTabuleiroTexto: {
    fontSize: 13,
    fontWeight: '600',
    color: '#087F78',
  },

  erro: {
    backgroundColor: '#FCE7EA',
    borderRadius: 9,
    padding: 14,
    marginBottom: 16,
  },

  erroTexto: {
    fontSize: 13,
    color: '#B5364C',
  },
});