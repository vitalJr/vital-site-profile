// Português (Portugal). Must match the shape of en.ts — TypeScript fails the build if a key is missing.
import type { Dictionary } from "./en";

const pt: Dictionary = {
  meta: {
    title: "Vital Camilo — Software Developer",
    description:
      "Developer no Porto a criar produtos web e mobile rápidos com TypeScript, Node.js, React, React Native e Vue.",
    ogTagline: "TypeScript · Node.js · React · React Native · Vue",
    notFoundTitle: "Página não encontrada",
  },
  common: {
    skipToContent: "Saltar para o conteúdo",
    present: "Presente",
    now: "Agora",
    current: "Atual",
    units: { yr: "ano", yrs: "anos", mo: "m" },
  },
  profile: {
    role: "Software Developer",
    focus: "Front-end & Mobile",
    headline: ["Interfaces", "feitas para lançar."],
    intro:
      "Developer a criar produtos web e mobile rápidos e resilientes com TypeScript, Node.js, React, React Native e Vue — do primeiro requisito ao lançamento na App Store.",
    summary: [
      "Desenvolvo aplicações web e mobile dinâmicas e responsivas com TypeScript e frameworks modernas — React, React Native, Vue e Next.js — com serviços Node.js quando o produto precisa.",
      "O meu trabalho cobre todo o ciclo de vida do software: análise de requisitos e documentação, arquitetura, deploys em produção, testes e suporte a incidentes. Valorizo estado previsível, dados validados nas fronteiras e código coberto por testes automáticos muito antes de chegar ao utilizador.",
    ],
    languages: { pt: "Português", en: "Inglês" },
    levels: { native: "Nativo", advanced: "Avançado", intermediate: "Intermédio" },
    degree: "Licenciatura em Sistemas de Informação",
  },
  nav: {
    labels: {
      about: "Sobre",
      learning: "Estudos",
      journey: "Percurso",
      stack: "Stack",
      work: "Projetos",
      contact: "Contacto",
    },
    primary: "Principal",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    talk: "Vamos falar",
    switchLanguage: "Read in English",
    switchLanguageShort: "EN",
    localTime: "Hora local no Porto",
  },
  hero: {
    available: "Disponível para novas oportunidades",
    booked: "Sem disponibilidade de momento",
    explore: "Ver o meu percurso",
    viewCv: "Ver CV",
    meta: { based: "Baseado em", experience: "Experiência", focus: "Foco", currently: "Atualmente" },
    yearsValue: "{n}+ anos",
    compiled: "// ✓ compilado — pronto a lançar",
  },
  about: {
    label: "Sobre",
    title: ["Engenheiro de profissão.", "Focado no produto", "por instinto."],
    lead: ["Transformo requisitos complexos em ", "interfaces rápidas e acessíveis", " — na web e no seu bolso."],
    education: "Formação",
    languages: "Idiomas",
    stats: {
      years: "Anos a lançar software em produção",
      companies: "Empresas em consultoria, finanças e indústria",
      countries: "Países — Brasil → Portugal",
      stores: "Lojas de apps geridas de ponta a ponta",
    },
    principles: {
      ship: {
        title: "Entrega de ponta a ponta",
        body: "Dos requisitos aos lançamentos na Play Store e App Store — acompanho cada funcionalidade até produção e além.",
      },
      state: {
        title: "Estado previsível",
        body: "Redux Toolkit, TanStack Query e Zod mantêm os dados a fluir, em cache e validados em cada fronteira.",
      },
      tested: {
        title: "Testado por defeito",
        body: "Os testes com Jest e Vitest fazem parte da funcionalidade, não são um extra — qualidade que escala com a equipa.",
      },
    },
  },
  learning: {
    label: "A estudar agora",
    title: ["Sempre a estudar,", "sempre a entregar."],
    aside: "O que estou a estudar neste momento — aprendizagem autónoma, fora do trabalho com clientes.",
    inProgress: "Em curso",
    completed: "Concluído",
    since: "Desde {year}",
    course: "Curso",
    progress: "{n}% concluído",
    completedTitle: "Concluídos recentemente",
    skillsLabel: "Competências",
    skills: {
      "agent-assisted-dev": "Desenvolvimento assistido por agentes de IA com Claude Code",
      "subagent-orchestration": "Orquestração de subagentes e execução de tarefas em paralelo",
      "hooks-automation": "Automação do fluxo de desenvolvimento com hooks",
      "mcp-integration": "Integração de ferramentas e dados externos via MCP (Model Context Protocol)",
      "ai-code-review": "Revisão de código assistida por IA em front-end, back-end e infraestrutura",
      "cloud-agents": "Gestão de sessões remotas e execução de agentes na cloud",
      "git-docker": "Fluxos de trabalho com Git e Docker",
    },
    field: "AI Engineering",
    description:
      "A expandir do front-end para AI engineering — a aprender a construir com LLMs, Claude Code e agentes de programação autónomos.",
  },
  journey: {
    label: "Percurso profissional",
    title: ["Do Brasil ao Porto,", "um lançamento de cada vez."],
    aside:
      "Quatro equipas, dois continentes e uma stack que convergiu em TypeScript, Node.js e React — na web e no seu bolso.",
    graduated: "Licenciado",
    roles: {
      korber: {
        title: "Software Developer",
        location: "Porto, Portugal",
        highlights: [
          "Desenvolvo novas funcionalidades em aplicações web e mobile com Vue, React e Next.js sobre Vite.",
          "Implemento data-fetching e gestão de estado com TanStack Query, Redux e Redux Toolkit.",
          "Sou responsável pelo ciclo de vida da aplicação mobile, incluindo lançamentos na Google Play Store e Apple App Store.",
          "Desenvolvo serviços back-end com Node.js.",
          "Faço deploys em ambientes de produção e de testes, testes de sistema e suporte a incidentes.",
        ],
      },
      celfocus: {
        title: "Software Developer",
        location: "Portugal",
        highlights: [
          "Desenvolvi sistemas web e mobile com TypeScript, React, React Native e Node.js.",
          "Construí sistemas de componentes com styled-components.",
          "Fiz deploys em ambientes de produção e de testes, testes de sistema e suporte a incidentes.",
        ],
      },
      natixis: {
        title: "Software Developer",
        location: "Portugal",
        highlights: [
          "Desenvolvi aplicações com React, Angular 9, Redux e Node.js.",
          "Fiz análise de requisitos e suporte a incidentes.",
        ],
      },
      logique: {
        title: "Software Developer",
        location: "Brasil",
        highlights: [
          "Desenvolvi sistemas com Node.js, Angular 6 e Oracle.",
          "Fiz análise de requisitos e suporte a incidentes.",
        ],
      },
    },
  },
  stack: {
    label: "Ferramentas",
    title: ["Uma stack tipada, testada,", "pronta para produção."],
    aside: "As ferramentas que uso para levar um produto de um repositório vazio até à loja de apps.",
    core: "Stack principal",
    notes: {
      typed: "Tipado de ponta a ponta",
      services: "Serviços e tooling",
      web: "Interfaces web",
      mobile: "iOS e Android",
      fullstack: "React full-stack",
    },
    groups: {
      languages: "Linguagens e Runtime",
      frameworks: "Frameworks",
      state: "Estado e Dados",
      styling: "Estilos",
      testing: "Testes",
      tools: "Ferramentas e BD",
    },
  },
  work: {
    label: "Projetos",
    title: ["Portefólio", "em construção."],
    aside: "Os casos de estudo estão a ser escritos. Quer uma apresentação antes de serem publicados?",
    askMe: "Fale comigo",
    status: { live: "Online", "in-progress": "Em curso", planned: "Em breve" },
    viewCaseStudy: "Ler caso de estudo →",
    visit: "Ver projeto ↗",
    comingSoon: "Caso de estudo em breve",
    back: "← Voltar aos projetos",
    projects: {
      prosa: {
        title: "Prosa",
        summary:
          "App de chat em tempo real para iOS e Android — contactos, conversas e imagens, protegidos por regras de segurança Firebase testadas no emulador.",
        imageAlt:
          'Ecrã de início de sessão do Prosa: logótipo da app, campos de email e palavra-passe e botão "Entrar".',
      },
      "cross-platform": {
        title: "App multiplataforma",
        summary:
          "Análise detalhada de um produto multiplataforma: arquitetura, estratégia de estado e pipeline de lançamento.",
      },
      "type-safe-web": {
        title: "App web type-safe",
        summary: "App web baseada num design system, com contratos de dados tipados de ponta a ponta.",
      },
      "testing-playbook": {
        title: "Playbook de testes",
        summary: "Playbook de performance e testes — de testes instáveis a cobertura total com Vitest.",
      },
    },
    caseStudies: {},
  },
  contact: {
    label: "Contacto",
    title: ["Vamos construir", "algo afiado."],
    sub: "Disponível para funções de front-end e mobile, colaborações freelance e equipas de produto ambiciosas. Envie-me uma mensagem — adorava saber o que está a construir.",
    copy: "Clique para copiar",
    copied: "Copiado ✓",
    linkedin: "LinkedIn",
    resume: "Currículo",
    viewCv: "Ver e imprimir CV",
    form: {
      title: "Ou envie uma mensagem",
      name: "Nome",
      email: "Email",
      message: "Mensagem",
      send: "Enviar mensagem",
      sending: "A enviar…",
      success: "Obrigado! A sua mensagem foi enviada — respondo em breve.",
      errors: {
        name: "Indique o seu nome.",
        email: "Indique um email válido.",
        message: "Escreva pelo menos 10 caracteres.",
        generic: "Algo correu mal. Por favor, envie-me um email diretamente.",
      },
    },
  },
  footer: { backToTop: "Voltar ao topo ↑" },
  palette: {
    open: "Abrir menu de comandos",
    hint: "⌘K",
    placeholder: "Escreva um comando ou pesquise…",
    empty: "Sem resultados.",
    groups: { navigate: "Ir para", actions: "Ações" },
    copyEmail: "Copiar endereço de email",
    emailCopied: "Email copiado ✓",
    viewCv: "Ver CV",
    linkedin: "Abrir LinkedIn",
    switchLanguage: "Switch to English",
  },
  cv: {
    title: "Curriculum Vitae",
    print: "Imprimir / Guardar como PDF",
    back: "← Voltar ao site",
    summary: "Resumo",
    experience: "Experiência",
    skills: "Competências",
    education: "Formação",
    languages: "Idiomas",
    learning: "A estudar agora",
  },
  notFound: {
    title: "Esta página perdeu-se pelo caminho.",
    body: "A página que procura não existe ou foi movida.",
    home: "Voltar ao início",
  },
};

export default pt;
