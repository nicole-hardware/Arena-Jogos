import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import Partida, {Dificuldade} from '../componentes/Partida';
import Botao from '../componentes/Botao';
import {sortearPerguntas} from '../logica/perguntas';

const TOTAL = 8;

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

export default function Quiz({salvar, voltar}) {
  const [nivel, setNivel] = useState('normal');
  const [perguntas, setPerguntas] = useState([]);
  const [iniciado, setIniciado] = useState(false);
  const [i, setI] = useState(0);
  const [acertos, setAcertos] = useState(0);
  const [restante, setRestante] = useState(0);
  const [resposta, setResposta] = useState(null);
  const [fim, setFim] = useState(false);
  const [erro, setErro] = useState('');

  const trava = useRef(false);
  const avancando = useRef(false);
  const emPartida = useRef(false);
  const prazo = useRef(0);
  const salvou = useRef(false);

  const meta = nivel === 'dificil' ? 6 : 5;
  const tempo = nivel === 'dificil' ? 40 : 30;
  const premio = nivel === 'dificil' ? 80 : 60;

  const q = perguntas[i];

  const iniciar = () => {
    if (emPartida.current) return;

    try {
      const sorteadas = sortearPerguntas(nivel, TOTAL);

      emPartida.current = true;
      salvou.current = false;
      trava.current = false;
      avancando.current = false;
      prazo.current = Date.now() + tempo * 1000;

      setPerguntas(sorteadas);
      setI(0);
      setAcertos(0);
      setResposta(null);
      setFim(false);
      setErro('');
      setRestante(tempo);
      setIniciado(true);
    } catch (e) {
      setErro(e.message);
    }
  };

  const responder = indice => {
    if (trava.current || fim || !iniciado || !q) {
      return;
    }

    if (
      indice !== -1 &&
      (!Number.isInteger(indice) || !q.respostas[indice])
    ) {
      return;
    }

    trava.current = true;

    const escolha =
      Date.now() >= prazo.current ? -1 : indice;

    const certo =
      escolha >= 0 && q.respostas[escolha].certa;

    const total = acertos + (certo ? 1 : 0);

    setAcertos(total);
    setResposta(escolha);

    if (escolha === -1) {
      setRestante(0);
    }

    if (i === TOTAL - 1) {
      setFim(true);

      if (!salvou.current) {
        salvou.current = true;

        try {
          Promise.resolve(
            salvar('Quiz', total > meta ? premio : 0),
          ).catch(() => {
            setErro(
              'Não foi possível confirmar o salvamento.',
            );
          });
        } catch (e) {
          setErro('Não foi possível salvar a partida.');
        }
      }
    }
  };

  useEffect(() => {
    if (!iniciado || resposta !== null || fim) {
      return;
    }

    trava.current = false;
    avancando.current = false;

    const timer = setInterval(() => {
      const r = Math.max(
        0,
        Math.ceil(
          (prazo.current - Date.now()) / 1000,
        ),
      );

      setRestante(r);

      if (r === 0) {
        responder(-1);
      }
    }, 200);

    return () => clearInterval(timer);
  }, [iniciado, i, resposta, fim, tempo, perguntas]);

  const proxima = () => {
    if (
      avancando.current ||
      resposta === null ||
      fim ||
      i >= TOTAL - 1
    ) {
      return;
    }

    avancando.current = true;
    prazo.current = Date.now() + tempo * 1000;

    setRestante(tempo);
    setI(atual => atual + 1);
    setResposta(null);
  };

  const reiniciar = () => {
    emPartida.current = false;
    trava.current = false;
    avancando.current = false;

    setIniciado(false);
    setFim(false);
    setPerguntas([]);
    setI(0);
    setAcertos(0);
    setResposta(null);
    setRestante(0);
    setErro('');
  };

  const venceu = acertos > meta;
  const empatou = acertos === meta;
  const correta = q?.respostas.find(op => op.certa);

  const percentual = Math.round(
    (acertos / TOTAL) * 100,
  );

  const acertou =
    resposta !== null &&
    resposta >= 0 &&
    q?.respostas[resposta]?.certa;

  const corFinal = venceu
    ? CORES.verde
    : empatou
      ? CORES.amarelo
      : CORES.vermelho;

  const fundoFinal = venceu
    ? CORES.verdeClaro
    : empatou
      ? CORES.amareloClaro
      : CORES.vermelhoClaro;

  const corTempo =
    restante <= 5
      ? CORES.vermelho
      : restante <= 10
        ? CORES.amarelo
        : CORES.verde;

  const fundoTempo =
    restante <= 5
      ? CORES.vermelhoClaro
      : restante <= 10
        ? CORES.amareloClaro
        : CORES.verdeClaro;

  return (
    <Partida
      titulo="Quiz"
      descricao=""
      voltar={voltar}
    >
      <View style={s.conteudo}>
        {!!erro && (
          <View style={s.erro}>
            <Text style={s.erroTexto}>
              {erro}
            </Text>
          </View>
        )}

        {!iniciado ? (
          <>
            <View style={s.apresentacao}>
              <View style={s.iconeQuiz}>
                <Text style={s.interrogacao}>
                  ?
                </Text>
              </View>

              <Text style={s.apresentacaoTitulo}>
                Teste seus conhecimentos
              </Text>

              <Text style={s.apresentacaoDescricao}>
                {TOTAL} perguntas de múltipla escolha
              </Text>
            </View>

            <View style={s.card}>
              <Text style={s.secaoTitulo}>
                Dificuldade
              </Text>

              <Dificuldade
                valor={nivel}
                alterar={setNivel}
              />

              <View style={s.informacoes}>
                <View style={s.informacao}>
                  <Text style={s.informacaoValor}>
                    {TOTAL}
                  </Text>

                  <Text style={s.informacaoRotulo}>
                    Perguntas
                  </Text>
                </View>

                <View style={s.separador} />

                <View style={s.informacao}>
                  <Text style={s.informacaoValor}>
                    {tempo}s
                  </Text>

                  <Text style={s.informacaoRotulo}>
                    Por questão
                  </Text>
                </View>

                <View style={s.separador} />

                <View style={s.informacao}>
                  <Text style={s.informacaoValor}>
                    +{premio}
                  </Text>

                  <Text style={s.informacaoRotulo}>
                    Pontos
                  </Text>
                </View>
              </View>

              <View style={s.meta}>
                <Text style={s.metaTexto}>
                  {meta + 1} acertos para vencer
                </Text>
              </View>

              <Botao
                titulo="Começar quiz"
                onPress={iniciar}
                cor={CORES.azul}
              />
            </View>
          </>
        ) : fim ? (
          <>
            <View style={s.finalCard}>
              <View
                style={[
                  s.finalIcone,
                  {backgroundColor: fundoFinal},
                ]}
              >
                <Text
                  style={[
                    s.finalSimbolo,
                    {color: corFinal},
                  ]}
                >
                  {venceu
                    ? '🏆'
                    : empatou
                      ? '='
                      : '×'}
                </Text>
              </View>

              <Text
                accessibilityLiveRegion="polite"
                style={[
                  s.finalTitulo,
                  {color: corFinal},
                ]}
              >
                {venceu
                  ? 'Vitória!'
                  : empatou
                    ? 'Empate'
                    : 'Derrota'}
              </Text>

              <Text style={s.finalPontos}>
                {venceu ? `+${premio}` : '0'} pontos
              </Text>

              <View style={s.finalEstatisticas}>
                <View style={s.estatistica}>
                  <Text
                    style={[
                      s.estatisticaValor,
                      {color: CORES.verde},
                    ]}
                  >
                    {acertos}
                  </Text>

                  <Text style={s.estatisticaRotulo}>
                    Acertos
                  </Text>
                </View>

                <View style={s.estatistica}>
                  <Text
                    style={[
                      s.estatisticaValor,
                      {color: CORES.vermelho},
                    ]}
                  >
                    {TOTAL - acertos}
                  </Text>

                  <Text style={s.estatisticaRotulo}>
                    Erros
                  </Text>
                </View>

                <View style={s.estatistica}>
                  <Text
                    style={[
                      s.estatisticaValor,
                      {color: CORES.azul},
                    ]}
                  >
                    {percentual}%
                  </Text>

                  <Text style={s.estatisticaRotulo}>
                    Desempenho
                  </Text>
                </View>
              </View>

              <View style={s.desempenho}>
                <View style={s.desempenhoCabecalho}>
                  <Text style={s.desempenhoRotulo}>
                    Aproveitamento
                  </Text>

                  <Text style={s.desempenhoValor}>
                    {acertos}/{TOTAL}
                  </Text>
                </View>

                <View style={s.barraFundo}>
                  <View
                    style={[
                      s.barraPreenchida,
                      {
                        width: `${percentual}%`,
                        backgroundColor: corFinal,
                      },
                    ]}
                  />
                </View>
              </View>

              <View style={s.finalBotoes}>
                <Botao
                  titulo="Jogar novamente"
                  onPress={reiniciar}
                  cor={CORES.azul}
                />

                <TouchableOpacity
                  accessibilityRole="button"
                  onPress={voltar}
                  style={s.botaoSecundario}
                >
                  <Text style={s.botaoSecundarioTexto}>
                    Voltar aos jogos
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {q && (
              <View style={s.card}>
                <Text style={s.secaoTitulo}>
                  Última questão
                </Text>

                <Text style={s.ultimaPergunta}>
                  {q.p}
                </Text>

                <View
                  style={[
                    s.feedback,
                    {
                      backgroundColor: acertou
                        ? CORES.verdeClaro
                        : CORES.vermelhoClaro,
                    },
                  ]}
                >
                  <Text
                    style={[
                      s.feedbackTitulo,
                      {
                        color: acertou
                          ? CORES.verde
                          : CORES.vermelho,
                      },
                    ]}
                  >
                    {resposta === -1
                      ? 'Tempo esgotado'
                      : acertou
                        ? 'Resposta correta'
                        : 'Resposta incorreta'}
                  </Text>

                  <Text style={s.feedbackDescricao}>
                    {correta?.texto}
                  </Text>
                </View>
              </View>
            )}
          </>
        ) : q ? (
          <>
            <View style={s.progressoCard}>
              <View style={s.progressoCabecalho}>
                <View>
                  <Text style={s.progressoRotulo}>
                    Questão
                  </Text>

                  <Text style={s.progressoNumero}>
                    {String(i + 1).padStart(2, '0')}
                    <Text style={s.progressoTotal}>
                      {' '}/ {TOTAL}
                    </Text>
                  </Text>
                </View>

                <View
                  style={[
                    s.cronometro,
                    {backgroundColor: fundoTempo},
                  ]}
                >
                  <Text
                    style={[
                      s.cronometroValor,
                      {color: corTempo},
                    ]}
                  >
                    {String(restante).padStart(2, '0')}
                    <Text style={s.cronometroUnidade}>
                      s
                    </Text>
                  </Text>
                </View>
              </View>

              <View style={s.segmentos}>
                {Array.from(
                  {length: TOTAL},
                  (_, k) => (
                    <View
                      key={k}
                      style={[
                        s.segmento,
                        k < i && s.segmentoConcluido,
                        k === i && s.segmentoAtual,
                      ]}
                    />
                  ),
                )}
              </View>
            </View>

            <View style={s.questaoCard}>
              <Text style={s.pergunta}>
                {q.p}
              </Text>

              <View style={s.alternativas}>
                {q.respostas.map((op, k) => {
                  const respondida = resposta !== null;

                  const certa =
                    respondida && op.certa;

                  const errada =
                    respondida &&
                    resposta === k &&
                    !op.certa;

                  const cor = certa
                    ? CORES.verde
                    : errada
                      ? CORES.vermelho
                      : CORES.azul;

                  const fundo = certa
                    ? CORES.verdeClaro
                    : errada
                      ? CORES.vermelhoClaro
                      : '#F8FAFC';

                  return (
                    <TouchableOpacity
                      key={k}
                      accessibilityRole="button"
                      accessibilityLabel={
                        `${'ABCD'[k]}. ${op.texto}`
                      }
                      disabled={respondida}
                      activeOpacity={0.7}
                      onPress={() => responder(k)}
                      style={[
                        s.alternativa,
                        {
                          backgroundColor: fundo,
                          borderColor:
                            certa || errada
                              ? cor
                              : CORES.borda,
                        },
                      ]}
                    >
                      <View
                        style={[
                          s.letra,
                          certa && {
                            backgroundColor: CORES.verde,
                          },
                          errada && {
                            backgroundColor: CORES.vermelho,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            s.letraTexto,
                            {
                              color:
                                certa || errada
                                  ? CORES.branco
                                  : CORES.azul,
                            },
                          ]}
                        >
                          {'ABCD'[k]}
                        </Text>
                      </View>

                      <Text
                        style={[
                          s.alternativaTexto,
                          {
                            color: cor,
                            fontWeight:
                              certa || errada
                                ? '600'
                                : '500',
                          },
                        ]}
                      >
                        {op.texto}
                      </Text>

                      {certa && (
                        <Text style={s.certoIcone}>
                          ✓
                        </Text>
                      )}

                      {errada && (
                        <Text style={s.erradoIcone}>
                          ×
                        </Text>
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>

              {resposta !== null && (
                <>
                  <View
                    style={[
                      s.feedback,
                      {
                        backgroundColor: acertou
                          ? CORES.verdeClaro
                          : CORES.vermelhoClaro,
                      },
                    ]}
                  >
                    <Text
                      accessibilityLiveRegion="polite"
                      style={[
                        s.feedbackTitulo,
                        {
                          color: acertou
                            ? CORES.verde
                            : CORES.vermelho,
                        },
                      ]}
                    >
                      {resposta === -1
                        ? 'Tempo esgotado'
                        : acertou
                          ? 'Correto!'
                          : 'Incorreto'}
                    </Text>

                    {!acertou && (
                      <Text style={s.feedbackDescricao}>
                        Resposta correta: {correta?.texto}
                      </Text>
                    )}
                  </View>

                  <Botao
                    titulo="Próxima questão"
                    onPress={proxima}
                    cor={CORES.azul}
                  />
                </>
              )}
            </View>
          </>
        ) : null}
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

  apresentacao: {
    backgroundColor: CORES.azul,
    borderRadius: 16,
    padding: 28,
    alignItems: 'center',
  },

  iconeQuiz: {
    width: 76,
    height: 76,
    backgroundColor: '#2C405B',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },

  interrogacao: {
    fontSize: 50,
    fontWeight: '800',
    color: '#FFFFFF',
  },

  apresentacaoTitulo: {
    fontSize: 24,
    fontWeight: '700',
    color: CORES.branco,
    textAlign: 'center',
  },

  apresentacaoDescricao: {
    fontSize: 13,
    color: '#CBD5E1',
    marginTop: 10,
    textAlign: 'center',
  },

  card: {
    backgroundColor: CORES.branco,
    borderWidth: 1,
    borderColor: CORES.borda,
    borderRadius: 16,
    padding: 20,
    gap: 16,
  },

  secaoTitulo: {
    fontSize: 18,
    fontWeight: '700',
    color: CORES.azul,
  },

  informacoes: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
  },

  informacao: {
    flex: 1,
    minWidth: 0,
    alignItems: 'center',
  },

  informacaoValor: {
    fontSize: 26,
    fontWeight: '800',
    color: CORES.verde,
  },

  informacaoRotulo: {
    fontSize: 11,
    color: CORES.cinza,
    textAlign: 'center',
    marginTop: 6,
  },

  separador: {
    width: 1,
    height: 44,
    backgroundColor: CORES.borda,
  },

  meta: {
    backgroundColor: CORES.verdeClaro,
    borderRadius: 9,
    padding: 13,
    alignItems: 'center',
  },

  metaTexto: {
    fontSize: 13,
    fontWeight: '600',
    color: CORES.verde,
  },

  progressoCard: {
    backgroundColor: CORES.azul,
    borderRadius: 16,
    padding: 20,
  },

  progressoCabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  progressoRotulo: {
    fontSize: 12,
    fontWeight: '500',
    color: '#CBD5E1',
    marginBottom: 5,
  },

  progressoNumero: {
    fontSize: 30,
    fontWeight: '800',
    color: CORES.branco,
  },

  progressoTotal: {
    fontSize: 17,
    fontWeight: '500',
    color: '#94A3B8',
  },

  cronometro: {
    minWidth: 80,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
  },

  cronometroValor: {
    fontSize: 28,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },

  cronometroUnidade: {
    fontSize: 14,
    fontWeight: '600',
  },

  segmentos: {
    flexDirection: 'row',
    gap: 6,
  },

  segmento: {
    flex: 1,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#354760',
  },

  segmentoConcluido: {
    backgroundColor: '#087F78',
  },

  segmentoAtual: {
    backgroundColor: '#5EEAD4',
  },

  questaoCard: {
    backgroundColor: CORES.branco,
    borderWidth: 1,
    borderColor: CORES.borda,
    borderRadius: 16,
    padding: 22,
    gap: 20,
  },

  pergunta: {
    fontSize: 21,
    fontWeight: '700',
    color: CORES.azul,
    lineHeight: 30,
    marginBottom: 4,
  },

  alternativas: {
    gap: 12,
  },

  alternativa: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    padding: 13,
    gap: 12,
    minHeight: 64,
  },

  letra: {
    width: 38,
    height: 38,
    borderRadius: 9,
    backgroundColor: '#E8EDF5',
    alignItems: 'center',
    justifyContent: 'center',
  },

  letraTexto: {
    fontSize: 16,
    fontWeight: '700',
  },

  alternativaTexto: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
  },

  certoIcone: {
    fontSize: 23,
    fontWeight: '800',
    color: CORES.verde,
  },

  erradoIcone: {
    fontSize: 26,
    fontWeight: '700',
    color: CORES.vermelho,
  },

  feedback: {
    borderRadius: 10,
    padding: 16,
    gap: 7,
  },

  feedbackTitulo: {
    fontSize: 15,
    fontWeight: '700',
  },

  feedbackDescricao: {
    fontSize: 13,
    color: CORES.azul,
    lineHeight: 20,
  },

  finalCard: {
    backgroundColor: CORES.branco,
    borderWidth: 1,
    borderColor: CORES.borda,
    borderRadius: 18,
    padding: 24,
    alignItems: 'center',
  },

  finalIcone: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    marginBottom: 18,
  },

  finalSimbolo: {
    fontSize: 48,
    fontWeight: '800',
  },

  finalTitulo: {
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 8,
  },

  finalPontos: {
    fontSize: 23,
    fontWeight: '700',
    color: CORES.azul,
    marginBottom: 26,
  },

  finalEstatisticas: {
    flexDirection: 'row',
    width: '100%',
    gap: 8,
    marginBottom: 24,
  },

  estatistica: {
    flex: 1,
    minWidth: 0,
    backgroundColor: CORES.fundo,
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 4,
    alignItems: 'center',
  },

  estatisticaValor: {
    fontSize: 25,
    fontWeight: '800',
  },

  estatisticaRotulo: {
    fontSize: 11,
    color: CORES.cinza,
    textAlign: 'center',
    marginTop: 7,
  },

  desempenho: {
    width: '100%',
    marginBottom: 26,
  },

  desempenhoCabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  desempenhoRotulo: {
    fontSize: 13,
    fontWeight: '600',
    color: CORES.cinza,
  },

  desempenhoValor: {
    fontSize: 14,
    fontWeight: '700',
    color: CORES.azul,
  },

  barraFundo: {
    height: 10,
    backgroundColor: CORES.fundo,
    borderRadius: 6,
    overflow: 'hidden',
  },

  barraPreenchida: {
    height: '100%',
    borderRadius: 6,
  },

  finalBotoes: {
    width: '100%',
    gap: 10,
  },

  botaoSecundario: {
    borderWidth: 1,
    borderColor: CORES.borda,
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
  },

  botaoSecundarioTexto: {
    fontSize: 14,
    fontWeight: '600',
    color: CORES.cinza,
  },

  ultimaPergunta: {
    fontSize: 15,
    fontWeight: '600',
    color: CORES.azul,
    lineHeight: 23,
  },

  erro: {
    backgroundColor: CORES.vermelhoClaro,
    borderRadius: 10,
    padding: 14,
  },

  erroTexto: {
    color: CORES.vermelho,
    fontSize: 13,
  },
});