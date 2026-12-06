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

## 9. Evidências de funcionamento

### Autenticação e cadastro

<p align="center">
  <img src="img/Login.jpeg" width="230" alt="Login">
  <img src="img/Criar%20conta.jpeg" width="230" alt="Cadastro">
  <img src="img/Criar%20conta%20e%20senha.jpeg" width="230" alt="Preenchimento do cadastro">
</p>

### Confirmação de cadastro e recuperação de senha

<p align="center">
  <img src="img/conta%20criada%20com%20sucesso.jpeg" width="230" alt="Cadastro concluído">
  <img src="img/Recuperar%20senha.jpeg" width="230" alt="Recuperação de senha">
</p>

### Validação de autenticação

<p align="center">
  <img src="img/erro%20ao%20logar%20com%20senha%20errada.jpeg" width="230" alt="Senha incorreta">
  <img src="img/erro%20ao%20logar%20sem%20email.jpeg" width="230" alt="Campo obrigatório">
</p>

### Tela inicial

<p align="center">
  <img src="img/tela%20inicial%20-%20jogos.jpeg" width="230" alt="Seleção de jogos">
</p>

### Jogo da Velha

<p align="center">
  <img src="img/jogo%20da%20veha%201.jpeg" width="230">
  <img src="img/jogo%20da%20velha%202.jpeg" width="230">
</p>

<p align="center">
  <img src="img/jogo%20da%20velha%203.jpeg" width="230">
  <img src="img/jogo%20da%20velha%204.jpeg" width="230">
</p>

### Pedra, Papel e Tesoura

<p align="center">
  <img src="img/ppt%201.jpeg" width="230">
  <img src="img/ppt%202.jpeg" width="230">
</p>

### Quiz

<p align="center">
  <img src="img/quiz%201.jpeg" width="230">
  <img src="img/quiz%202.jpeg" width="230">
</p>

### Ranking e perfil

<p align="center">
  <img src="img/Tela%20ranking.jpeg" width="230" alt="Ranking">
  <img src="img/Tela%20perfil.jpeg" width="230" alt="Perfil">
</p>

### Informações do aplicativo

<p align="center">
  <img src="img/tela%20sobre.jpeg" width="230" alt="Sobre">
</p>
