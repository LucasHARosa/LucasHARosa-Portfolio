export type ProjetoTipo =
  | "principais"
  | "backend"
  | "fullstack"
  | "frontend"
  | "mobile"
  | "ia"
  | "academicos";

export interface ProjetosProps {
  id: number;
  titulo: string;
  descricao: string;
  tags: string[];
  imagem: string;
  LinkGit: string;
  LinkGitBack?: string;
  LinkGitFront?: string;
  Link: string;
  LinkGoogle?: string;
  LinkApple?: string;
  tipo: ProjetoTipo[];
}

export const listaProjetos: ProjetosProps[] = [
  {
    id: 25,
    titulo: "RosaBet",
    descricao:
      "Plataforma de apostas esportivas e cassino online. API em FastAPI com arquitetura limpa em camadas (API, Aplicação, Domínio e Infraestrutura), SQLAlchemy 2.0 async, PostgreSQL e Redis para cache e pub/sub. Odds ao vivo via WebSocket atualizadas a cada 5s, liquidação automática de apostas em background, autenticação JWT e depósitos PIX simulados. Front-end em Next.js consumindo os dados em tempo real.",
    tags: ["FastAPI", "Python", "WebSocket", "PostgreSQL", "Redis", "Next.js"],
    imagem: "/imagens/RosaBet.png",
    Link: "",
    LinkGit: "https://github.com/LucasHARosa/BE-RosaBet",
    LinkGitBack: "https://github.com/LucasHARosa/BE-RosaBet",
    LinkGitFront: "https://github.com/LucasHARosa/FE-RosaBet",
    tipo: ["principais", "backend", "fullstack", "frontend"],
  },
  {
    id: 24,
    titulo: "Daily Diet",
    descricao:
      "Acompanhamento de dieta e refeições diárias, com app mobile em React Native (Expo) e API REST em Go. Back-end com arquitetura em camadas, autenticação JWT, PostgreSQL, cálculo das métricas de progresso e estimativa de calorias com IA via Google Gemini.",
    tags: ["Go", "PostgreSQL", "React Native", "Expo", "JWT"],
    imagem: "/imagens/dailydiet.webp",
    Link: "",
    LinkGit: "https://github.com/LucasHARosa/BE-Daily-Diet",
    LinkGitBack: "https://github.com/LucasHARosa/BE-Daily-Diet",
    LinkGitFront: "https://github.com/LucasHARosa/APP-Daily-Diet",
    tipo: ["backend", "mobile", "fullstack"],
  },
  // Slot reservado para um projeto Java/Spring Boot em destaque.
  // Basta descomentar e preencher os campos para ele entrar no carrossel da Home.
  // {
  //   id: 26,
  //   titulo: "",
  //   descricao: "",
  //   tags: ["Java", "Spring Boot", "PostgreSQL"],
  //   imagem: "/imagens/.png",
  //   Link: "",
  //   LinkGit: "",
  //   tipo: ["principais", "backend"],
  // },
  {
    id: 27,
    titulo: "Alto",
    descricao:
      "Plataforma digital de compra, venda e transporte de veículos em todo o Brasil. O cliente cota, contrata, paga e acompanha o transporte online, e a plataforma está evoluindo para um marketplace de carros, com anúncios e serviços para quem compra e vende. Atuo no back-end em Node.js e no front-end em Next.js. Stack: Node.js, Next.js, React.",
    tags: ["Projeto Real", "NodeJS", "NextJs", "React"],
    imagem: "/imagens/alto.webp",
    Link: "https://alto.com.br/",
    LinkGit: "",
    tipo: ["principais", "fullstack", "backend", "frontend"],
  },
  {
    id: 3,
    titulo: "SporTickets",
    descricao:
      "Venda de ingressos para eventos esportivos, com checkout para o torcedor e painel de gestão para o organizador. Responsável pelas APIs em NestJS, pelas regras de disponibilidade e emissão de ingressos e pelas telas em Next.js. Stack: NestJS, Next.js, TypeScript.",
    tags: ["Projeto Real", "NextJs", "NestJS"],
    imagem: "/imagens/sporticket.png",
    Link: "https://www.sportickets.com.br/",
    LinkGit: "",
    LinkGoogle: "",
    LinkApple: "",
    tipo: ["principais", "fullstack", "backend", "frontend"],
  },
  {
    id: 5,
    titulo: "Nacional Go",
    descricao:
      "Sistema de transporte e logística veicular, com área do cliente, e-commerce e acompanhamento das ordens de transporte em todo o território nacional. Atuei no back-end em PHP e no front-end em React, implementando funcionalidades, integrações entre sistemas e ajustes de regras de negócio. Stack: PHP, React, MySQL.",
    tags: ["Projeto Real", "React", "PHP"],
    imagem: "/imagens/nacional.png",
    Link: "https://app.nacionalgo.com.br/",
    LinkGit: "",
    LinkGoogle: "",
    LinkApple: "",
    tipo: ["fullstack", "backend", "frontend"],
  },
  {
    id: 7,
    titulo: "Cortex",
    descricao:
      "App mobile de monitoramento IoT publicado na Play Store e na App Store. Recebe leituras de sensores na nuvem, exibe séries temporais em gráficos, sinaliza anomalias como vazamentos e permite configurar alarmes. Fui responsável pelas telas, pela integração com a API de telemetria e pela publicação nas lojas. Stack: React Native, Expo, TypeScript.",
    tags: ["Projeto Real", "React Native", "Expo"],
    imagem: "/imagens/cortex.webp",
    Link: "",
    LinkGit: "",
    LinkGoogle: "https://play.google.com/store/apps/details?id=com.besx.core",
    LinkApple: "https://apps.apple.com/us/app/cortex-app/id6449041878",
    tipo: ["principais", "mobile"],
  },
  {
    id: 28,
    titulo: "Rosa Studio",
    descricao:
      "Meu estúdio de sites e páginas de vendas sob medida, para empresas e para quem vende cursos e produtos digitais. O site reúne exemplos navegáveis por nicho, edição ao vivo das páginas de vendas e blog, com foco em velocidade e SEO. Desenvolvi o back-end em NestJS e o front-end em Next.js. Stack: NestJS, Next.js, React.",
    tags: ["Projeto Real", "NestJS", "NextJs", "React", "SEO"],
    imagem: "/imagens/rosastudio.webp",
    Link: "https://rosastudio.com.br/",
    LinkGit: "",
    tipo: ["fullstack", "backend", "frontend"],
  },
  {
    id: 29,
    titulo: "Colli Studio",
    descricao:
      "Página de vendas de uma biblioteca com mais de 1.000 blocos 3D para SketchUp, voltada a arquitetos e designers de interiores. Tem visualizador 3D para girar os blocos antes da compra, comparação dos pacotes, checkout pela Hotmart e página de afiliados. Stack: Next.js, React.",
    tags: ["Projeto Real", "NextJs", "React", "3D"],
    imagem: "/imagens/collistudio.webp",
    Link: "https://www.collistudio.com.br/",
    LinkGit: "",
    tipo: ["frontend"],
  },
  {
    id: 17,
    titulo: "IA: Inspeção de Soldagem (TCC)",
    descricao:
      "Trabalho de conclusão do curso de Engenharia Mecatrônica na UnB: detecção e classificação de padrões em cordões de solda por visão computacional. Treinei modelos YOLOv8 sobre um conjunto de imagens de soldagem para automatizar a inspeção de qualidade na manufatura. Stack: Python, YOLOv8, CNN.",
    tags: ["CNN", "TCC", "YOLOV8"],
    imagem: "/imagens/tcc1.png",
    Link: "",
    LinkGit: "https://github.com/LucasHARosa/UnB-TCC-IA",
    tipo: ["ia", "academicos"],
  },
  {
    id: 2,
    titulo: "Mouv Brasil",
    descricao:
      "Venda e gestão de ingressos para eventos, com criação de eventos, lotes, checkout e painel do organizador. Atuei no back-end em NestJS (APIs REST, regras de negócio de lotes e pedidos e modelagem de dados) e no front-end em Next.js. Stack: NestJS, Next.js, TypeScript, PostgreSQL.",
    tags: ["Projeto Real", "NextJs", "NestJS"],
    imagem: "/imagens/mouv.png",
    Link: "",
    LinkGit: "",
    LinkGoogle: "",
    LinkApple: "",
    tipo: ["fullstack", "backend", "frontend"],
  },
  {
    id: 4,
    titulo: "Base 3",
    descricao:
      "Sistema de gestão acadêmica para escolas e cursos: cadastro de turmas e alunos, acompanhamento de desempenho e geração de relatórios com LLM a partir das avaliações e informações dos alunos. Atuei nas APIs em NestJS e na modelagem das entidades acadêmicas, além das interfaces em React. Stack: NestJS, React, TypeScript.",
    tags: ["Projeto Real", "React", "NestJS"],
    imagem: "/imagens/base3.webp",
    Link: "https://base3edu.com.br/",
    LinkGit: "",
    LinkGoogle: "",
    LinkApple: "",
    tipo: ["principais", "fullstack", "backend", "frontend"],
  },
  {
    id: 8,
    titulo: "Vale Energia",
    descricao:
      "Sistema web para pagamento de contas de energia e aquisição de vales-energia, com painel para empresas parceiras cadastrarem e acompanharem campanhas. Atuei no back-end em Node.js e no front-end em React com Vite. Stack: Node.js, React, Vite.",
    tags: ["Projeto Real", "React", "Vite", "NodeJS"],
    imagem: "/imagens/valeenergia.webp",
    Link: "",
    LinkGit: "",
    LinkGoogle: "",
    LinkApple: "",
    tipo: ["fullstack", "backend", "frontend"],
  },
  {
    id: 1,
    titulo: "DubPay",
    descricao:
      "Fintech de pagamentos com checkout, gestão de transações e área do cliente. No back-end em Node.js e PHP/Laravel, atuei nos fluxos de checkout, no processamento e na conciliação de transações e nas integrações com gateways, com RabbitMQ no processamento assíncrono. No front-end, em Next.js e Vite, modernizei as aplicações web com melhoria de aproximadamente 60% no desempenho em relação à versão anterior. Stack: Node.js, PHP, Laravel, RabbitMQ, Next.js, React, Vite, TypeScript.",
    tags: ["Projeto Real", "NodeJS", "PHP", "Laravel", "RabbitMQ", "NextJs", "Vite", "React App"],
    imagem: "/imagens/dubpay.png",
    Link: "https://dubpay.com.br/",
    LinkGit: "",
    LinkGoogle: "",
    LinkApple: "",
    tipo: ["fullstack", "backend", "frontend"],
  },
  {
    id: 23,
    titulo: "Studio Colê",
    descricao:
      "Site institucional de um escritório de arquitetura, com portfólio de projetos e páginas de serviços. Desenvolvi o site em Next.js com foco em renderização estática, otimização de imagens e SEO. Stack: Next.js, TypeScript.",
    tags: ["Projeto Real", "NextJs", "TypeScript"],
    imagem: "/imagens/studiocole.webp",
    Link: "https://studiocole.com.br/",
    LinkGit: "",
    LinkGoogle: "",
    LinkApple: "",
    tipo: ["frontend"],
  },
  {
    id: 6,
    titulo: "Anac Arquitetura",
    descricao:
      "Site institucional de escritório de arquitetura, com portfólio de projetos e páginas de serviços. Desenvolvido em Next.js, com foco em performance de carregamento e SEO. Stack: Next.js, React, TypeScript.",
    tags: ["Projeto Real", "React", "Next", "TypeScript"],
    imagem: "/imagens/anac.png",
    Link: "https://anacotrim.com.br/",
    LinkGit: "",
    LinkGoogle: "",
    LinkApple: "",
    tipo: ["frontend"],
  },
  {
    id: 11,
    titulo: "Arthos",
    descricao:
      "App mobile de controle de acesso publicado na Play Store e na App Store, usado para gerenciar permissões de entrada em salas, prédios e áreas restritas. Responsável pelas telas, pela integração com a API de credenciais e pela publicação nas lojas. Stack: React Native, Expo.",
    tags: ["Projeto Real", "React Native", "Expo"],
    imagem: "/imagens/Arthos.png",
    Link: "",
    LinkGit: "",
    LinkGoogle: "",
    LinkApple: "",
    tipo: ["mobile"],
  },
  {
    id: 12,
    titulo: "Gym Train",
    descricao:
      "App mobile para montar treinos e registrar evolução física: cadastro de exercícios por grupo muscular, séries e histórico de execuções. Stack: React Native, TypeScript, Styled Components.",
    tags: ["React Native", "TypeScript", "Styled Components"],
    imagem: "/imagens/gymtrain.webp",
    Link: "",
    LinkGit: "https://github.com/LucasHARosa/Gym-Train",
    tipo: ["mobile", "academicos"],
  },
  {
    id: 10,
    titulo: "I Weather",
    descricao:
      "App mobile de previsão do tempo consumindo uma API pública de meteorologia. O foco do projeto foi qualidade de código: cobertura de testes unitários e de componentes com Jest. Stack: React Native, Jest.",
    tags: ["React Native", "Jest"],
    imagem: "/imagens/iweather.webp",
    Link: "",
    LinkGit: "https://github.com/LucasHARosa/IWeather",
    tipo: ["mobile", "academicos"],
  },
  {
    id: 9,
    titulo: "Quiz Programing",
    descricao:
      "App mobile de quiz sobre programação, com perguntas separadas por linguagem e progressão de dificuldade. Projeto de estudo focado em navegação, estado local e componentização com Native Base. Stack: React Native, Native Base.",
    tags: ["React Native", "Native Base"],
    imagem: "/imagens/quizprogram.webp",
    Link: "",
    LinkGit: "https://github.com/LucasHARosa/Quiz-Programing",
    tipo: ["mobile", "academicos"],
  },
  {
    id: 13,
    titulo: "DT Money",
    descricao:
      "Aplicação web de controle financeiro pessoal: cadastro de entradas e saídas, categorização das transações e resumo do saldo. Projeto de estudo com foco em formulários, filtros e consumo de API. Stack: React, TypeScript, json-server.",
    tags: ["React", "TypeScript", "json-server"],
    imagem: "/imagens/dt_money.webp",
    Link: "",
    LinkGit: "https://github.com/LucasHARosa/DT-Money",
    tipo: ["frontend", "academicos"],
  },
  {
    id: 14,
    titulo: "Timer Pomodoro",
    descricao:
      "Aplicação web de ciclos Pomodoro com registro de tarefas e histórico de ciclos concluídos, interrompidos e em andamento. Projeto de estudo com foco em Context API e reducers para controlar o estado do timer. Stack: React, TypeScript.",
    tags: ["React", "TypeScript"],
    imagem: "/imagens/timer_pomoro_1.png",
    Link: "https://lucasharosa.github.io/Timer-Pomodoro/",
    LinkGit: "https://github.com/LucasHARosa/Timer-Pomodoro",
    tipo: ["frontend", "academicos"],
  },
  {
    id: 15,
    titulo: "Coffee Delivery",
    descricao:
      "E-commerce de cafés com catálogo, carrinho, cálculo do pedido, escolha da forma de pagamento e endereço de entrega. Projeto de estudo com foco em estado global do carrinho e validação de formulários. Stack: React, TypeScript.",
    tags: ["React", "TypeScript"],
    imagem: "/imagens/coffeedelivery.webp",
    Link: "https://lucasharosa.github.io/Coffee-Delivery/",
    LinkGit: "https://github.com/LucasHARosa/Coffee-Delivery",
    tipo: ["frontend", "academicos"],
  },
  {
    id: 16,
    titulo: "Enigm",
    descricao:
      "Jogo de adivinhação de palavras no estilo Termo/Wordle, com validação das tentativas e feedback visual por letra a cada rodada. Stack: Next.js, React, TypeScript.",
    tags: ["NextJs", "TypeScript", "React"],
    imagem: "/imagens/enigm.webp",
    Link: "https://enigm.vercel.app/",
    LinkGit: "https://github.com/LucasHARosa/Enigm",
    tipo: ["frontend", "academicos"],
  },
  {
    id: 18,
    titulo: "IA: Classificação",
    descricao:
      "Projeto acadêmico de classificação com redes neurais: comparação de arquiteturas e hiperparâmetros e avaliação por métricas de acurácia sobre um conjunto de dados rotulado. Stack: Python, Redes Neurais.",
    tags: ["Python", "Redes Neurais"],
    imagem: "/imagens/ia-classificacao.webp",
    Link: "",
    LinkGit: "https://github.com/LucasHARosa/IA-Classification",
    tipo: ["ia", "academicos"],
  },
  {
    id: 19,
    titulo: "IA: Regressão",
    descricao:
      "Projeto acadêmico de regressão com redes neurais para previsão de valores contínuos, cobrindo treinamento, validação e análise do erro do modelo. Stack: Python, Redes Neurais.",
    tags: ["Python", "Redes Neurais"],
    imagem: "/imagens/ia-regressao.webp",
    Link: "",
    LinkGit: "https://github.com/LucasHARosa/IA-Regression",
    tipo: ["ia", "academicos"],
  },
  {
    id: 20,
    titulo: "IA: Redes Convolucionais",
    descricao:
      "Projeto acadêmico de redes neurais convolucionais aplicadas a imagens: extração de características, classificação e avaliação dos mapas de ativação. Stack: Python, CNN.",
    tags: ["Python", "Redes Neurais", "CNN"],
    imagem: "/imagens/ia-convolucao.webp",
    Link: "",
    LinkGit: "https://github.com/LucasHARosa/IA-Convolution",
    tipo: ["ia", "academicos"],
  },
  {
    id: 21,
    titulo: "IA: Robustez a Ruído",
    descricao:
      "Estudo acadêmico sobre a robustez de redes neurais a ruído: aplicação de diferentes tipos e intensidades de ruído nas entradas e medição da degradação da acurácia do modelo. Stack: Python, CNN.",
    tags: ["CNN", "Redes Neurais", "Ruído"],
    imagem: "/imagens/ia-ruido.webp",
    Link: "",
    LinkGit: "https://github.com/LucasHARosa/IA-Ruidos",
    tipo: ["ia", "academicos"],
  },
];

