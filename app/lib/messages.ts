import type { Lang } from './i18n';
import { es, uiEs } from './messages.es';
import { uiZhCn, zhCn } from './messages.zh-cn';

/**
 * Every string of the landing page and the site chrome, in English and
 * Brazilian Portuguese. `pt-br` must have the same shape as `en`: the type
 * makes a missing translation a build error.
 */
const en = {
  meta: {
    description:
      'Brokspace brings local-first code search, answers with sources, reviews and memory into VS Code, Cursor, Devin Desktop and Kiro. Your repositories, your model and your coding agents in one workspace, on your machine.',
  },
  tagline: 'The Meta Workspace for AI-powered Software Engineering.',
  pitch: 'One workspace. Multiple repositories. Connected engineering intelligence.',
  nav: {
    skip: 'Skip to content',
    main: 'Main',
    home: 'Brokspace home',
    docs: 'Docs',
    vscode: 'VS Code',
    hub: 'Hub',
    menu: 'Menu',
    soon: 'Soon',
    features: 'Features',
    useCases: 'Use cases',
    getStarted: 'Get started',
    learn: 'Cookbooks',
    quickstarts: 'Quickstarts',
    install: 'Install',
    language: 'Language',
  },
  stars: {
    star: 'Star',
    onGitHub: 'Brokspace on GitHub',
    label: (n: number) => `Star Brokspace on GitHub, ${n} stars`,
  },
  hero: {
    badge: 'New',
    announcement:
      'brok 0.38: the built-in brokspace skill, skill export for OpenCode and Gemini CLI, and an opt-in HTTP endpoint for the Obsidian plugin',
    titleTop: 'Your workspace,',
    titleAccent: 'understood.',
    lead: 'Brokspace lives in your editor. Search every repository by meaning, ask questions answered by your own model with the code they come from, review your changes and keep the decisions that matter. Local-first, open source, no account.',
    primary: 'Install for VS Code',
    secondary: 'Cursor / Devin Desktop / Kiro: Open VSX',
    quickstart: 'Read the 5-minute quickstart',
    alt: 'Asking how the refresh flow works in VS Code. The answer streams in step by step, naming requireSession, POST /auth/refresh and rotateRefreshToken, and ends with the files and lines it came from.',
    caption:
      'Brokspace in the Secondary Side Bar of VS Code: an answer with its activity and sources. Illustration with sample data: the real extension, answers from a stand-in model.',
    runsIn: 'Runs in',
    available: 'Available',
    optional: 'Optional',
    soon: 'Coming soon',
    cli: 'brok CLI',
    desktop: 'Desktop app',
  },
  features: {
    eyebrow: 'Our features',
    title: 'Everything your workspace knows, one shortcut away.',
    lead: 'One local index of your code and your decisions, shared by the editor, the terminal and every coding agent you use.',
    docs: 'Read the extension guide',
    labels: {
      editor: 'In the editor',
      agents: 'For your agents',
      build: 'Build on it',
      local: 'Local-first',
    },
    items: {
      search: {
        title: 'Search by meaning',
        body: 'Functions, classes and doc sections are indexed whole and found by what they do or by their name, from the same box you ask in.',
      },
      ask: {
        title: 'Answers with sources',
        body: 'Ask the Assistant and get an answer from the model you chose, with links to the lines it used. Attach files, a selection or your changes.',
      },
      review: {
        title: 'Reviews and commit messages',
        body: 'A first-pass review of your uncommitted or staged changes, and a commit message written from the diff, right in Source Control.',
      },
      memory: {
        title: 'Memory that lasts',
        body: 'Save a decision or the selected code. Answers next week start from what you settled today, in the editor and in your agents.',
      },
      workspace: {
        title: 'Several repositories, one workspace',
        body: 'Link the API your app calls and the shared library, then search them together. Each hit names its repository.',
      },
      agents: {
        title: 'Context for your coding agents',
        body: 'Claude Code, Cursor, Copilot, Codex, OpenCode and Gemini CLI get Brokspace search and memory over MCP, and the brokspace skill teaches them the whole brok CLI.',
      },
      local: {
        title: 'Your machine, your model',
        body: 'The index stays on your machine. Use Ollama or LM Studio, or a hosted API or agent CLI (Claude Code, Codex) only when you pick one.',
      },
      shards: {
        title: 'Quick Skills and shards',
        body: 'Write a workflow in a SKILL.md, or a shard in any language that reacts to workspace events. You see what it asks for before you approve it.',
      },
      knowledge: {
        title: 'Decisions with evidence',
        body: 'Link a decision to the code it rests on. Brokspace marks it for review when that code changes, and reads your ADR files too.',
      },
      brokAgents: {
        title: 'Brok Agents',
        body: 'Ask in the background, with one Quick Skill or several in order. Follow each step, and pause, resume or stop it.',
      },
      levels: {
        title: 'You set the level',
        body: 'Default, Guided, Copilot or Autonomous: how much agents explain and ask. A level never gives them more permissions.',
      },
      pack: {
        title: 'Pocket Context and Packs',
        body: 'A small, ranked context from the code graph, decisions and recent commits for a task. Narrow it with brok pack --focus. No model, no network.',
      },
    },
    soonTitle: 'Live now and on the way',
    soon: {
      hub: {
        title: 'Brokspace Hub',
        body: 'The catalog of shards, skills and integrations, at hub.brokspace.org. Install in one click from the extension or with global shards; see permissions, install reports and votes first. A remote MCP server (Beta) also lets Claude, ChatGPT, Cursor and other agents use Hub shards and integrations without the extension.',
      },
      desktop: {
        title: 'Brokspace Desktop',
        body: 'Brokspace without an editor open, for Windows, macOS and Linux.',
      },
      floating: {
        title: 'Floating app',
        body: 'A small launcher that keeps search and chat one shortcut away, over any window.',
      },
    },
    soonLabel: 'Coming soon',
    liveLabel: 'Live',
  },
  useCases: {
    eyebrow: 'Use cases',
    title: 'See it work on real tasks.',
    lead: 'Five things people do with Brokspace in their first hour. Pick one, then try the examples on your own code.',
    examples: 'Try it with',
    howTo: 'Step by step',
    illustration: 'Illustration with sample data',
    sample: 'Illustration with sample data: the real extension, answers from a stand-in model',
    recording: 'Real recording',
    tabs: 'Use cases',
    items: {
      search: {
        tab: 'Find code',
        title: 'Find the code that does it',
        body: 'Describe what the code does, not what it is called. Brokspace searches functions, classes and docs by meaning and by name.',
        examples: ['where do we refresh tokens', 'rate limit per tenant', 'how are emails queued'],
      },
      ask: {
        tab: 'Understand',
        title: 'Understand unfamiliar code',
        body: 'Ask how something works. The answer comes from your model, cites the files and lines it used, and lists every step it took.',
        examples: [
          'How does the refresh flow work?',
          'Where is authentication handled?',
          'What can make this return 401? (with the selection attached)',
        ],
      },
      across: {
        tab: 'Across repositories',
        title: 'Work across a frontend and its API',
        body: 'Link the API your app calls, then search and ask across both. Every hit starts with the repository it comes from.',
        examples: ['where does the web app call /auth/refresh', 'which handler validates the refresh token'],
      },
      review: {
        tab: 'Review',
        title: 'Review before you push',
        body: 'Get a first-pass review of your staged changes, then let your model write the commit message from the diff. Read findings as questions, not verdicts.',
        examples: ['/review staged', 'Write Commit Message, in the Source Control bar'],
      },
      memory: {
        tab: 'Remember',
        title: 'Keep decisions where answers find them',
        body: 'Select code, press Ctrl+Alt+M and say why. Memories are plain Markdown, searched with your code and shared with your coding agents.',
        examples: ['Ctrl+Alt+M on a selection', '/remember Profiles are cached for 5 minutes'],
      },
    },
  },
  getStarted: {
    eyebrow: 'Get started',
    title: 'From install to your first answer in five minutes.',
    lead: 'Start in your editor. Brokspace sets up the rest and asks before anything big.',
    steps: {
      install: {
        title: 'Install the extension',
        body: 'From the VS Code Marketplace, or from Open VSX in Cursor, Devin Desktop, Kiro and VSCodium.',
      },
      setup: {
        title: 'Open a folder and set it up',
        body: 'Follow the checklist in the Brokspace Assistant, or run Brokspace: Set Up Workspace. No brok yet? The extension offers to download it and checks it against its published SHA-256.',
      },
      model: {
        title: 'Pick a model, if you want',
        body: 'Ollama or LM Studio keep everything on your machine; a hosted API or an agent CLI works too. Search works without any model.',
      },
      use: {
        title: 'Search and ask',
        body: 'Search the workspace, or open the Assistant and ask your first question.',
        search: 'Search',
        chat: 'Assistant',
        mac: 'On macOS: Cmd+Shift+Option+F and Cmd+Shift+Option+B.',
      },
    },
    marketplace: 'VS Code Marketplace',
    openVsx: 'Open VSX',
    quickstart: 'Read the full quickstart',
    cli: {
      eyebrow: 'Optional',
      title: 'Prefer the terminal?',
      body: 'The brok CLI does everything the extension does, scriptable, with JSON output. Both use the same workspace.',
      link: 'The CLI in 15 minutes',
    },
    build: {
      eyebrow: 'For developers',
      title: 'Building an integration?',
      body: 'Give coding agents Brokspace over MCP, script brok with --json, or write a shard that reacts to workspace events.',
      agents: 'Connect coding agents',
      shard: 'Write your first shard',
      integrations: 'All integrations',
    },
  },
  install: {
    tabs: 'Install options',
    unix: 'Installs brok and brok-agent and verifies their checksums.',
    windows: 'In PowerShell. Script blocked by IT? The getting started guide has a manual install.',
    homebrew: 'macOS and Linux. Updated after each release, so it can be a version behind.',
    cargo: 'Needs a C compiler and protoc. Add --no-default-features for a text-search-only build.',
    manual: 'Manual install',
    releaseNotes: 'Release notes',
  },
  learn: {
    eyebrow: 'Cookbooks and quickstarts',
    title: 'Learn by doing.',
    lead: 'Short guides that start in the editor and go as deep as you want, each with the commands to copy.',
    docs: 'Read documentation',
    quickstart: 'Quickstart',
    cookbook: 'Cookbook',
    minutes: (n: number) => `${n} min`,
    read: 'Read',
    items: {
      editor: {
        title: 'Brokspace in your editor',
        body: 'Install the extension in VS Code, Cursor, Devin Desktop or Kiro, set up a folder and ask your first question.',
      },
      agents: {
        title: 'Give your coding agent context',
        body: 'Connect Claude Code, Cursor, Copilot or Codex to Brokspace search and memory over MCP.',
      },
      localLlm: {
        title: 'Run a local model',
        body: 'Pick a model that fits your machine and serve it with Ollama or LM Studio.',
      },
      cli: {
        title: 'The CLI in 15 minutes',
        body: 'Install brok, set up a workspace and use search, ask, review and commit in the terminal.',
      },
      crossRepo: {
        title: 'Search a frontend and its API together',
        body: 'Link or add the repositories you work across and search all of them at once.',
      },
      review: {
        title: 'Review and commit with your own model',
        body: 'A first-pass review of your staged changes and a commit message from the diff.',
      },
      memory: {
        title: 'Keep decisions and hand a workspace over',
        body: 'Save decisions as memories, share them with the team and export a handover document.',
      },
      shard: {
        title: 'Write your first shard',
        body: 'Build a small program that reacts to workspace events and uses the index.',
      },
    },
  },
  footer: {
    product: 'Product',
    learn: 'Learn',
    build: 'Build',
    community: 'Community',
    docs: 'Docs',
    vscode: 'VS Code extension',
    hub: 'Brokspace Hub',
    cli: 'CLI',
    quickstarts: 'Quickstarts',
    cookbooks: 'Cookbooks',
    localLlm: 'Local LLM',
    skills: 'Quick Skills',
    shards: 'Shards',
    integrations: 'Integrations',
    discussions: 'Discussions',
    releases: 'Releases',
    license: 'Code under the MIT license.',
  },
  copy: { copy: 'Copy to clipboard', copied: 'Copied' },
  docs: {
    untranslated: 'This page is not translated yet; it is shown in English.',
  },
};

