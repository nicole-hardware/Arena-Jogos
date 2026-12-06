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
  logarUsuario,
  mensagemErro,
} from '../firebase';

export default function Login({irPara, entrar}) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [campoAtivo, setCampoAtivo] = useState('');

  const trava = useRef(false);
  const senhaRef = useRef(null);

  const logar = async () => {
    if (trava.current) return;

    setErro('');

    const endereco = email.trim().toLowerCase();

    if (!endereco || !senha) {
      setErro('Preencha e-mail e senha.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(endereco)) {
      setErro('Informe um e-mail válido.');
      return;
    }

    trava.current = true;
    setCarregando(true);

    try {
      const u = await logarUsuario(endereco, senha);
      entrar(u);
    } catch (e) {
      setErro(mensagemErro(e));
      setCarregando(false);
      trava.current = false;
    }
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

            <Text style={s.marca}>
              Minijogos
            </Text>
          </View>

          <View style={s.card}>
            <Text style={s.titulo}>
              Entrar
            </Text>

            <Text style={s.subtitulo}>
              Acesse sua conta para continuar.
            </Text>

            <View style={s.formulario}>
              <View style={s.campo}>
                <Text style={s.rotulo}>
                  E-mail
                </Text>

                <TextInput
                  accessibilityLabel="E-mail"
                  style={[
                    s.input,
                    campoAtivo === 'email' && s.inputAtivo,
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
                  returnKeyType="next"
                  onSubmitEditing={() => senhaRef.current?.focus()}
                  onFocus={() => setCampoAtivo('email')}
                  onBlur={() => setCampoAtivo('')}
                />
              </View>

              <View style={s.campo}>
                <Text style={s.rotulo}>
                  Senha
                </Text>

                <View
                  style={[
                    s.inputSenha,
                    campoAtivo === 'senha' && s.inputAtivo,
                  ]}
                >
                  <TextInput
                    ref={senhaRef}
                    accessibilityLabel="Senha"
                    style={s.inputInterno}
                    placeholder="Digite sua senha"
                    placeholderTextColor="#94A3B8"
                    value={senha}
                    onChangeText={valor => {
                      setSenha(valor);
                      setErro('');
                    }}
                    secureTextEntry={!mostrarSenha}
                    autoCapitalize="none"
                    autoCorrect={false}
                    autoComplete="current-password"
                    editable={!carregando}
                    returnKeyType="go"
                    onSubmitEditing={logar}
                    onFocus={() => setCampoAtivo('senha')}
                    onBlur={() => setCampoAtivo('')}
                  />

                  <TouchableOpacity
                    accessibilityRole="button"
                    accessibilityLabel={
                      mostrarSenha
                        ? 'Ocultar senha'
                        : 'Mostrar senha'
                    }
                    onPress={() => setMostrarSenha(v => !v)}
                    style={s.visualizar}
                  >
                    <Text style={s.visualizarTexto}>
                      {mostrarSenha ? 'Ocultar' : 'Mostrar'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              <TouchableOpacity
                accessibilityRole="button"
                disabled={carregando}
                onPress={() => irPara('esqueci')}
                style={s.esqueci}
              >
                <Text style={s.esqueciTexto}>
                  Esqueci minha senha
                </Text>
              </TouchableOpacity>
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
              onPress={logar}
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
                    Entrando...
                  </Text>
                </View>
              ) : (
                <Text style={s.botaoTexto}>
                  Entrar
                </Text>
              )}
            </TouchableOpacity>

            <View style={s.divisor} />

            <View style={s.cadastro}>
              <Text style={s.cadastroTexto}>
                Ainda não possui uma conta?
              </Text>

              <TouchableOpacity
                accessibilityRole="button"
                disabled={carregando}
                onPress={() => irPara('cadastro')}
                style={s.botaoCadastro}
              >
                <Text style={s.botaoCadastroTexto}>
                  Criar conta
                </Text>
              </TouchableOpacity>
            </View>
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

  titulo: {
    fontSize: 28,
    fontWeight: '800',
    color: '#17263E',
    marginBottom: 8,
  },

  subtitulo: {
    fontSize: 14,
    lineHeight: 22,
    color: '#64748B',
    marginBottom: 26,
  },

  formulario: {
    gap: 18,
  },

  campo: {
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

  inputSenha: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#DCE4ED',
    borderRadius: 10,
    overflow: 'hidden',
  },

  inputInterno: {
    flex: 1,
    minWidth: 0,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 14,
    color: '#17263E',
    backgroundColor: 'transparent',
  },

  visualizar: {
    paddingHorizontal: 13,
    paddingVertical: 15,
  },

  visualizarTexto: {
    fontSize: 11,
    fontWeight: '700',
    color: '#087F78',
  },

  esqueci: {
    alignSelf: 'flex-end',
    paddingVertical: 4,
  },

  esqueciTexto: {
    fontSize: 12,
    fontWeight: '600',
    color: '#087F78',
  },

  erro: {
    backgroundColor: '#FCE7EA',
    borderWidth: 1,
    borderColor: '#F1C4CB',
    borderRadius: 9,
    padding: 13,
    marginTop: 18,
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

  cadastro: {
    alignItems: 'center',
    gap: 14,
  },

  cadastroTexto: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
  },

  botaoCadastro: {
    width: '100%',
    minHeight: 48,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#087F78',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
  },

  botaoCadastroTexto: {
    fontSize: 14,
    fontWeight: '700',
    color: '#087F78',
  },

  rodape: {
    fontSize: 11,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 24,
    lineHeight: 18,
  },
});