/**
 * Categorias usadas nos filtros da página /projetos.
 * "principais" não aparece aqui — alimenta apenas o carrossel de destaques da Home.
 */
export interface ProjetoCategoria {
  label: string;
  value: string;
}

export const projetoCategorias: ProjetoCategoria[] = [
  { label: "Todos", value: "todos" },
  { label: "Back-end", value: "backend" },
  { label: "Full-Stack", value: "fullstack" },
  { label: "Front-end", value: "frontend" },
  { label: "Mobile", value: "mobile" },
  { label: "IA", value: "ia" },
  { label: "Acadêmicos", value: "academicos" },
];

/** Ordem dos projetos no carrossel da Home (ids marcados com "principais"). */
const ORDEM_DESTAQUES = [27, 3, 7, 4, 25]; // Alto, SporTickets, Cortex, Base 3, RosaBet

export const listaDestaques: ProjetosProps[] = listaProjetos
  .filter((p) => p.tipo.includes("principais"))
  .sort((a, b) => {
    const ia = ORDEM_DESTAQUES.indexOf(a.id);
    const ib = ORDEM_DESTAQUES.indexOf(b.id);
    return (ia === -1 ? Infinity : ia) - (ib === -1 ? Infinity : ib);
  });

export function contarProjetos(value: string) {
  if (value === "todos") return listaProjetos.length;
  return listaProjetos.filter((p) => p.tipo.includes(value as ProjetoTipo))
    .length;
}

