import React, {useRef, useState} from 'react';
import {
  View,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import {
  recuperarSenha,
  mensagemErro,
} from '../firebase';

export default function Esqueci({irPara}) {
  const [email, setEmail] = useState('');
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [campoAtivo, setCampoAtivo] = useState(false);

  const trava = useRef(false);

  const enviar = async () => {
    if (trava.current) return;

    setErro('');
    setSucesso(false);

    const endereco = email.trim().toLowerCase();

    if (!endereco) {
      setErro('Informe seu e-mail.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(endereco)) {
      setErro('Informe um e-mail válido.');
      return;
    }

    trava.current = true;
    setCarregando(true);

    try {
      await recuperarSenha(endereco);
      setSucesso(true);
    } catch (e) {
      setErro(mensagemErro(e));
    } finally {
      setCarregando(false);
      trava.current = false;
    }
  };

  const alterarEmail = () => {
    setSucesso(false);
    setErro('');
  };

  return (
    <KeyboardAvoidingView
      style={s.tela}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={s.conteudo}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={s.container}>
          <View style={s.cabecalho}>
            <View style={s.logo}>
              <View style={s.logoLinha}>
                <Text style={s.logoX}>×</Text>
                <Text style={s.logoO}>○</Text>
              </View>

              <View style={s.logoLinha}>
                <Text style={s.logoO}>○</Text>
                <Text style={s.logoX}>×</Text>
              </View>
            </View>

            <Text style={s.marca}>Minijogos</Text>
          </View>

          <View style={s.card}>
            {!sucesso ? (
              <>
                <View style={s.iconeContainer}>
                  <View style={s.cadeado}>
                    <View style={s.cadeadoArco} />

                    <View style={s.cadeadoCorpo}>
                      <View style={s.cadeadoChave} />
                    </View>
                  </View>
                </View>

                <Text style={s.titulo}>
                  Recuperar senha
                </Text>

                <Text style={s.subtitulo}>
                  Informe o e-mail da sua conta para
                  receber o link de redefinição de senha.
                </Text>

                <View style={s.formulario}>
                  <Text style={s.rotulo}>
                    E-mail
                  </Text>

                  <TextInput
                    accessibilityLabel="E-mail"
                    style={[
                      s.input,
                      campoAtivo && s.inputAtivo,
                    ]}
                    placeholder="nome@email.com"
                    placeholderTextColor="#94A3B8"
                    value={email}
                    onChangeText={valor => {
                      setEmail(valor);
                      setErro('');
                    }}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    autoComplete="email"
                    editable={!carregando}
                    returnKeyType="send"
                    onSubmitEditing={enviar}
                    onFocus={() => setCampoAtivo(true)}
                    onBlur={() => setCampoAtivo(false)}
                  />
                </View>

                {!!erro && (
                  <View style={s.erro}>
                    <Text
                      accessibilityLiveRegion="polite"
                      style={s.erroTexto}
                    >
                      {erro}
                    </Text>
                  </View>
                )}

                <TouchableOpacity
                  accessibilityRole="button"
                  activeOpacity={0.8}
                  disabled={carregando}
                  onPress={enviar}
                  style={[
                    s.botao,
                    carregando && s.botaoDesabilitado,
                  ]}
                >
                  {carregando ? (
                    <View style={s.carregamento}>
                      <ActivityIndicator
                        size="small"
                        color="#FFFFFF"
                      />

                      <Text style={s.botaoTexto}>
                        Enviando...
                      </Text>
                    </View>
                  ) : (
                    <Text style={s.botaoTexto}>
                      Enviar link
                    </Text>
                  )}
                </TouchableOpacity>
              </>
            ) : (
              <>
                <View style={s.sucessoIcone}>
                  <Text style={s.sucessoSimbolo}>
                    ✓
                  </Text>
                </View>

                <Text
                  accessibilityLiveRegion="polite"
                  style={s.sucessoTitulo}
                >
                  Solicitação enviada
                </Text>

                <Text style={s.sucessoDescricao}>
                  Se houver uma conta vinculada ao
                  e-mail abaixo, você receberá um link
                  para redefinir sua senha.
                </Text>

                <View style={s.emailCard}>
                  <Text style={s.emailTexto}>
                    {email.trim().toLowerCase()}
                  </Text>
                </View>

                <Text style={s.orientacao}>
                  Confira também sua caixa de spam.
                </Text>

                <TouchableOpacity
                  accessibilityRole="button"
                  activeOpacity={0.8}
                  onPress={() => irPara('login')}
                  style={s.botao}
                >
                  <Text style={s.botaoTexto}>
                    Voltar ao login
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  accessibilityRole="button"
                  onPress={alterarEmail}
                  style={s.botaoSecundario}
                >
                  <Text style={s.botaoSecundarioTexto}>
                    Alterar e-mail
                  </Text>
                </TouchableOpacity>
              </>
            )}

            {!sucesso && (
              <>
                <View style={s.divisor} />

                <TouchableOpacity
                  accessibilityRole="button"
                  disabled={carregando}
                  onPress={() => irPara('login')}
                  style={s.voltar}
                >
                  <Text style={s.voltarTexto}>
                    ← Voltar ao login
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </View>

          <Text style={s.rodape}>
            PUC Minas · Engenharia de Aplicações Móveis
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#EFF3F8',
  },

  conteudo: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 32,
  },

  container: {
    width: '100%',
    maxWidth: 460,
  },

  cabecalho: {
    alignItems: 'center',
    marginBottom: 26,
  },

  logo: {
    width: 66,
    height: 66,
    backgroundColor: '#17263E',
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  logoLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  logoX: {
    color: '#5EEAD4',
    fontSize: 25,
    fontWeight: '800',
    lineHeight: 25,
  },

  logoO: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
    lineHeight: 25,
  },

  marca: {
    fontSize: 23,
    fontWeight: '800',
    color: '#17263E',
    letterSpacing: 0.3,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E7EF',
    borderRadius: 18,
    padding: 26,
    shadowColor: '#17263E',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.06,
    shadowRadius: 18,
    elevation: 3,
  },

  iconeContainer: {
    width: 66,
    height: 66,
    backgroundColor: '#E4F3F1',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },

  cadeado: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  cadeadoArco: {
    width: 20,
    height: 19,
    borderWidth: 3,
    borderColor: '#087F78',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    marginBottom: -3,
  },

  cadeadoCorpo: {
    width: 30,
    height: 23,
    borderRadius: 5,
    backgroundColor: '#087F78',
    alignItems: 'center',
    justifyContent: 'center',
  },

  cadeadoChave: {
    width: 4,
    height: 9,
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
  },

  titulo: {
    fontSize: 28,
    fontWeight: '800',
    color: '#17263E',
    marginBottom: 10,
  },

  subtitulo: {
    fontSize: 14,
    lineHeight: 22,
    color: '#64748B',
    marginBottom: 26,
  },

  formulario: {
    gap: 8,
  },

  rotulo: {
    fontSize: 13,
    fontWeight: '600',
    color: '#17263E',
  },

  input: {
    minHeight: 50,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#DCE4ED',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 14,
    color: '#17263E',
  },

  inputAtivo: {
    borderColor: '#087F78',
    backgroundColor: '#FFFFFF',
  },

  erro: {
    backgroundColor: '#FCE7EA',
    borderWidth: 1,
    borderColor: '#F1C4CB',
    borderRadius: 9,
    padding: 13,
    marginTop: 16,
  },

  erroTexto: {
    color: '#B5364C',
    fontSize: 13,
    lineHeight: 19,
  },

  botao: {
    minHeight: 50,
    backgroundColor: '#17263E',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
    paddingVertical: 15,
  },

  botaoDesabilitado: {
    opacity: 0.65,
  },

  botaoTexto: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },

  carregamento: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  divisor: {
    height: 1,
    backgroundColor: '#E0E7EF',
    marginVertical: 24,
  },

  voltar: {
    alignItems: 'center',
    paddingVertical: 4,
  },

  voltarTexto: {
    fontSize: 13,
    fontWeight: '700',
    color: '#087F78',
  },

  sucessoIcone: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E4F3F1',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },

  sucessoSimbolo: {
    fontSize: 40,
    fontWeight: '700',
    color: '#087F78',
  },

  sucessoTitulo: {
    fontSize: 25,
    fontWeight: '800',
    color: '#17263E',
    textAlign: 'center',
    marginBottom: 12,
  },

  sucessoDescricao: {
    fontSize: 14,
    lineHeight: 22,
    color: '#64748B',
    textAlign: 'center',
  },

  emailCard: {
    backgroundColor: '#EFF3F8',
    borderRadius: 10,
    padding: 16,
    marginVertical: 20,
    alignItems: 'center',
  },

  emailTexto: {
    fontSize: 14,
    fontWeight: '700',
    color: '#17263E',
    textAlign: 'center',
  },

  orientacao: {
    fontSize: 12,
    lineHeight: 19,
    color: '#64748B',
    textAlign: 'center',
  },

  botaoSecundario: {
    borderWidth: 1,
    borderColor: '#E0E7EF',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
    marginTop: 12,
  },

  botaoSecundarioTexto: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
  },

  rodape: {
    fontSize: 11,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 24,
    lineHeight: 18,
  },
});