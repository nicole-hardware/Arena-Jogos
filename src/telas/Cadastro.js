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
  cadastrarUsuario,
  sair,
  mensagemErro,
} from '../firebase';

export default function Cadastro({irPara}) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirma, setConfirma] = useState('');
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [mostrarConfirma, setMostrarConfirma] = useState(false);
  const [campoAtivo, setCampoAtivo] = useState('');

  const trava = useRef(false);

  const cadastrar = async () => {
    if (trava.current) return;

    setErro('');
    setSucesso('');

    if (
      !nome.trim() ||
      !email.trim() ||
      !senha ||
      !confirma
    ) {
      setErro('Preencha todos os campos.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErro('Informe um e-mail válido.');
      return;
    }

    if (senha.length < 6) {
      setErro('A senha precisa ter pelo menos 6 caracteres.');
      return;
    }

    if (senha !== confirma) {
      setErro('As senhas não são iguais.');
      return;
    }

    trava.current = true;
    setCarregando(true);

    try {
      await cadastrarUsuario(
        nome.trim(),
        email.trim().toLowerCase(),
        senha,
      );

      await sair();

      setSucesso('Conta criada com sucesso!');

      setTimeout(() => {
        irPara('login');
      }, 1500);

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

            <Text style={s.marca}>Minijogos</Text>
          </View>

          <View style={s.card}>
            <Text style={s.titulo}>Criar conta</Text>

            <Text style={s.subtitulo}>
              Cadastre-se para jogar e participar do ranking.
            </Text>

            <View style={s.formulario}>
              <View style={s.campo}>
                <Text style={s.rotulo}>Nome completo</Text>

                <TextInput
                  accessibilityLabel="Nome completo"
                  style={[
                    s.input,
                    campoAtivo === 'nome' && s.inputAtivo,
                  ]}
                  placeholder="Digite seu nome"
                  placeholderTextColor="#94A3B8"
                  value={nome}
                  onChangeText={setNome}
                  autoCapitalize="words"
                  autoComplete="name"
                  editable={!carregando}
                  onFocus={() => setCampoAtivo('nome')}
                  onBlur={() => setCampoAtivo('')}
                />
              </View>

              <View style={s.campo}>
                <Text style={s.rotulo}>E-mail</Text>

                <TextInput
                  accessibilityLabel="E-mail"
                  style={[
                    s.input,
                    campoAtivo === 'email' && s.inputAtivo,
                  ]}
                  placeholder="nome@email.com"
                  placeholderTextColor="#94A3B8"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="email"
                  editable={!carregando}
                  onFocus={() => setCampoAtivo('email')}
                  onBlur={() => setCampoAtivo('')}
                />
              </View>

              <View style={s.campo}>
                <Text style={s.rotulo}>Senha</Text>

                <View
                  style={[
                    s.inputSenha,
                    campoAtivo === 'senha' && s.inputAtivo,
                  ]}
                >
                  <TextInput
                    accessibilityLabel="Senha"
                    style={s.inputInterno}
                    placeholder="Mínimo de 6 caracteres"
                    placeholderTextColor="#94A3B8"
                    value={senha}
                    onChangeText={setSenha}
                    secureTextEntry={!mostrarSenha}
                    autoCapitalize="none"
                    autoCorrect={false}
                    autoComplete="new-password"
                    editable={!carregando}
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

              <View style={s.campo}>
                <Text style={s.rotulo}>
                  Confirmar senha
                </Text>

                <View
                  style={[
                    s.inputSenha,
                    campoAtivo === 'confirma' && s.inputAtivo,
                  ]}
                >
                  <TextInput
                    accessibilityLabel="Confirmar senha"
                    style={s.inputInterno}
                    placeholder="Repita sua senha"
                    placeholderTextColor="#94A3B8"
                    value={confirma}
                    onChangeText={setConfirma}
                    secureTextEntry={!mostrarConfirma}
                    autoCapitalize="none"
                    autoCorrect={false}
                    autoComplete="new-password"
                    editable={!carregando}
                    onFocus={() => setCampoAtivo('confirma')}
                    onBlur={() => setCampoAtivo('')}
                  />

                  <TouchableOpacity
                    accessibilityRole="button"
                    accessibilityLabel={
                      mostrarConfirma
                        ? 'Ocultar confirmação de senha'
                        : 'Mostrar confirmação de senha'
                    }
                    onPress={() => setMostrarConfirma(v => !v)}
                    style={s.visualizar}
                  >
                    <Text style={s.visualizarTexto}>
                      {mostrarConfirma ? 'Ocultar' : 'Mostrar'}
                    </Text>
                  </TouchableOpacity>
                </View>

                {confirma.length > 0 && (
                  <Text
                    style={[
                      s.validacao,
                      {
                        color:
                          senha === confirma
                            ? '#087F78'
                            : '#B5364C',
                      },
                    ]}
                  >
                    {senha === confirma
                      ? '✓ As senhas coincidem'
                      : 'As senhas não coincidem'}
                  </Text>
                )}
              </View>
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

            {!!sucesso && (
              <View style={s.sucesso}>
                <Text
                  accessibilityLiveRegion="polite"
                  style={s.sucessoTexto}
                >
                  ✓ {sucesso}
                </Text>
              </View>
            )}

            <TouchableOpacity
              accessibilityRole="button"
              activeOpacity={0.8}
              disabled={carregando}
              onPress={cadastrar}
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
                    {sucesso
                      ? 'Redirecionando...'
                      : 'Criando conta...'}
                  </Text>
                </View>
              ) : (
                <Text style={s.botaoTexto}>
                  Criar conta
                </Text>
              )}
            </TouchableOpacity>

            <View style={s.divisor} />

            <View style={s.login}>
              <Text style={s.loginTexto}>
                Já possui uma conta?
              </Text>

              <TouchableOpacity
                accessibilityRole="button"
                disabled={carregando}
                onPress={() => irPara('login')}
              >
                <Text style={s.loginLink}>
                  Entrar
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
    fontSize: 13,
    lineHeight: 20,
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

  validacao: {
    fontSize: 11,
    fontWeight: '500',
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

  sucesso: {
    backgroundColor: '#E4F3F1',
    borderWidth: 1,
    borderColor: '#B6DCD6',
    borderRadius: 9,
    padding: 13,
    marginTop: 18,
  },

  sucessoTexto: {
    color: '#087F78',
    fontSize: 13,
    fontWeight: '600',
  },

  botao: {
    minHeight: 50,
    backgroundColor: '#17263E',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 26,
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

  login: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },

  loginTexto: {
    color: '#64748B',
    fontSize: 13,
  },

  loginLink: {
    color: '#087F78',
    fontSize: 13,
    fontWeight: '700',
  },

  rodape: {
    fontSize: 11,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 24,
    lineHeight: 18,
  },
});