export function filtrarProjetos(value: string) {
  if (value === "todos") return listaProjetos;
  return listaProjetos.filter((p) => p.tipo.includes(value as ProjetoTipo));
}

export function labelCategoria(value: string) {
  return projetoCategorias.find((c) => c.value === value)?.label ?? "Projetos";
}

export interface SkillProps {
  id: string;
  titulo: string;
  /** Camada em que a skill atua — agrupa a página /habilidades. */
  camada: string;
  description: string;
  tecnologiasAxiliares: string[];
}

export const listaSkills: SkillProps[] = [
  {
    id: "nodejs",
    titulo: "Node.js",
    camada: "Back-end",
    description:
      "Construção de APIs e serviços com Node.js: autenticação JWT, filas de mensageria, WebSockets, microsserviços e integração com bancos relacionais e NoSQL.",
    tecnologiasAxiliares: [
      "NestJS",
      "Express",
      "TypeORM",
      "Prisma",
      "Socket.io",
      "JWT",
      "RabbitMQ",
      "PostgreSQL",
      "MongoDB",
    ],
  },
  {
    id: "nextjs",
    titulo: "Next.js",
    camada: "Web",
    description:
      "Aplicações com SSR, SSG e ISR em Next.js, com atenção a performance, SEO e Core Web Vitals em plataformas de alto tráfego.",
    tecnologiasAxiliares: [
      "React",
      "TypeScript",
      "Vercel",
      "App Router",
      "API Routes",
    ],
  },
  {
    id: "react-native",
    titulo: "React Native",
    camada: "Mobile",
    description:
      "Aplicativos cross-platform para Android e iOS com React Native e Expo: integração com APIs e sensores, dados em tempo real e publicação nas lojas.",
    tecnologiasAxiliares: [
      "Expo",
      "Native Base",
      "React Navigation",
      "Gesture Handler",
      "Reanimated",
    ],
  },
  {
    id: "flutter",
    titulo: "Flutter",
    camada: "Mobile",
    description:
      "Manutenção e evolução de aplicativos em Flutter, com integração às APIs dos sistemas que eles atendem.",
    tecnologiasAxiliares: [
      "Dart",
      "Material Design",
      "Android",
      "iOS",
    ],
  },
  {
    id: "nestjs",
    titulo: "NestJS",
    camada: "Back-end",
    description:
      "Back-end modular com NestJS: arquitetura em camadas, princípios SOLID, injeção de dependência, guards, interceptors e pipes, com persistência via TypeORM ou Prisma e documentação por Swagger.",
    tecnologiasAxiliares: [
      "TypeScript",
      "Node.js",
      "JWT",
      "TypeORM",
      "Prisma",
      "Swagger",
      "PostgreSQL",
      "Redis",
    ],
  },
  {
    id: "java",
    titulo: "Java",
    camada: "Back-end",
    description:
      "Desenvolvimento back-end com Java, Spring Boot e Quarkus: APIs REST, regras de negócio, integração orientada a eventos e persistência com JPA. Experiência em sistemas internos, industriais e governamentais.",
    tecnologiasAxiliares: [
      "Spring Boot",
      "Quarkus",
      "Spring Web",
      "Spring Data JPA",
      "Spring Security",
      "Hibernate",
      "Kafka",
      "PostgreSQL",
      "DB2",
    ],
  },
  {
    id: "php",
    titulo: "PHP",
    camada: "Back-end",
    description:
      "Back-end com PHP e Laravel: APIs, fluxos de contratação e checkout, integração com gateways de pagamento, filas e evolução de sistemas legados em produção.",
    tecnologiasAxiliares: [
      "Laravel",
      "Eloquent",
      "Composer",
      "MySQL",
      "PostgreSQL",
      "RabbitMQ",
    ],
  },
  {
    id: "python",
    titulo: "Python",
    camada: "Back-end",
    description:
      "APIs, automações e soluções de IA com Python. Experiência com FastAPI e Django, análise de dados, visão computacional e integração com modelos de machine learning.",
    tecnologiasAxiliares: [
      "FastAPI",
      "Django",
      "Pandas",
      "Numpy",
      "Scikit-Learn",
      "TensorFlow",
      "PyTorch",
      "N8N",
    ],
  },
  {
    id: "fastapi",
    titulo: "FastAPI",
    camada: "Back-end",
    description:
      "APIs REST assíncronas e documentadas com FastAPI: autenticação, SQLAlchemy async, OCR, integração com gateways de pagamento e arquitetura de microsserviços em Python.",
    tecnologiasAxiliares: [
      "Python",
      "Pydantic",
      "SQLAlchemy",
      "PostgreSQL",
      "Redis",
      "JWT",
      "Docker",
      "Swagger",
    ],
  },
  {
    id: "go",
    titulo: "Go",
    camada: "Back-end",
    description:
      "Serviços back-end em Go com foco em concorrência e baixa latência: APIs REST em arquitetura de camadas, autenticação JWT e integração com PostgreSQL.",
    tecnologiasAxiliares: [
      "Gin",
      "Fiber",
      "GORM",
      "PostgreSQL",
      "Docker",
      "gRPC",
    ],
  },
  {
    id: "react",
    titulo: "React",
    camada: "Web",
    description:
      "Aplicações web com React: hooks, Context API, gerenciamento de estado, componentização e padrões de organização para bases de código grandes.",
    tecnologiasAxiliares: [
      "Next.js",
      "Styled Components",
      "Redux",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Vite",
      "Jest",
    ],
  },
  {
    id: "angular",
    titulo: "Angular",
    camada: "Web",
    description:
      "Evolução de sistemas em Angular, das versões mais recentes (21 e 22) a legados no Angular 10: novas funcionalidades, correções e melhorias de segurança.",
    tecnologiasAxiliares: [
      "TypeScript",
      "RxJS",
      "Angular CLI",
      "Angular Router",
    ],
  },
  {
    id: "typescript",
    titulo: "TypeScript",
    camada: "Web e Back-end",
    description:
      "TypeScript no front-end e no back-end: tipos genéricos, utility types, decorators e tipagem compartilhada entre camadas.",
    tecnologiasAxiliares: ["React", "Node.js", "NestJS", "Next.js"],
  },
  {
    id: "github",
    titulo: "Git/GitHub",
    camada: "Workflow",
    description:
      "Versionamento e colaboração em equipe: GitFlow, pull requests, code review e pipelines de CI/CD com GitHub Actions.",
    tecnologiasAxiliares: [
      "Git",
      "GitHub",
      "GitFlow",
      "CI/CD",
      "GitHub Actions",
    ],
  },
  {
    id: "code",
    titulo: "C++",
    camada: "Embarcados",
    description:
      "Base em C/C++ para sistemas embarcados, microcontroladores e automação: a fundação por trás do entendimento de performance, memória e arquitetura de baixo nível.",
    tecnologiasAxiliares: ["C++", "C", "Microcontroladores", "Arduino", "IoT"],
  },
];

