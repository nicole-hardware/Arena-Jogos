# Documentação da Solução

## 1. Objetivo

Desenvolver uma aplicação mobile de jogos interativos, permitindo
que os usuários realizem partidas individuais e multiplayer,
acumulem pontos e acompanhem sua classificação no ranking.

## 2. Funcionalidades

- Cadastro e autenticação de usuários.
- Recuperação de senha por e-mail.
- Jogos individuais com níveis de dificuldade.
- Jogo da Velha multiplayer.
- Criação e acesso a salas por código.
- Ranking geral de jogadores.
- Histórico de partidas.
- Edição de perfil.
- Exclusão de conta.

## 3. Jogos e pontuação

| Jogo | Normal | Difícil |
|---|---:|---:|
| Jogo da Velha | 30 | 60 |
| Pedra, Papel e Tesoura | 40 | 60 |
| Quiz | 60 | 80 |
| Jogo da Velha Multiplayer | 50 | - |

A pontuação é atribuída em caso de vitória.
Derrotas e empates não geram pontos.

## 4. Tecnologias utilizadas

- React Native
- Expo
- JavaScript
- Firebase Authentication
- Cloud Firestore

## 5. Banco de dados

O Cloud Firestore é utilizado para armazenar os perfis dos
usuários, pontuações, histórico de partidas e salas multiplayer.

O Firebase Authentication é responsável pelo cadastro,
autenticação e recuperação de senha.

## 6. Multiplayer

As partidas multiplayer são realizadas entre dois usuários.
O acesso à sala ocorre por meio de um código de oito caracteres.

O sistema controla os turnos, valida as jogadas, identifica
o resultado e registra a pontuação dos participantes.

## 7. Interface

A aplicação possui uma interface responsiva, com identidade
visual padronizada e compatibilidade com dispositivos móveis
e navegadores web.

## 8. Testes e validação

- Cadastro e autenticação.
- Recuperação de senha.
- Funcionamento dos jogos individuais.
- Criação e acesso às salas multiplayer.
- Registro de resultados.
- Atualização do ranking.
- Histórico de partidas.
- Edição e exclusão de conta.
