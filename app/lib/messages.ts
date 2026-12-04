import type { Lang } from './i18n';

/**
 * Every string of the landing page and the site chrome, in English and
 * Brazilian Portuguese. `pt-br` must have the same shape as `en`: the type
 * makes a missing translation a build error.
 */
const en = {
  meta: {
    description:
      'The Meta Workspace for AI-powered software engineering. Connect your repositories, your LLM and your coding agents in one local-first workspace, without replacing the Git, editor and agents you already use.',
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
    soon: 'Soon',
    getStarted: 'Get started',
    language: 'Language',
  },
  stars: {
    star: 'Star',
    onGitHub: 'Brokspace on GitHub',
    label: (n: number) => `Star Brokspace on GitHub, ${n} stars`,
  },
  hero: {
    badge: 'New',
    announcement: 'Brokspace for VS Code: search, chat and review in your editor',
    titleTop: 'Search all your repositories',
    titleAccent: 'with one command.',
    lead: 'Add the APIs your app calls and search them together: every result names its repository and file. That is a local-first Meta Workspace, next to your Git and editor.',
    cta: 'Get started',
  },
  worksWith: {
    title: 'Works with',
    anyApi: 'any OpenAI-compatible API',
  },
  features: {
    eyebrow: 'What it does',
    title: 'Context, everywhere you work.',
    lead: 'One local index of your code, shared by the terminal, VS Code, your LLM and every coding agent you use.',
    search: {
      title: 'Search that reads code like you do',
      body: 'Functions, classes and doc sections are indexed whole, then found by meaning or by name: hybrid BM25 and semantic search over one repository, its submodules, or a folder full of them.',
    },
    answers: {
      title: 'Answers that cite their sources',
      body: 'Ask Ollama, LM Studio or any OpenAI-compatible model about your workspace. Every answer lists the code it was built from.',
    },
    agents: {
      title: 'Context for the agents you already use',
      body: 'One command gives Claude Code, Cursor, Copilot and Codex a search tool over MCP, plus your skills.',
    },
    review: {
      title: 'Reviews and commit messages',
      body: 'A first-pass review of your uncommitted, staged or branch changes, and the commit message written from the staged diff.',
    },
    skills: {
      title: '20 skills, built in',
      body: 'Proven workflows your LLM and your agents follow. Write your own in a SKILL.md and share it with your team.',
    },
    shards: {
      title: 'Shards: your workspace, programmable',
      body: 'Small programs in any language that react to workspace events on a local bus, each limited to the files, programs and network it declares up front. Start from the template, share them as git repositories.',
    },
  },
  metaWorkspace: {
    eyebrow: 'Meta Workspace',
    titleTop: 'Several repositories.',
    titleBottom: 'One workspace.',
    lead: 'Register the repositories you work across, a frontend, the APIs it calls, the shared library, and search, ask and work across them. Each keeps its own Git history: it is not a monorepo, and Brokspace never writes inside them.',
    legend: 'Status of each capability:',
    available: 'Available',
    planned: 'Planned',
    items: [
      {
        status: 'available',
        title: 'Members, not a monorepo',
        body: 'Add local folders or Git URLs as members, with typed relationships such as consumes_api. Adopt it step by step: a workspace without members works exactly as before.',
      },
      {
        status: 'available',
        title: 'Search across repositories',
        body: 'brok search --scope workspace, the MCP brok_search tool and your shards search every member, read only, through its own index or one the coordinating workspace keeps for it, and name the repository of each hit.',
      },
      {
        status: 'available',
        title: 'Git today, behind a contract',
        body: 'Git is the built-in source-control provider and behaves as before. Source control sits behind a capability contract, so other systems can be added without changing the rest.',
      },
      {
        status: 'planned',
        title: 'Engineering context and agent runtimes',
        body: 'Providers that bring in context from other tools and run agents under permission boundaries are designed, not shipped. No third-party integration is available yet.',
      },
    ],
    docs: 'Read the concepts',
  },
  localFirst: {
    eyebrow: 'Local-first',
    titleTop: 'Nothing leaves your machine.',
    titleBottom: 'Unless you say so.',
    lead: 'Brokspace runs next to your code. Your repositories are never sent anywhere to be indexed, and answers come from the model you point it at.',
    points: [
      {
        title: 'Indexed on your machine',
        body: 'The index lives in your home folder, under ~/.brokspace. No account, no upload, works offline.',
      },
      {
        title: 'The model you choose',
        body: 'A local model by default. A hosted one only when you pick it, even for a single question, and if you want, your local one answers when the hosted one runs out of quota.',
      },
      {
        title: 'Always up to date',
        body: 'Saves, commits, pulls and branch switches reach the index within seconds.',
      },
    ],
  },
  modes: {
    eyebrow: 'CLI and VS Code',
    title: 'One workspace. Two ways in.',
    lead: 'Use brok in any terminal, then use the same workspace through the Brokspace extension in VS Code and compatible editors. They all use the same workspace: its configuration, index and memories.',
    cliBody: 'Every feature, scriptable, with JSON output for your own tools.',
    commands: {
      search: 'find code by meaning or by name',
      ask: 'an answer, with sources',
      chat: 'follow-up questions',
      review: 'review your changes',
      commit: 'write the commit message',
      skill: 'run a workflow',
      shard: 'add an integration',
    },
    gettingStarted: 'Getting started',
    vscodeBody:
      'Search, chat with the Brokspace agent, manage memories, links, skills and shards, review and commit without leaving the editor. Works in VS Code and compatible editors, in English and Portuguese.',
    installExtension: 'Install the extension',
  },
  getStarted: {
    eyebrow: 'Get started',
    title: 'From one repository to all of them.',
    lead: 'About fifteen minutes from zero, including a local model. Search works right away, even without one.',
    install: 'Install brok',
    setup: 'Set up your workspace',
    setupNote:
      'Six guided steps: it picks a model that fits your machine, indexes your code and connects your coding agents. It asks before anything big.',
    addRepository: 'Add a second repository',
    addRepositoryNote:
      'A local directory needs its own brok init. A Git URL works too: brok clones it, read only, and indexes it.',
    searchAll: 'Search both',
    searchAllNote: 'Every result from a member starts with its name.',
    ask: 'Ask away',
    askCommand: 'brok ask "how does the refresh flow work?"',
    askNoteBefore: 'Or',
    askNoteAfter: 'The index follows your edits from now on.',
  },
  install: {
    tabs: 'Install options',
    unix: 'Installs brok and brok-agent and verifies their checksums.',
    windows: 'In PowerShell. Script blocked by IT? The getting started guide has a manual install.',
    cargo: 'Needs a C compiler and protoc. Add --no-default-features for a text-search-only build.',
    vscode:
      'Install the extension from VS Code or with this command. It uses the brok already installed on your machine.',
    vscodeLink: 'VS Code extension guide',
    manual: 'Manual install',
    releaseNotes: 'Release notes',
  },
  openSource: {
    title: 'Built in the open.',
    lead: 'MIT or Apache-2.0, developed on GitHub. Star the project, open an issue, ask in Discussions, or build a shard.',
    discuss: 'Join the discussion',
    repos: {
      brok: 'The CLI: index, search, ask, review, skills and shards.',
      agent: 'The helper that tracks changes and talks to the LLM.',
      sdk: 'Rust SDK and protocol for the event bus.',
      shardTemplate: 'Start a new shard in minutes.',
      vscode: 'Brokspace for VS Code, Cursor, Windsurf, Devin Desktop and VSCodium.',
      example: 'A sample project to try Brokspace on.',
    },
  },
  footer: {
    product: 'Product',
    build: 'Build',
    community: 'Community',
    docs: 'Docs',
    gettingStarted: 'Getting started',
    vscode: 'VS Code extension',
    hub: 'Shard Hub',
    skills: 'Skills',
    shards: 'Shards',
    integrations: 'Integrations',
    discussions: 'Discussions',
    releases: 'Releases',
    license: 'Code under MIT or Apache-2.0.',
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
      'O Meta Workspace para Engenharia de Software com IA. Conecte seus repositórios, seu LLM e seus agentes de código em um workspace local-first, sem substituir o Git, o editor e os agentes que você já usa.',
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
    soon: 'Em breve',
    getStarted: 'Começar',
    language: 'Idioma',
  },
  stars: {
    star: 'Star',
    onGitHub: 'Brokspace no GitHub',
    label: (n: number) => `Dê uma estrela ao Brokspace no GitHub, ${n} estrelas`,
  },
  hero: {
    badge: 'Novo',
    announcement: 'Brokspace para VS Code: busca, chat e revisão no editor',
    titleTop: 'Busque em todos os seus repositórios',
    titleAccent: 'com um comando.',
    lead: 'Adicione as APIs que seu app chama e busque em todas juntas: cada resultado indica o repositório e o arquivo. Isso é um Meta Workspace local-first, ao lado do seu Git e editor.',
    cta: 'Começar',
  },
  worksWith: {
    title: 'Funciona com',
    anyApi: 'qualquer API compatível com OpenAI',
  },
  features: {
    eyebrow: 'O que ele faz',
    title: 'Contexto, onde quer que você trabalhe.',
    lead: 'Um único índice local do seu código, compartilhado pelo terminal, pelo VS Code, pelo seu LLM e por todos os agentes de código que você usa.',
    search: {
      title: 'Busca que lê código como você',
      body: 'Funções, classes e seções de documentação são indexadas inteiras e encontradas pelo significado ou pelo nome: busca híbrida BM25 e semântica em um repositório, nos seus submódulos ou em uma pasta cheia deles.',
    },
    answers: {
      title: 'Respostas que citam as fontes',
      body: 'Pergunte ao Ollama, ao LM Studio ou a qualquer modelo compatível com OpenAI sobre o seu workspace. Toda resposta lista o código de onde veio.',
    },
    agents: {
      title: 'Contexto para os agentes que você já usa',
      body: 'Um comando dá ao Claude Code, Cursor, Copilot e Codex uma ferramenta de busca via MCP, além das suas skills.',
    },
    review: {
      title: 'Revisões e mensagens de commit',
      body: 'Uma primeira revisão das suas alterações não commitadas, preparadas ou do branch, e a mensagem de commit escrita a partir do diff preparado.',
    },
    skills: {
      title: '20 skills, já incluídas',
      body: 'Fluxos de trabalho comprovados que seu LLM e seus agentes seguem. Escreva as suas em um SKILL.md e compartilhe com o time.',
    },
    shards: {
      title: 'Shards: seu workspace, programável',
      body: 'Pequenos programas em qualquer linguagem que reagem a eventos do workspace em um barramento local, cada um limitado aos arquivos, programas e rede que declara de antemão. Comece pelo template e compartilhe como repositórios git.',
    },
  },
  metaWorkspace: {
    eyebrow: 'Meta Workspace',
    titleTop: 'Vários repositórios.',
    titleBottom: 'Um só workspace.',
    lead: 'Registre os repositórios em que você trabalha, um frontend, as APIs que ele chama, a biblioteca compartilhada, e busque, pergunte e trabalhe entre eles. Cada um mantém seu próprio histórico Git: não é um monorepo, e o Brokspace nunca escreve dentro deles.',
    legend: 'Status de cada recurso:',
    available: 'Disponível',
    planned: 'Planejado',
    items: [
      {
        status: 'available',
        title: 'Membros, não um monorepo',
        body: 'Adicione pastas locais ou URLs Git como membros, com relações tipadas como consumes_api. Adote aos poucos: um workspace sem membros funciona exatamente como antes.',
      },
      {
        status: 'available',
        title: 'Busca entre repositórios',
        body: 'brok search --scope workspace, a ferramenta MCP brok_search e seus shards buscam em cada membro, somente leitura, pelo índice dele ou por um que o workspace coordenador mantém para ele, e informam o repositório de cada resultado.',
      },
      {
        status: 'available',
        title: 'Git hoje, atrás de um contrato',
        body: 'O Git é o provedor de controle de versão embutido e se comporta como antes. O controle de versão fica atrás de um contrato de capacidades, para que outros sistemas possam ser adicionados sem mudar o resto.',
      },
      {
        status: 'planned',
        title: 'Contexto de engenharia e agentes',
        body: 'Provedores que trazem contexto de outras ferramentas e executam agentes com limites de permissão estão desenhados, não entregues. Nenhuma integração de terceiros está disponível ainda.',
      },
    ],
    docs: 'Leia os conceitos',
  },
  localFirst: {
    eyebrow: 'Local-first',
    titleTop: 'Nada sai da sua máquina.',
    titleBottom: 'A menos que você queira.',
    lead: 'O Brokspace roda ao lado do seu código. Seus repositórios nunca são enviados a lugar nenhum para indexação, e as respostas vêm do modelo que você escolher.',
    points: [
      {
        title: 'Indexado na sua máquina',
        body: 'O índice fica na sua pasta pessoal, em ~/.brokspace. Sem conta, sem upload, funciona offline.',
      },
      {
        title: 'O modelo que você escolhe',
        body: 'Um modelo local por padrão. Um hospedado só quando você escolher, até para uma única pergunta. Se quiser, o seu modelo local responde quando a cota do hospedado acabar.',
      },
      {
        title: 'Sempre atualizado',
        body: 'Salvamentos, commits, pulls e trocas de branch chegam ao índice em segundos.',
      },
    ],
  },
  modes: {
    eyebrow: 'CLI e VS Code',
    title: 'Um workspace. Duas portas de entrada.',
    lead: 'Use o brok em qualquer terminal, depois use o mesmo workspace pela extensão Brokspace no VS Code e em editores compatíveis. Todos usam o mesmo workspace: a configuração, o índice e as memórias.',
    cliBody: 'Todos os recursos, scriptáveis, com saída JSON para as suas ferramentas.',
    commands: {
      search: 'encontre código pelo significado ou pelo nome',
      ask: 'uma resposta, com fontes',
      chat: 'perguntas de acompanhamento',
      review: 'revise suas alterações',
      commit: 'escreva a mensagem de commit',
      skill: 'execute um fluxo de trabalho',
      shard: 'adicione uma integração',
    },
    gettingStarted: 'Primeiros passos',
    vscodeBody:
      'Busque, converse com o agente Brokspace, gerencie memórias, links, skills e shards, revise e faça commit sem sair do editor. Funciona no VS Code e em editores compatíveis, em português e inglês.',
    installExtension: 'Instale a extensão',
  },
  getStarted: {
    eyebrow: 'Começar',
    title: 'De um repositório a todos eles.',
    lead: 'Cerca de quinze minutos do zero, incluindo um modelo local. A busca funciona na hora, mesmo sem ele.',
    install: 'Instale o brok',
    setup: 'Configure seu workspace',
    setupNote:
      'Seis passos guiados: ele escolhe um modelo adequado à sua máquina, indexa seu código e conecta seus agentes de código. Pergunta antes de qualquer coisa grande.',
    addRepository: 'Adicione um segundo repositório',
    addRepositoryNote:
      'Um diretório local precisa do próprio brok init. Uma URL Git também serve: o brok clona, somente leitura, e indexa.',
    searchAll: 'Busque nos dois',
    searchAllNote: 'Todo resultado de um membro começa com o nome dele.',
    ask: 'Pergunte',
    askCommand: 'brok ask "como funciona o fluxo de refresh?"',
    askNoteBefore: 'Ou',
    askNoteAfter: 'A partir de agora, o índice acompanha suas edições.',
  },
  install: {
    tabs: 'Opções de instalação',
    unix: 'Instala o brok e o brok-agent e verifica os checksums.',
    windows: 'No PowerShell. Script bloqueado pela TI? O guia de primeiros passos tem uma instalação manual.',
    cargo:
      'Precisa de um compilador C e do protoc. Use --no-default-features para uma versão só com busca textual.',
    vscode:
      'Instale a extensão pelo VS Code ou com este comando. Ela usa o brok já instalado na sua máquina.',
    vscodeLink: 'Guia da extensão para VS Code',
    manual: 'Instalação manual',
    releaseNotes: 'Notas da versão',
  },
  openSource: {
    title: 'Feito em código aberto.',
    lead: 'MIT ou Apache-2.0, desenvolvido no GitHub. Dê uma estrela, abra uma issue, pergunte nas Discussions ou crie um shard.',
    discuss: 'Participe da conversa',
    repos: {
      brok: 'A CLI: índice, busca, perguntas, revisão, skills e shards.',
      agent: 'O auxiliar que acompanha as alterações e conversa com o LLM.',
      sdk: 'SDK em Rust e protocolo do barramento de eventos.',
      shardTemplate: 'Comece um shard novo em minutos.',
      vscode: 'Brokspace para VS Code, Cursor, Windsurf, Devin Desktop e VSCodium.',
      example: 'Um projeto de exemplo para experimentar o Brokspace.',
    },
  },
  footer: {
    product: 'Produto',
    build: 'Construir',
    community: 'Comunidade',
    docs: 'Docs',
    gettingStarted: 'Primeiros passos',
    vscode: 'Extensão para VS Code',
    hub: 'Shard Hub',
    skills: 'Skills',
    shards: 'Shards',
    integrations: 'Integrações',
    discussions: 'Discussions',
    releases: 'Versões',
    license: 'Código sob MIT ou Apache-2.0.',
  },
  copy: { copy: 'Copiar para a área de transferência', copied: 'Copiado' },
  docs: {
    untranslated: 'Esta página ainda não foi traduzida; ela aparece em inglês.',
  },
};

const messages: Record<Lang, Messages> = { en, 'pt-br': ptBr };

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