export const dadosEInfra: { titulo: string; itens: string[] }[] = [
  {
    titulo: "Dados",
    itens: ["PostgreSQL", "DB2", "MongoDB", "Redis"],
  },
  {
    titulo: "Infra / Engenharia",
    itens: [
      "Docker",
      "Kubernetes",
      "AWS",
      "GCP",
      "RabbitMQ",
      "Kafka",
      "CI/CD",
      "Git",
      "Testes automatizados",
      "APIs REST",
      "Microsserviços",
      "SOLID",
    ],
  },
];

/**
 * Tags que identificam cada skill nas experiências e nos projetos.
 * Usadas por `ondeUsei` para montar o bloco "Onde usei" a partir dos dados
 * que já existem — nada é escrito à mão lá.
 */
const skillMatchers: Record<string, string[]> = {
  java: ["Java", "Spring Boot", "Quarkus"],
  php: ["PHP", "Laravel"],
  angular: ["Angular"],
  flutter: ["Flutter"],
  nodejs: ["Node.js", "NodeJS", "NestJS"],
  nestjs: ["NestJS"],
  python: ["Python", "Django", "FastAPI"],
  fastapi: ["FastAPI"],
  go: ["Go"],
  react: ["React", "React App"],
  nextjs: ["Next.js", "NextJs", "Next"],
  typescript: ["TypeScript"],
  "react-native": ["React Native"],
  github: ["CI/CD", "GitFlow"],
  code: ["C++", "IoT", "Microcontroladores", "Arduino"],
};

