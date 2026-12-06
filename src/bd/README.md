# Banco de Dados - Arena de Jogos

A aplicação utiliza o Firebase Authentication para autenticação e o Cloud Firestore para armazenar os perfis, as pontuações, o histórico de partidas e as salas multiplayer.

A comunicação com o Firebase é realizada pela API REST, centralizada no arquivo `firebase.js`. As permissões de acesso ao Firestore são definidas em `firestore.rules`.

## 1. Estrutura do banco

O banco possui três coleções principais:

| Coleção | Identificador do documento | Finalidade |
| --- | --- | --- |
| `usuarios` | UID do Firebase Authentication | Perfil e pontuação acumulada |
| `partidas` | Identificador da partida ou do resultado multiplayer | Histórico individual de partidas concluídas |
| `multiplayer` | Código de oito caracteres | Estado compartilhado das partidas online |

O UID identifica a mesma conta no Firebase Authentication e no Firestore. As senhas são gerenciadas pelo Firebase Authentication e não são armazenadas nos documentos da aplicação.

## 2. Coleção `usuarios`

Cada documento representa o perfil de um usuário.

**Caminho:** `usuarios/{uid}`

| Campo | Tipo | Descrição |
| --- | --- | --- |
| `nome` | string | Nome exibido no perfil e no ranking |
| `email` | string | E-mail utilizado no cadastro |
| `pontos` | inteiro | Pontuação acumulada nas partidas |
| `partidas` | inteiro | Quantidade de partidas concluídas e registradas |
| `criadoEm` | timestamp | Data e horário de criação do perfil |

### Funcionamento

No cadastro, o Firebase Authentication cria a conta e fornece seu UID. Em seguida, a aplicação cria o documento correspondente em `usuarios`, com pontuação e quantidade de partidas iguais a zero.

Ao concluir uma partida, o histórico é registrado e os totais do usuário são atualizados. Vitórias acrescentam pontos conforme o jogo. Empates e derrotas não acrescentam pontos, mas contabilizam uma partida concluída.

A edição do nome atualiza o perfil. Os nomes presentes em registros anteriores de partidas e salas representam o nome utilizado na ocasião do registro.

## 3. Coleção `partidas`

Armazena o histórico individual de partidas concluídas.

**Caminho:** `partidas/{id}`

| Campo | Tipo | Descrição |
| --- | --- | --- |
| `uid` | string | Identificador do usuário ao qual o resultado pertence |
| `nome` | string | Nome do usuário no momento do registro |
| `jogo` | string | Nome do jogo disputado |
| `pontos` | inteiro | Pontuação obtida naquela partida |
| `data` | timestamp | Data e horário do registro |
| `salaId` | string | Código da sala, presente nos resultados multiplayer |

### Partidas single-player

Cada partida concluída gera um documento com o usuário, o jogo, os pontos e a data.

A criação do histórico e o incremento dos totais do perfil são enviados no mesmo commit atômico. Se uma das operações for rejeitada, o conjunto não é aplicado.

O resultado dos jogos single-player é calculado no aplicativo.

### Partidas multiplayer

Cada participante possui seu próprio registro de resultado, identificado por:

`multi_{codigoDaSala}_{uid}`

Exemplo de caminho:

`partidas/multi_ABCD1234_UID_DO_USUARIO`

O identificador associa o resultado a uma sala e a um participante. Como a criação exige que esse documento ainda não exista, a mesma partida não pode ser registrada novamente para o mesmo usuário.

## 4. Coleção `multiplayer`

Armazena o estado compartilhado das partidas de jogo da velha online.

**Caminho:** `multiplayer/{codigoDaSala}`

Cada sala recebe um código de oito caracteres. O criador compartilha esse código com o adversário, que entra utilizando sua própria conta.

| Campo | Tipo | Descrição |
| --- | --- | --- |
| `xUid` | string | UID do jogador X, que criou a sala |
| `xNome` | string | Nome do jogador X |
| `oUid` | string | UID do jogador O; vazio enquanto a sala aguarda convidado |
| `oNome` | string | Nome do jogador O; vazio antes da entrada |
| `tabuleiro` | array de strings | Estado das nove casas |
| `vez` | string | UID do jogador autorizado a realizar a próxima jogada |
| `estado` | string | Situação atual da partida |
| `vencedor` | string | UID do vencedor; vazio quando não há vencedor |
| `ultima` | inteiro | Índice da última casa jogada |
| `criadoEm` | timestamp | Data e horário de criação da sala |
| `atualizadoEm` | timestamp | Data e horário da última alteração |