export type Messages = typeof en;

const ptBr: Messages = {
  meta: {
    description:
      'O Brokspace traz busca de código local-first, respostas com fontes, revisões e memória para o VS Code, o Cursor, o Devin Desktop e o Kiro. Seus repositórios, seu modelo e seus agentes de código em um só workspace, na sua máquina.',
  },
  tagline: 'O Meta Workspace para Engenharia de Software com IA.',
  pitch: 'Um workspace. Vários repositórios. Inteligência de engenharia conectada.',
  nav: {
    skip: 'Pular para o conteúdo',
    main: 'Principal',
    home: 'Início do Brokspace',
    docs: 'Docs',
    vscode: 'VS Code',
    hub: 'Hub',
    menu: 'Menu',
    soon: 'Em breve',
    features: 'Recursos',
    useCases: 'Casos de uso',
    getStarted: 'Começar',
    learn: 'Cookbooks',
    quickstarts: 'Guias rápidos',
    install: 'Instalar',
    language: 'Idioma',
  },
  stars: {
    star: 'Star',
    onGitHub: 'Brokspace no GitHub',
    label: (n: number) => `Dê uma estrela ao Brokspace no GitHub, ${n} estrelas`,
  },
  hero: {
    badge: 'Novo',
    announcement:
      'brok 0.38: a skill brokspace embutida, skill export para OpenCode e Gemini CLI e um endpoint HTTP opcional para o plugin do Obsidian',
    titleTop: 'Seu workspace,',
    titleAccent: 'compreendido.',
    lead: 'O Brokspace fica no seu editor. Busque em todos os repositórios pelo significado, faça perguntas respondidas pelo seu próprio modelo com o código de onde vieram, revise suas alterações e guarde as decisões que importam. Local-first, código aberto, sem conta.',
    primary: 'Instalar no VS Code',
    secondary: 'Cursor / Devin Desktop / Kiro: Open VSX',
    quickstart: 'Leia o guia rápido de 5 minutos',
    alt: 'Perguntando como funciona o fluxo de refresh no VS Code. A resposta chega passo a passo, citando requireSession, POST /auth/refresh e rotateRefreshToken, e termina com os arquivos e as linhas de onde veio.',
    caption:
      'O Brokspace na Barra Lateral Secundária do VS Code: uma resposta com a atividade e as fontes. Ilustração com dados de exemplo: a extensão real, respostas de um modelo substituto.',
    runsIn: 'Funciona no',
    available: 'Disponível',
    optional: 'Opcional',
    soon: 'Em breve',
    cli: 'CLI brok',
    desktop: 'App desktop',
  },
  features: {
    eyebrow: 'Nossos recursos',
    title: 'Tudo o que seu workspace sabe, a um atalho de distância.',
    lead: 'Um índice local do seu código e das suas decisões, compartilhado pelo editor, pelo terminal e por todos os agentes de código que você usa.',
    docs: 'Leia o guia da extensão',
    labels: {
      editor: 'No editor',
      agents: 'Para seus agentes',
      build: 'Construa em cima',
      local: 'Local-first',
    },
    items: {
      search: {
        title: 'Busca pelo significado',
        body: 'Funções, classes e seções de documentação são indexadas inteiras e encontradas pelo que fazem ou pelo nome, na mesma caixa em que você pergunta.',
      },
      ask: {
        title: 'Respostas com fontes',
        body: 'Pergunte ao Assistente e receba uma resposta do modelo que você escolheu, com links para as linhas usadas. Anexe arquivos, uma seleção ou suas alterações.',
      },
      review: {
        title: 'Revisões e mensagens de commit',
        body: 'Uma primeira revisão das suas alterações não commitadas ou preparadas, e a mensagem de commit escrita a partir do diff, direto no Source Control.',
      },
      memory: {
        title: 'Memória que dura',
        body: 'Salve uma decisão ou o código selecionado. As respostas da próxima semana partem do que você decidiu hoje, no editor e nos seus agentes.',
      },
      workspace: {
        title: 'Vários repositórios, um workspace',
        body: 'Vincule a API que seu app chama e a biblioteca compartilhada e busque em todos juntos. Cada resultado indica o repositório.',
      },
      agents: {
        title: 'Contexto para seus agentes de código',
        body: 'Claude Code, Cursor, Copilot, Codex, OpenCode e Gemini CLI ganham a busca e a memória do Brokspace via MCP, e a skill brokspace ensina a eles toda a CLI do brok.',
      },
      local: {
        title: 'Sua máquina, seu modelo',
        body: 'O índice fica na sua máquina. Use Ollama ou LM Studio, ou uma API hospedada ou CLI de agente (Claude Code, Codex) só quando você escolher.',
      },
      shards: {
        title: 'Skills rápidas e shards',
        body: 'Escreva um fluxo em um SKILL.md, ou um shard em qualquer linguagem que reage a eventos do workspace. Você vê o que ele pede antes de aprovar.',
      },
      knowledge: {
        title: 'Decisões com evidências',
        body: 'Ligue uma decisão ao código em que ela se apoia. O Brokspace a marca para revisão quando esse código muda, e lê seus arquivos ADR também.',
      },
      brokAgents: {
        title: 'Brok Agents',
        body: 'Pergunte em segundo plano, com uma Skill rápida ou várias em ordem. Acompanhe cada passo e pause, retome ou pare.',
      },
      levels: {
        title: 'Você define o nível',
        body: 'Padrão, Guided, Copilot ou Autonomous: quanto os agentes explicam e perguntam. Um nível nunca dá mais permissões a eles.',
      },
      pack: {
        title: 'Pocket Context e Packs',
        body: 'Um contexto pequeno e ranqueado do grafo de código, das decisões e dos commits recentes de uma tarefa. Refine com brok pack --focus. Sem modelo, sem rede.',
      },
    },
    soonTitle: 'Já no ar e a caminho',
    soon: {
      hub: {
        title: 'Brokspace Hub',
        body: 'O catálogo de shards, skills e integrações, em hub.brokspace.org. Instale em um clique pela extensão ou como shard global; veja antes permissões, relatórios de instalação e votos. Um servidor MCP remoto (Beta) também deixa Claude, ChatGPT, Cursor e outros agentes usarem shards e integrações do Hub sem a extensão.',
      },
      desktop: {
        title: 'Brokspace Desktop',
        body: 'O Brokspace sem um editor aberto, para Windows, macOS e Linux.',
      },
      floating: {
        title: 'App flutuante',
        body: 'Um pequeno lançador que deixa a busca e o chat a um atalho de distância, sobre qualquer janela.',
      },
    },
    soonLabel: 'Em breve',
    liveLabel: 'No ar',
  },
  useCases: {
    eyebrow: 'Casos de uso',
    title: 'Veja funcionando em tarefas reais.',
    lead: 'Cinco coisas que as pessoas fazem com o Brokspace na primeira hora. Escolha uma e teste os exemplos no seu próprio código.',
    examples: 'Experimente com',
    howTo: 'Passo a passo',
    illustration: 'Ilustração com dados de exemplo',
    sample: 'Ilustração com dados de exemplo: a extensão real, respostas de um modelo substituto',
    recording: 'Gravação real',
    tabs: 'Casos de uso',
    items: {
      search: {
        tab: 'Encontrar código',
        title: 'Encontre o código que faz isso',
        body: 'Descreva o que o código faz, não como ele se chama. O Brokspace busca funções, classes e documentação pelo significado e pelo nome.',
        examples: [
          'onde renovamos os tokens',
          'limite de requisições por tenant',
          'como os e-mails entram na fila',
        ],
      },
      ask: {
        tab: 'Entender',
        title: 'Entenda código desconhecido',
        body: 'Pergunte como algo funciona. A resposta vem do seu modelo, cita os arquivos e linhas usados e lista cada passo que ele deu.',
        examples: [
          'Como funciona o fluxo de refresh?',
          'Onde a autenticação é tratada?',
          'O que pode fazer isto retornar 401? (com a seleção anexada)',
        ],
      },
      across: {
        tab: 'Entre repositórios',
        title: 'Trabalhe em um frontend e na API dele',
        body: 'Vincule a API que seu app chama e busque e pergunte nos dois. Cada resultado começa com o repositório de onde veio.',
        examples: ['onde o app web chama /auth/refresh', 'qual handler valida o refresh token'],
      },
      review: {
        tab: 'Revisar',
        title: 'Revise antes do push',
        body: 'Receba uma primeira revisão das alterações preparadas e deixe seu modelo escrever a mensagem de commit a partir do diff. Leia os achados como perguntas, não como veredictos.',
        examples: ['/review staged', 'Write Commit Message, na barra do Source Control'],
      },
      memory: {
        tab: 'Lembrar',
        title: 'Guarde decisões onde as respostas as encontram',
        body: 'Selecione o código, aperte Ctrl+Alt+M e diga por quê. Memórias são Markdown simples, buscadas junto com o código e compartilhadas com seus agentes.',
        examples: ['Ctrl+Alt+M em uma seleção', '/remember Perfis ficam em cache por 5 minutos'],
      },
    },
  },
  getStarted: {
    eyebrow: 'Começar',
    title: 'Da instalação à primeira resposta em cinco minutos.',
    lead: 'Comece no seu editor. O Brokspace configura o resto e pergunta antes de qualquer coisa grande.',
    steps: {
      install: {
        title: 'Instale a extensão',
        body: 'Pelo VS Code Marketplace, ou pelo Open VSX no Cursor, no Devin Desktop, no Kiro e no VSCodium.',
      },
      setup: {
        title: 'Abra uma pasta e configure',
        body: 'Siga o checklist no Assistente do Brokspace, ou rode Brokspace: Set Up Workspace. Ainda sem o brok? A extensão oferece baixá-lo e confere o SHA-256 publicado.',
      },
      model: {
        title: 'Escolha um modelo, se quiser',
        body: 'Ollama ou LM Studio mantêm tudo na sua máquina; uma API hospedada ou uma CLI de agente também funcionam. A busca funciona sem modelo nenhum.',
      },
      use: {
        title: 'Busque e pergunte',
        body: 'Busque no workspace, ou abra o Assistente e faça a primeira pergunta.',
        search: 'Busca',
        chat: 'Assistente',
        mac: 'No macOS: Cmd+Shift+Option+F e Cmd+Shift+Option+B.',
      },
    },
    marketplace: 'VS Code Marketplace',
    openVsx: 'Open VSX',
    quickstart: 'Leia o guia rápido completo',
    cli: {
      eyebrow: 'Opcional',
      title: 'Prefere o terminal?',
      body: 'A CLI brok faz tudo o que a extensão faz, scriptável, com saída JSON. As duas usam o mesmo workspace.',
      link: 'A CLI em 15 minutos',
    },
    build: {
      eyebrow: 'Para desenvolvedores',
      title: 'Construindo uma integração?',
      body: 'Dê o Brokspace aos agentes de código via MCP, automatize o brok com --json, ou escreva um shard que reage a eventos do workspace.',
      agents: 'Conecte agentes de código',
      shard: 'Escreva seu primeiro shard',
      integrations: 'Todas as integrações',
    },
  },
  install: {
    tabs: 'Opções de instalação',
    unix: 'Instala o brok e o brok-agent e verifica os checksums.',
    windows: 'No PowerShell. Script bloqueado pela TI? O guia de primeiros passos tem uma instalação manual.',
    homebrew: 'macOS e Linux. Atualizado depois de cada versão, então pode estar uma versão atrás.',
    cargo:
      'Precisa de um compilador C e do protoc. Use --no-default-features para uma versão só com busca textual.',
    manual: 'Instalação manual',
    releaseNotes: 'Notas da versão',
  },
  learn: {
    eyebrow: 'Cookbooks e guias rápidos',
    title: 'Aprenda fazendo.',
    lead: 'Guias curtos que começam no editor e vão tão fundo quanto você quiser, cada um com os comandos para copiar.',
    docs: 'Ler a documentação',
    quickstart: 'Guia rápido',
    cookbook: 'Cookbook',
    minutes: (n: number) => `${n} min`,
    read: 'Ler',
    items: {
      editor: {
        title: 'O Brokspace no seu editor',
        body: 'Instale a extensão no VS Code, no Cursor, no Devin Desktop ou no Kiro, configure uma pasta e faça a primeira pergunta.',
      },
      agents: {
        title: 'Dê contexto ao seu agente de código',
        body: 'Conecte Claude Code, Cursor, Copilot ou Codex à busca e à memória do Brokspace via MCP.',
      },
      localLlm: {
        title: 'Rode um modelo local',
        body: 'Escolha um modelo que caiba na sua máquina e sirva com Ollama ou LM Studio.',
      },
      cli: {
        title: 'A CLI em 15 minutos',
        body: 'Instale o brok, configure um workspace e use search, ask, review e commit no terminal.',
      },
      crossRepo: {
        title: 'Busque em um frontend e na API dele',
        body: 'Vincule ou adicione os repositórios em que você trabalha e busque em todos de uma vez.',
      },
      review: {
        title: 'Revise e faça commit com seu modelo',
        body: 'Uma primeira revisão das alterações preparadas e uma mensagem de commit a partir do diff.',
      },
      memory: {
        title: 'Guarde decisões e passe o workspace adiante',
        body: 'Salve decisões como memórias, compartilhe com o time e exporte um documento de passagem.',
      },
      shard: {
        title: 'Escreva seu primeiro shard',
        body: 'Construa um pequeno programa que reage a eventos do workspace e usa o índice.',
      },
    },
  },
  footer: {
    product: 'Produto',
    learn: 'Aprender',
    build: 'Construir',
    community: 'Comunidade',
    docs: 'Docs',
    vscode: 'Extensão para VS Code',
    hub: 'Brokspace Hub',
    cli: 'CLI',
    quickstarts: 'Guias rápidos',
    cookbooks: 'Cookbooks',
    localLlm: 'LLM local',
    skills: 'Skills rápidas',
    shards: 'Shards',
    integrations: 'Integrações',
    discussions: 'Discussions',
    releases: 'Versões',
    license: 'Código sob a licença MIT.',
  },
  copy: { copy: 'Copiar para a área de transferência', copied: 'Copiado' },
  docs: {
    untranslated: 'Esta página ainda não foi traduzida; ela aparece em inglês.',
  },
};