const normalizar = (valor: string) => valor.toLowerCase().trim();

export function ondeUsei(skillId: string) {
  const termos = (skillMatchers[skillId] ?? []).map(normalizar);

  if (termos.length === 0) {
    return { empresas: [], projetos: [] };
  }

  const combina = (tags: string[]) =>
    tags.some((tag) => termos.includes(normalizar(tag)));

  return {
    // Set: a mesma empresa pode aparecer em mais de um cargo
    empresas: [
      ...new Set(
        listaExperiencias
          .filter((exp) => combina(exp.tags))
          .map((exp) => exp.subtitle),
      ),
    ],
    projetos: listaProjetos
      .filter((projeto) => combina(projeto.tags))
      .map((projeto) => projeto.titulo),
  };
}

export interface ExperienciaProps {
  title: string;
  subtitle: string;
  /** Período no formato "mês ano – mês ano". */
  period: string;
  description: string;
  highlights: string[];
  tags: string[];
}

/** Espelha o LinkedIn: um item por cargo, do mais recente ao mais antigo. */
export const listaExperiencias: ExperienciaProps[] = [
  {
    title: "Desenvolvedor Full Stack",
    subtitle: "R5 Inteligência Digital",
    period: "out 2026 – atual",
    description:
      "Responsável pela manutenção evolutiva de 16 sistemas internos, com foco em disponibilidade, segurança e qualidade técnica.",
    highlights: [
      "Mantenho e evoluo os sistemas com Java (Spring Boot e Quarkus), PHP/Laravel e Go no back-end, Angular no front-end web e Flutter.",
      "Evoluo o front-end de 13 sistemas em Angular, das versões mais recentes (21 e 22) a legados no Angular 10, com novas funcionalidades, correções e melhorias de segurança.",
      "Elevei o SLA dos sistemas de 95% para 99,8% e reduzi em cerca de 40% os incidentes em produção.",
      "Implementei integração orientada a eventos com Kafka e padronizei o deploy em Kubernetes, reduzindo em cerca de 50% o tempo de deploy.",
      "Reforcei a segurança das aplicações, eliminando 100% das vulnerabilidades críticas apontadas nas análises de segurança.",
    ],
    tags: ["Java", "Spring Boot", "Quarkus", "PHP", "Laravel", "Go", "Angular", "Flutter", "Kafka", "Kubernetes"],
  },
  {
    title: "Desenvolvedor Full Stack",
    subtitle: "PowerPick",
    period: "jan 2026 – nov 2026",
    description:
      "Plataforma de comparação de tarifas e serviços de energia, em que fui responsável pela arquitetura e pelo desenvolvimento de ponta a ponta.",
    highlights: [
      "Defini a arquitetura API-first em Node.js e NestJS, consumida por parceiros e concessionárias, com acesso multiempresa: credenciais por parceiro, isolamento de dados (multi-tenant), RBAC e LGPD.",
      "Modelei o banco em PostgreSQL desde o início do produto e usei Redis para cache, reduzindo em cerca de 70% o tempo de resposta das comparações.",
      "Desenvolvi web scraping das tarifas de mais de 10 concessionárias e o front-end em Next.js com SSR e SEO.",
      "Integrei um chatbot com LLM em produção, com proteção contra prompt injection, restrição de escopo e tool calling.",
      "Escrevi testes com Jest no pipeline de CI, com cerca de 70% de cobertura nas regras de negócio.",
    ],
    tags: ["Node.js", "NestJS", "Next.js", "TypeScript", "PostgreSQL", "Redis", "LLM", "Jest", "CI/CD"],
  },
  {
    title: "Desenvolvedor Full Stack",
    subtitle: "Nacional GO",
    period: "jul 2025 – jan 2026",
    description:
      "E-commerce e sistemas web de uma empresa de logística veicular, com liderança técnica do canal digital.",
    highlights: [
      "Liderei as decisões técnicas e estratégicas do e-commerce, criando um canal digital que gera cerca de 80 leads por dia.",
      "Desenvolvi os fluxos de aquisição, contratação e pagamento com PHP e React, integrando 2 gateways de pagamento (Pix, cartão e boleto).",
      "Implementei SEO, GEO e rastreamento de conversões, com cerca de 40% mais tráfego orgânico em 6 meses, e Sentry no front-end, com cerca de 40% menos erros em produção.",
      "Automatizei processos internos com IA e n8n, economizando cerca de 15 horas por semana de trabalho manual.",
    ],
    tags: ["PHP", "React", "Pagamentos", "SEO", "Sentry", "n8n"],
  },
  {
    title: "Desenvolvedor Mobile",
    subtitle: "Nacional GO",
    period: "set 2024 – jul 2025",
    description:
      "Aplicativo de acompanhamento de cargas usado pelos motoristas da operação logística.",
    highlights: [
      "Desenvolvi em React Native o app usado por cerca de 2.000 motoristas, publicado nas lojas Android e iOS, com acompanhamento de cargas em tempo real, geolocalização e recálculo de rotas.",
      "Reduzi em cerca de 30% os chamados de suporte manual com o acompanhamento em tempo real.",
      "Criei uma solução de OCR para leitura de placas, reduzindo a conferência de cerca de 5 minutos para menos de 1 minuto por veículo.",
    ],
    tags: ["React Native", "Android", "iOS", "Geolocalização", "OCR"],
  },
  {
    title: "Desenvolvedor Full Stack",
    subtitle: "DubPay",
    period: "mar 2025 – out 2025",
    description:
      "Fintech de pagamentos com gateway próprio, em que atuei em checkout, pagamentos, conciliação e validação de usuários.",
    highlights: [
      "Desenvolvi serviços back-end, front-end e microsserviços com Node.js, React/Next.js, PHP/Laravel e RabbitMQ, em APIs que movimentam cerca de 100 mil transações por dia.",
      "Implementei webhooks idempotentes e processamento assíncrono, reduzindo em cerca de 30% as divergências na conciliação.",
      "Reestruturei a validação de usuários (KYC e antifraude) e participei da auditoria do software do gateway.",
      "Modernizei o front-end com nova identidade visual, cerca de 60% mais desempenho e testes em Vitest.",
      "Participei da migração da AWS para o GCP sem indisponibilidade para os clientes, com Docker, Kubernetes e CI/CD.",
    ],
    tags: ["Node.js", "PHP", "Laravel", "React", "Next.js", "RabbitMQ", "Docker", "Kubernetes", "AWS", "GCP", "CI/CD"],
  },
  {
    title: "Desenvolvedor Full Stack",
    subtitle: "MarjoSports",
    period: "jan 2024 – set 2024",
    description:
      "Plataforma esportiva com apps em produção e back-end em microsserviços.",
    highlights: [
      "Desenvolvi do zero um novo app em React Native, substituindo uma base legada, e mantive 3 apps em produção.",
      "Evoluí os microsserviços em Python/Django, com pagamentos, conciliação e tempo real via WebSockets e SSE, suportando picos de cerca de 10 mil usuários simultâneos.",
      "Reestruturei os contratos das APIs, simplificando o consumo pelos apps, e escrevi testes com Jest.",
    ],
    tags: ["Python", "Django", "Microsserviços", "React Native", "WebSocket", "SSE", "Jest"],
  },
  {
    title: "Desenvolvedor Mobile",
    subtitle: "Grupo Orion",
    period: "fev 2023 – jan 2024",
    description:
      "Aplicações mobile para monitoramento de automação predial e dispositivos IoT.",
    highlights: [
      "Liderei tecnicamente o desenvolvimento dos apps em React Native e Expo, com dados de sensores em tempo real integrados às APIs de telemetria na Azure.",
      "Configurei repositório e pipeline de build no Azure DevOps, com testes em Jest.",
      "Publiquei os apps nas lojas Android e iOS, entre eles o Cortex.",
    ],
    tags: ["React Native", "Expo", "IoT", "Azure", "CI/CD", "Jest"],
  },
  {
    title: "Desenvolvedor Full Stack",
    subtitle: "Asset Tecnologia e Dados",
    period: "mai 2022 – dez 2023",
    description:
      "Sistema de gestão industrial voltado aos processos de fábrica.",
    highlights: [
      "Desenvolvi APIs e regras de negócio em Java/Spring Boot para um sistema de gestão industrial, com integração entre sistemas.",
      "Implementei funcionalidades mobile em React Native, ampliando o acesso aos processos da fábrica.",
    ],
    tags: ["Java", "Spring Boot", "React Native", "APIs REST"],
  },
  {
    title: "Estagiário em Desenvolvimento",
    subtitle: "Ministério das Comunicações",
    period: "mai 2021 – mai 2022",
    description:
      "Programa de conectividade em escolas públicas.",
    highlights: [
      "Desenvolvi soluções back-end em Java para os sistemas do programa.",
      "Automatizei a análise e a integração de bases de dados com Python e SQL, mapeando a conexão e a estrutura das escolas para apoiar as decisões de implementação.",
    ],
    tags: ["Java", "Python", "SQL"],
  },
  {
    title: "Desenvolvedor de Projetos",
    subtitle: "Mecajun",
    period: "jan 2020 – jul 2021",
    description:
      "Automação residencial e predial na empresa júnior de Engenharia Mecatrônica da UnB.",
    highlights: [
      "Desenvolvi projetos de automação residencial e predial com microcontroladores, sensores e firmware em C/C++, do levantamento de requisitos à entrega.",
    ],
    tags: ["C++", "IoT", "Microcontroladores", "Automação"],
  },
  {
    title: "Analista de Negócios",
    subtitle: "Mecajun",
    period: "jul 2019 – dez 2020",
    description:
      "Atendimento a clientes e gestão de contratos e projetos.",
    highlights: [
      "Levantei requisitos com clientes e acompanhei contratos e projetos, traduzindo necessidades de negócio em soluções técnicas.",
    ],
    tags: ["Requisitos", "Gestão de projetos"],
  },
];