### Representação do tabuleiro

O tabuleiro possui nove posições, com índices de `0` a `8`.

| Linha | Índices |
| --- | --- |
| Primeira | `0`, `1`, `2` |
| Segunda | `3`, `4`, `5` |
| Terceira | `6`, `7`, `8` |

Cada posição aceita um dos seguintes valores:

| Valor | Significado |
| --- | --- |
| `.` | Casa vazia |
| `X` | Casa ocupada pelo jogador X |
| `O` | Casa ocupada pelo jogador O |

Antes da primeira jogada, todas as casas estão vazias e o campo `ultima` possui o valor `-1`.

### Estados da partida

| Estado | Descrição |
| --- | --- |
| `aguardando` | Sala criada, aguardando a entrada do jogador O |
| `jogando` | Dois participantes definidos e partida em andamento |
| `finalizada` | Partida encerrada por vitória ou empate |

O jogador X inicia a partida. Após cada jogada válida, o campo `vez` passa a identificar o adversário.

Quando um jogador completa uma linha, coluna ou diagonal, seu UID é gravado em `vencedor`. Se o tabuleiro ficar completo sem uma sequência vencedora, a partida termina empatada.

No encerramento, `estado` recebe `finalizada` e `vez` fica vazio.

## 5. Participação em várias partidas

Cada sala possui seu próprio tabuleiro, participantes e controle de turno. Dessa forma, um usuário pode manter várias partidas simultâneas, contra adversários iguais ou diferentes.

Para montar a lista de partidas do usuário, a aplicação realiza duas consultas:

- Salas em que `xUid` corresponde ao usuário autenticado.
- Salas em que `oUid` corresponde ao usuário autenticado.

Os resultados são reunidos, os documentos repetidos são removidos e a lista é ordenada pela última atualização.

Essa consulta não depende de índice composto.

## 6. Sincronização e controle de concorrência

Enquanto a tela multiplayer está aberta, a aplicação consulta o estado da sala ou a lista de partidas a cada três segundos. Também existe atualização manual.

O estado permanece no Firestore quando o usuário sai da tela ou encerra o aplicativo. Ao entrar novamente, ele pode consultar suas salas e continuar aguardando ou realizar sua próxima jogada.

### Controle de versão

A entrada do segundo jogador e as jogadas utilizam o `updateTime` do documento como precondição de gravação.

Esse valor é um metadado fornecido pelo Firestore e não faz parte dos campos cadastrados manualmente na sala.

A alteração só é aceita se o documento continuar na versão que o aplicativo consultou. Caso outra operação tenha atualizado a sala, a gravação baseada na versão anterior é rejeitada.

Esse controle evita, por exemplo:

- Dois convidados ocuparem a segunda vaga simultaneamente.
- Uma jogada sobrescrever uma alteração mais recente.
- Dois dispositivos alterarem o mesmo estado sem conferir sua versão.

## 7. Pontuação

| Jogo | Condição de vitória | Pontos |
| --- | --- | --- |
| Jogo da velha single-player | Vencer o computador | 30 no normal ou 60 no difícil |
| Pedra, papel e tesoura | Vencer a série contra o computador | 40 no normal ou 60 no difícil |
| Quiz | Superar a marca de acertos definida para o computador | 60 no normal ou 80 no difícil |
| Jogo da velha multiplayer | Vencer outro usuário | 50 |

Empates e derrotas recebem zero pontos.

### Registro do resultado multiplayer

Cada participante registra apenas o próprio resultado ao consultar sua lista de partidas ou abrir uma sala finalizada.

O registro realiza duas operações no mesmo commit:

1. Cria o documento individual do resultado em `partidas`.
2. Incrementa os campos `pontos` e `partidas` no perfil do usuário.

O vencedor recebe 50 pontos. O outro participante recebe zero. Em caso de empate, ambos recebem zero.

Se um participante estiver offline, seu resultado será registrado quando ele retornar à área multiplayer e consultar a partida.

Os registros multiplayer permanecem imutáveis para impedir que uma mesma partida gere pontuação mais de uma vez.

## 8. Ranking

O ranking utiliza os campos `nome`, `pontos` e `partidas` da coleção `usuarios`.

A ordenação considera:

1. Maior pontuação.
2. Nome, em caso de empate na pontuação.
3. Identificador do usuário, como critério adicional de desempate.

Cada usuário recebe uma posição global após a ordenação.

A lista apresentada reúne:

- Os quatro jogadores imediatamente acima do usuário autenticado.
- O próprio usuário.
- Os quatro jogadores imediatamente abaixo.

Quando o usuário está próximo do início ou do fim do ranking, as posições disponíveis do outro lado completam a lista de nove participantes.

Se houver menos de nove participantes elegíveis, a aplicação apresenta os existentes e informa a quantidade insuficiente. Usuários com partidas registradas participam do ranking; o usuário autenticado também é incluído para que possa visualizar sua posição.

O ranking é atualizado periodicamente, manualmente e após a confirmação de novos pontos na sessão atual.

## 9. Regras de acesso

As regras de segurança estão definidas em `firestore.rules`.

| Recurso | Permissão |
| --- | --- |
| Perfis e pontuações | Leitura por usuários autenticados para composição do ranking |
| Cadastro de perfil | Criação do documento associado ao próprio UID |
| Alteração de perfil | Restrita ao próprio usuário e aos campos permitidos |
| Histórico individual | Consulta dos registros pertencentes ao usuário |
| Consulta de sala por código | Permitida a usuários autenticados |
| Listagem de salas | Restrita às salas em que o usuário participa |
| Entrada em sala | Permitida para ocupar a segunda vaga disponível |
| Jogadas | Permitidas somente aos participantes, respeitando o turno |
| Resultado multiplayer | Registro individual validado com base na sala finalizada |

Nas jogadas multiplayer, as regras verificam:

- Se a partida está em andamento.
- Se o usuário participa da sala.
- Se é a vez desse usuário.
- Se a casa escolhida está vazia.
- Se apenas uma casa foi alterada.
- Se a marca utilizada corresponde ao jogador.
- Se o próximo turno está correto.
- Se o encerramento e o vencedor correspondem ao tabuleiro.

Nos resultados multiplayer, as regras verificam a participação do usuário, o encerramento da sala, a pontuação correspondente e a atualização dos totais.

A validação dos jogos single-player permanece no cliente. As regras restringem as alterações ao próprio perfil, mas não reconstituem essas partidas no servidor.

## 10. Exclusão de conta

A exclusão remove os registros single-player do usuário, seu documento de perfil e sua conta no Firebase Authentication.

As salas e os registros de resultados multiplayer são preservados. Essa preservação mantém o histórico compartilhado das partidas e os identificadores utilizados para impedir duplicação de resultados.

## 11. Arquivos do banco

| Arquivo ou artefato | Finalidade |
| --- | --- |
| `firestore.rules` | Regras de acesso e validação |
| `README.md` | Descrição da estrutura e do funcionamento do banco |
| Arquivos de exportação do Firestore | Cópia dos dados exportados do projeto |

Os arquivos relacionados ao banco ficam em `SRC/bd/`. O esquema e as regras descrevem sua estrutura; os arquivos de exportação contêm os dados extraídos do Firestore.

## Exportação do banco de dados

A exportação nativa do Cloud Firestore exige a ativação do plano Blaze, que possui faturamento vinculado ao Google Cloud.

Como o projeto utiliza o plano gratuito Spark, optou-se pela exportação por meio de um script desenvolvido em JavaScript, utilizando Node.js e Firebase Admin SDK.

Essa alternativa permitiu obter os registros reais das coleções em formato JSON, sem a necessidade de contratar um plano pago ou alterar a configuração de faturamento do projeto.

A exportação foi realizada sem modificar os dados existentes ou interferir no funcionamento do aplicativo.

A exportação dos dados do Cloud Firestore foi realizada em 06/12/2026, utilizando Node.js e Firebase Admin SDK.

Os arquivos exportados estão disponíveis na pasta `exportacao/`, em formato JSON.

| Coleção | Arquivo | Registros |
| --- | --- | ---: |
| Usuários | [usuarios.json](exportacao/usuarios.json) | 10 |
| Partidas | [partidas.json](exportacao/partidas.json) | 81 |
| Multiplayer | [multiplayer.json](exportacao/multiplayer.json) | 3 |
| **Total** | | **94** |

### Conteúdo das coleções

- **Usuários:** informações dos jogadores, pontuação acumulada e quantidade de partidas.
- **Partidas:** histórico dos jogos realizados, resultados, pontuações e datas.
- **Multiplayer:** salas criadas, participantes, estado do tabuleiro, turnos e resultados.

### Segurança

A chave privada utilizada para a exportação não integra o repositório.

Os arquivos JSON representam os registros do banco de dados na data da exportação. O aplicativo permanece conectado ao Cloud Firestore, realizando consultas e atualizações durante sua utilização.
