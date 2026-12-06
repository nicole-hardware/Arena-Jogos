import React, {useRef, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import Partida, {Dificuldade} from '../componentes/Partida';
import Botao from '../componentes/Botao';
import motores from '../logica/motores';

const {OPCOES, sortearPPT, resultadoPPT} = motores;

const ICONES = ['✊', '✋', '✌️'];

const CORES = {
  azul: '#17263E',
  verde: '#087F78',
  verdeClaro: '#E4F3F1',
  vermelho: '#B5364C',
  vermelhoClaro: '#FCE7EA',
  amarelo: '#A87912',
  amareloClaro: '#FFF5DA',
  cinza: '#64748B',
  fundo: '#EFF3F8',
  borda: '#E0E7EF',
  branco: '#FFFFFF',
};

function iconeDaOpcao(op) {
  return ICONES[OPCOES.indexOf(op)] || '';
}

function estiloResultado(res) {
  if (res === 1) {
    return {
      texto: 'Vitória',
      cor: CORES.verde,
      fundo: CORES.verdeClaro,
    };
  }

  if (res === -1) {
    return {
      texto: 'Derrota',
      cor: CORES.vermelho,
      fundo: CORES.vermelhoClaro,
    };
  }

  return {
    texto: 'Empate',
    cor: CORES.amarelo,
    fundo: CORES.amareloClaro,
  };
}

export default function PPT({salvar, voltar}) {
  const [nivel, setNivel] = useState('normal');
  const [historico, setHistorico] = useState([]);
  const [placar, setPlacar] = useState([0, 0]);
  const [revelando, setRevelando] = useState(false);
  const [fim, setFim] = useState(false);

  const proxima = useRef(null);
  const trava = useRef(false);

  if (proxima.current === null) {
    proxima.current = sortearPPT();
  }

  const alvo = nivel === 'dificil' ? 5 : 3;
  const bonus = nivel === 'dificil' ? 60 : 40;

  const ultima = historico[0];
  const venceu = placar[0] === alvo;

  const resultado = ultima
    ? estiloResultado(ultima.res)
    : null;

  const jogar = op => {
    if (trava.current || fim) return;

    trava.current = true;

    const pc = proxima.current;
    const res = resultadoPPT(op, pc);

    const novo = [
      placar[0] + (res === 1 ? 1 : 0),
      placar[1] + (res === -1 ? 1 : 0),
    ];

    setPlacar(novo);

    setHistorico(h => [
      {op, pc, res},
      ...h,
    ]);

    setRevelando(true);

    if (novo.some(n => n === alvo)) {
      setFim(true);

      salvar(
        'Pedra, Papel e Tesoura',
        novo[0] === alvo ? bonus : 0,
      );
    }
  };

  const continuar = () => {
    proxima.current = sortearPPT();
    trava.current = false;
    setRevelando(false);
  };

  const reiniciar = () => {
    setHistorico([]);
    setPlacar([0, 0]);
    setFim(false);
    continuar();
  };

  const progresso = (valor, cor) => (
    <View style={s.progresso}>
      {Array.from({length: alvo}, (_, i) => (
        <View
          key={i}
          style={[
            s.segmento,
            {
              backgroundColor:
                i < valor ? cor : '#E0E7EF',
            },
          ]}
        />
      ))}
    </View>
  );

  return (
    <Partida
      titulo="Pedra, Papel e Tesoura"
      descricao=""
      voltar={voltar}
    >
      <View style={s.conteudo}>
        <View style={s.configuracao}>
          <Dificuldade
            valor={nivel}
            alterar={setNivel}
            bloqueado={historico.length > 0}
          />

          <View style={s.regras}>
            <View style={s.regra}>
              <Text style={s.regraValor}>
                {alvo}
              </Text>

              <Text style={s.regraRotulo}>
                Vitórias necessárias
              </Text>
            </View>

            <View style={s.separador} />

            <View style={s.regra}>
              <Text style={s.regraValor}>
                +{bonus}
              </Text>

              <Text style={s.regraRotulo}>
                Pontos por série
              </Text>
            </View>
          </View>
        </View>

        <View style={s.placarCard}>
          <View style={s.placarCabecalho}>
            <Text style={s.placarTitulo}>
              Placar
            </Text>

            <Text style={s.rodada}>
              Rodada {
                revelando || fim
                  ? historico.length
                  : historico.length + 1
              }
            </Text>
          </View>

          <View style={s.placarLinha}>
            <View style={s.jogador}>
              <Text style={s.jogadorNome}>
                Você
              </Text>

              <Text
                style={[
                  s.placarNumero,
                  {color: CORES.verde},
                ]}
              >
                {placar[0]}
              </Text>

              {progresso(
                placar[0],
                CORES.verde,
              )}
            </View>

            <Text style={s.versus}>
              ×
            </Text>

            <View style={s.jogador}>
              <Text style={s.jogadorNome}>
                Computador
              </Text>

              <Text
                style={[
                  s.placarNumero,
                  {color: '#5363AF'},
                ]}
              >
                {placar[1]}
              </Text>

              {progresso(
                placar[1],
                '#5363AF',
              )}
            </View>
          </View>
        </View>

        <View style={s.arena}>
          {!revelando && !fim ? (
            <>
              <Text style={s.arenaTitulo}>
                Escolha sua jogada
              </Text>

              <View style={s.opcoes}>
                {OPCOES.map((op, i) => (
                  <TouchableOpacity
                    key={op}
                    accessibilityRole="button"
                    accessibilityLabel={op}
                    activeOpacity={0.7}
                    onPress={() => jogar(op)}
                    style={s.opcao}
                  >
                    <View
                      style={[
                        s.opcaoIcone,
                        {
                          backgroundColor: [
                            '#E8EDF5',
                            '#E4F3F1',
                            '#F1EAF8',
                          ][i],
                        },
                      ]}
                    >
                      <Text style={s.icone}>
                        {ICONES[i]}
                      </Text>
                    </View>

                    <Text style={s.opcaoNome}>
                      {op}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </>
          ) : (
            <>
              <View style={s.duelo}>
                <View style={s.escolha}>
                  <Text style={s.escolhaRotulo}>
                    Você
                  </Text>

                  <View
                    style={[
                      s.escolhaIcone,
                      {
                        backgroundColor:
                          CORES.verdeClaro,
                      },
                    ]}
                  >
                    <Text style={s.iconeDuelo}>
                      {iconeDaOpcao(ultima?.op)}
                    </Text>
                  </View>

                  <Text style={s.escolhaNome}>
                    {ultima?.op}
                  </Text>
                </View>

                <View style={s.dueloCentro}>
                  <Text style={s.dueloVersus}>
                    VS
                  </Text>
                </View>

                <View style={s.escolha}>
                  <Text style={s.escolhaRotulo}>
                    Computador
                  </Text>

                  <View
                    style={[
                      s.escolhaIcone,
                      {backgroundColor: '#EBEDF8'},
                    ]}
                  >
                    <Text style={s.iconeDuelo}>
                      {iconeDaOpcao(ultima?.pc)}
                    </Text>
                  </View>

                  <Text style={s.escolhaNome}>
                    {ultima?.pc}
                  </Text>
                </View>
              </View>

              {!fim && resultado && (
                <View
                  style={[
                    s.resultadoRodada,
                    {
                      backgroundColor:
                        resultado.fundo,
                    },
                  ]}
                >
                  <Text
                    accessibilityLiveRegion="polite"
                    style={[
                      s.resultadoRodadaTexto,
                      {color: resultado.cor},
                    ]}
                  >
                    {ultima.res === 1
                      ? 'Você venceu a rodada!'
                      : ultima.res === -1
                        ? 'Computador venceu a rodada'
                        : 'Empate'}
                  </Text>
                </View>
              )}

              {!fim && (
                <Botao
                  titulo="Próxima rodada"
                  onPress={continuar}
                  cor={CORES.azul}
                />
              )}

              {fim && (
                <View
                  style={[
                    s.resultadoFinal,
                    {
                      backgroundColor: venceu
                        ? CORES.verdeClaro
                        : CORES.vermelhoClaro,
                    },
                  ]}
                >
                  <Text style={s.resultadoIcone}>
                    {venceu ? '🏆' : '×'}
                  </Text>

                  <Text
                    accessibilityLiveRegion="polite"
                    style={[
                      s.resultadoTitulo,
                      {
                        color: venceu
                          ? CORES.verde
                          : CORES.vermelho,
                      },
                    ]}
                  >
                    {venceu ? 'Vitória!' : 'Derrota'}
                  </Text>

                  <Text style={s.resultadoPontos}>
                    {venceu ? `+${bonus}` : '0'} pontos
                  </Text>

                  <Botao
                    titulo="Jogar novamente"
                    onPress={reiniciar}
                    cor={CORES.azul}
                  />
                </View>
              )}
            </>
          )}
        </View>

        {historico.length > 0 && (
          <View style={s.historicoCard}>
            <View style={s.historicoCabecalho}>
              <Text style={s.historicoTitulo}>
                Histórico
              </Text>

              <Text style={s.historicoTotal}>
                {historico.length}{' '}
                {historico.length === 1
                  ? 'rodada'
                  : 'rodadas'}
              </Text>
            </View>

            <View style={s.tabelaCabecalho}>
              <Text style={s.colunaRodada}>
                Nº
              </Text>

              <Text style={s.colunaJogada}>
                Você
              </Text>

              <Text style={s.colunaJogada}>
                PC
              </Text>

              <Text style={s.colunaResultado}>
                Resultado
              </Text>
            </View>

            {historico.map((h, i) => {
              const status = estiloResultado(h.res);

              return (
                <View
                  key={historico.length - i}
                  style={s.historicoLinha}
                >
                  <Text style={s.historicoNumero}>
                    {historico.length - i}
                  </Text>

                  <View style={s.historicoJogada}>
                    <Text
                      accessibilityLabel={h.op}
                      style={s.historicoIcone}
                    >
                      {iconeDaOpcao(h.op)}
                    </Text>
                  </View>

                  <View style={s.historicoJogada}>
                    <Text
                      accessibilityLabel={h.pc}
                      style={s.historicoIcone}
                    >
                      {iconeDaOpcao(h.pc)}
                    </Text>
                  </View>

                  <View style={s.historicoStatus}>
                    <View
                      style={[
                        s.status,
                        {
                          backgroundColor:
                            status.fundo,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          s.statusTexto,
                          {color: status.cor},
                        ]}
                      >
                        {status.texto}
                      </Text>
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </View>
    </Partida>
  );
}

const s = StyleSheet.create({
  conteudo: {
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
    paddingBottom: 28,
    gap: 18,
  },

  configuracao: {
    backgroundColor: CORES.branco,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: CORES.borda,
    padding: 18,
  },

  regras: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    paddingVertical: 10,
  },

  regra: {
    flex: 1,
    alignItems: 'center',
  },

  regraValor: {
    fontSize: 24,
    fontWeight: '700',
    color: CORES.verde,
  },

  regraRotulo: {
    fontSize: 11,
    color: CORES.cinza,
    textAlign: 'center',
    marginTop: 5,
  },

  separador: {
    width: 1,
    height: 38,
    backgroundColor: CORES.borda,
  },

  placarCard: {
    backgroundColor: CORES.azul,
    borderRadius: 16,
    padding: 20,
  },

  placarCabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  placarTitulo: {
    fontSize: 17,
    fontWeight: '700',
    color: CORES.branco,
  },

  rodada: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '500',
  },

  placarLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  jogador: {
    flex: 1,
    minWidth: 0,
    backgroundColor: CORES.branco,
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 12,
    alignItems: 'center',
  },

  jogadorNome: {
    fontSize: 13,
    fontWeight: '600',
    color: CORES.cinza,
  },

  placarNumero: {
    fontSize: 46,
    fontWeight: '800',
    marginVertical: 6,
  },

  versus: {
    fontSize: 24,
    fontWeight: '600',
    color: '#CBD5E1',
  },

  progresso: {
    flexDirection: 'row',
    gap: 4,
    width: '100%',
    maxWidth: 120,
    marginTop: 6,
  },

  segmento: {
    flex: 1,
    height: 6,
    borderRadius: 4,
  },

  arena: {
    backgroundColor: CORES.branco,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: CORES.borda,
    padding: 20,
    gap: 18,
  },

  arenaTitulo: {
    fontSize: 19,
    fontWeight: '700',
    color: CORES.azul,
    textAlign: 'center',
    marginBottom: 6,
  },

  opcoes: {
    flexDirection: 'row',
    gap: 10,
  },

  opcao: {
    flex: 1,
    minWidth: 0,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: CORES.borda,
    borderRadius: 12,
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 6,
  },

  opcaoIcone: {
    width: '100%',
    maxWidth: 90,
    aspectRatio: 1,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  icone: {
    fontSize: 36,
  },

  opcaoNome: {
    fontSize: 13,
    fontWeight: '700',
    color: CORES.azul,
    textAlign: 'center',
  },

  duelo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    gap: 12,
  },

  escolha: {
    flex: 1,
    minWidth: 0,
    alignItems: 'center',
  },

  escolhaRotulo: {
    fontSize: 12,
    color: CORES.cinza,
    fontWeight: '600',
    marginBottom: 12,
  },

  escolhaIcone: {
    width: '100%',
    maxWidth: 120,
    aspectRatio: 1,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },

  iconeDuelo: {
    fontSize: 48,
  },

  escolhaNome: {
    fontSize: 15,
    fontWeight: '700',
    color: CORES.azul,
    marginTop: 12,
  },

  dueloCentro: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: CORES.fundo,
    width: 36,
    height: 36,
    borderRadius: 18,
  },

  dueloVersus: {
    fontSize: 11,
    fontWeight: '800',
    color: CORES.cinza,
  },

  resultadoRodada: {
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },

  resultadoRodadaTexto: {
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },

  resultadoFinal: {
    borderRadius: 14,
    padding: 22,
    alignItems: 'center',
    gap: 12,
  },

  resultadoIcone: {
    fontSize: 46,
    fontWeight: '700',
    color: CORES.vermelho,
  },

  resultadoTitulo: {
    fontSize: 30,
    fontWeight: '800',
  },

  resultadoPontos: {
    fontSize: 22,
    fontWeight: '700',
    color: CORES.azul,
    marginBottom: 8,
  },

  historicoCard: {
    backgroundColor: CORES.branco,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: CORES.borda,
    padding: 16,
  },

  historicoCabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  historicoTitulo: {
    fontSize: 18,
    fontWeight: '700',
    color: CORES.azul,
  },

  historicoTotal: {
    fontSize: 12,
    color: CORES.cinza,
  },

  tabelaCabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
    backgroundColor: CORES.fundo,
    borderRadius: 8,
  },

  colunaRodada: {
    width: 34,
    fontSize: 11,
    fontWeight: '600',
    color: CORES.cinza,
  },

  colunaJogada: {
    flex: 1,
    textAlign: 'center',
    fontSize: 11,
    fontWeight: '600',
    color: CORES.cinza,
  },

  colunaResultado: {
    width: 82,
    textAlign: 'center',
    fontSize: 11,
    fontWeight: '600',
    color: CORES.cinza,
  },

  historicoLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderColor: '#EEF2F6',
  },

  historicoNumero: {
    width: 34,
    fontSize: 13,
    fontWeight: '600',
    color: CORES.cinza,
  },

  historicoJogada: {
    flex: 1,
    alignItems: 'center',
  },

  historicoIcone: {
    fontSize: 24,
  },

  historicoStatus: {
    width: 82,
    alignItems: 'center',
  },

  status: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },

  statusTexto: {
    fontSize: 11,
    fontWeight: '700',
  },
});