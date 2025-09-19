/* quiz.js
   Use a estrutura de dados abaixo (quizData) e o fluxo:
   intro -> start -> perguntas (15) -> resultado -> restart
*/

// ----------------- dados do quiz (15 perguntas por série) -----------------
const quizData = {
  "1serie": [
    { pergunta: "Qual é a cor do céu?", opcoes: ["Azul","Verde","Vermelho","Amarelo"], resposta: "Azul" },
    { pergunta: "Quanto é 2 + 2?", opcoes: ["3","4","5","6"], resposta: "4" },
    { pergunta: "Qual animal mia?", opcoes: ["Cachorro","Gato","Pássaro","Peixe"], resposta: "Gato" },
    { pergunta: "Qual fruta é vermelha?", opcoes: ["Banana","Maçã","Uva","Laranja"], resposta: "Maçã" },
    { pergunta: "Qual é o número após 5?", opcoes: ["6","7","8","9"], resposta: "6" },
    { pergunta: "Qual é a capital do Brasil?", opcoes: ["São Paulo","Rio de Janeiro","Brasília","Salvador"], resposta: "Brasília" },
    { pergunta: "Quantos dias tem uma semana?", opcoes: ["5","6","7","8"], resposta: "7" },
    { pergunta: "Qual animal tem tromba?", opcoes: ["Elefante","Leão","Cavalo","Coelho"], resposta: "Elefante" },
    { pergunta: "Qual é a forma de uma bola?", opcoes: ["Quadrado","Triângulo","Círculo","Retângulo"], resposta: "Círculo" },
    { pergunta: "Qual é o som do cachorro?", opcoes: ["Miau","Au Au","Pi Pi","Cócóricó"], resposta: "Au Au" },
    { pergunta: "Qual mês vem após janeiro?", opcoes: ["Fevereiro","Março","Abril","Maio"], resposta: "Fevereiro" },
    { pergunta: "Qual é a cor da grama?", opcoes: ["Azul","Verde","Amarela","Vermelha"], resposta: "Verde" },
    { pergunta: "Qual é o oposto de grande?", opcoes: ["Pequeno","Alto","Comprido","Largo"], resposta: "Pequeno" },
    { pergunta: "O que usamos para escrever?", opcoes: ["Caneta","Tesoura","Cola","Livro"], resposta: "Caneta" },
    { pergunta: "Qual é o animal que late?", opcoes: ["Gato","Cachorro","Cavalo","Peixe"], resposta: "Cachorro" }
  ],
  "2serie": [
    { pergunta: "Quanto é 7 + 5?", opcoes: ["12","13","11","10"], resposta: "12" },
    { pergunta: "Qual planeta é conhecido como planeta vermelho?", opcoes: ["Terra","Marte","Júpiter","Saturno"], resposta: "Marte" },
    { pergunta: "Qual é a vogal de A a E?", opcoes: ["B","A","C","D"], resposta: "A" },
    { pergunta: "Qual é a capital de São Paulo?", opcoes: ["São Paulo","Rio de Janeiro","Belo Horizonte","Brasília"], resposta: "São Paulo" },
    { pergunta: "Qual é o maior animal terrestre?", opcoes: ["Elefante","Girafa","Leão","Hipopótamo"], resposta: "Elefante" },
    { pergunta: "Quanto é 9 - 4?", opcoes: ["5","6","4","3"], resposta: "5" },
    { pergunta: "Qual é o plural de 'flor'?", opcoes: ["Flors","Flores","Floris","Florres"], resposta: "Flores" },
    { pergunta: "Qual instrumento musical tem teclas?", opcoes: ["Guitarra","Piano","Bateria","Flauta"], resposta: "Piano" },
    { pergunta: "Quantos meses tem um ano?", opcoes: ["10","11","12","13"], resposta: "12" },
    { pergunta: "Qual é a forma de um dado?", opcoes: ["Círculo","Quadrado","Cubo","Triângulo"], resposta: "Cubo" },
    { pergunta: "Quem descobriu o Brasil?", opcoes: ["Pedro Álvares Cabral","Cristóvão Colombo","Vasco da Gama","Dom Pedro"], resposta: "Pedro Álvares Cabral" },
    { pergunta: "Qual cor se obtém misturando azul e amarelo?", opcoes: ["Verde","Roxo","Laranja","Marrom"], resposta: "Verde" },
    { pergunta: "Qual animal dá leite?", opcoes: ["Cavalo","Vaca","Porco","Galinha"], resposta: "Vaca" },
    { pergunta: "Qual é o contrário de 'alto'?", opcoes: ["Baixo","Grande","Pequeno","Forte"], resposta: "Baixo" },
    { pergunta: "Quantas patas tem uma aranha?", opcoes: ["6","8","4","10"], resposta: "8" }
  ],
  "3serie": [
    { pergunta: "Quanto é 15 + 7?", opcoes: ["21","22","23","20"], resposta: "22" },
    { pergunta: "Qual é a capital do Rio de Janeiro?", opcoes: ["Rio de Janeiro","São Paulo","Belo Horizonte","Brasília"], resposta: "Rio de Janeiro" },
    { pergunta: "Qual é o plural de 'cidadão'?", opcoes: ["Cidadãos","Cidadãoes","Cidadãoss","Cidadões"], resposta: "Cidadãos" },
    { pergunta: "Qual planeta é o maior do sistema solar?", opcoes: ["Júpiter","Saturno","Terra","Marte"], resposta: "Júpiter" },
    { pergunta: "Quanto é 12 x 3?", opcoes: ["36","32","34","38"], resposta: "36" },
    { pergunta: "Qual é o órgão que bombeia sangue?", opcoes: ["Pulmão","Coração","Fígado","Estômago"], resposta: "Coração" },
    { pergunta: "Qual é o menor estado brasileiro?", opcoes: ["São Paulo","Sergipe","Rio de Janeiro","Minas Gerais"], resposta: "Sergipe" },
    { pergunta: "Quem escreveu 'O Pequeno Príncipe'?", opcoes: ["Antoine de Saint-Exupéry","Machado de Assis","Clarice Lispector","Monteiro Lobato"], resposta: "Antoine de Saint-Exupéry" },
    { pergunta: "Qual é a capital do Brasil?", opcoes: ["São Paulo","Brasília","Rio de Janeiro","Salvador"], resposta: "Brasília" },
    { pergunta: "Quantos segundos há em um minuto?", opcoes: ["50","60","70","90"], resposta: "60" },
    { pergunta: "Qual é o maior rio do Brasil?", opcoes: ["Amazonas","São Francisco","Tietê","Paraná"], resposta: "Amazonas" },
    { pergunta: "Quem pintou a Mona Lisa?", opcoes: ["Da Vinci","Michelangelo","Van Gogh","Picasso"], resposta: "Da Vinci" },
    { pergunta: "Quanto é 50 ÷ 5?", opcoes: ["10","12","15","8"], resposta: "10" },
    { pergunta: "Qual é a capital de Minas Gerais?", opcoes: ["Belo Horizonte","Uberlândia","Ouro Preto","Diamantina"], resposta: "Belo Horizonte" },
    { pergunta: "O que usamos para medir temperatura?", opcoes: ["Termômetro","Balança","Fita Métrica","Relógio"], resposta: "Termômetro" }
  ],
  "4serie": [
    { pergunta: "Quanto é 8 x 7?", opcoes: ["54","56","58","60"], resposta: "56" },
    { pergunta: "Qual é o maior oceano do mundo?", opcoes: ["Atlântico","Pacífico","Índico","Ártico"], resposta: "Pacífico" },
    { pergunta: "Quem escreveu 'Dom Casmurro'?", opcoes: ["Machado de Assis","José de Alencar","Clarice Lispector","Monteiro Lobato"], resposta: "Machado de Assis" },
    { pergunta: "Qual planeta é conhecido pelos seus anéis?", opcoes: ["Saturno","Júpiter","Urano","Marte"], resposta: "Saturno" },
    { pergunta: "Quanto é 100 ÷ 4?", opcoes: ["20","25","30","24"], resposta: "25" },
    { pergunta: "Qual animal é conhecido por mudar de cor?", opcoes: ["Camaleão","Cavalo","Gato","Cachorro"], resposta: "Camaleão" },
    { pergunta: "Qual é o maior estado do Brasil?", opcoes: ["Amazonas","São Paulo","Minas Gerais","Bahia"], resposta: "Amazonas" },
    { pergunta: "O que é evaporação?", opcoes: ["Passagem de líquido para vapor","Chuva","Condensação","Neve"], resposta: "Passagem de líquido para vapor" },
    { pergunta: "Quantos centímetros tem um metro?", opcoes: ["10","100","1000","50"], resposta: "100" },
    { pergunta: "Qual é a capital da Bahia?", opcoes: ["Salvador","Fortaleza","Recife","Rio de Janeiro"], resposta: "Salvador" },
    { pergunta: "Quem pintou 'Guernica'?", opcoes: ["Picasso","Da Vinci","Van Gogh","Monet"], resposta: "Picasso" },
    { pergunta: "Quanto é 15 x 2?", opcoes: ["25","30","28","35"], resposta: "30" },
    { pergunta: "O que significa 'biodiversidade'?", opcoes: ["Variedade de espécies","Poluição","Extinção","Reciclagem"], resposta: "Variedade de espécies" },
    { pergunta: "Qual é o símbolo químico do ouro?", opcoes: ["Au","Ag","O","Fe"], resposta: "Au" },
    { pergunta: "Quantos lados tem um hexágono?", opcoes: ["5","6","7","8"], resposta: "6" }
  ],
  "5serie": [
    { pergunta: "Quanto é 9 x 9?", opcoes: ["81","72","79","90"], resposta: "81" },
    { pergunta: "Qual é a capital do Ceará?", opcoes: ["Fortaleza","Salvador","Recife","São Paulo"], resposta: "Fortaleza" },
    { pergunta: "Quem escreveu 'A Moreninha'?", opcoes: ["José de Alencar","Machado de Assis","Monteiro Lobato","Clarice Lispector"], resposta: "José de Alencar" },
    { pergunta: "Qual gás é essencial para respirar?", opcoes: ["Oxigênio","Nitrogênio","Hélio","Carbono"], resposta: "Oxigênio" },
    { pergunta: "Quanto é 45 ÷ 5?", opcoes: ["8","9","10","12"], resposta: "9" },
    { pergunta: "Qual é a capital do Paraná?", opcoes: ["Curitiba","Londrina","Maringá","Foz do Iguaçu"], resposta: "Curitiba" },
    { pergunta: "Quem pintou 'O Grito'?", opcoes: ["Munch","Picasso","Van Gogh","Da Vinci"], resposta: "Munch" },
    { pergunta: "Qual é o plural de 'cidadão'?", opcoes: ["Cidadãos","Cidadãoes","Cidadãoss","Cidadões"], resposta: "Cidadãos" },
    { pergunta: "Qual animal constrói represas?", opcoes: ["Castor","Beija-flor","Elefante","Gato"], resposta: "Castor" },
    { pergunta: "Quanto é 7 + 6 x 2?", opcoes: ["19","20","21","22"], resposta: "19" },
    { pergunta: "O que é fotossíntese?", opcoes: ["Produção de alimento pelas plantas","Respiração humana","Poluição","Inundação"], resposta: "Produção de alimento pelas plantas" },
    { pergunta: "Qual planeta é mais próximo do Sol?", opcoes: ["Mercúrio","Vênus","Terra","Marte"], resposta: "Mercúrio" },
    { pergunta: "Quem escreveu 'Memórias Póstumas de Brás Cubas'?", opcoes: ["Machado de Assis","José de Alencar","Clarice Lispector","Monteiro Lobato"], resposta: "Machado de Assis" },
    { pergunta: "Qual é a fórmula da água?", opcoes: ["H2O","CO2","O2","NaCl"], resposta: "H2O" },
    { pergunta: "Quantos estados tem o Brasil?", opcoes: ["26","25","27","24"], resposta: "26" }
  ],
  "6serie": [
    { pergunta: "Quanto é 12 x 8?", opcoes: ["96","98","94","100"], resposta: "96" },
    { pergunta: "Qual é a capital do Rio Grande do Sul?", opcoes: ["Porto Alegre","Caxias do Sul","Pelotas","Santa Maria"], resposta: "Porto Alegre" },
    { pergunta: "Quem escreveu 'Senhora'?", opcoes: ["José de Alencar","Machado de Assis","Clarice Lispector","Monteiro Lobato"], resposta: "José de Alencar" },
    { pergunta: "Qual gás é usado em lâmpadas fluorescentes?", opcoes: ["Neônio","Argônio","Mercúrio","Oxigênio"], resposta: "Mercúrio" },
    { pergunta: "Quanto é 144 ÷ 12?", opcoes: ["11","12","13","14"], resposta: "12" },
    { pergunta: "Qual é a capital do Amazonas?", opcoes: ["Manaus","Belém","Porto Velho","Rio Branco"], resposta: "Manaus" },
    { pergunta: "Quem pintou 'A Noite Estrelada'?", opcoes: ["Van Gogh","Picasso","Da Vinci","Monet"], resposta: "Van Gogh" },
    { pergunta: "Qual é o plural de 'lápis'?", opcoes: ["Lápises","Lápis","Lápisx","Lápis"], resposta: "Lápis" },
    { pergunta: "Qual animal é símbolo da Austrália?", opcoes: ["Canguru","Coala","Emu","Dingo"], resposta: "Canguru" },
    { pergunta: "Quanto é 25 + 37?", opcoes: ["62","60","61","63"], resposta: "62" },
    { pergunta: "O que é a atmosfera?", opcoes: ["Camada de gases que envolve a Terra","Oceano","Solo","Nuvem"], resposta: "Camada de gases que envolve a Terra" },
    { pergunta: "Qual planeta tem maior gravidade?", opcoes: ["Júpiter","Terra","Marte","Saturno"], resposta: "Júpiter" },
    { pergunta: "Quem escreveu 'Iracema'?", opcoes: ["José de Alencar","Machado de Assis","Clarice Lispector","Monteiro Lobato"], resposta: "José de Alencar" },
    { pergunta: "Qual é o símbolo químico do ferro?", opcoes: ["Fe","Au","Ag","Hg"], resposta: "Fe" },
    { pergunta: "Quantos minutos tem uma hora?", opcoes: ["60","50","70","55"], resposta: "60" }
  ],
  "7serie": [
    { pergunta: "Quanto é 14 x 6?", opcoes: ["80","84","86","88"], resposta: "84" },
    { pergunta: "Qual é a capital do Mato Grosso?", opcoes: ["Cuiabá","Campo Grande","Várzea Grande","Rondonópolis"], resposta: "Cuiabá" },
    { pergunta: "Quem escreveu 'O Cortiço'?", opcoes: ["Aluísio Azevedo","Machado de Assis","Clarice Lispector","José de Alencar"], resposta: "Aluísio Azevedo" },
    { pergunta: "Qual é a principal função do sistema digestório?", opcoes: ["Transformar alimentos em energia","Respirar","Bombear sangue","Eliminar resíduos sólidos"], resposta: "Transformar alimentos em energia" },
    { pergunta: "Quanto é 81 ÷ 9?", opcoes: ["9","8","10","7"], resposta: "9" },
    { pergunta: "Qual é a capital do Piauí?", opcoes: ["Teresina","Fortaleza","Caxias","Parnaíba"], resposta: "Teresina" },
    { pergunta: "Quem pintou 'A Última Ceia'?", opcoes: ["Da Vinci","Picasso","Van Gogh","Monet"], resposta: "Da Vinci" },
    { pergunta: "Qual é a fórmula do sal de cozinha?", opcoes: ["NaCl","H2O","CO2","KCl"], resposta: "NaCl" },
    { pergunta: "Qual animal é considerado rei da selva?", opcoes: ["Leão","Elefante","Tigre","Gato"], resposta: "Leão" },
    { pergunta: "Quanto é 7²?", opcoes: ["49","42","56","36"], resposta: "49" },
    { pergunta: "O que é um ecossistema?", opcoes: ["Comunidade de seres vivos e ambiente","Água","Solo","Plantas"], resposta: "Comunidade de seres vivos e ambiente" },
    { pergunta: "Qual é a capital do Espírito Santo?", opcoes: ["Vitória","Vila Velha","Cariacica","Serra"], resposta: "Vitória" },
    { pergunta: "Quem escreveu 'O Guarani'?", opcoes: ["José de Alencar","Machado de Assis","Clarice Lispector","Monteiro Lobato"], resposta: "José de Alencar" },
    { pergunta: "Qual é o maior planeta do sistema solar?", opcoes: ["Júpiter","Terra","Marte","Saturno"], resposta: "Júpiter" },
    { pergunta: "Quanto é 18 x 4?", opcoes: ["72","70","74","68"], resposta: "72" }
  ],
  "8serie": [
    { pergunta: "Quanto é 15 x 7?", opcoes: ["105","100","110","112"], resposta: "105" },
    { pergunta: "Qual é a capital do Tocantins?", opcoes: ["Palmas","Gurupi","Araguaína","Porto Nacional"], resposta: "Palmas" },
    { pergunta: "Quem escreveu 'O Primo Basílio'?", opcoes: ["José de Alencar","Eça de Queirós","Machado de Assis","Clarice Lispector"], resposta: "Eça de Queirós" },
    { pergunta: "Qual é a função do coração?", opcoes: ["Bombear sangue","Respirar","Produzir hormônios","Filtrar sangue"], resposta: "Bombear sangue" },
    { pergunta: "Quanto é 90 ÷ 9?", opcoes: ["9","8","10","11"], resposta: "10" },
    { pergunta: "Qual é a capital de Rondônia?", opcoes: ["Porto Velho","Ji-Paraná","Ariquemes","Vilhena"], resposta: "Porto Velho" },
    { pergunta: "Quem pintou 'O Nascimento de Vênus'?", opcoes: ["Botticelli","Da Vinci","Picasso","Van Gogh"], resposta: "Botticelli" },
    { pergunta: "Qual elemento químico tem símbolo 'O'?", opcoes: ["Oxigênio","Ouro","Prata","Hélio"], resposta: "Oxigênio" },
    { pergunta: "Qual é o maior deserto do mundo?", opcoes: ["Sahara","Gobi","Kalahari","Atacama"], resposta: "Sahara" },
    { pergunta: "Quanto é 13 + 29?", opcoes: ["42","43","41","44"], resposta: "42" },
    { pergunta: "O que é a fotossíntese?", opcoes: ["Produção de alimento pelas plantas","Respiração humana","Poluição","Evaporação"], resposta: "Produção de alimento pelas plantas" },
    { pergunta: "Qual é a capital de Sergipe?", opcoes: ["Aracaju","Nossa Senhora","Lagarto","Estância"], resposta: "Aracaju" },
    { pergunta: "Quem escreveu 'Iracema'?", opcoes: ["José de Alencar","Machado de Assis","Clarice Lispector","Monteiro Lobato"], resposta: "José de Alencar" },
    { pergunta: "Qual é a fórmula da água?", opcoes: ["H2O","CO2","NaCl","O2"], resposta: "H2O" },
    { pergunta: "Quantos minutos tem um dia?", opcoes: ["1440","1200","1500","1300"], resposta: "1440" }
  ],
  "1ano": [
    { pergunta: "Quanto é 25 x 4?", opcoes: ["100","90","110","105"], resposta: "100" },
    { pergunta: "Qual é a capital de Goiás?", opcoes: ["Goiânia","Anápolis","Catalão","Aparecida"], resposta: "Goiânia" },
    { pergunta: "Quem escreveu 'O Ateneu'?", opcoes: ["Raul Pompeia","Machado de Assis","José de Alencar","Clarice Lispector"], resposta: "Raul Pompeia" },
    { pergunta: "Qual é o órgão responsável pela respiração?", opcoes: ["Pulmão","Coração","Fígado","Rim"], resposta: "Pulmão" },
    { pergunta: "Quanto é 120 ÷ 5?", opcoes: ["20","22","24","25"], resposta: "24" },
    { pergunta: "Qual é a capital do Maranhão?", opcoes: ["São Luís","Imperatriz","Caxias","Timon"], resposta: "São Luís" },
    { pergunta: "Quem pintou 'O Jardim das Delícias'?", opcoes: ["Bosch","Da Vinci","Picasso","Van Gogh"], resposta: "Bosch" },
    { pergunta: "Qual é o símbolo químico do carbono?", opcoes: ["C","O","H","N"], resposta: "C" },
    { pergunta: "Qual animal é conhecido por voar?", opcoes: ["Pássaro","Canguru","Elefante","Cavalo"], resposta: "Pássaro" },
    { pergunta: "Quanto é 17 + 36?", opcoes: ["53","52","54","51"], resposta: "53" },
    { pergunta: "O que é a pressão atmosférica?", opcoes: ["Força exercida pelo ar","Vento","Chuva","Evaporação"], resposta: "Força exercida pelo ar" },
    { pergunta: "Qual é a capital do Pará?", opcoes: ["Belém","Santarém","Marabá","Altamira"], resposta: "Belém" },
    { pergunta: "Quem escreveu 'A Hora da Estrela'?", opcoes: ["Clarice Lispector","Machado de Assis","José de Alencar","Raul Pompeia"], resposta: "Clarice Lispector" },
    { pergunta: "Qual é a fórmula do dióxido de carbono?", opcoes: ["CO2","O2","H2O","CH4"], resposta: "CO2" },
    { pergunta: "Quantos segundos tem uma hora?", opcoes: ["3600","3000","3500","4000"], resposta: "3600" }
  ],
  "2ano": [
    { pergunta: "Quanto é 45 x 3?", opcoes: ["135","130","140","120"], resposta: "135" },
    { pergunta: "Qual é a capital de Santa Catarina?", opcoes: ["Florianópolis","Joinville","Blumenau","Itajaí"], resposta: "Florianópolis" },
    { pergunta: "Quem escreveu 'Vidas Secas'?", opcoes: ["Graciliano Ramos","Machado de Assis","José de Alencar","Clarice Lispector"], resposta: "Graciliano Ramos" },
    { pergunta: "Qual é o órgão responsável pela circulação sanguínea?", opcoes: ["Coração","Pulmão","Fígado","Rim"], resposta: "Coração" },
    { pergunta: "Quanto é 144 ÷ 12?", opcoes: ["11","12","13","14"], resposta: "12" },
    { pergunta: "Qual é a capital do Piauí?", opcoes: ["Teresina","Parnaíba","Caxias","Oeiras"], resposta: "Teresina" },
    { pergunta: "Quem pintou 'A Persistência da Memória'?", opcoes: ["Dalí","Da Vinci","Picasso","Van Gogh"], resposta: "Dalí" },
    { pergunta: "Qual é o símbolo químico do ferro?", opcoes: ["Fe","Au","Ag","Hg"], resposta: "Fe" },
    { pergunta: "Qual animal é conhecido como rei da selva?", opcoes: ["Leão","Elefante","Tigre","Gato"], resposta: "Leão" },
    { pergunta: "Quanto é 19 + 28?", opcoes: ["47","48","46","49"], resposta: "47" },
    { pergunta: "O que é a evaporação?", opcoes: ["Passagem de líquido para vapor","Chuva","Condensação","Geada"], resposta: "Passagem de líquido para vapor" },
    { pergunta: "Qual é a capital do Rio Grande do Norte?", opcoes: ["Natal","Mossoró","Caicó","Assu"], resposta: "Natal" },
    { pergunta: "Quem escreveu 'Macunaíma'?", opcoes: ["Mário de Andrade","Machado de Assis","José de Alencar","Clarice Lispector"], resposta: "Mário de Andrade" },
    { pergunta: "Qual é a fórmula da glicose?", opcoes: ["C6H12O6","H2O","CO2","NaCl"], resposta: "C6H12O6" },
    { pergunta: "Quantos dias tem um ano bissexto?", opcoes: ["366","365","364","367"], resposta: "366" }
  ],
  "3ano": [
    { pergunta: "Quanto é 64 ÷ 8?", opcoes: ["7","8","9","6"], resposta: "8" },
    { pergunta: "Qual é a capital do Rio Grande do Norte?", opcoes: ["Natal","Mossoró","Caicó","Assu"], resposta: "Natal" },
    { pergunta: "Quem escreveu 'O Guarani'?", opcoes: ["José de Alencar","Machado de Assis","Clarice Lispector","Monteiro Lobato"], resposta: "José de Alencar" },
    { pergunta: "Qual é a função dos rins?", opcoes: ["Filtrar sangue","Produzir hormônios","Bombear sangue","Respirar"], resposta: "Filtrar sangue" },
    { pergunta: "Quanto é 11 x 11?", opcoes: ["120","121","122","119"], resposta: "121" },
    { pergunta: "Qual é a capital do Mato Grosso do Sul?", opcoes: ["Campo Grande","Cuiabá","Dourados","Corumbá"], resposta: "Campo Grande" },
    { pergunta: "Quem pintou 'O Grito'?", opcoes: ["Munch","Da Vinci","Picasso","Van Gogh"], resposta: "Munch" },
    { pergunta: "Qual é o símbolo químico do sódio?", opcoes: ["Na","K","Mg","S"], resposta: "Na" },
    { pergunta: "Qual animal é conhecido por ter tromba?", opcoes: ["Elefante","Cavalo","Rinoceronte","Canguru"], resposta: "Elefante" },
    { pergunta: "Quanto é 13²?", opcoes: ["169","156","144","182"], resposta: "169" },
    { pergunta: "O que é um vulcão?", opcoes: ["Abertura que libera lava","Montanha","Rio","Deserto"], resposta: "Abertura que libera lava" },
    { pergunta: "Qual é a capital do Amazonas?", opcoes: ["Manaus","Belém","Porto Velho","Boa Vista"], resposta: "Manaus" },
    { pergunta: "Quem escreveu 'Memórias Póstumas de Brás Cubas'?", opcoes: ["Machado de Assis","José de Alencar","Clarice Lispector","Monteiro Lobato"], resposta: "Machado de Assis" },
    { pergunta: "Qual planeta é conhecido como Planeta Vermelho?", opcoes: ["Marte","Vênus","Júpiter","Saturno"], resposta: "Marte" },
    { pergunta: "Qual é a principal função das folhas nas plantas?", opcoes: ["Fotossíntese","Respiração","Armazenar água","Produzir sementes"], resposta: "Fotossíntese" }
  ]
};

