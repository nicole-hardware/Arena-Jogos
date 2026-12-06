# Arena de Jogos

`PPC-CC: PUC Poços de Caldas - Ciência da Computação`

`Disciplina: Engenharia de Aplicações Móveis`

`2026 - 2º Semestre`

## Integrantes

- Aline Maria de Miranda Pereira (petitvauxx@gmail.com)
- Ellen Stefany da Silva (ellenstefany1109@gmail.com)
- Nicole Cristina dos Santos (nicoleengsoft@gmail.com)


## Professor

- Will Machado

## Acesso ao aplicativo

O Arena de Jogos está disponível online por meio do Firebase Hosting,
sem necessidade de instalação ou execução local.

**[Acessar Arena de Jogos](https://arena-de-jogos-3dc76.web.app)**

<img src="docs/img/qrcode-arena.png" width="200" alt="QR Code Arena de Jogos">

## Sobre o projeto

Arena de Jogos é uma aplicação desenvolvida em React Native e Expo, com integração ao Firebase para autenticação de usuários, armazenamento de dados, histórico de partidas e classificação dos jogadores.

O aplicativo disponibiliza quatro modalidades:

- Jogo da Velha
- Jogo da Velha Multiplayer
- Pedra, Papel e Tesoura
- Quiz

Os usuários podem acumular pontos, acompanhar seu desempenho, consultar o histórico de partidas e competir no ranking geral.

## Tecnologias utilizadas

- React Native
- Expo
- JavaScript
- Firebase Authentication
- Cloud Firestore

## Execução do aplicativo

Para executar o projeto, é necessário ter o Node.js instalado
e o Expo Go compatível com o SDK 54.

No terminal, dentro da pasta `src`, execute:

```bash
npm install
npx expo start
```

Escaneie o QR Code apresentado no terminal utilizando o Expo Go.

## Banco de dados

O aplicativo utiliza o Cloud Firestore para armazenamento
dos usuários, histórico de partidas, pontuações e salas multiplayer.

- [Documentação do banco de dados](src/bd/README.md)
- [Arquivos exportados do Firestore](src/bd/exportacao/)
- [Regras de segurança](src/bd/firestore.rules)

## Evidências de funcionamento

As imagens das telas e dos testes realizados estão disponíveis
na pasta de documentação.

- [Imagens e evidências](docs/img/)

# Documentação

[Documentação do projeto](docs/README.md)

# Apresentação

[Apresentação do projeto](presentation/README.md)

# Código

[Código-fonte](src/README.md)
