// Conteúdo integral do documento original, apenas distribuído em slides.
// Nenhuma frase foi reescrita, resumida ou inventada.

export const deckTitle = "Um Mapa de Experiências Humanas";

/** @typedef {{t:string, v:any}} Block */

export const slides = [
  {
    mark: "🗺️",
    section: "Abertura",
    blocks: [
      { t: "h", v: "A IDEIA DO PROJETO — UM MAPA DE EXPERIÊNCIAS HUMANAS" },
      {
        t: "lead",
        v: "Pensei melhor na ideia e acho que ela pode virar algo bem mais interessante do que simplesmente “um site onde as pessoas dão nota para lugares”.",
      },
      { t: "p", v: "A ideia central seria:" },
      { t: "q", v: "“Pessoas atribuem significado aos lugares.”" },
      {
        t: "p",
        v: "A gente criaria uma plataforma onde o mapa não mostra apenas ruas, restaurantes ou pontos turísticos, mas mostra como as pessoas percebem, vivem e lembram desses lugares.",
      },
    ],
  },
  {
    mark: "◐",
    section: "Os dois módulos",
    blocks: [
      { t: "h", v: "Dois módulos principais" },
      {
        t: "p",
        v: "E acho que isso pode ser dividido em dois módulos principais, que parecem diferentes, mas na verdade combinam muito:",
      },
      {
        t: "duo",
        v: [
          { k: "🔎 EXPERIÊNCIA URBANA", d: "“Crítica pessoal sobre o local para a sociedade.”" },
          { k: "📖 HISTÓRIAS", d: "“O que esse lugar significa ou significou para as pessoas?”" },
        ],
      },
      {
        t: "note",
        v: "Ou seja: um módulo é mais analítico/social e o outro é mais humano/emocional.",
      },
    ],
  },
  {
    mark: "🔎",
    section: "Experiências",
    blocks: [
      { t: "h", v: "1. EXPERIÊNCIAS — O MAPA DA PERCEPÇÃO" },
      { t: "p", v: "A pessoa abre o site e encontra um mapa." },
      {
        t: "p",
        v: "Ela pode clicar em uma rua, praça, bairro, estabelecimento, ponto turístico etc.",
      },
      { t: "p", v: "E em vez de simplesmente:" },
      { t: "q", v: "⭐ 4,2/5" },
      { t: "p", v: "a gente teria vários critérios." },
      { t: "p", v: "Por exemplo:" },
      {
        t: "grid",
        v: [
          "🛡️ Segurança",
          "💡 Iluminação",
          "🧹 Limpeza",
          "♿ Acessibilidade",
          "🚶 Mobilidade",
          "🔊 Barulho",
          "🌳 Ambiente",
          "❤️ Experiência geral",
        ],
      },
    ],
  },
  {
    mark: "⭐",
    section: "Experiências",
    blocks: [
      { t: "h", v: "Então uma rua poderia ter:" },
      { t: "score", v: { name: "Rua X", value: "2,7 ⭐" } },
      {
        t: "kv",
        v: [
          ["Segurança", "⭐⭐"],
          ["Iluminação", "⭐"],
          ["Limpeza", "⭐⭐⭐⭐"],
          ["Acessibilidade", "⭐⭐"],
          ["Barulho", "⭐⭐⭐"],
          ["Experiência geral", "⭐⭐"],
        ],
      },
      {
        t: "note",
        v: "E isso é muito mais interessante porque conseguimos descobrir por que as pessoas gostam ou não daquele lugar.",
      },
    ],
  },
  {
    mark: "🗺️",
    section: "Experiências",
    blocks: [
      { t: "h", v: "PARTE FODA" },
      { t: "p", v: "Não precisa ser simplesmente um mapa com vários pins." },
      { t: "p", v: "A pessoa poderia escolher um critério:" },
      { t: "q", v: "🛡️ SEGURANÇA" },
      { t: "lead", v: "E o mapa inteiro muda." },
      {
        t: "scale",
        v: [
          ["🟢", "⭐⭐⭐⭐⭐"],
          ["🟢", "⭐⭐⭐⭐"],
          ["🟡", "⭐⭐⭐"],
          ["🟠", "⭐⭐"],
          ["🔴", "⭐"],
        ],
      },
      {
        t: "note",
        v: "Assim, a pessoa literalmente consegue enxergar a percepção da cidade.",
      },
    ],
  },
  {
    mark: "↻",
    section: "Experiências",
    blocks: [
      { t: "h", v: "Depois troca:" },
      { t: "q", v: "💡 ILUMINAÇÃO" },
      { t: "p", v: "E vê quais regiões são melhor ou pior avaliadas em iluminação." },
      { t: "p", v: "Depois:" },
      { t: "q", v: "♿ ACESSIBILIDADE" },
      { t: "p", v: "E descobre onde existem lugares mais acessíveis." },
      { t: "p", v: "Depois:" },
      { t: "q", v: "🧹 LIMPEZA" },
      { t: "p", v: "E assim por diante." },
      {
        t: "note",
        v: "Visualmente isso pode ficar muito bonito e também dá uma utilidade real para os dados.",
      },
    ],
  },
  {
    mark: "🏆",
    section: "Rankings",
    blocks: [
      { t: "h", v: "RANKINGS" },
      { t: "p", v: "A partir desses dados também poderíamos gerar rankings." },
      { t: "p", v: "Por exemplo:" },
      {
        t: "grid",
        v: [
          "🏆 Lugares mais seguros",
          "🏆 Melhores lugares para caminhar",
          "🏆 Regiões mais limpas",
          "🏆 Lugares mais acessíveis",
          "🏆 Lugares mais tranquilos",
          "🏆 Melhores lugares para sair",
        ],
      },
      { t: "p", v: "E poderíamos permitir filtros:" },
      {
        t: "ul",
        v: [
          "“Melhores lugares para caminhar em Florianópolis”",
          "“Lugares mais seguros perto de mim”",
          "“Regiões com melhor acessibilidade”",
        ],
      },
      {
        t: "note",
        v: "Isso começa a transformar o projeto em algo que a pessoa realmente pode usar para descobrir lugares.",
      },
    ],
  },
  {
    mark: "📊",
    section: "Dados",
    blocks: [
      { t: "h", v: "E O MAIS LEGAL: OS DADOS COMEÇAM A CONTAR HISTÓRIAS" },
      {
        t: "p",
        v: "Se tivermos bastante gente utilizando a plataforma, não teremos apenas avaliações.",
      },
      {
        t: "p",
        v: "Teremos uma enorme base de dados sobre a percepção das pessoas.",
      },
      { t: "p", v: "Por exemplo:" },
      { t: "score", v: { name: "Rua X", value: "⭐ 2,3", sub: "184 avaliações" } },
      {
        t: "kv",
        v: [
          ["Segurança", "2,4"],
          ["Iluminação", "1,8"],
          ["Limpeza", "3,7"],
          ["Acessibilidade", "2,6"],
        ],
      },
      { t: "p", v: "E o sistema poderia falar:" },
      {
        t: "ul",
        v: [
          "⚠️ Principal problema percebido: iluminação",
          "📈 Avaliação de segurança melhorou nos últimos 6 meses.",
          "🔥 Uma das regiões mais avaliadas da cidade.",
        ],
      },
    ],
  },
  {
    mark: "❓",
    section: "Dados",
    blocks: [
      { t: "h", v: "Então poderíamos ter gráficos, tendências, mapas de calor e estatísticas." },
      { t: "p", v: "No futuro até perguntas como:" },
      {
        t: "ul",
        v: [
          "“Quais regiões são percebidas como mais inseguras?”",
          "“Quais lugares melhoraram nos últimos 12 meses?”",
          "“Existe relação entre iluminação e percepção de segurança?”",
          "“Quais lugares são mais bem avaliados por estudantes?”",
        ],
      },
      { t: "p", v: "Aí já deixa de ser simplesmente um “site de reviews”." },
      { t: "lead", v: "Começa a virar uma plataforma de dados sobre percepção urbana." },
    ],
  },
  {
    mark: "📖",
    section: "Histórias",
    blocks: [
      { t: "h", v: "2. HISTÓRIAS — A MEMÓRIA DOS LUGARES" },
      { t: "p", v: "E aqui entra a segunda parte." },
      { t: "p", v: "O usuário poderia trocar o modo do mapa:" },
      {
        t: "duo",
        v: [
          { k: "🔎 EXPERIÊNCIAS", d: "" },
          { k: "📖 HISTÓRIAS", d: "" },
        ],
      },
      { t: "p", v: "No modo Histórias, a lógica muda." },
      { t: "p", v: "A pessoa não entra para dar uma nota." },
      { t: "lead", v: "Ela entra para deixar uma memória naquele lugar." },
    ],
  },
  {
    mark: "📍",
    section: "Histórias",
    blocks: [
      { t: "h", v: "Por exemplo:" },
      { t: "score", v: { name: "📍 Praça X", value: "" } },
      { t: "q", v: "“Quando eu tinha 12 anos, vinha aqui jogar bola com meu pai.”" },
      { t: "p", v: "Outra pessoa:" },
      { t: "q", v: "“Foi aqui que conheci meus melhores amigos.”" },
      { t: "p", v: "Outra:" },
      { t: "q", v: "“Esse prédio antigamente era um cinema.”" },
      { t: "p", v: "Outra pode colocar uma fotografia antiga." },
      {
        t: "note",
        v: "Então o mapa começa a armazenar uma espécie de memória coletiva da cidade.",
      },
    ],
  },
  {
    mark: "⏳",
    section: "Histórias",
    blocks: [
      { t: "h", v: "E AQUI TEM UMA IDEIA QUE PODE FICAR MUITO LEGAL: TEMPO" },
      { t: "p", v: "As histórias poderiam ter uma data ou período." },
      { t: "p", v: "Então poderíamos ter uma linha do tempo:" },
      { t: "timeline", v: ["1970", "1980", "1990", "2000", "2010", "2020", "2026"] },
      {
        t: "p",
        v: "A pessoa escolhe uma época e vê o que existia ou o que as pessoas lembram daquele lugar.",
      },
      { t: "p", v: "Por exemplo:" },
      { t: "score", v: { name: "📍 Local X", value: "" } },
      {
        t: "memories",
        v: [
          ["2026", "“Hoje funciona um restaurante.”"],
          ["2005", "“Eu estudava aqui.”"],
          ["1990", "“Aqui existia um cinema.”"],
          ["1970", "“Meu pai trabalhava nesse prédio.”"],
        ],
      },
    ],
  },
  {
    mark: "⏳",
    section: "Histórias",
    blocks: [
      {
        t: "h",
        v: "Isso transforma o mapa em algo quase como uma memória histórica colaborativa da cidade.",
      },
      {
        t: "lead",
        v: "E futuramente ainda poderíamos ter fotos, vídeos, áudios, documentos etc.",
      },
    ],
  },
  {
    mark: "📖",
    section: "Convergência",
    blocks: [
      { t: "h", v: "E É AQUI QUE OS DOIS MÓDULOS COMEÇAM A FAZER SENTIDO JUNTOS" },
      { t: "p", v: "À primeira vista parece:" },
      { t: "q", v: "“Por que juntar avaliação com histórias?”" },
      { t: "p", v: "Mas acho que existe uma conexão muito forte." },
      { t: "p", v: "Porque os dois respondem perguntas diferentes sobre o mesmo lugar." },
      {
        t: "duo",
        v: [
          {
            k: "🔎 EXPERIÊNCIAS",
            d: "Como as pessoas sentem esse lugar hoje?\nDados, avaliações, estatísticas, rankings, tendências.",
          },
          {
            k: "📖 HISTÓRIAS",
            d: "O que esse lugar significa para as pessoas?\nMemórias, acontecimentos, fotos, relatos e passado.",
          },
        ],
      },
    ],
  },
  {
    mark: "◫",
    section: "Convergência",
    blocks: [
      { t: "h", v: "Então poderíamos pensar que cada lugar possui duas camadas:" },
      {
        t: "duo",
        v: [
          { k: "PRESENTE", d: "📊 Como as pessoas percebem o lugar." },
          { k: "MEMÓRIA", d: "📖 O que as pessoas viveram naquele lugar." },
        ],
      },
      { t: "p", v: "E isso dá uma identidade muito mais interessante ao produto." },
      { t: "p", v: "Não é simplesmente:" },
      { t: "q", v: "“Google Maps com comentários.”" },
      { t: "p", v: "A proposta seria mais próxima de:" },
      { t: "q", v: "“Um mapa construído pelas experiências e memórias das pessoas.”" },
    ],
  },
  {
    mark: "🚨",
    section: "Desafios",
    blocks: [
      { t: "h", v: "MAS TEM UM PROBLEMA MUITO IMPORTANTE: BADERNA" },
      { t: "p", v: "E isso provavelmente seria um dos maiores desafios do sistema." },
      { t: "p", v: "Se qualquer pessoa puder colocar qualquer coisa:" },
      {
        t: "ul",
        v: [
          "“KKKKKKKKKK”",
          "“essa rua é uma merda”",
          "“comprem meu curso”",
          "spam",
          "fake reviews",
          "conteúdo ofensivo",
        ],
      },
      { t: "lead", v: "o mapa rapidamente vira lixo." },
      {
        t: "note",
        v: "Só que isso também é interessante para o nosso projeto porque cria problemas reais de engenharia para resolver.",
      },
    ],
  },
  {
    mark: "🛡️",
    section: "Desafios",
    blocks: [
      { t: "h", v: "REPUTAÇÃO DOS USUÁRIOS" },
      { t: "p", v: "Cada usuário poderia ter uma reputação." },
      { t: "p", v: "Por exemplo:" },
      { t: "score", v: { name: "Usuário X", value: "⭐ 4,8 reputação" } },
      {
        t: "kv",
        v: [
          ["contribuições", "127"],
          ["consideradas úteis", "98%"],
        ],
      },
      {
        t: "p",
        v: "Quanto mais a pessoa contribui corretamente, mais confiável ela se torna.",
      },
      { t: "note", v: "E isso poderia até influenciar o peso das avaliações." },
    ],
  },
  {
    mark: "⭐",
    section: "Desafios",
    blocks: [
      { t: "h", v: "AVALIAÇÕES ESTRUTURADAS" },
      {
        t: "p",
        v: "Eu também evitaria que a avaliação fosse simplesmente um comentário aberto.",
      },
      { t: "p", v: "Seria algo estruturado:" },
      {
        t: "kv",
        v: [
          ["Segurança →", "⭐⭐"],
          ["Iluminação →", "⭐"],
          ["Limpeza →", "⭐⭐⭐⭐"],
          ["Acessibilidade →", "⭐⭐"],
        ],
      },
      { t: "p", v: "E depois, opcionalmente:" },
      { t: "q", v: "“Quer explicar sua avaliação?”" },
      {
        t: "note",
        v: "Assim conseguimos dados muito mais úteis e também reduzimos a quantidade de conteúdo inútil.",
      },
    ],
  },
  {
    mark: "🚩",
    section: "Moderação",
    blocks: [
      { t: "h", v: "DENÚNCIAS E MODERAÇÃO" },
      { t: "p", v: "Histórias poderiam ter:" },
      { t: "grid", v: ["👍 útil", "🚩 denunciar"] },
      {
        t: "p",
        v: "Se uma publicação recebesse várias denúncias, poderia ser enviada para revisão.",
      },
      { t: "p", v: "E poderíamos ter diferentes níveis:" },
      {
        t: "pre",
        v: "Publicação\n    ↓\nDenúncias\n    ↓\nAnálise\n    ↓\nNormal ─────────→ continua publicada\n    │\n    └────────────→ suspeita → revisão",
      },
    ],
  },
  {
    mark: "🤖",
    section: "Moderação",
    blocks: [
      { t: "h", v: "E FUTURAMENTE IA" },
      { t: "p", v: "A IA poderia ajudar a detectar:" },
      {
        t: "grid",
        v: [
          "spam",
          "propaganda",
          "conteúdo ofensivo",
          "textos duplicados",
          "conteúdo irrelevante",
          "comportamento suspeito",
        ],
      },
      { t: "p", v: "A IA não precisaria decidir:" },
      { t: "q", v: "“essa história é verdadeira.”" },
      { t: "p", v: "Ela poderia simplesmente detectar:" },
      { t: "q", v: "⚠️ “Esse conteúdo parece suspeito.”" },
      { t: "p", v: "e mandar para moderação." },
      { t: "note", v: "Isso já abre uma parte bem interessante de IA no projeto." },
    ],
  },
  {
    mark: "🕵️",
    section: "Moderação",
    blocks: [
      { t: "h", v: "E TEM UM PROBLEMA AINDA MAIS INTERESSANTE: FAKE REVIEWS" },
      { t: "p", v: "Imagina alguém querendo prejudicar um estabelecimento." },
      { t: "p", v: "A pessoa cria 15 contas:" },
      {
        t: "kv",
        v: [
          ["Conta A →", "⭐1"],
          ["Conta B →", "⭐1"],
          ["Conta C →", "⭐1"],
          ["Conta D →", "⭐1"],
        ],
      },
      { t: "ul", v: ["Todas criadas recentemente.", "Todas avaliando o mesmo lugar.", "Todas no mesmo horário."] },
      { t: "p", v: "Isso cria um problema de detecção de comportamento anômalo." },
      { t: "p", v: "O sistema poderia identificar padrões:" },
      { t: "q", v: "⚠️ “Esse conjunto de avaliações apresenta comportamento suspeito.”" },
      { t: "p", v: "E reduzir a influência delas ou mandar para análise." },
      {
        t: "note",
        v: "Isso é muito mais interessante tecnicamente do que simplesmente fazer: POST /reviews",
      },
    ],
  },
  {
    mark: "📈",
    section: "Roadmap",
    blocks: [
      { t: "h", v: "E COM O TEMPO O PROJETO PODE EVOLUIR" },
      { t: "p", v: "Não precisamos tentar fazer tudo de uma vez." },
      {
        t: "phases",
        v: [
          { k: "V1 — MVP", items: ["Mapa", "Usuários", "Locais", "Avaliações"] },
          { k: "V2", items: ["Filtros", "Rankings", "Estatísticas", "Reputação"] },
          { k: "V3", items: ["📖 Histórias", "📸 Fotos", "⏳ Linha do tempo"] },
          {
            k: "V4",
            items: ["🤖 IA", "Moderação", "Detecção de spam", "Detecção de comportamento suspeito"],
          },
          {
            k: "V5",
            items: [
              "📊 Analytics avançado",
              "Tendências",
              "Mapas de calor",
              "Recomendações",
              "Correlação entre dados",
            ],
          },
        ],
      },
      {
        t: "note",
        v: "Como temos aproximadamente 1 ano e meio, isso é bom porque o projeto pode realmente evoluir ao longo do tempo.",
      },
    ],
  },
  {
    mark: "🎨",
    section: "UX",
    blocks: [
      { t: "h", v: "E EU ACHO QUE A UX PODE SER UMA DAS PARTES MAIS LEGAIS" },
      {
        t: "p",
        v: "Imaginem entrar no site e a tela ser basicamente um mapa bonito e confortável.",
      },
      { t: "p", v: "No topo:" },
      { t: "q", v: "🔎 Experiências | 📖 Histórias" },
      { t: "p", v: "Se estiver em Experiências:" },
      {
        t: "grid",
        v: ["🛡️ Segurança", "💡 Iluminação", "🧹 Limpeza", "♿ Acessibilidade", "🚶 Mobilidade"],
      },
      { t: "p", v: "Clica em Segurança:" },
      { t: "p", v: "o mapa inteiro muda para representar as avaliações daquele quesito." },
      { t: "p", v: "Você vê regiões verdes, amarelas e vermelhas." },
      { t: "p", v: "Clica em uma região:" },
      { t: "score", v: { name: "📍 Local X", value: "⭐ 2,8", sub: "184 avaliações" } },
      { t: "p", v: "e abre os detalhes." },
    ],
  },
  {
    mark: "🎨",
    section: "UX",
    blocks: [
      { t: "h", v: "Depois muda para 📖 Histórias." },
      { t: "p", v: "O mapa muda completamente de propósito." },
      { t: "p", v: "Agora os pontos representam memórias." },
      { t: "p", v: "Clica em um:" },
      {
        t: "kv",
        v: [
          ["📖 histórias", "47"],
          ["📸 fotos", "12"],
          ["⏳ período", "1985–2026"],
        ],
      },
      { t: "p", v: "E você começa a navegar pela história daquele lugar." },
      {
        t: "lead",
        v: "A mesma cidade, mas duas maneiras completamente diferentes de explorá-la.",
      },
    ],
  },
  {
    mark: "💡",
    section: "Fechamento",
    blocks: [
      { t: "h", v: "E O QUE EU MAIS GOSTO NESSA IDEIA" },
      { t: "p", v: "Ela começa simples:" },
      { t: "q", v: "“Vamos deixar as pessoas avaliarem lugares.”" },
      { t: "p", v: "Mas pode evoluir para algo muito maior:" },
      {
        t: "chain",
        v: [
          "Usuários",
          "Experiências",
          "Memórias",
          "Dados",
          "Estatísticas",
          "Inteligência",
          "Uma representação da percepção humana da cidade",
        ],
      },
    ],
  },
  {
    mark: "✦",
    section: "Fechamento",
    blocks: [
      {
        t: "h",
        v: "E isso dá espaço para a gente trabalhar praticamente tudo que seria interessante em um projeto de ADS:",
      },
      {
        t: "grid",
        v: [
          "Frontend",
          "backend",
          "banco de dados",
          "geolocalização",
          "mapas",
          "autenticação",
          "algoritmos",
          "análise de dados",
          "IA",
          "moderação",
          "segurança",
          "UX",
          "arquitetura",
          "notificações",
          "gamificação etc.",
        ],
      },
      { t: "p", v: "E principalmente: tem uma razão para existir." },
      { t: "p", v: "Não seria só:" },
      { t: "q", v: "“fizemos um CRUD porque precisávamos entregar alguma coisa.”" },
    ],
  },
  {
    mark: "✦",
    section: "Fechamento",
    blocks: [
      { t: "h", v: "A gente estaria tentando responder uma pergunta interessante:" },
      {
        t: "q",
        v: "“E se pudéssemos explorar uma cidade não apenas pelo que existe nela, mas pelo que as pessoas sentem, vivem e lembram sobre ela?”",
      },
      { t: "lead", v: "Essa seria a essência do projeto." },
      {
        t: "note",
        v: "Obviamente, antes de decidir definitivamente, precisamos pesquisar se já existe alguma plataforma muito parecida e descobrir onde estaria nosso diferencial. Mas como conceito inicial, acho que vale MUITO a pena explorar.",
      },
    ],
  },
];
