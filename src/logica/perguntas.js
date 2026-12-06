
const GRUPOS = {
  normal: {
    'Conhecimentos gerais': [
      [
        'Qual é a capital da Austrália?',
        ['Sydney', 'Melbourne', 'Canberra', 'Perth'],
        2,
      ],
      [
        'Qual planeta é conhecido como planeta vermelho?',
        ['Marte', 'Vênus', 'Saturno', 'Mercúrio'],
        0,
      ],
      [
        'Quem é reconhecido como o criador da World Wide Web?',
        ['Alan Turing', 'Tim Berners-Lee', 'Isaac Newton', 'Charles Darwin'],
        1,
      ],
      [
        'Qual é o símbolo químico do ouro?',
        ['Ag', 'Fe', 'O', 'Au'],
        3,
      ],
      [
        'Qual é o maior oceano da Terra em área?',
        ['Atlântico', 'Índico', 'Pacífico', 'Ártico'],
        2,
      ],
    ],

    'Redes de computadores': [
      [
        'Qual é a função principal do DNS?',
        [
          'Criptografar arquivos',
          'Resolver nomes de domínio em endereços IP',
          'Alimentar roteadores',
          'Desfragmentar discos',
        ],
        1,
      ],
      [
        'Quantos bits tem um endereço IPv4?',
        ['16', '64', '128', '32'],
        3,
      ],
      [
        'Qual equipamento encaminha pacotes entre redes IP diferentes?',
        ['Roteador', 'Monitor', 'Teclado', 'Repetidor passivo'],
        0,
      ],
      [
        'Qual protocolo oferece um fluxo de bytes confiável e ordenado?',
        ['UDP', 'ARP', 'TCP', 'ICMP'],
        2,
      ],
      [
        'Qual é a função usual do DHCP em uma rede?',
        [
          'Renderizar imagens',
          'Distribuir configurações IP automaticamente',
          'Traduzir código-fonte',
          'Controlar ventoinhas',
        ],
        1,
      ],
    ],

    'Compiladores': [
      [
        'O que faz a análise léxica?',
        [
          'Executa o programa',
          'Otimiza a memória RAM',
          'Gera texturas',
          'Agrupa caracteres em tokens',
        ],
        3,
      ],
      [
        'Qual fase verifica a estrutura gramatical dos tokens?',
        [
          'Análise sintática',
          'Linkedição',
          'Carregamento',
          'Escalonamento',
        ],
        0,
      ],
      [
        'O que uma tabela de símbolos normalmente armazena?',
        [
          'Somente pixels',
          'Somente pacotes de rede',
          'Informações sobre identificadores',
          'Histórico de senhas',
        ],
        2,
      ],
      [
        'Qual alternativa apresenta um erro de tipo?',
        [
          'Uma linha em branco',
          'Somar inteiro e texto em uma linguagem que proíbe isso',
          'Um comentário válido',
          'Uma variável inteira receber 3',
        ],
        1,
      ],
      [
        'Para que serve um linker?',
        [
          'Tokenizar comentários',
          'Desenhar interfaces',
          'Dividir um disco',
          'Combinar módulos objeto e resolver referências',
        ],
        3,
      ],
    ],

    'Modelagem 3D': [
      [
        'O que é um vértice em uma malha 3D?',
        [
          'Um ponto da geometria',
          'Uma textura de áudio',
          'Uma fonte de luz obrigatória',
          'Um arquivo executável',
        ],
        0,
      ],
      [
        'O que o mapeamento UV relaciona?',
        [
          'Senhas e usuários',
          'Pixels e portas TCP',
          'Superfície 3D e coordenadas de textura 2D',
          'Sons e frequências de CPU',
        ],
        2,
      ],
      [
        'O que uma extrusão de uma face geralmente faz?',
        [
          'Apaga toda a malha',
          'Cria nova geometria a partir da face',
          'Converte o objeto em som',
          'Desativa a câmera',
        ],
        1,
      ],
      [
        'Qual transformação altera o tamanho de um objeto?',
        ['Translação', 'Rotação', 'Projeção sonora', 'Escala'],
        3,
      ],
      [
        'O que é renderizar uma cena 3D?',
        [
          'Gerar uma imagem a partir da cena',
          'Apagar materiais',
          'Compactar somente o código',
          'Remover todos os vértices',
        ],
        0,
      ],
    ],

    'Banco de dados': [
      [
        'Qual comando SQL é usado para consultar dados?',
        ['DELETE', 'DROP', 'SELECT', 'ALTER'],
        2,
      ],
      [
        'Qual é a finalidade de uma chave primária?',
        [
          'Ordenar todas as linhas por data',
          'Identificar unicamente cada registro',
          'Duplicar registros automaticamente',
          'Criptografar a tabela',
        ],
        1,
      ],
      [
        'O que uma chave estrangeira representa?',
        [
          'Uma coluna obrigatoriamente decimal',
          'Um arquivo externo',
          'Uma senha do banco',
          'Uma referência a uma chave de outra tabela ou da mesma tabela',
        ],
        3,
      ],
      [
        'Qual cláusula SQL filtra linhas antes da agregação?',
        ['WHERE', 'HAVING', 'ORDER BY', 'GROUP BY'],
        0,
      ],
      [
        'O que um INNER JOIN retorna?',
        [
          'Todas as linhas sem condição',
          'Só as linhas da esquerda sem correspondência',
          'Combinações que satisfazem a condição de junção',
          'Somente nomes de colunas',
        ],
        2,
      ],
    ],

    'Eletrônica': [
      [
        'Qual é a unidade de resistência elétrica?',
        ['Farad', 'Ohm', 'Henry', 'Watt'],
        1,
      ],
      [
        'Pela lei de Ohm, qual relação está correta?',
        ['V = R / I', 'V = I + R', 'V = I × R', 'V = I / R'],
        2,
      ],
      [
        'Qual componente armazena energia em um campo elétrico?',
        ['Resistor ideal', 'Fusível', 'Diodo ideal', 'Capacitor'],
        3,
      ],
      [
        'Qual é a função usual de um diodo retificador?',
        [
          'Conduzir preferencialmente em um sentido',
          'Amplificar som obrigatoriamente',
          'Armazenar arquivos',
          'Gerar resistência negativa sempre',
        ],
        0,
      ],
      [
        'Em um PWM ideal de amplitude fixa, o que o duty cycle representa?',
        [
          'A resistência da carga',
          'A tensão máxima do transistor',
          'A fração do período em nível ativo',
          'O número de LEDs',
        ],
        2,
      ],
    ],

    'AOC': [
      [
        'Qual é a função principal da ULA?',
        [
          'Armazenar vídeos',
          'Executar operações aritméticas e lógicas',
          'Distribuir endereços IP',
          'Resfriar a CPU',
        ],
        1,
      ],
      [
        'Qual memória normalmente perde os dados quando a alimentação é removida?',
        ['ROM', 'Flash', 'SSD', 'RAM volátil'],
        3,
      ],
      [
        'O que é um registrador da CPU?',
        [
          'Um pequeno armazenamento rápido dentro do processador',
          'Um cabo de rede',
          'Um arquivo de texto obrigatório',
          'Um dispositivo de impressão',
        ],
        0,
      ],
      [
        'Quantos bits formam um byte?',
        ['2', '4', '8', '16'],
        2,
      ],
      [
        'Qual é a função usual da memória cache?',
        [
          'Substituir permanentemente o SSD',
          'Reduzir o tempo médio de acesso a dados e instruções',
          'Aumentar o tamanho do monitor',
          'Gerar energia para a CPU',
        ],
        1,
      ],
    ],

    'Cálculo': [
      [
        'Qual é a derivada de f(x) = x²?',
        ['x', 'x³', '2', '2x'],
        3,
      ],
      [
        'Qual é a derivada de uma função constante?',
        ['0', '1', 'x', 'A própria constante sempre'],
        0,
      ],
      [
        'Quanto vale a integral de 0 a 2 de x dx?',
        ['1', '4', '2', '8'],
        2,
      ],
      [
        'Qual é a derivada de sen(x), com x em radianos?',
        ['−sen(x)', 'cos(x)', '−cos(x)', 'tan(x)'],
        1,
      ],
      [
        'Quanto vale o limite de 3x + 1 quando x tende a 2?',
        ['3', '5', '6', '7'],
        3,
      ],
    ],

    'Matemática básica': [
      [
        'Quanto é 15% de 200?',
        ['15', '20', '30', '40'],
        2,
      ],
      [
        'Qual é o valor de x em 3x + 5 = 20?',
        ['5', '3', '10', '15'],
        0,
      ],
      [
        'Quanto vale 2³ × 2²?',
        ['16', '32', '64', '128'],
        1,
      ],
      [
        'Qual é a média aritmética de 6, 8 e 10?',
        ['6', '7', '9', '8'],
        3,
      ],
      [
        'Quanto vale 3/4 + 1/2?',
        ['1/4', '1', '5/4', '3/8'],
        2,
      ],
    ],

    'Robótica': [
      [
        'Qual é a função de um atuador?',
        [
          'Transformar todo sinal em imagem',
          'Produzir uma ação física',
          'Armazenar exclusivamente mapas',
          'Substituir qualquer sensor',
        ],
        1,
      ],
      [
        'Qual sensor é adequado para medir distância por eco acústico?',
        [
          'Potenciômetro',
          'Termistor',
          'Fotodiodo isolado',
          'Sensor ultrassônico',
        ],
        3,
      ],
      [
        'O que um encoder de eixo mede diretamente?',
        [
          'Posição ou deslocamento angular',
          'Endereço MAC',
          'Cor de qualquer objeto',
          'Umidade do ar obrigatoriamente',
        ],
        0,
      ],
      [
        'O que caracteriza um controle em malha fechada?',
        [
          'Ausência de sensores',
          'Velocidade constante obrigatória',
          'Uso de realimentação da saída',
          'Ausência de controlador',
        ],
        2,
      ],
      [
        'O que significa grau de liberdade de um mecanismo?',
        [
          'Sua massa total',
          'Uma coordenada independente necessária para descrever sua configuração',
          'Seu consumo de bateria',
          'Seu número de cores',
        ],
        1,
      ],
    ],

    'Algoritmos e estruturas': [
      [
        'Qual estrutura segue a política FIFO?',
        ['Pilha', 'Árvore binária', 'Conjunto', 'Fila'],
        3,
      ],
      [
        'Qual estrutura segue a política LIFO?',
        ['Pilha', 'Fila', 'Matriz identidade', 'Grafo completo'],
        0,
      ],
      [
        'Qual é a complexidade da busca linear no pior caso?',
        ['O(1)', 'O(log n)', 'O(n)', 'O(n!)'],
        2,
      ],
      [
        'Qual condição permite usar busca binária diretamente em um vetor?',
        [
          'Todos os elementos serem iguais a zero',
          'Os elementos estarem ordenados',
          'O vetor conter apenas textos',
          'O tamanho ser sempre 100',
        ],
        1,
      ],
      [
        'O que é um caso base em uma função recursiva?',
        [
          'Uma chamada infinita obrigatória',
          'Uma variável global',
          'Uma regra de compilação',
          'Uma condição que encerra a recursão',
        ],
        3,
      ],
    ],

    'Sistemas operacionais': [
      [
        'O que é um processo?',
        [
          'Um programa em execução com seus recursos',
          'Somente um arquivo JPEG',
          'Uma porta USB',
          'Um tipo de cabo',
        ],
        0,
      ],
      [
        'Qual é a função do escalonador de CPU?',
        [
          'Desenhar ícones',
          'Resolver nomes DNS',
          'Selecionar qual tarefa executará',
          'Gerar código HTML',
        ],
        2,
      ],
      [
        'O que é uma thread?',
        [
          'Uma partição física obrigatória',
          'Uma linha de execução dentro de um processo',
          'Uma extensão de imagem',
          'Uma chave estrangeira',
        ],
        1,
      ],
      [
        'Para que serve um sistema de arquivos?',
        [
          'Aumentar a frequência da CPU',
          'Eliminar toda memória RAM',
          'Gerar endereços IP',
          'Organizar e permitir acesso a arquivos e diretórios',
        ],
        3,
      ],
      [
        'O que caracteriza um deadlock?',
        [
          'Tarefas bloqueadas esperando recursos umas das outras',
          'Uma soma concluída',
          'Um arquivo salvo corretamente',
          'Uma conexão HTTP encerrada normalmente',
        ],
        0,
      ],
    ],

    'Segurança da informação': [
      [
        'O que é phishing?',
        [
          'Uma técnica de refrigeração',
          'Uma topologia de rede',
          'Uma tentativa de enganar alguém para obter informações ou ações',
          'Um tipo de memória',
        ],
        2,
      ],
      [
        'O que caracteriza autenticação por dois fatores?',
        [
          'Usar a mesma senha duas vezes',
          'Combinar fatores de categorias diferentes',
          'Usar duas contas sem senha',
          'Digitar o e-mail em maiúsculas',
        ],
        1,
      ],
      [
        'Qual é a finalidade de um backup?',
        [
          'Tornar qualquer sistema invulnerável',
          'Substituir autenticação',
          'Aumentar automaticamente a RAM',
          'Permitir recuperação de dados',
        ],
        3,
      ],
      [
        'Qual princípio limita o acesso ao necessário para uma função?',
        [
          'Menor privilégio',
          'Acesso universal',
          'Duplicação de senhas',
          'Confiança irrestrita',
        ],
        0,
      ],
      [
        'Qual propriedade busca evitar divulgação não autorizada de dados?',
        [
          'Disponibilidade',
          'Portabilidade',
          'Confidencialidade',
          'Compressão',
        ],
        2,
      ],
    ],

    'Engenharia de software': [
      [
        'O que um teste unitário verifica principalmente?',
        [
          'Toda a internet',
          'Uma unidade pequena de comportamento',
          'A temperatura da CPU',
          'O funcionamento da rede elétrica',
        ],
        1,
      ],
      [
        'Qual é a finalidade principal do Git?',
        [
          'Hospedar obrigatoriamente sites',
          'Executar SQL',
          'Renderizar malhas',
          'Controlar versões de arquivos',
        ],
        3,
      ],
      [
        'Qual é um requisito funcional?',
        [
          'Permitir que o usuário faça login',
          'Responder em até 2 segundos',
          'Ter disponibilidade de 99,9%',
          'Usar no máximo 200 MB de RAM',
        ],
        0,
      ],
      [
        'O que uma API define?',
        [
          'O tamanho físico de um disco',
          'A marca do processador',
          'Uma interface para comunicação entre componentes ou sistemas',
          'A cor obrigatória de uma tela',
        ],
        2,
      ],
      [
        'O que encapsulamento busca em orientação a objetos?',
        [
          'Tornar todo atributo público',
          'Controlar o acesso ao estado e aos detalhes internos',
          'Impedir a criação de métodos',
          'Eliminar todas as classes',
        ],
        1,
      ],
    ],

    'Inteligência artificial': [
      [
        'O que caracteriza aprendizado supervisionado?',
        [
          'Ausência obrigatória de dados',
          'Somente regras escritas à mão',
          'Uso exclusivo de imagens',
          'Treinamento com exemplos que possuem rótulos ou alvos',
        ],
        3,
      ],
      [
        'Qual é um exemplo de classificação?',
        [
          'Determinar se uma mensagem é spam ou não',
          'Estimar uma temperatura contínua',
          'Calcular a média exata de três números',
          'Copiar um arquivo',
        ],
        0,
      ],
      [
        'O que caracteriza regressão em aprendizado de máquina?',
        [
          'Ordenar pastas por nome',
          'Gerar somente classes discretas',
          'Estimar um valor numérico contínuo',
          'Executar uma consulta SQL',
        ],
        2,
      ],
      [
        'O que é clustering?',
        [
          'Criptografar uma senha',
          'Agrupar exemplos por semelhança sem depender de rótulos prévios',
          'Conectar um teclado',
          'Compilar código-fonte',
        ],
        1,
      ],
      [
        'Por que separar dados de teste dos dados de treinamento?',
        [
          'Para aumentar a resolução do monitor',
          'Para remover todas as classes',
          'Para impedir cálculos',
          'Para avaliar generalização em dados não usados no treinamento',
        ],
        3,
      ],
    ],

    'Lógica e teoria da computação': [
      [
        'Quando A E B é verdadeiro?',
        [
          'Quando A e B são verdadeiros',
          'Quando apenas A é verdadeiro',
          'Quando ambos são falsos',
          'Sempre que A é falso',
        ],
        0,
      ],
      [
        'Qual é a negação de “A e B”?',
        [
          'Não A e não B',
          'A ou B',
          'Não A ou não B',
          'A e não B',
        ],
        2,
      ],
      [
        'Qual é o decimal correspondente ao binário 1010?',
        ['8', '10', '12', '14'],
        1,
      ],
      [
        'Uma linguagem regular pode ser reconhecida por qual modelo?',
        [
          'Somente uma rede neural',
          'Somente um banco relacional',
          'Uma planilha obrigatoriamente',
          'Um autômato finito',
        ],
        3,
      ],
      [
        'Quanto vale A XOR B quando A e B têm o mesmo valor lógico?',
        [
          'Falso',
          'Verdadeiro',
          'Depende da ordem dos operandos',
          'Sempre indefinido',
        ],
        0,
      ],
    ],
  },

  dificil: {
    'Conhecimentos gerais': [
      [
        'Por que existem anos bissextos no calendário gregoriano?',
        [
          'Porque todos os meses têm 30 dias',
          'Porque a Lua demora exatamente um ano por órbita',
          'Para compensar a duração não inteira em dias do ano solar',
          'Porque a Terra muda de sentido anualmente',
        ],
        2,
      ],
      [
        'Qual grandeza permanece constante para a luz no vácuo em referenciais inerciais, segundo a relatividade especial?',
        [
          'Sua velocidade',
          'Seu comprimento de onda para todos os observadores',
          'Sua frequência para todos os observadores',
          'A energia de qualquer fóton para todos os observadores',
        ],
        0,
      ],
      [
        'A meia-vida de uma substância é 10 anos. Qual fração resta após 30 anos?',
        ['1/3', '1/8', '1/6', '1/9'],
        1,
      ],
      [
        'Por que a Lua mostra aproximadamente a mesma face para a Terra?',
        [
          'Porque não gira em torno do próprio eixo',
          'Porque a Terra não gira',
          'Porque não possui gravidade',
          'Porque seu período de rotação coincide aproximadamente com seu período orbital',
        ],
        3,
      ],
      [
        'O que a escala de pH representa matematicamente?',
        [
          'Uma escala linear de massa',
          'Uma medida exclusiva de temperatura',
          'Uma escala logarítmica relacionada à atividade de íons hidrogênio',
          'Uma medida de resistência elétrica',
        ],
        2,
      ],
    ],

    'Redes de computadores': [
      [
        'Em uma sub-rede IPv4 /27 convencional, quantos endereços são utilizáveis por hosts?',
        ['32', '30', '16', '62'],
        1,
      ],
      [
        'Qual é o broadcast da rede 192.168.10.64/26?',
        [
          '192.168.10.64',
          '192.168.10.255',
          '192.168.10.126',
          '192.168.10.127',
        ],
        3,
      ],
      [
        'Na rede IPv4 local, o ARP resolve qual associação?',
        [
          'Endereço IPv4 para endereço MAC',
          'Domínio para porta TCP',
          'MAC para senha Wi-Fi',
          'URL para código HTML',
        ],
        0,
      ],
      [
        'Qual mecanismo evita que um emissor TCP sobrecarregue o buffer do receptor?',
        [
          'TTL do IP',
          'Checksum do Ethernet',
          'Controle de fluxo pela janela anunciada',
          'Consulta DNS reversa',
        ],
        2,
      ],
      [
        'Por que a fragmentação IPv4 pode ser necessária em um caminho?',
        [
          'Porque todo pacote tem exatamente 64 bytes',
          'Porque o pacote excede a MTU de um enlace, quando a fragmentação é permitida',
          'Porque o DNS está desativado',
          'Porque o endereço MAC tem 48 bits',
        ],
        1,
      ],
    ],

    'Compiladores': [
      [
        'Qual transformação clássica ajuda a adaptar uma gramática para análise descendente preditiva?',
        [
          'Adicionar recursão à esquerda',
          'Eliminar todos os terminais',
          'Remover o símbolo inicial',
          'Eliminar recursão à esquerda',
        ],
        3,
      ],
      [
        'Em análise de gramáticas, o que FIRST de uma sequência descreve?',
        [
          'Terminais que podem iniciar cadeias derivadas dessa sequência, incluindo ε quando aplicável',
          'Somente o último token do arquivo',
          'A tabela de endereços da CPU',
          'Somente variáveis não declaradas',
        ],
        0,
      ],
      [
        'Qual alternativa exemplifica dobramento de constantes?',
        [
          'Trocar uma variável por qualquer valor aleatório',
          'Remover toda chamada de função',
          'Substituir 3 × 4 por 12 em tempo de compilação',
          'Mover todo cálculo para o usuário',
        ],
        2,
      ],
      [
        'Qual propriedade caracteriza a forma SSA?',
        [
          'Toda variável precisa ser global',
          'Cada nome de variável recebe uma única atribuição',
          'Não pode haver desvios de controle',
          'Todos os valores são strings',
        ],
        1,
      ],
      [
        'O que é um conflito shift/reduce em um parser LR?',
        [
          'Falha física da memória',
          'Dois arquivos com o mesmo nome',
          'Incompatibilidade de endereços IP',
          'Uma situação em que a tabela permite tanto deslocar quanto reduzir',
        ],
        3,
      ],
    ],

    'Modelagem 3D': [
      [
        'Por que a ordem de duas rotações 3D geralmente importa?',
        [
          'Porque rotações em eixos diferentes geralmente não comutam',
          'Porque toda rotação altera a massa',
          'Porque matrizes não podem representar rotações',
          'Porque a escala sempre se torna zero',
        ],
        0,
      ],
      [
        'Qual é a diferença entre normal map e displacement geométrico?',
        [
          'Normal map sempre cria mais vértices',
          'Displacement só muda a cor',
          'Normal map altera normais usadas na iluminação; displacement pode deslocar a geometria',
          'Ambos obrigatoriamente removem faces',
        ],
        2,
      ],
      [
        'Quais coordenadas permitem representar translação 3D por matriz 4 × 4?',
        [
          'Somente coordenadas polares 2D',
          'Coordenadas homogêneas',
          'Somente coordenadas UV',
          'Coordenadas de frequência',
        ],
        1,
      ],
      [
        'Qual propriedade favorece uma malha fechada 2-manifold sem borda?',
        [
          'Cada aresta pertence a exatamente cinco faces',
          'Todas as faces têm área zero',
          'Todos os vértices ocupam o mesmo ponto',
          'Cada aresta pertence a exatamente duas faces',
        ],
        3,
      ],
      [
        'O que a interpolação de orientação por quaternions ajuda a evitar em comparação a ângulos de Euler?',
        [
          'Gimbal lock na representação da orientação',
          'Qualquer necessidade de iluminação',
          'O uso de coordenadas',
          'Todo custo de processamento',
        ],
        0,
      ],
    ],

    'Banco de dados': [
      [
        'Qual dependência viola a 2FN em uma relação na 1FN com chave candidata composta?',
        [
          'Dependência de todos os atributos da chave inteira',
          'Existência de uma chave estrangeira',
          'Dependência parcial de atributo não primo em parte de uma chave candidata',
          'Uma coluna numérica conter zero',
        ],
        2,
      ],
      [
        'Para uma relação estar em BCNF, toda dependência funcional não trivial X → Y deve ter:',
        [
          'Y como chave estrangeira',
          'X como superchave',
          'Y obrigatoriamente numérico',
          'X com apenas um atributo',
        ],
        1,
      ],
      [
        'Qual cláusula filtra grupos após GROUP BY?',
        ['WHERE', 'VALUES', 'DISTINCT', 'HAVING'],
        3,
      ],
      [
        'O que uma execução serializável de transações garante?',
        [
          'Resultado equivalente a alguma execução serial das transações',
          'Ausência de qualquer espera',
          'Que todas as transações sempre confirmem',
          'Que nenhum índice seja necessário',
        ],
        0,
      ],
      [
        'Qual é o resultado da comparação SQL NULL = NULL?',
        [
          'TRUE',
          'FALSE em todos os contextos lógicos',
          'UNKNOWN',
          'O inteiro zero',
        ],
        2,
      ],
    ],

    'Eletrônica': [
      [
        'Para R = 10 kΩ e C = 100 nF, qual é a constante de tempo RC?',
        ['100 ms', '1 ms', '10 µs', '1 s'],
        1,
      ],
      [
        'Qual é o período de um sinal de 400 kHz?',
        ['25 µs', '0,4 ms', '4 µs', '2,5 µs'],
        3,
      ],
      [
        'Em um boost ideal em regime permanente, com Vin = 12 V e Vout = 48 V, qual é o duty cycle?',
        ['75%', '25%', '50%', '90%'],
        0,
      ],
      [
        'Um ADC ideal de 12 bits com faixa de 0 a 3,3 V possui passo de quantização aproximado de:',
        ['3,3 mV', '12 mV', '0,806 mV', '80,6 mV'],
        2,
      ],
      [
        'Qual é a potência dissipada por um resistor de 0,02 Ω percorrido por 5 A?',
        ['0,1 W', '0,5 W', '2,5 W', '5 W'],
        1,
      ],
    ],

    'AOC': [
      [
        'Qual é a faixa de inteiros em complemento de dois com 8 bits?',
        [
          '−255 a 255',
          '0 a 255',
          '−127 a 128',
          '−128 a 127',
        ],
        3,
      ],
      [
        'O que caracteriza localidade temporal?',
        [
          'Dados acessados recentemente tendem a ser acessados novamente em breve',
          'Endereços próximos sempre têm o mesmo conteúdo',
          'Toda instrução leva um segundo',
          'A RAM nunca muda de estado',
        ],
        0,
      ],
      [
        'O que é um hazard de dados em um pipeline?',
        [
          'Aumento de resolução gráfica',
          'Falha obrigatória do disco',
          'Dependência de um resultado ainda não disponível',
          'Ausência de energia na fonte',
        ],
        2,
      ],
      [
        'Se o CPI médio é 2 e o clock é 1 GHz, qual a taxa média idealizada de instruções?',
        [
          '2 bilhões por segundo',
          '500 milhões por segundo',
          '1 milhão por segundo',
          '4 bilhões por segundo',
        ],
        1,
      ],
      [
        'Em little-endian, como os bytes do inteiro de 32 bits 0x12345678 ficam em endereços crescentes?',
        [
          '12 34 56 78',
          '34 12 78 56',
          '87 65 43 21',
          '78 56 34 12',
        ],
        3,
      ],
    ],

    'Cálculo': [
      [
        'Qual é a derivada de f(x) = ln(x² + 1)?',
        [
          '2x / (x² + 1)',
          '1 / (2x)',
          'ln(2x)',
          'x² / (x + 1)',
        ],
        0,
      ],
      [
        'Quanto vale a integral de 0 a 1 de 3x² dx?',
        ['0', '3', '1', '1/3'],
        2,
      ],
      [
        'Qual é o limite de sen(x)/x quando x tende a 0, com x em radianos?',
        ['0', '1', '∞', '−1'],
        1,
      ],
      [
        'Qual é a derivada parcial de f(x,y) = x²y + y³ em relação a x?',
        [
          'x² + 3y²',
          '2x + y',
          '2xy + 3y²',
          '2xy',
        ],
        3,
      ],
      [
        'Qual é a derivada de f(x) = x e^x?',
        [
          'e^x(1 + x)',
          'e^x',
          'x e^(x−1)',
          '1 + e^x',
        ],
        0,
      ],
    ],

    'Matemática básica': [
      [
        'Um preço sobe 20% e depois cai 20%. Em relação ao inicial, o preço final é:',
        ['Igual', '4% maior', '4% menor', '20% menor'],
        2,
      ],
      [
        'Qual é o determinante da matriz [[2,3],[1,4]]?',
        ['11', '5', '8', '2'],
        1,
      ],
      [
        'Ao lançar dois dados justos de seis faces, qual a probabilidade de soma 7?',
        ['1/12', '1/3', '7/36', '1/6'],
        3,
      ],
      [
        'Qual é a soma dos ângulos internos de um octógono convexo?',
        ['1080°', '900°', '720°', '1260°'],
        0,
      ],
      [
        'Qual é o produto escalar dos vetores (1,2,3) e (4,−1,2)?',
        ['6', '10', '8', '12'],
        2,
      ],
    ],

    'Robótica': [
      [
        'O que a cinemática direta de um manipulador calcula?',
        [
          'Torques a partir da corrente elétrica apenas',
          'A pose do efetuador a partir das variáveis das juntas',
          'A senha do controlador',
          'A cor da peça por ultrassom',
        ],
        1,
      ],
      [
        'O que a cinemática inversa busca determinar?',
        [
          'A tensão da bateria sem sensores',
          'O endereço IP do robô',
          'A temperatura ambiente',
          'As variáveis das juntas para uma pose desejada do efetuador',
        ],
        3,
      ],
      [
        'Em uma singularidade cinemática, o que ocorre com o Jacobiano em relação ao seu posto máximo?',
        [
          'Seu posto diminui',
          'Todos os elementos tornam-se obrigatoriamente 1',
          'Ele deixa de ser uma matriz',
          'Sua dimensão sempre dobra',
        ],
        0,
      ],
      [
        'Qual é uma função do termo integral em um controlador PID?',
        [
          'Medir diretamente posição absoluta',
          'Eliminar fisicamente o atrito',
          'Acumular erro ao longo do tempo para ajudar a reduzir erro estacionário',
          'Substituir todos os sensores',
        ],
        2,
      ],
      [
        'Em uma base diferencial ideal, velocidades iguais das rodas, no mesmo sentido, produzem:',
        [
          'Rotação pura no próprio centro',
          'Movimento retilíneo',
          'Translação lateral pura',
          'Movimento vertical',
        ],
        1,
      ],
    ],

    'Algoritmos e estruturas': [
      [
        'Qual é a complexidade de tempo do Merge Sort no pior caso?',
        ['O(n²)', 'O(log n)', 'O(n!)', 'O(n log n)'],
        3,
      ],
      [
        'Em um grafo sem pesos, qual algoritmo encontra caminhos com o menor número de arestas a partir de uma origem?',
        [
          'Busca em largura, BFS',
          'Busca em profundidade, DFS, sem adaptações',
          'Ordenação por seleção',
          'Busca binária nos vértices',
        ],
        0,
      ],
      [
        'Qual é uma condição clássica para usar Dijkstra com sua garantia usual de correção?',
        [
          'O grafo ser completo',
          'Todos os pesos serem iguais a 1',
          'Os pesos das arestas serem não negativos',
          'Não existir caminho entre vértices',
        ],
        2,
      ],
      [
        'Qual é a complexidade de T(n) = 2T(n/2) + n, com T(1) constante?',
        ['O(n)', 'O(n log n)', 'O(log n)', 'O(n²)'],
        1,
      ],
      [
        'Em uma tabela hash, o que é uma colisão?',
        [
          'Uma chave ser necessariamente inválida',
          'Duas tabelas terem nomes iguais',
          'Um vetor ficar ordenado',
          'Chaves distintas serem mapeadas para a mesma posição',
        ],
        3,
      ],
    ],

    'Sistemas operacionais': [
      [
        'Qual conjunto reúne as quatro condições clássicas necessárias para deadlock?',
        [
          'Exclusão mútua, posse e espera, não preempção e espera circular',
          'Paginação, cache, DNS e DHCP',
          'Atomicidade, consistência, isolamento e durabilidade',
          'Compilação, ligação, carga e execução',
        ],
        0,
      ],
      [
        'O que uma page fault indica?',
        [
          'Que a CPU foi necessariamente danificada',
          'Que todo o disco está corrompido',
          'Que um acesso requer tratamento de uma página não presente ou não permitida',
          'Que o arquivo não tem extensão',
        ],
        2,
      ],
      [
        'Qual problema ocorre quando duas threads acessam dados compartilhados sem sincronização adequada e ao menos uma escreve?',
        [
          'Fragmentação externa apenas',
          'Condição de corrida',
          'Normalização de banco',
          'Resolução DNS',
        ],
        1,
      ],
      [
        'O que é starvation no escalonamento?',
        [
          'Todos os processos terminarem juntos',
          'A memória ficar sempre vazia',
          'Uma CPU ter mais de um núcleo',
          'Uma tarefa esperar indefinidamente por falta recorrente de acesso a recursos',
        ],
        3,
      ],
      [
        'Qual diferença entre mutex e semáforo contador está correta?',
        [
          'Mutex tem conceito de posse; semáforo contador gerencia permissões contáveis',
          'Ambos são sempre arquivos físicos',
          'Mutex permite qualquer número de donos simultâneos',
          'Semáforo contador só representa valores booleanos',
        ],
        0,
      ],
    ],

    'Segurança da informação': [
      [
        'Por que usar salt aleatório e único ao derivar hashes de senhas?',
        [
          'Para permitir recuperar a senha por descriptografia',
          'Para tornar qualquer senha forte',
          'Para dificultar pré-computação e evitar que senhas iguais produzam sistematicamente hashes iguais',
          'Para dispensar uma função de derivação adequada',
        ],
        2,
      ],
      [
        'Qual prática ajuda a prevenir SQL injection?',
        [
          'Concatenar diretamente entradas na consulta',
          'Usar consultas parametrizadas',
          'Esconder o nome da tabela no HTML',
          'Remover somente espaços da entrada',
        ],
        1,
      ],
      [
        'Na criptografia assimétrica, qual chave é usada para criar uma assinatura digital?',
        [
          'A chave pública de qualquer usuário',
          'Uma chave simétrica compartilhada por todos',
          'O endereço IP do remetente',
          'A chave privada do signatário',
        ],
        3,
      ],
      [
        'Qual mecanismo permite detectar alteração de uma mensagem e autenticar sua origem entre partes que compartilham uma chave?',
        [
          'MAC criptográfico, como HMAC',
          'Codificação Base64',
          'Compressão ZIP sem senha',
          'Um checksum não autenticado sozinho',
        ],
        0,
      ],
      [
        'Qual propriedade diferencia hash criptográfico de criptografia reversível?',
        [
          'Todo hash preserva o tamanho do texto original',
          'Hash sempre usa duas chaves públicas',
          'Hash não foi projetado para recuperar a entrada por uma chave de decriptação',
          'Hash garante ausência matemática de colisões para entradas arbitrárias',
        ],
        2,
      ],
    ],

    'Engenharia de software': [
      [
        'Qual é a ideia central do princípio da inversão de dependência?',
        [
          'Toda classe depender de detalhes concretos',
          'Módulos de alto nível e baixo nível dependerem de abstrações',
          'Eliminar todas as interfaces',
          'Fazer toda variável ser global',
        ],
        1,
      ],
      [
        'O que significa idempotência de uma operação?',
        [
          'Executar sempre sem rede',
          'Retornar sempre o mesmo tempo de resposta',
          'Não poder ser repetida',
          'Repeti-la produz o mesmo efeito pretendido que executá-la uma vez',
        ],
        3,
      ],
      [
        'Qual cenário caracteriza teste de integração?',
        [
          'Verificar a interação entre aplicação e banco de dados',
          'Avaliar apenas uma soma isolada',
          'Conferir somente a cor de um botão manualmente',
          'Calcular o número de linhas do código',
        ],
        0,
      ],
      [
        'O que caracteriza alta coesão em um módulo?',
        [
          'Responsabilidades sem relação reunidas ao acaso',
          'Dependência de todos os módulos do sistema',
          'Elementos internos relacionados a uma responsabilidade bem definida',
          'Ausência obrigatória de funções',
        ],
        2,
      ],
      [
        'O que uma operação compare-and-swap usa para evitar sobrescrever uma versão antiga?',
        [
          'A cor da interface',
          'Uma comparação com o valor ou versão esperado antes da alteração',
          'O nome completo do usuário',
          'A resolução da tela',
        ],
        1,
      ],
    ],

    'Inteligência artificial': [
      [
        'Qual situação caracteriza overfitting?',
        [
          'Modelo não consegue representar nenhum padrão',
          'Treinamento sem dados',
          'Modelo possui necessariamente poucas variáveis',
          'Bom desempenho no treino e desempenho ruim em dados novos semelhantes',
        ],
        3,
      ],
      [
        'Qual é a fórmula da precisão de uma classe positiva?',
        [
          'VP / (VP + FP)',
          'VP / (VP + FN)',
          'VN / (VN + FN)',
          '(VP + VN) / FP',
        ],
        0,
      ],
      [
        'O que o gradiente descendente busca fazer?',
        [
          'Aumentar a função de perda em cada passo por definição',
          'Eliminar todos os parâmetros',
          'Ajustar parâmetros na direção oposta ao gradiente para reduzir uma função objetivo',
          'Substituir dados por rótulos aleatórios',
        ],
        2,
      ],
      [
        'Por que normalizar atributos pode ajudar algoritmos baseados em distância?',
        [
          'Porque remove toda informação das amostras',
          'Porque evita que diferenças de escala dominem a distância',
          'Porque garante acurácia de 100%',
          'Porque dispensa separação entre treino e teste',
        ],
        1,
      ],
      [
        'O que é vazamento de dados na avaliação de um modelo?',
        [
          'Um arquivo ocupar muito espaço',
          'A GPU usar memória compartilhada',
          'Um modelo não ter parâmetros',
          'Informações indisponíveis na previsão real influenciarem indevidamente o treinamento ou a avaliação',
        ],
        3,
      ],
    ],

    'Lógica e teoria da computação': [
      [
        'Qual linguagem não é regular?',
        [
          '{a^n b^n | n ≥ 0}',
          'Todas as cadeias binárias',
          'As cadeias que terminam em 01',
          'As cadeias formadas apenas por a',
        ],
        0,
      ],
      [
        'O problema da parada para programas arbitrários é:',
        [
          'Resolvido por testar cada programa por 10 segundos',
          'Regular',
          'Indecidível em geral',
          'Sempre resolvido por busca binária',
        ],
        2,
      ],
      [
        'Se A implica B e B é falso, o que podemos concluir sobre A?',
        [
          'A é verdadeiro',
          'A é falso',
          'A e B são equivalentes em todos os casos',
          'Nada pode ser concluído',
        ],
        1,
      ],
      [
        'Qual é a contrapositiva de “se A, então B”?',
        [
          'Se B, então A',
          'Se não A, então não B',
          'A e B',
          'Se não B, então não A',
        ],
        3,
      ],
      [
        'Quantos subconjuntos possui um conjunto com 6 elementos?',
        ['64', '36', '12', '720'],
        0,
      ],
    ],
  },
};

