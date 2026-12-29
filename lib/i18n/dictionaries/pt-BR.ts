import type { Dictionary } from "../types";

export const ptBR: Dictionary = {
  meta: {
    siteName: "Fernando Camilotti",
    title: "Fernando Camilotti — Engenheiro de Software e Designer UX",
    description:
      "Engenheiro de software e designer de UX em Porto Alegre. Mais de 15 anos criando produtos web e design systems rápidos, acessíveis e consistentes.",
    jobTitle: "Engenheiro de Software e Designer de UX",
    ogAlt: "Fernando Camilotti, engenheiro de software e designer de UX: título sobre um túnel triangular de luz azul e branca",
  },
  nav: {
    work: "Trabalhos",
    about: "Sobre",
    skills: "Habilidades",
    experience: "Experiência",
    education: "Formação",
    contact: "Contato",
  },
  ui: {
    skipToContent: "Ir para o conteúdo",
    menu: "Menu",
    language: "Idioma",
    toggleTheme: "Alternar tema claro e escuro",
    present: "Atual",
    sectionLabel: "Seção",
  },
  hero: {
    location: "Porto Alegre, Brasil",
    title: "Engenheiro de software e designer.",
    subtitle:
      "Mais de 15 anos construindo produtos web e design systems. Uno engenharia e UX para entregar interfaces rápidas, acessíveis e consistentes.",
    current: "Hoje: Full Stack Engineer na Solvd · Chefe de UX/UI na Aidron",
    ctaWork: "Ver trabalhos",
    ctaContact: "Entrar em contato",
  },
  metrics: [
    { value: "15+", label: "anos em desenvolvimento web e UX" },
    { value: "30+", label: "componentes reutilizáveis em um design system" },
    { value: "300+", label: "usuários diários em um sistema integrado de dados" },
    { value: "2", label: "design systems criados do zero" },
  ],
  work: {
    title: "Trabalhos selecionados",
    intro:
      "Cinco projetos em que design e engenharia se encontram: um app nativo para macOS, dois design systems, uma plataforma de decisão orientada a dados e um site institucional.",
    resultsLabel: "Resultados",
    repoLabel: "Ver no GitHub",
    detail: {
      eyebrow: "Estudo de caso",
      back: "Trabalhos",
      readCase: "Ler estudo de caso",
      stackTitle: "Tecnologias",
      linksTitle: "Links",
      repo: "Código no GitHub",
      download: "Baixar o app",
      site: "Visitar o site",
    },
  },
  about: {
    title: "Sobre",
    paragraphs: [
      "Sou engenheiro de software sênior e especialista em UX, com mais de 15 anos de experiência em desenvolvimento web e design de experiência do usuário. Minha formação passa por Design Gráfico, MBA em Governança em TI, tecnólogo em Big Data e Inteligência Analítica e especialização em UX Design.",
      "Atuo na interseção entre código e design: já liderei um design system, estruturei processos de DesignOps e fiz a ponte entre designers e desenvolvedores em equipes multidisciplinares. Gosto de colaborar com desenvolvedores, designers e stakeholders para entregar soluções de qualidade, que atendam às necessidades de quem as usa.",
      "Hoje sou Full Stack Engineer na Solvd e Chefe de UX/UI na Aidron. Também estou cursando o mestrado em Design na UFRGS (2025–2027).",
    ],
    photoAlt: "Retrato de Fernando Camilotti, de óculos e barba, diante de uma estante de livros",
    languagesTitle: "Idiomas",
    languages: [
      { name: "Português", level: "nativo" },
      { name: "Inglês", level: "avançado" },
      { name: "Espanhol", level: "limitado" },
      { name: "Italiano", level: "boa leitura" },
    ],
  },
  skills: {
    title: "Habilidades",
    intro: "Do componente no Storybook ao pipeline de deploy, passando pela pesquisa com usuários.",
    groups: {
      frontend: "Frontend",
      native: "Apps nativos (macOS)",
      backend: "Backend e dados",
      infra: "Infraestrutura e qualidade",
      design: "Design e UX",
      process: "Processo e mais",
    },
  },
  experience: {
    title: "Experiência",
    intro: "Mais de 15 anos entre engenharia de software, design de interfaces e liderança de UX/UI.",
    earlierTitle: "Antes",
    items: {
      solvd: {
        position: "Full Stack Engineer",
        summary:
          "Desenvolvimento full stack de produtos web para o cliente final, do frontend em React e Next.js a serviços em Node.js, com foco em fluxos de compra, acessibilidade e qualidade.",
        bullets: [
          "Fluxos de cliente e experimentação: construção de fluxos do zero até a integração com o backend (renovação em várias etapas, questionários, upsell pós-compra) e experimentos de checkout com feature flags e testes A/B, com remoção das flags e do código morto ao fim de cada teste.",
          "Identidade e analytics: biblioteca compartilhada que atribui a cada pessoa um identificador persistente, mesmo com a proteção contra rastreamento do Safari, integrada a replay de sessão, monitoramento e experimentação em vários apps.",
          "Acessibilidade: correção de problemas de WCAG 2.2 AA (navegação por teclado, foco em modais, texto para leitores de tela) e padrões de acessibilidade do time, com uma ferramenta de auditoria, para que toda interface nova já nasça acessível.",
          "Qualidade e confiabilidade: testes unitários, de integração e end-to-end (Jest, Cypress, Playwright), correção de testes instáveis e de vulnerabilidades em dependências com mudanças mínimas, além da experiência de desenvolvimento (HTTPS local, runbooks, automações compartilhadas).",
        ],
      },
      aidron: {
        position: "Chefe de UX/UI",
        location: "Porto Alegre, RS",
        summary: "Responsável pelo design system, pelo site institucional e pelos processos de DesignOps.",
        bullets: [
          "Criou o design system da empresa, que passou a ser um diferencial na conquista de clientes.",
          "Estabeleceu pipelines de deploy e um processo de releases para manter o design system sempre atualizado.",
        ],
      },
      fsl: {
        position: "Senior Software Engineer",
        location: "Remoto",
        summary: "Atuação em times de clientes, construindo aplicações web com tecnologias modernas.",
        bullets: [
          "Aplicações usadas por enfermeiros em locais de vacinação e testagem durante a pandemia de Covid-19.",
          "Co-criação de um hub com arquitetura de microfrontends para centralizar ferramentas internas.",
          "Ferramenta de formulários com campos condicionais para checklists e relatórios em canteiros de obras.",
          "Ferramenta de geolocalização (Mapbox e Google Maps) para uma empresa de segurança privada acompanhar incêndios florestais e precificar planos por zona de risco.",
          "Integração com Stripe para pagamentos em várias aplicações.",
        ],
      },
      "renner-ds": {
        position: "Design System Lead",
        location: "Porto Alegre, RS",
        summary: "Design system para aplicações orientadas a dados, usado por vários times.",
        bullets: [
          "Design system construído do zero com Storybook e React, adotado por 2+ times (Ragnarök).",
          "Responsável por DesignOps e DevOps no handoff entre designers e desenvolvedores.",
          "Métricas de uso com Hotjar e Google Analytics.",
        ],
      },
      "renner-se": {
        position: "Engenheiro de Software",
        location: "Porto Alegre, RS",
        summary: "Liderança técnica de aplicações web com React e Node.js.",
        bullets: [
          "Integração de vários sistemas internos em uma aplicação orientada a dados, usada por 300+ colaboradores por dia.",
          "Previsão de vendas com rede neural (Flask e Python) a partir de dados históricos.",
          "Pipeline completo de desenvolvimento e deploy no Azure, com testes unitários e e2e (Cypress).",
        ],
      },
      cwi: {
        position: "Analista de Sistemas",
        oneLiner: "Portal de notícias com Drupal e frontend em React; ferramentas internas para acelerar entregas.",
      },
      dbc: {
        position: "Senior Frontend Developer",
        oneLiner: "Ferramentas internas com stack MERN e um ambiente de desenvolvimento completo no Azure.",
      },
      hogarth: {
        position: "Digital Developer",
        oneLiner: "Sites com Drupal para marcas globais como Dyson, HSBC e Nestlé. Prêmio “Hogarthiano do mês”.",
      },
      "fight-analytics": {
        position: "Chief of Design Office",
        oneLiner: "Startup de analytics de lutas de MMA: marca, layouts e frontend da ferramenta de visualização de dados.",
      },
      zerohora: {
        position: "Web Developer",
        oneLiner: "Infográficos interativos, vinhetas e padrões gráficos para o portal de notícias.",
      },
    },
  },
  education: {
    title: "Formação e publicações",
    items: {
      "ufrgs-master": { degree: "Mestrado em Design" },
      "ufrgs-ux": {
        degree: "Especialização em UX Design",
        detail: "TCC: Princípios de Design System Aplicados a Ambientes de Ensino. Orientador: Sandro Fetter.",
      },
      "uniritter-bigdata": { degree: "Tecnólogo em Big Data e Inteligência Analítica" },
      "laureate-mba": { degree: "MBA em Governança em TI e Inovação" },
      "uniritter-design": {
        degree: "Bacharelado em Design Gráfico",
        detail:
          "TCC: projeto gráfico editorial para a coleção Enciclopédia Galáctica, com livros de Isaac Asimov, da série Fundação. Orientador: Norberto José Pinheiro Bozzetti.",
      },
      "ufrgs-technical": { degree: "Curso técnico em Sistemas de Informação" },
      "senac-webdesign": {
        degree: "Aperfeiçoamento em Web Design (Macromedia), 360 h",
        detail: "Projeto: Web Site.",
      },
    },
    publicationsTitle: "Publicações e produção",
    readPublication: "Ler publicação",
    kinds: {
      chapter: "Capítulo de livro",
      event: "Trabalho em congresso",
      website: "Site",
    },
    notes: {
      protheses: "Trabalho completo publicado nos anais.",
      moshpit: "Resenhas de álbuns musicais.",
    },
    certificationsTitle: "Certificações",
    certifications: [
      "Planning a Career in User Experience",
      "Claude Code 101",
      "Claude Code in Action",
      "Scrum Fundamentals Certified",
      "VI Congresso Brasileiro Interdisciplinar em Ciência e Tecnologia (participação)",
    ],
    awardsTitle: "Prêmios",
    awards: ["Hogarthiano do mês, Hogarth Worldwide"],
  },
  projects: {
    arcanakin: {
      name: "ArcanaKin",
      role: "Criador · projeto pessoal",
      summary:
        "App web e mobile que organiza os encontros de Magic: The Gathering (Commander) de um grupo de amigos: quem pode jogar, quando, onde, quem ganhou e com qual deck.",
      results: [
        { value: "580+", label: "PRs mergeados" },
        { value: "2", label: "apps: web e Android/iOS" },
        { value: "WCAG 2.2 AA", label: "conferida no CI" },
      ],
      highlights: [
        "Cada jogador marca quando e onde pode jogar; o app encontra as janelas em que uma mesa de 4 fecha e transforma a janela em um encontro, com presença, convite pelo WhatsApp e agenda.",
        "Registro de partidas com ranking do grupo, cadastro de decks importados do Archidekt e do Moxfield, marcação de proxies e análise de cada deck.",
        "Monorepo em TypeScript com site em Next.js e app Android/iOS em Expo sobre a mesma API e as mesmas regras de domínio, marca e design tokens próprios, interface em português e inglês e acessibilidade WCAG 2.2 AA verificada no CI.",
      ],
      detail: {
        metaTitle: "ArcanaKin: encontros de Magic sem enquete",
        metaDescription:
          "Estudo de caso do ArcanaKin, app web e mobile que organiza os encontros de Magic: The Gathering de um grupo: produto, arquitetura, marca, acessibilidade e próximos passos.",
        ogAlt:
          "Capa do estudo de caso do ArcanaKin: uma semana de disponibilidade com o horário em que a mesa fecha, a mesa de 4 e o ranking do grupo",
        lead: "O ArcanaKin acaba com a enquete no grupo do WhatsApp: cada jogador marca quando e onde pode jogar, e o app encontra o horário em que a mesa de Commander fecha, registra as partidas e mantém o ranking do grupo.",
        facts: [
          { label: "Papel", value: "Criador (produto, design e engenharia)" },
          { label: "Ano", value: "2026" },
          { label: "Plataformas", value: "Web · Android e iOS (Expo)" },
          { label: "Stack", value: "Next.js · TypeScript · PostgreSQL" },
          { label: "Situação", value: "No ar em arcanakin.com.br; beta assistido em fevereiro de 2027" },
        ],
        sections: [
          {
            title: "O contexto",
            paragraphs: [
              "Marcar uma partida de Commander é um problema de agenda: são quatro pessoas, cada uma com dias, horários e lugares possíveis. No meu grupo isso virava uma enquete no WhatsApp que ninguém respondia direito, e o resultado das partidas se perdia na conversa.",
              "O projeto nasceu como Bora Marcar, para resolver só a agenda. Com o uso, virou a casa do grupo: partidas, ranking, decks e análise. Ganhou então um nome e uma marca próprios, ArcanaKin: arcana, os segredos da magia, e kin, a sua gente.",
            ],
          },
          {
            title: "O que o produto faz",
            bullets: [
              "Agenda: cada jogador marca disponibilidade por dia, horário e local, inclusive semanal recorrente; o app sugere as janelas em que uma mesa fecha e as transforma em encontros, com presença, convite pelo WhatsApp e arquivo de agenda.",
              "Partidas e ranking: vencedor, empate e deck usado em vários formatos (todos contra todos, duelo e times), com pontos configuráveis, temporadas, estatísticas e retrospectivas do mês e do ano.",
              "Decks: importação do Archidekt, do Moxfield ou de uma lista colada, dados de cartas do Scryfall com cache, marcação de proxies e foil, e uma análise com curva de mana, funções das cartas e nota de 0 a 100.",
              "Na mesa: modo mesa com contador de vida e regras da carta, torneios do grupo e perfis de loja.",
            ],
          },
          {
            title: "Arquitetura",
            paragraphs: [
              "É um monorepo em TypeScript strict. As regras de negócio (janelas de disponibilidade, ranking, análise de deck) ficam num pacote puro, sem banco e sem framework, e são testadas isoladamente. O site e o app Android/iOS falam com o servidor pela mesma API REST, e cada rota só autentica, valida a entrada com Zod e chama um serviço.",
            ],
            figure: "monorepo",
            caption:
              "Dois clientes, uma API: o site em Next.js e o app em Expo usam a /api/v1; os pacotes db (serviços e Drizzle), core (regras puras) e tokens (marca e temas) são compartilhados.",
          },
          {
            title: "Decisões de design",
            bullets: [
              "Regras puras primeiro: o algoritmo de janelas varre os limites de todos os intervalos, conta quem pode jogar em cada local e une os trechos com o mesmo grupo de jogadores. Por não depender de banco, é o mesmo código no servidor e no app.",
              "Segurança testada como matriz: cada rota com o ID de um grupo, encontro ou deck é chamada por quem não é do grupo e, nas ações de dono ou admin, por um membro comum; o teste exige 403/404 e nenhum dado do recurso na resposta.",
              "Contrato explícito: a documentação OpenAPI 3.1 é gerada das próprias rotas, e um teste confere que ela está em dia. O app usa um cliente tipado da API, validado com Zod.",
              "Uma marca, dois apps: design tokens num pacote próprio geram o CSS do site e alimentam o app, com cores por função nos temas claro e escuro e contraste AA testado.",
            ],
          },
          {
            title: "Marca e interface",
            paragraphs: [
              "O rebranding de Bora Marcar para ArcanaKin veio antes da publicação nas lojas, porque nome, ícone e identificador ficam gravados lá. Vieram logotipo, paleta, domínio novo e um sistema visual com estética de magia: uma aura em shader no fundo, um orbe de mana que mostra o estado das esperas e acabamento foil nas conquistas, iguais no site, no tablet e no app.",
            ],
            bullets: [
              "Os efeitos têm alternativa sem GPU e respeitam a preferência por menos movimento.",
              "A arte decorativa é gerada por shader, sem ilustração por IA.",
              "Toda tela nova atualiza junto a ajuda, os primeiros passos e as capturas da página inicial.",
            ],
          },
          {
            title: "Acessibilidade e qualidade",
            bullets: [
              "WCAG 2.2 AA como regra: axe-core roda nos testes de componentes e, nos testes de ponta a ponta, em cada página nos temas claro e escuro, no desktop e no celular, com dados reais semeados.",
              "Lint com eslint-plugin-jsx-a11y no modo strict, auditoria manual por teclado e leitor de tela, e um registro das decisões de acessibilidade de cada mudança.",
              "Interface em português e inglês, com teste de paridade das traduções e fuso horário por pessoa.",
              "CI que roda só o que mudou, Sentry no site e no app, e um changelog em linguagem de usuário que vira as novidades da semana.",
            ],
          },
          {
            title: "Próximos passos",
            bullets: [
              "Beta assistido com grupos e lojas em fevereiro de 2027, com torneios de loja de ponta a ponta.",
              "Publicação do app na App Store e no Google Play.",
              "Leitura de cartas pela câmera no app e descoberta de lojas por cidade.",
            ],
          },
        ],
      },
    },
    "zeroserver-control": {
      name: "ZeroServer Control",
      role: "Criador · ZeroServer Community Cloud",
      summary:
        "App nativo de barra de menus para macOS da ZeroServer, a nuvem comunitária brasileira: o agente do seu Mac e todos os nós da sua conta a um clique, sem terminal nem aba de dashboard.",
      results: [],
      highlights: [
        "Controle do agente local deste Mac e de todos os nós da conta: status ao vivo, pausar, retomar e parar, com CPU, RAM e disco de cada nó.",
        "Dashboard com telemetria de 24 horas em gráficos nativos (Swift Charts) e linha do tempo dos eventos de cada nó.",
        "Feito com os princípios da ZeroServer: código aberto (MIT), credenciais só no Keychain, auditoria de segurança com correções cobertas por testes e interface em português e inglês.",
      ],
      detail: {
        metaTitle: "ZeroServer Control: app para macOS",
        metaDescription:
          "Estudo de caso do ZeroServer Control, app nativo em Swift que controla os nós da ZeroServer Community Cloud: arquitetura, segurança, testes e roadmap.",
        ogAlt:
          "Capa do estudo de caso ZeroServer Control: malha de nós, menu da barra de menus e gráfico de telemetria",
        lead: "O ZeroServer Control vive na barra de menus do Mac e coloca a ZeroServer Community Cloud a um clique: o agente da sua máquina e todos os nós da sua conta, sem abrir terminal nem uma aba de dashboard.",
        facts: [
          { label: "Papel", value: "Criador" },
          { label: "Ano", value: "2026" },
          { label: "Plataforma", value: "macOS 13+ · Swift e SwiftUI" },
          { label: "Licença", value: "MIT (código aberto)" },
          { label: "Status", value: "v0.1.1 publicada no GitHub" },
        ],
        sections: [
          {
            title: "O contexto",
            paragraphs: [
              "A ZeroServer é uma nuvem comunitária brasileira: quem tem hardware ocioso, como um PC gamer ou um servidor caseiro, vira provedor de um nó, e quem desenvolve faz deploy na malha a custo justo. O manifesto fala em descentralizar o poder, aproveitar o ocioso e construir confiança pela transparência.",
              "Faltava algo simples para quem provê: saber, sem esforço, se o seu nó e os outros da conta estão saudáveis, ocupados ou fora do ar. Até então isso significava olhar uma janela de terminal ou manter aberta uma aba do painel web.",
              "O app responde a isso com um utilitário leve, sempre disponível, no mesmo lugar onde você olharia a hora.",
            ],
          },
          {
            title: "O que o app faz",
            bullets: [
              "Agente deste Mac: iniciar, parar e consultar o status do LaunchDaemon do nó provedor local. A consulta roda sem senha; iniciar e parar pedem a autorização de administrador do próprio macOS.",
              "Todos os nós da conta: status ao vivo (online, ocioso, ocupado, sobrecarregado, offline), pausar e retomar os que estão online, forçar a parada de qualquer um e ver CPU, RAM e disco de cada nó.",
              "Dashboard: telemetria das últimas 24 horas em gráficos nativos (Swift Charts), um resumo do momento atual e uma linha do tempo dos eventos de status de cada nó.",
              "Detalhes de utilitário de verdade: abrir no login do Mac, interface em português e inglês e login pedido só quando necessário (o controle do agente local não exige conta).",
            ],
          },
          {
            title: "Arquitetura",
            paragraphs: [
              "É um cliente fino: não existe backend próprio. O app fala com a mesma API GraphQL que um painel web usaria e, no Mac, com o launchd por meio do launchctl.",
            ],
            figure: "architecture",
            caption:
              "Os módulos do app: Account (sessão e clientes de API), Remote (polling e ações nos nós), Controller (agente local) e a interface em SwiftUI.",
          },
          {
            title: "Decisões de projeto",
            bullets: [
              "Swift Package Manager, sem projeto do Xcode. Só as Command Line Tools bastam, e um script monta o .app com Info.plist, ícone e assinatura ad-hoc. Qualquer pessoa compila com swift build.",
              "Polling adaptativo: a lista de nós atualiza a cada 10 segundos e, se a API falha, recua exponencialmente até 60 segundos, voltando ao ritmo normal no primeiro sucesso. A telemetria de 24 horas usa uma cadência mais lenta.",
              "Sem corridas entre leitura e ação: a consulta é somente leitura e não disputa com pausar, retomar ou forçar a parada, e a lista tem ordenação estável para as linhas não se reembaralharem a cada atualização.",
              "O modelo respeita o backend: \"pausado\" não é um status de conectividade, então não foi modelado como um.",
            ],
          },
          {
            title: "Segurança",
            paragraphs: [
              "Antes de crescer, o app passou por uma auditoria completa de segurança, corretude e interface. Tudo o que apareceu foi corrigido, e cada correção virou um teste de regressão. Os principais pontos:",
            ],
            bullets: [
              "Injeção de comando. O rótulo do daemon podia vir de uma variável de ambiente e chegava a um shell executado com privilégios de administrador. Um processo local sem privilégios poderia definir essa variável e rodar código como root quando o usuário clicasse em Iniciar e digitasse a senha. Agora só entram rótulos no formato de um identificador do launchd (letras, dígitos, ponto, hífen e sublinhado); qualquer outra coisa volta ao rótulo de produção.",
              "Corrida na renovação da sessão. O polling e outra ação podiam renovar o token ao mesmo tempo, reenviando o mesmo refresh token, o que derrubaria a sessão se o backend o rotaciona. Agora existe uma única renovação em voo, e um contador de época descarta renovações que terminam depois de um logout.",
              "Credenciais. Só o refresh token é gravado, direto no Keychain, restrito ao app e a este dispositivo. Nada em texto puro e nada em log.",
              "Telemetria inválida. Um valor não finito (NaN ou infinito) derrubava o app, e agora é tratado.",
            ],
          },
          {
            title: "Qualidade e entrega",
            bullets: [
              "Testes sem framework: como as Command Line Tools não trazem o XCTest, o script de testes compila o código de produção (contas, nós e modelos) junto com drivers escritos à mão, só com swiftc, e falha com código de saída diferente de zero. É uma barreira de verdade, não um teste manual.",
              "CI no GitHub Actions (macOS): build, testes, verificação contra segredos no código e checagem de que as traduções em inglês e português têm exatamente as mesmas chaves. Uma chave esquecida cai em silêncio no texto cru, e essa checagem pega isso antes de publicar.",
              "Um LaunchDaemon descartável para testar o controle do agente sem instalar o agente real.",
              "Releases versionadas, com o app empacotado em .zip.",
            ],
          },
          {
            title: "Limites conhecidos",
            bullets: [
              "Assinatura ad-hoc, sem notarização: no primeiro uso é preciso clicar com o botão direito e escolher Abrir.",
              "O menu da barra não permanece aberto depois de um clique (limitação do estilo de menu do SwiftUI). Uma versão em janela está no roadmap.",
              "A telemetria vai até 24 horas, que é o que o backend mantém.",
            ],
          },
          {
            title: "Próximos passos",
            bullets: [
              "Notificações de saúde dos nós: comparar cada atualização com a anterior, avisar só os eventos que o usuário escolher e abrir o nó certo no dashboard.",
              "Assinatura com Developer ID, notarização e atualização automática.",
              "Várias contas e busca e filtro para contas grandes.",
            ],
          },
        ],
      },
    },
    ragnarok: {
      name: "Ragnarök",
      role: "Design System Lead · Lojas Renner",
      summary:
        "Design system criado para os sistemas de apoio à decisão da Renner e para o uso em microfrontends, com documentação viva no Storybook.",
      results: [
        { value: "30+", label: "componentes reutilizáveis, mais grid e design tokens" },
        { value: "2+", label: "times adotaram o sistema" },
      ],
      highlights: [
        "Trabalho conjunto com design e UX para cumprir padrões de usabilidade e acessibilidade.",
        "Hub central de diretrizes, documentação de componentes e boas práticas.",
        "Construído com React, TypeScript e Storybook.",
      ],
      detail: {
        metaTitle: "Ragnarök: design system white label",
        metaDescription:
          "Estudo de caso do Ragnarök, design system white label para produtos de dados da Renner: do Figma ao código, com 53% menos tempo de desenvolvimento.",
        ogAlt:
          "Capa do estudo de caso Ragnarök Design System: componentes, tokens e tipografia de um design system",
        lead: "O Ragnarök é um design system white label para os produtos de dados da Lojas Renner. O conceito nasceu no time de UX; eu levei tudo o que vem depois do Figma para o código: componentes, documentação, empacotamento, publicação, versionamento e handoff.",
        facts: [
          { label: "Papel", value: "Design System Lead (do Figma ao código)" },
          { label: "Empresa", value: "Lojas Renner · Tribo Datalab" },
          { label: "Ano", value: "2021" },
          { label: "Stack", value: "React · TypeScript · Sass · Storybook" },
          { label: "Lançamento", value: "18 de maio" },
        ],
        credit: {
          label: "Conceito documentado por Rodrigo Cibils",
          href: "https://cibils.notion.site/Concep-o-do-Ragnar-k-Design-System-Whitelabel-para-Produtos-de-Dados-fc73a8d94e404f3fb28455eded1a3227",
        },
        sections: [
          {
            title: "O contexto",
            paragraphs: [
              "A Tribo Datalab, da Lojas Renner, constrói produtos de dados para um público interno: pessoas da Renner, da Camicado, da Ashua e da Youcom que decidem com base em análises. Esses produtos nasciam direto no código, sem uma etapa de prototipação no Figma, sem styleguide e sem design system. O resultado eram telas sem consistência, entregas lentas e pouco engajamento de quem usava.",
              "O Ragnarök foi a resposta: um design system pensado para vários produtos e várias marcas (white label), com a ambição de cortar pela metade o tempo de desenvolvimento de um novo produto de dados.",
              "O conceito, a pesquisa e o design são de Rodrigo Cibils, Chapter Lead e DesignOps da Tribo, e estão documentados por ele. Este estudo de caso conta a outra metade: como esse conceito virou o código que as pessoas engenheiras usam todos os dias.",
            ],
          },
          {
            title: "O conceito, em resumo",
            paragraphs: [
              "Para entender as decisões do código, vale resumir o que veio do design:",
            ],
            bullets: [
              "Um sistema, várias marcas. Os tokens variam por unidade de negócio (Renner, Camicado, Ashua e Youcom) e os componentes são compartilhados. É isso que faz dele white label: o mesmo componente veste marcas diferentes.",
              "Bibliotecas em três categorias. As onipresentes (componentes básicos e gráficos) servem a todos; as fragmentadas (tokens e iconografia) pertencem a cada unidade; as opcionais atendem a um produto específico.",
              "Partir do que já existia. A lista de componentes saiu de um inventário dos produtos de dados em uso, com referências de sistemas maduros do mercado. Os gráficos aproveitam uma biblioteca de gráficos existente, e os ícones vêm de um conjunto genérico, para ganhar tempo.",
              "Desktop primeiro. As pessoas usam os produtos em notebooks, e muitas decisões acontecem em reunião, então o sistema não nasceu mobile first.",
              "Governança compartilhada. O design system tem uma guarda dividida entre os capítulos de UX e de Engenharia de Software, com papéis e processos para criar, corrigir e melhorar componentes.",
              "O nome. Na mitologia nórdica, o Ragnarök é a batalha que encerra o mundo e abre um recomeço, a imagem escolhida para um novo ciclo de produtos de dados.",
            ],
          },
          {
            title: "Minha parte: do Figma ao código",
            paragraphs: [
              "Com o conceito definido e modelado no Figma, eu assumi tudo o que vem depois:",
            ],
            bullets: [
              "Desenvolvimento. Os componentes em React e TypeScript, com os design tokens como variáveis Sass, partindo dos tipos de token do conceito: canvas e grid, espaçamento, elevação, borda, cores de marca, neutras, semânticas e de apoio, tipografia e movimento.",
              "Documentação viva. Um hub no Storybook com as diretrizes, a documentação de cada componente e as boas práticas, para o time consumir o sistema sem depender de uma conversa.",
              "Empacotamento, publicação e versionamento. Empacotei, publiquei e versionei a biblioteca para que os produtos pudessem adotá-la.",
              "Handoff, DesignOps e DevOps. O caminho entre o Figma e o código, com o processo para criar novos componentes e corrigir os existentes.",
              "Métricas de uso. Hotjar e Google Analytics, para entender como o sistema e os produtos eram usados.",
            ],
            figure: "pipeline",
            caption:
              "O caminho da engenharia: do Figma (tokens e variantes) ao handoff, aos tokens em Sass, aos componentes, ao Storybook e ao pacote versionado que os produtos de dados adotam.",
          },
          {
            title: "Resultados",
            paragraphs: [
              "A meta hipotética era reduzir em 50% o tempo de desenvolvimento. Na primeira oportunidade de uso, um novo produto de dados, o Ragnarök chegou perto: 53% menos tempo de desenvolvimento em comparação com o último produto feito pelo método tradicional, e 33% mais engajamento das pessoas usuárias. As medições estão registradas na documentação do conceito.",
            ],
            bullets: [
              "Mais de 30 componentes reutilizáveis, além do grid e dos tokens, adotados por mais de dois times.",
              "O Datalab, a plataforma de apoio à decisão da Renner, usa o sistema inteiro.",
              "Um diferencial na contratação: duas pessoas de UX entrevistadas pela tribo, que estavam em outros processos seletivos, escolheram o time por ele já ter um design system.",
            ],
          },
          {
            title: "Aprendizados",
            bullets: [
              "Mostrar valor primeiro. Entregar o design system antes de processos mais pesados deu retorno visível rápido e abriu espaço para a cultura de UX.",
              "Engajamento pesa mais que tamanho de equipe. Com o apoio das pessoas envolvidas, um design system pode nascer com um time pequeno, sem uma consultoria especializada.",
              "Documentar é parte do produto. Um sistema só reduz o tempo de entrega se as pessoas conseguem usá-lo sozinhas.",
            ],
          },
          {
            title: "Limites e próximos passos",
            bullets: [
              "Os componentes foram feitos com os recursos do Figma da época, como Auto Layout e variantes, antes das variáveis e dos componentes interativos. Migrar para eles é uma evolução natural.",
              "A iconografia usa um conjunto genérico. Cada unidade de negócio poderia ter ícones próprios.",
              "Os gráficos se apoiam numa biblioteca existente. Quebrá-los em microcomponentes daria mais liberdade às pessoas designers para compor gráficos.",
            ],
          },
          {
            title: "Crédito e fontes",
            paragraphs: [
              "Conceito, descoberta, definição e design do Ragnarök: Rodrigo Cibils. As informações sobre o contexto, as decisões de conceito e as medições vêm da documentação dele, reescritas aqui do ponto de vista de quem levou o sistema para o código. As telas e os materiais do processo estão na fonte original.",
            ],
          },
        ],
      },
    },
    datalab: {
      name: "Datalab",
      role: "Engenheiro de Software · Lojas Renner",
      summary:
        "Sistema de apoio à decisão que ajuda times de negócio a decidir com dados, consumindo o design system Ragnarök.",
      results: [],
      highlights: [
        "Frontend em React com TypeScript e backend em Node.js com GraphQL, MongoDB e cache em Redis.",
        "CI/CD em pipelines do Azure, com Docker e Kubernetes.",
        "Consultas ao data lake da empresa para análises e visualizações.",
      ],
    },
    "aidron-ds": {
      name: "Aidron Design System",
      role: "Chefe de UX/UI · Aidron",
      summary:
        "Design system para os produtos web atuais e futuros de uma startup de dados em crescimento, com processos de DesignOps para mantê-lo vivo.",
      results: [],
      highlights: [
        "Alguns componentes nasceram de necessidades específicas de clientes, mantendo o sistema flexível.",
        "Documentação gerada automaticamente com Storybook.",
        "Pipelines de deploy e processo de releases com controle de versões.",
      ],
    },
    "aidron-spa": {
      name: "Site da Aidron",
      role: "Frontend · Aidron",
      summary:
        "Site institucional em Next.js que apresenta os produtos e serviços da Aidron, integrado ao design system da empresa.",
      results: [],
      highlights: [
        "Infográficos e animações simples, sem sobrecarregar o conteúdo.",
        "Layout responsivo para diferentes dispositivos e telas.",
        "Consistência visual com o design system da marca.",
      ],
    },
  },
  contact: {
    title: "Vamos conversar",
    text: "Engenharia de software, design systems, UX ou pesquisa em design: o e-mail é o caminho mais rápido.",
    emailCta: "Enviar e-mail",
    links: { linkedin: "LinkedIn", github: "GitHub", lattes: "Currículo Lattes" },
  },
  footer: {
    rights: "Todos os direitos reservados.",
    location: "Porto Alegre, RS, Brasil",
  },
};