// ----------------- lógica do quiz -----------------
const startBtn = document.getElementById('startBtn');
const serieSelect = document.getElementById('serie');
const introDiv = document.getElementById('intro');
const quizArea = document.getElementById('quizArea');
const resultArea = document.getElementById('resultArea');

const questionText = document.getElementById('questionText');
const optionsDiv = document.getElementById('options');
const currentSpan = document.getElementById('current');
const totalSpan = document.getElementById('total');
const scoreSpan = document.getElementById('score');
const resultText = document.getElementById('resultText');

const nextBtn = document.getElementById('nextBtn');
const quitBtn = document.getElementById('quitBtn');
const restartBtn = document.getElementById('restartBtn');

let currentQuiz = [];
let currentIndex = 0;
let score = 0;
let totalQuestions = 15;
let answered = false;

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

// iniciar
startBtn.addEventListener('click', () => {
  const series = serieSelect.value;
  if (!quizData[series] || !Array.isArray(quizData[series]) || quizData[series].length === 0) {
    alert('Quiz não disponível para essa série.');
    return;
  }

  // prepara as perguntas: copia, embaralha e pega os primeiros 15 (ou a quantidade disponível)
  currentQuiz = quizData[series].slice(); // cópia
  shuffleArray(currentQuiz);
  if (currentQuiz.length > totalQuestions) currentQuiz = currentQuiz.slice(0, totalQuestions);
  totalSpan.textContent = currentQuiz.length;

  // reset estado
  currentIndex = 0;
  score = 0;
  scoreSpan.textContent = score;
  introDiv.classList.add('hidden');
  resultArea.classList.add('hidden');
  quizArea.classList.remove('hidden');

  showQuestion();
});