export const BANCO = Object.entries(GRUPOS).flatMap(
  ([nivel, temas]) =>
    Object.entries(temas).flatMap(
      ([tema, perguntas]) =>
        perguntas.map(([p, o, c], indice) => ({
          id: `${nivel}:${tema}:${indice}`,
          nivel,
          tema,
          p,
          o,
          c,
        })),
    ),
);

export default BANCO;

function embaralhar(lista, rng = Math.random) {
  const copia = [...lista];

  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));

    [copia[i], copia[j]] = [copia[j], copia[i]];
  }

  return copia;
}

// As filas ficam neste módulo.
// Voltar ao menu não reinicia o ciclo.
// Recarregar ou fechar o aplicativo reinicia.
const filas = {
  normal: [],
  dificil: [],
};

const ultimas = {
  normal: new Set(),
  dificil: new Set(),
};

export function sortearPerguntas(
  nivel,
  quantidade = 8,
  rng = Math.random,
) {
  if (
    !Object.prototype.hasOwnProperty.call(
      filas,
      nivel,
    )
  ) {
    throw new Error('Nível inválido.');
  }

  const disponiveis = BANCO.filter(
    q => q.nivel === nivel,
  );

  if (
    !Number.isInteger(quantidade) ||
    quantidade < 1 ||
    quantidade > disponiveis.length
  ) {
    throw new Error(
      'Quantidade de perguntas inválida.',
    );
  }

  const escolhidas = [];

  while (escolhidas.length < quantidade) {
    if (!filas[nivel].length) {
      const idsEscolhidos = new Set(
        escolhidas.map(q => q.id),
      );

      const novaFila = embaralhar(
        disponiveis,
        rng,
      );

      // No começo de outro ciclo, adia as perguntas
      // da última partida para evitar repetição imediata.
      filas[nivel] = [
        ...novaFila.filter(
          q =>
            !ultimas[nivel].has(q.id) &&
            !idsEscolhidos.has(q.id),
        ),

        ...novaFila.filter(
          q =>
            ultimas[nivel].has(q.id) &&
            !idsEscolhidos.has(q.id),
        ),

        ...novaFila.filter(q =>
          idsEscolhidos.has(q.id),
        ),
      ];
    }

    const q = filas[nivel].shift();

    if (
      !escolhidas.some(
        escolhida => escolhida.id === q.id,
      )
    ) {
      escolhidas.push(q);
    }
  }

  ultimas[nivel] = new Set(
    escolhidas.map(q => q.id),
  );

  return escolhidas.map(q => ({
    ...q,

    respostas: embaralhar(
      q.o.map((texto, i) => ({
        texto,
        certa: i === q.c,
      })),
      rng,
    ),
  }));
}