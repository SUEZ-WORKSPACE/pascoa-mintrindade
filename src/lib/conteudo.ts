// Todos os textos do site vivem aqui, para serem fáceis de editar.
// Os textos do programa foram transcritos do livreto do Concerto de Páscoa.

export const igreja = {
  nome: "Ministério Trindade",
  denominacao: "Assembleia Missionária Cristã de Angola",
  telefone: "+244 932 944 636",
  whatsapp: "https://wa.me/244932944636",
  email: "mintrindade@mitrindade.ao",
  redes: {
    instagram: "https://www.instagram.com/ministeriotrindade.ao",
    facebook: "https://www.facebook.com/ministeriotrindade.ao",
    youtube: "https://www.youtube.com/@ministeriotrindade.ao",
  },
  utilizador: "@ministeriotrindade.ao",
  morada: "Morro Bento, Multiperfil, entrada do Banco Sol",
  cidade: "Luanda, Angola",
  site: "https://mitrindade.ao",
  cultos: [
    { dia: "Quarta", hora: "21h00", nome: "Cruzada Mista, online via Zoom" },
    { dia: "Sábado", hora: "07h00", nome: "Culto de Oração" },
    { dia: "Domingo", hora: "09h00", nome: "Culto de Celebração" },
  ],
};

export const textosPrograma = {
  pascoa:
    "A Páscoa celebra exactamente a morte e ressurreição de nosso Senhor Jesus Cristo, trazendo salvação para todos que crêem nEle (João 5:24), sendo a mais importante das celebrações da Igreja Cristã, onde a Igreja pelo mundo se dispõe a prestar homenagem à morte e ressurreição de Jesus Cristo.",
  projecto:
    "O Projecto Concerto de Páscoa visa à realização de certames para celebração daquela que é a maior festa dos Cristãos, pretendendo envolver todos os participantes num universo musical cristão, onde a música, a dança, a poesia e o teatro interagem, levando os presentes a uma dimensão festiva transcendental. Os referidos concertos ocorrem num contexto de sala de espetáculo ou auditório, direcionando-se a um público vasto.",
  padrao:
    "O padrão deste concerto surge com base no desafio de resgatar os ritmos modernos da Música Popular Angolana e Africana, intensificando a utilização destes diversos estilos musicais como o Semba, a Kazukuta, a Tchianda, o Lamento, o Choro Angolano ou a Morna, na linha gospel. Com periodicidade anual, estes concertos pretendem, através da voz, dos movimentos e da percussão, fazer dos ouvintes também intérpretes dos cânticos tradicionais cristãos interpretados por vozes do musical Angolano.",
};

export const ritmos = [
  "Semba",
  "Kazukuta",
  "Tchianda",
  "Lamento",
  "Choro Angolano",
  "Morna",
];

export type Interprete = {
  nome: string;
  apelido: string;
  foto?: string;
  bio?: string[];
};

export const interpretes: Interprete[] = [
  { nome: "Trifena", apelido: "La Tangedora" },
  { nome: "Daniel", apelido: "Matias" },
  { nome: "Dennis", apelido: "Samaya" },
  {
    nome: "Eduardo",
    apelido: "Pinto",
    foto: "/interpretes/eduardo-pinto.jpg",
    bio: [
      "Eduardo Afonso Pinto, natural de Benguela, artisticamente chamado Eduardo Pinto, filho de pastor, cantor e compositor.",
      "Começou a cantar desde a mais tenra idade, integrando o coro principal da Igreja Metodista Unida de Benguela.",
      "Já em Luanda, integrou o ministério de louvor da Igreja Ministério Deus da Graça Angola como vocalista, assumindo principalmente a posição de baterista, sendo mais um dos vários dons dentro do universo musical.",
      "Em 2019 abraçou o projecto Concerto de Páscoa por indicação e convite do seu líder Frank Yehokhanan.",
      "Actualmente exerce a função de vocalista do Ministério Trindade.",
    ],
  },
];

export type CenaId =
  | "jerusalem"
  | "ceia"
  | "getsemani"
  | "calvario"
  | "tumulo"
  | "ressurreicao";

export type Cena = {
  id: CenaId;
  dia: string;
  titulo: string;
  texto: string;
  versiculo: string;
  referencia: string;
};

export const historia: Cena[] = [
  {
    id: "jerusalem",
    dia: "Domingo de Ramos",
    titulo: "A entrada em Jerusalém",
    texto:
      "Jesus entra na cidade montado num jumentinho. A multidão estende mantos e ramos de palmeira pelo caminho e recebe-O como Rei.",
    versiculo:
      "Hosana ao Filho de David! Bendito o que vem em nome do Senhor!",
    referencia: "Mateus 21:9",
  },
  {
    id: "ceia",
    dia: "Quinta-feira",
    titulo: "A última ceia",
    texto:
      "À mesa com os discípulos, Jesus parte o pão e reparte o cálice. Antes da cruz, deixa-lhes a memória do Seu corpo e do Seu sangue.",
    versiculo:
      "Isto é o meu corpo, que por vós é dado; fazei isso em memória de mim.",
    referencia: "Lucas 22:19",
  },
  {
    id: "getsemani",
    dia: "Quinta-feira à noite",
    titulo: "O jardim do Getsémani",
    texto:
      "Entre as oliveiras, sob a lua cheia da Páscoa, Jesus ora em agonia enquanto os discípulos dormem. Ali entrega a Sua vontade ao Pai.",
    versiculo:
      "Pai, se queres, passa de mim este cálice; todavia, não se faça a minha vontade, mas a tua.",
    referencia: "Lucas 22:42",
  },
  {
    id: "calvario",
    dia: "Sexta-feira Santa",
    titulo: "A cruz no Calvário",
    texto:
      "Coroado de espinhos, Jesus é crucificado entre dois malfeitores. O céu escurece ao meio-dia e o véu do templo rasga-se de alto a baixo.",
    versiculo: "Está consumado.",
    referencia: "João 19:30",
  },
  {
    id: "tumulo",
    dia: "Sábado",
    titulo: "O túmulo selado",
    texto:
      "O corpo é colocado num sepulcro novo, cavado na rocha. Uma grande pedra fecha a entrada, a pedra é selada e soldados guardam o lugar.",
    versiculo: "E, indo eles, seguraram o sepulcro com a guarda, selando a pedra.",
    referencia: "Mateus 27:66",
  },
  {
    id: "ressurreicao",
    dia: "Domingo de Páscoa",
    titulo: "Ressuscitou",
    texto:
      "Ao romper da manhã, as mulheres encontram a pedra removida e o túmulo vazio. A morte não teve a última palavra.",
    versiculo: "Ele não está aqui, porque já ressuscitou, como havia dito.",
    referencia: "Mateus 28:6",
  },
];

// Músicas: basta colocar os ficheiros em public/musica (ver src/lib/musicas.ts).
export type Faixa = { titulo: string; interprete: string; src: string };