// mostrar questão
function showQuestion() {
  answered = false;
  const q = currentQuiz[currentIndex];
  currentSpan.textContent = currentIndex + 1;
  questionText.textContent = q.pergunta;

  optionsDiv.innerHTML = '';
  q.opcoes.forEach((opt) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.addEventListener('click', () => handleAnswer(btn, q));
    optionsDiv.appendChild(btn);
  });

  nextBtn.classList.add('hidden');
}

// resposta clicada
function handleAnswer(button, questionObj) {
  if (answered) return;
  answered = true;

  const selected = button.textContent;
  const optionsButtons = optionsDiv.querySelectorAll('button');

  // marca acerto/erro visualmente
  optionsButtons.forEach(b => b.disabled = true);

  if (selected === questionObj.resposta) {
    button.classList.add('correct');
    score++;
    scoreSpan.textContent = score;
  } else {
    button.classList.add('wrong');
    // destaca a correta também
    for (let b of optionsButtons) {
      if (b.textContent === questionObj.resposta) {
        b.classList.add('correct');
        break;
      }
    }
  }

  // mostra botão próxima ou finaliza
  if (currentIndex < currentQuiz.length - 1) {
    nextBtn.classList.remove('hidden');
  } else {
    // última pergunta -> mostra botão Pr�xima como "Ver resultado"
    nextBtn.textContent = 'Ver resultado';
    nextBtn.classList.remove('hidden');
  }
}

// próxima pergunta / resultado
nextBtn.addEventListener('click', () => {
  // se for o último e texto for Ver resultado, exibe resultado
  if (currentIndex < currentQuiz.length - 1) {
    currentIndex++;
    nextBtn.textContent = 'Próxima';
    showQuestion();
  } else {
    showResult();
  }
});

// sair do quiz -> volta pra intro
quitBtn.addEventListener('click', () => {
  resetToIntro();
});

restartBtn && restartBtn.addEventListener('click', () => {
  resetToIntro();
});

function showResult() {
  quizArea.classList.add('hidden');
  resultArea.classList.remove('hidden');
  const total = currentQuiz.length;
  const wrong = total - score;
  resultText.textContent = `Você acertou ${score} de ${total} perguntas e errou ${wrong}.`;
}

// reset
function resetToIntro() {
  quizArea.classList.add('hidden');
  resultArea.classList.add('hidden');
  introDiv.classList.remove('hidden');
  nextBtn.textContent = 'Próxima';
  // scroll top opcional:
  window.scrollTo(0,0);
}
document.getElementById("voltarBtn").addEventListener("click", () => {
    window.location.href = "conteudo.html";
});