export interface EducacaoProps {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

export const listaEducacao: EducacaoProps[] = [
  {
    title: "Engenharia Mecatrônica",
    subtitle: "Universidade de Brasília (UnB)",
    description: "Graduação em Engenharia Mecatrônica, Controle e Automação.",
    tags: ["Automação", "Controle", "Mecatrônica", "Engenharia"],
  },
  {
    title: "Desenvolvimento Web",
    subtitle: "Rocketseat",
    description:
      "Desenvolvimento de aplicações web com React, Node.js e TypeScript.",
    tags: ["React", "Node.js", "Next.js", "Nest.js"],
  },
  {
    title: "Desenvolvimento Mobile",
    subtitle: "Rocketseat",
    description: "Desenvolvimento de aplicações mobile com React Native.",
    tags: ["React Native", "Expo", "JavaScript", "TypeScript"],
  },
  {
    title: "Desenvolvimento Backend",
    subtitle: "ADA Tech",
    description: "Desenvolvimento backend com Java",
    tags: ["Java", "Spring Boot", "PostgreSQL", "Docker"],
  },
  {
    title: "Curso.Dev",
    subtitle: "Filipe Deschamps",
    description:
      "Formação fullstack para dominar qualquer tecnologia e resolver qualquer desafio.",
    tags: ["Next.js", "React", "Node.js", "TypeScript"],
  },
  {
    title: "System Design",
    subtitle: "LINUXtips",
    description:
      "Arquitetura de sistemas distribuídos: escalabilidade, disponibilidade, cache, filas, bancos de dados e padrões de resiliência.",
    tags: ["System Design", "Arquitetura", "Escalabilidade", "Sistemas Distribuídos"],
  },
];
