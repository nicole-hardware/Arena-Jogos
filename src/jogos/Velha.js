import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import Partida, {Dificuldade} from '../componentes/Partida';
import Botao from '../componentes/Botao';
import motores from '../logica/motores';

const {linhaVencedora, jogadaVelha} = motores;

const CORES = {
  azul: '#17263E',
  verde: '#087F78',
  verdeClaro: '#E4F3F1',
  roxo: '#7957BB',
  roxoClaro: '#F1EAF8',
  vermelho: '#B5364C',
  vermelhoClaro: '#FCE7EA',
  amarelo: '#A87912',
  amareloClaro: '#FFF5DA',
  cinza: '#64748B',
  fundo: '#EFF3F8',
  borda: '#E0E7EF',
  branco: '#FFFFFF',
};

export default function Velha({salvar, voltar}) {
  const [t, setT] = useState(Array(9).fill(null));
  const [nivel, setNivel] = useState('normal');
  const [vez, setVez] = useState('X');
  const [fim, setFim] = useState(false);
  const [linha, setLinha] = useState([]);
  const [resultado, setResultado] = useState(null);
  const [erro, setErro] = useState('');

  const trava = useRef(false);
  const salvou = useRef(false);

  const premio = nivel === 'dificil' ? 60 : 30;

  const encerrar = novo => {
    const l = linhaVencedora(novo);

    if (!l && novo.includes(null)) {
      return false;
    }

    const venceu = l && novo[l[0]] === 'X';
    const pts = venceu ? premio : 0;

    setFim(true);
    setLinha(l || []);

    setResultado(
      !l
        ? 'empate'
        : venceu
          ? 'vitoria'
          : 'derrota',
    );

    if (!salvou.current) {
      salvou.current = true;

      try {
        Promise.resolve(
          salvar('Jogo da Velha', pts),
        ).catch(() => {
          setErro(
            'Não foi possível confirmar o salvamento.',
          );
        });
      } catch {
        setErro('Não foi possível salvar a partida.');
      }
    }

    return true;
  };

  useEffect(() => {
    if (vez !== 'O' || fim) return;

    const timer = setTimeout(() => {
      const novo = [...t];
      const i = jogadaVelha(novo, nivel);

      if (i !== null) {
        novo[i] = 'O';
      }

      setT(novo);

      if (!encerrar(novo)) {
        setVez('X');
        trava.current = false;
      }
    }, 450);

    return () => clearTimeout(timer);
  }, [vez, fim, t, nivel]);

  const jogar = i => {
    if (
      trava.current ||
      fim ||
      t[i] ||
      vez !== 'X'
    ) {
      return;
    }

    trava.current = true;

    const novo = [...t];
    novo[i] = 'X';

    setT(novo);

    if (!encerrar(novo)) {
      setVez('O');
    }
  };

  const reiniciar = () => {
    trava.current = false;
    salvou.current = false;

    setT(Array(9).fill(null));
    setFim(false);
    setVez('X');
    setLinha([]);
    setResultado(null);
    setErro('');
  };

  const venceu = resultado === 'vitoria';
  const empatou = resultado === 'empate';

  const corResultado = venceu
    ? CORES.verde
    : empatou
      ? CORES.amarelo
      : CORES.vermelho;

  const fundoResultado = venceu
    ? CORES.verdeClaro
    : empatou
      ? CORES.amareloClaro
      : CORES.vermelhoClaro;

  const textoResultado = venceu
    ? 'Vitória!'
    : empatou
      ? 'Empate'
      : 'Derrota';

  const jogadores = [
    {
      simbolo: 'X',
      nome: 'Você',
      cor: CORES.verde,
      fundo: CORES.verdeClaro,
    },
    {
      simbolo: 'O',
      nome: 'Computador',
      cor: CORES.roxo,
      fundo: CORES.roxoClaro,
    },
  ];

  return (
    <Partida
      titulo="Jogo da Velha"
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

        <View style={s.configuracao}>
          <Dificuldade
            valor={nivel}
            alterar={setNivel}
            bloqueado={t.some(Boolean)}
          />

          <View style={s.recompensa}>
            <View>
              <Text style={s.recompensaRotulo}>
                Pontos por vitória
              </Text>

              <Text style={s.recompensaValor}>
                +{premio}
              </Text>
            </View>

            <View style={s.trofeu}>
              <Text style={s.trofeuIcone}>
                🏆
              </Text>
            </View>
          </View>
        </View>

        <View style={s.jogadoresCard}>
          <View style={s.jogadores}>
            {jogadores.map((j, index) => {
              const ativo =
                !fim && vez === j.simbolo;

              const ganhador =
                fim &&
                linha.length > 0 &&
                t[linha[0]] === j.simbolo;

              return (
                <React.Fragment key={j.simbolo}>
                  {index === 1 && (
                    <Text style={s.versus}>
                      VS
                    </Text>
                  )}

                  <View
                    style={[
                      s.jogador,
                      (ativo || ganhador) && {
                        borderColor: j.cor,
                        backgroundColor: j.fundo,
                      },
                    ]}
                  >
                    <View
                      style={[
                        s.jogadorIcone,
                        {
                          backgroundColor:
                            ativo || ganhador
                              ? CORES.branco
                              : j.fundo,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          s.jogadorSimbolo,
                          {color: j.cor},
                        ]}
                      >
                        {j.simbolo}
                      </Text>
                    </View>

                    <Text style={s.jogadorNome}>
                      {j.nome}
                    </Text>

                    {ativo && (
                      <View style={s.indicador}>
                        <View
                          style={[
                            s.indicadorPonto,
                            {backgroundColor: j.cor},
                          ]}
                        />

                        <Text
                          style={[
                            s.indicadorTexto,
                            {color: j.cor},
                          ]}
                        >
                          Jogando
                        </Text>
                      </View>
                    )}

                    {ganhador && (
                      <Text
                        style={[
                          s.indicadorTexto,
                          {color: j.cor},
                        ]}
                      >
                        Vencedor
                      </Text>
                    )}
                  </View>
                </React.Fragment>
              );
            })}
          </View>
        </View>

        <View style={s.arena}>
          <View
            style={[
              s.status,
              {
                backgroundColor: fim
                  ? fundoResultado
                  : vez === 'X'
                    ? CORES.verdeClaro
                    : CORES.roxoClaro,
              },
            ]}
          >
            <View
              style={[
                s.statusPonto,
                {
                  backgroundColor: fim
                    ? corResultado
                    : vez === 'X'
                      ? CORES.verde
                      : CORES.roxo,
                },
              ]}
            />

            <Text
              accessibilityLiveRegion="polite"
              style={[
                s.statusTexto,
                {
                  color: fim
                    ? corResultado
                    : vez === 'X'
                      ? CORES.verde
                      : CORES.roxo,
                },
              ]}
            >
              {fim
                ? textoResultado
                : vez === 'X'
                  ? 'Sua vez'
                  : 'Computador pensando...'}
            </Text>
          </View>

          <View style={s.tabuleiro}>
            {t.map((v, i) => {
              const destaque = linha.includes(i);

              const cor =
                v === 'X'
                  ? CORES.verde
                  : CORES.roxo;

              return (
                <TouchableOpacity
                  key={i}
                  accessibilityRole="button"
                  accessibilityLabel={
                    `Linha ${Math.floor(i / 3) + 1}, ` +
                    `coluna ${i % 3 + 1}, ` +
                    `${v || 'vazia'}`
                  }
                  disabled={
                    fim ||
                    vez !== 'X' ||
                    !!v
                  }
                  activeOpacity={0.65}
                  onPress={() => jogar(i)}
                  style={[
                    s.celula,

                    v === 'X' && s.celulaX,

                    v === 'O' && s.celulaO,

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
                      s.celulaTexto,
                      {color: cor},
                    ]}
                  >
                    {v}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {!fim && t.some(Boolean) && (
            <TouchableOpacity
              accessibilityRole="button"
              onPress={reiniciar}
              style={s.reiniciar}
            >
              <Text style={s.reiniciarTexto}>
                ↻ Reiniciar partida
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {fim && (
          <View
            style={[
              s.resultadoCard,
              {
                borderTopColor: corResultado,
              },
            ]}
          >
            <View
              style={[
                s.resultadoIcone,
                {
                  backgroundColor:
                    fundoResultado,
                },
              ]}
            >
              <Text
                style={[
                  s.resultadoSimbolo,
                  {color: corResultado},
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
                s.resultadoTitulo,
                {color: corResultado},
              ]}
            >
              {textoResultado}
            </Text>

            <Text style={s.resultadoPontos}>
              {venceu ? `+${premio}` : '0'} pontos
            </Text>

            <View style={s.botoesResultado}>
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
    gap: 16,
  },

  configuracao: {
    backgroundColor: CORES.branco,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: CORES.borda,
    padding: 18,
  },

  recompensa: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: CORES.fundo,
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
  },

  recompensaRotulo: {
    fontSize: 12,
    fontWeight: '500',
    color: CORES.cinza,
    marginBottom: 5,
  },

  recompensaValor: {
    fontSize: 28,
    fontWeight: '800',
    color: CORES.verde,
  },

  trofeu: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: CORES.branco,
    alignItems: 'center',
    justifyContent: 'center',
  },

  trofeuIcone: {
    fontSize: 26,
  },

  jogadoresCard: {
    backgroundColor: CORES.azul,
    borderRadius: 16,
    padding: 18,
  },

  jogadores: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  jogador: {
    flex: 1,
    minWidth: 0,
    minHeight: 156,
    backgroundColor: CORES.branco,
    borderWidth: 2,
    borderColor: CORES.branco,
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 8,
    alignItems: 'center',
  },

  jogadorIcone: {
    width: 58,
    height: 58,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  jogadorSimbolo: {
    fontSize: 36,
    fontWeight: '800',
  },

  jogadorNome: {
    fontSize: 14,
    fontWeight: '700',
    color: CORES.azul,
    textAlign: 'center',
    marginBottom: 8,
  },

  versus: {
    fontSize: 13,
    fontWeight: '800',
    color: '#CBD5E1',
  },

  indicador: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  indicadorPonto: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },

  indicadorTexto: {
    fontSize: 11,
    fontWeight: '600',
  },

  arena: {
    backgroundColor: CORES.branco,
    borderWidth: 1,
    borderColor: CORES.borda,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },

  status: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
    paddingVertical: 11,
    paddingHorizontal: 18,
    marginBottom: 24,
    gap: 8,
  },

  statusPonto: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },

  statusTexto: {
    fontSize: 14,
    fontWeight: '700',
  },

  tabuleiro: {
    width: '100%',
    maxWidth: 340,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 9,
  },

  celula: {
    width: '31.5%',
    aspectRatio: 1,
    backgroundColor: CORES.fundo,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: CORES.borda,
    alignItems: 'center',
    justifyContent: 'center',
  },

  celulaX: {
    backgroundColor: CORES.verdeClaro,
    borderColor: '#B6DCD6',
  },

  celulaO: {
    backgroundColor: CORES.roxoClaro,
    borderColor: '#D8C8EB',
  },

  celulaTexto: {
    fontSize: 48,
    fontWeight: '800',
  },

  reiniciar: {
    marginTop: 24,
    paddingVertical: 10,
    paddingHorizontal: 18,
  },

  reiniciarTexto: {
    fontSize: 13,
    fontWeight: '600',
    color: CORES.cinza,
  },

  resultadoCard: {
    backgroundColor: CORES.branco,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: CORES.borda,
    borderTopWidth: 4,
    padding: 26,
    alignItems: 'center',
  },

  resultadoIcone: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },

  resultadoSimbolo: {
    fontSize: 48,
    fontWeight: '800',
  },

  resultadoTitulo: {
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 8,
  },

  resultadoPontos: {
    fontSize: 24,
    fontWeight: '700',
    color: CORES.azul,
    marginBottom: 24,
  },

  botoesResultado: {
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