const messages: Record<Lang, Messages> = { en, 'pt-br': ptBr, es, 'zh-cn': zhCn };

export function t(lang: Lang): Messages {
  return messages[lang];
}

/** Fumadocs UI (search, sidebar, table of contents, page actions) in Portuguese. */
export const uiPtBr: Record<string, string> = {
  displayName: 'Português (Brasil)',
  'Ask AI(AI chat button)': 'Perguntar à IA',
  'Back to Home(404 not found page)': 'Voltar ao início',
  'Choose a language(language switcher)': 'Escolha um idioma',
  'Choose a language(language switcher)(aria-label)': 'Escolha um idioma',
  'Close Banner(banner)(aria-label)': 'Fechar aviso',
  'Close Search(search dialog)(aria-label)': 'Fechar busca',
  'Close Sidebar(aria-label)': 'Fechar barra lateral',
  'Close Sidebar(sidebar)(aria-label)': 'Fechar barra lateral',
  'Close(image zoom)(aria-label)': 'Fechar',
  'Collapse Sidebar(sidebar)(aria-label)': 'Recolher barra lateral',
  'Copied Anchor Link(heading anchor)(aria-label)': 'Link da seção copiado',
  'Copied Link(accordion)(aria-label)': 'Link copiado',
  'Copied Markdown(page actions)': 'Markdown copiado',
  'Copied Text(code block)(aria-label)': 'Texto copiado',
  'Copy Anchor Link(heading anchor)(aria-label)': 'Copiar link da seção',
  'Copy Link(accordion)(aria-label)': 'Copiar link',
  'Copy Markdown(page actions)': 'Copiar Markdown',
  'Copy Text(code block)(aria-label)': 'Copiar texto',
  'Dark(theme switcher)(aria-label)': 'Escuro',
  'Default(type table)': 'Padrão',
  'Edit on GitHub(edit page)': 'Editar no GitHub',
  'Hide Sidebar(sidebar)': 'Ocultar barra lateral',
  'Image Viewer(image zoom)(aria-label)': 'Visualizador de imagens',
  'Language(language switcher)': 'Idioma',
  'Last updated on(page footer)': 'Atualizado em',
  'Layout Tab(layout tab trigger)': 'Aba de layout',
  'Light(theme switcher)(aria-label)': 'Claro',
  'Next Image(image zoom)(aria-label)': 'Próxima imagem',
  'Next Page(pagination)': 'Próxima página',
  'No Headings(table of contents)': 'Sem seções',
  'No results found(search dialog)': 'Nenhum resultado encontrado',
  'On this page(table of contents)': 'Nesta página',
  'Open Search(search trigger)(aria-label)': 'Abrir busca',
  'Open Sidebar(aria-label)': 'Abrir barra lateral',
  'Open Sidebar(sidebar)(aria-label)': 'Abrir barra lateral',
  'Open in ChatGPT(page actions)': 'Abrir no ChatGPT',
  'Open in Claude(page actions)': 'Abrir no Claude',
  'Open in Cursor(page actions)': 'Abrir no Cursor',
  'Open in GitHub(page actions)': 'Abrir no GitHub',
  'Open in Scira AI(page actions)': 'Abrir no Scira AI',
  'Open(page actions)': 'Abrir',
  'Options(aria-label)': 'Opções',
  'Page Not Found(404 not found page)': 'Página não encontrada',
  'Parameters(type table)': 'Parâmetros',
  'Previous Image(image zoom)(aria-label)': 'Imagem anterior',
  'Previous Page(pagination)': 'Página anterior',
  'Prop(type table)': 'Propriedade',
  'Read {url}, I want to ask questions about it.(page actions)':
    'Leia {url}, quero fazer perguntas sobre ela.',
  'Returns(type table)': 'Retorna',
  'Search failed(search dialog)': 'A busca falhou',
  'Search failed, showing results for {query}(search dialog)':
    'A busca falhou; mostrando resultados para {query}',
  'Search(search dialog)': 'Buscar',
  'Search(search trigger)': 'Buscar',
  'Show Sidebar(sidebar)': 'Mostrar barra lateral',
  'System(theme switcher)(aria-label)': 'Sistema',
  'Table of Contents(inline table of contents)': 'Sumário',
  'The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.(404 not found page)':
    'A página que você procura pode ter sido removida, mudado de nome ou estar temporariamente indisponível.',
  'Theme(site menu)': 'Tema',
  'Toggle Menu(home layout header)(aria-label)': 'Abrir ou fechar menu',
  'Toggle Theme(theme switcher)(aria-label)': 'Alternar tema',
  'Type(type table)': 'Tipo',
  'View as Markdown(page actions)': 'Ver como Markdown',
};

/** Fumadocs UI strings per language; English needs none. */
export const uiTranslations: Partial<Record<Lang, Record<string, string>>> = {
  'pt-br': uiPtBr,
  es: uiEs,
  'zh-cn': uiZhCn,
};
