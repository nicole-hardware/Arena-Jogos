# Arena de Jogos

Aplicativo de jogos desenvolvido em React Native e Expo, com modalidades individuais e multiplayer, autenticação de usuários, histórico de partidas e ranking integrado ao Firebase.

## Informações acadêmicas

- Instituição: PUC Minas - Poços de Caldas
- Curso: Ciência da Computação
- Disciplina: Engenharia de Aplicações Móveis
- Período: 2026 - 2º semestre
- Professor: Will Machado

## Integrantes

- Ellen Stefany da Silva
- Aline Maria de Miranda Pereira
- Nicole Cristina dos Santos

## Funcionalidades

- Cadastro e autenticação de usuários.
- Recuperação de senha por e-mail.
- Jogos individuais com níveis de dificuldade.
- Partidas multiplayer por turnos.
- Criação e acesso a salas por código.
- Ranking geral de jogadores.
- Histórico de partidas e pontuações.
- Edição de perfil.
- Exclusão de conta.

## Tecnologias utilizadas

- React Native
- Expo SDK 54
- JavaScript
- Firebase Authentication
- Cloud Firestore
- API REST

## Execução do projeto

### Pré-requisitos

- Node.js
- Expo Go compatível com o SDK do projeto.

### Instalação

```bash
npm install
```

### Inicialização

```bash
npx expo start
```

Para executar em um dispositivo móvel, escaneie o QR Code disponibilizado pelo Expo.

Para executar no navegador, pressione `w` no terminal.

### Testes

```bash
npm test
```

## Jogos disponíveis

### Jogo da Velha

Partida individual contra o computador.

- Normal: o computador identifica oportunidades de vitória e bloqueia ameaças.
- Difícil: utiliza o algoritmo Minimax para avaliar os possíveis movimentos.

### Quiz

Jogo de perguntas e respostas com oito questões por partida.

- Normal: 30 segundos por questão e mínimo de 6 acertos para vencer.
- Difícil: 40 segundos por questão e mínimo de 7 acertos para vencer.

As perguntas e alternativas são selecionadas e embaralhadas a cada partida.

### Pedra, Papel e Tesoura

Partida individual contra o computador.

- Normal: primeiro jogador a alcançar 3 vitórias.
- Difícil: primeiro jogador a alcançar 5 vitórias.

A escolha do computador é sorteada antes da jogada do usuário.

### Jogo da Velha Multiplayer

Partidas online entre dois usuários cadastrados.

O acesso ocorre por meio de um código de oito caracteres, permitindo a criação de salas e a realização de partidas por turnos.

Cada usuário pode participar de diferentes partidas simultaneamente, com adversários distintos.

## Sistema de pontuação

| Jogo | Normal | Difícil |
| --- | ---: | ---: |
| Jogo da Velha | 30 | 60 |
| Quiz | 60 | 80 |
| Pedra, Papel e Tesoura | 40 | 60 |
| Jogo da Velha Multiplayer | 50 | - |

Os pontos são atribuídos em caso de vitória. Derrotas e empates não geram pontuação.

A dificuldade permanece bloqueada durante a partida. Partidas individuais abandonadas antes da conclusão não são contabilizadas.

## Ranking

O ranking apresenta a classificação dos usuários de acordo com a pontuação acumulada.

O sistema exibe até nove jogadores, priorizando a posição do usuário autenticado, os quatro jogadores acima e os quatro abaixo.

A atualização ocorre automaticamente a cada 20 segundos, após o registro de resultados ou por solicitação manual.

## Arquitetura do projeto

| Arquivo ou diretório | Responsabilidade |
| --- | --- |
| `App.js` | Gerenciamento da sessão e navegação |
| `app.json` | Configurações do aplicativo Expo |
| `index.js` | Inicialização da aplicação |
| `estilos.js` | Estilos compartilhados |
| `firebase.js` | Integração com o Firebase |
| `firebase.json` | Configurações do Firebase |
| `assets/` | Recursos gráficos |
| `componentes/` | Componentes reutilizáveis |
| `telas/` | Interfaces do aplicativo |
| `jogos/` | Implementação dos jogos |
| `logica/` | Regras, algoritmos e processamento |
| `bd/` | Estrutura e regras do banco de dados |
| `testes/` | Testes automatizados |
| `package.json` | Dependências e scripts |
| `package-lock.json` | Controle das versões das dependências |

## Banco de dados

O Firebase Authentication é responsável pela autenticação dos usuários.

O Cloud Firestore armazena os perfis, pontuações, histórico de partidas e salas multiplayer.

### Coleção `usuarios`

| Campo | Tipo | Descrição |
| --- | --- | --- |
| nome | String | Nome do usuário |
| email | String | E-mail cadastrado |
| pontos | Inteiro | Pontuação acumulada |
| partidas | Inteiro | Total de partidas concluídas |
| criadoEm | Timestamp | Data de cadastro |

### Coleção `partidas`

| Campo | Tipo | Descrição |
| --- | --- | --- |
| uid | String | Identificação do usuário |
| nome | String | Nome do jogador |
| jogo | String | Modalidade disputada |
| pontos | Inteiro | Pontuação obtida |
| data | Timestamp | Data de conclusão |
| salaId | String | Identificação da sala multiplayer, quando aplicável |

### Coleção `multiplayer`

| Campo | Tipo | Descrição |
| --- | --- | --- |
| xUid | String | Identificação do jogador X |
| oUid | String | Identificação do jogador O |
| xNome | String | Nome do jogador X |
| oNome | String | Nome do jogador O |
| tabuleiro | Array | Estado das posições do tabuleiro |
| vez | String | Identificação do jogador da vez |
| estado | String | Situação da partida |
| vencedor | String | Identificação do vencedor |
| ultima | Inteiro | Posição da última jogada |
| criadoEm | Timestamp | Data de criação |
| atualizadoEm | Timestamp | Data da última atualização |

## Funcionamento do multiplayer

1. O primeiro jogador cria uma sala.
2. O segundo jogador informa o código da sala.
3. O jogador X inicia a partida.
4. Os jogadores realizam movimentos alternados.
5. O sistema identifica a vitória ou o empate.
6. O resultado é registrado no histórico e no ranking.

As partidas são sincronizadas com o servidor a cada três segundos e podem ser atualizadas manualmente.

Os usuários podem sair do aplicativo e retomar suas partidas posteriormente.

O registro de resultados utiliza identificadores únicos para evitar a duplicação da pontuação.

## Segurança e integridade dos dados

As regras de segurança do Firestore restringem o acesso e as alterações aos usuários autorizados.

No multiplayer, são verificadas as seguintes condições:

- Participação na sala.
- Ordem dos turnos.
- Disponibilidade da posição selecionada.
- Alteração de uma única posição por jogada.
- Resultado da partida.
- Registro único da pontuação.

Os resultados multiplayer são preservados após a exclusão de uma conta.

Nos jogos individuais, a validação dos resultados ocorre no aplicativo.

As regras de segurança estão disponíveis em `bd/firestore.rules` e devem ser publicadas no projeto Firebase para utilização do multiplayer.

## Interface

A aplicação possui interface responsiva para dispositivos móveis e navegadores web.

As telas seguem uma identidade visual padronizada, com componentes reutilizáveis, indicadores de carregamento, mensagens de erro e identificação visual dos resultados das partidas.

## Testes

O projeto inclui testes automatizados para verificar:

- Regras dos jogos.
- Algoritmo Minimax.
- Seleção e embaralhamento de perguntas.
- Classificação dos jogadores.
- Alternância de turnos no multiplayer.
- Concorrência entre jogadores.
- Registro de resultados sem duplicação.
- Regras de segurança do Firestore.

### Testes das regras do Firestore

Os testes locais podem ser executados com Node.js, Java 21 e Firebase CLI.

```bash
npx firebase-tools emulators:exec --only firestore --project demo-arena "npm run test:regras"
```

## Validação

A validação final contempla a execução das funcionalidades em dispositivos reais, incluindo autenticação, jogos individuais, multiplayer, histórico e atualização do ranking.

Os testes realizados no emulador local não substituem a validação no ambiente Firebase utilizado pela aplicação.