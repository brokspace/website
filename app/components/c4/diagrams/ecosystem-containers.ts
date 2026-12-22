import type { C4Diagram } from '../types';

const gh = (repo: string) => `https://github.com/brokspace/${repo}`;

/** Ecosystem, "The map": the repositories and services of Brokspace, simplified. */
export const ecosystemContainers: C4Diagram = {
  id: 'ecosystem-containers',
  level: 'container',
  title: 'The Brokspace ecosystem',
  description:
    'Clients call the brok binary; brok runs shards on its local bus and talks to the Hub and outside services. Every repository is MIT licensed except the Hub.',
  columns: [
    {
      title: 'Clients',
      elements: [
        {
          id: 'dev',
          name: 'Developer',
          kind: 'person',
          summary: 'Uses brok from the terminal, an editor or a coding agent.',
          responsibilities: [
            'Installs brok (Homebrew, APT, crates.io, npm, releases)',
            'Approves shard permissions',
          ],
          technologies: ['brok CLI'],
          links: [{ label: 'Getting started', href: '/docs/getting-started' }],
        },
        {
          id: 'vscode',
          name: 'VS Code extension',
          kind: 'app',
          tech: 'TypeScript',
          summary: 'Editor extension for VS Code, Cursor, Devin Desktop and Kiro.',
          responsibilities: [
            'Search, chat, memory, levels, runs, shards',
            'Hub install links with a consent screen',
          ],
          technologies: ['TypeScript', 'Open VSX'],
          links: [
            { label: 'VS Code guide', href: '/docs/vscode' },
            { label: 'Repository', href: gh('vscode') },
          ],
        },
        {
          id: 'obsidian-plugin',
          name: 'brok-obsidian plugin',
          kind: 'app',
          tech: 'TypeScript',
          summary: 'Searches Brokspace from an Obsidian vault through the loopback HTTP endpoint.',
          responsibilities: ['Search the workspace from Obsidian'],
          technologies: ['TypeScript', 'Obsidian API'],
          links: [{ label: 'Obsidian guide', href: '/docs/obsidian' }],
        },
        {
          id: 'agents',
          name: 'Coding agents',
          kind: 'external',
          tech: 'MCP stdio',
          summary: 'Claude Code, Codex, Cursor, Copilot, Devin Desktop.',
          responsibilities: [
            'Use brok search, packs, decisions and memory as MCP tools',
            'Load exported skills',
          ],
          technologies: ['Model Context Protocol', 'Agent Skills'],
          links: [{ label: 'Integrations', href: '/docs/integrations' }],
        },
        {
          id: 'desktop',
          name: 'Desktop and Raycast',
          kind: 'planned',
          summary: 'Launcher and extension, planned.',
          responsibilities: ['Quick search and actions outside the editor'],
          technologies: [],
          links: [{ label: 'Desktop', href: '/docs/desktop' }],
        },
      ],
    },
    {
      title: 'Core runtime',
      elements: [
        {
          id: 'brok',
          name: 'brok',
          kind: 'core',
          tech: 'Rust',
          summary: 'The CLI, index, bus, shard runtime, built-in skills and MCP server in one binary.',
          responsibilities: [
            'Workspace discovery, index and hybrid search',
            'Memory and Context Packs',
            'Local bus, shard registry and supervisor',
            'Hub client, MCP server, brok sync',
          ],
          technologies: ['Rust', 'tree-sitter', 'ONNX Runtime', 'LanceDB (optional)'],
          links: [
            { label: 'Inside brok', href: '/docs/architecture/brok-internals' },
            { label: 'Repository', href: gh('brok') },
          ],
        },
        {
          id: 'sdk',
          name: 'brok-sdk',
          kind: 'contract',
          tech: 'Rust + TS, Python, Java',
          summary: 'The public contract between brok and shards.',
          responsibilities: [
            'Wire protocol and shard.json manifest and schema',
            'Async Rust client and thin language SDKs',
          ],
          technologies: ['Rust (crates.io)', 'TypeScript (npm)', 'Python', 'Java'],
          links: [
            { label: 'Shards', href: '/docs/shards' },
            { label: 'Repository', href: gh('brok-sdk') },
          ],
        },
      ],
    },
    {
      title: 'Shards',
      elements: [
        {
          id: 'brok-agent',
          name: 'brok-agent',
          kind: 'shard',
          tech: 'Rust, system shard',
          summary: 'Change tracking, pre-index review and RAG answers for brok ask.',
          responsibilities: ['Answer agent:ask', 'Track file changes', 'Agent-execution provider contract'],
          technologies: ['Rust', 'brok-sdk'],
          links: [{ label: 'Repository', href: gh('brok-agent') }],
        },
        {
          id: 'tool-shards',
          name: 'Tool shards',
          kind: 'shard',
          tech: 'Rust',
          summary: 'brok-api-watch (API change impact) and brok-obsidian (vault mirror).',
          responsibilities: ['Run as processes on the bus with granted topics'],
          technologies: ['Rust', 'brok-sdk'],
          links: [
            { label: 'brok-api-watch', href: gh('brok-api-watch') },
            { label: 'brok-obsidian', href: gh('brok-obsidian') },
          ],
        },
        {
          id: 'skill-shards',
          name: 'Skill and context shards',
          kind: 'shard',
          tech: 'Markdown',
          summary: 'brok-fde, brok-dock and brok-pocket: skills and Pocket Contexts, no process.',
          responsibilities: ['Ship Agent Skills (SKILL.md)', 'Ship Pocket Contexts'],
          technologies: ['Markdown', 'YAML'],
          links: [
            { label: 'Quick Skills', href: '/docs/skills' },
            { label: 'Pocket Context', href: '/docs/pocket-context' },
          ],
        },
        {
          id: 'template',
          name: 'brok-shard-template',
          kind: 'shard',
          tech: 'Rust, Python, TS, Java',
          summary: 'Starting point for new shards, with CI that runs brok-shard-check.',
          responsibilities: ['Scaffold a shard with a release workflow'],
          technologies: ['Rust', 'GitHub Actions'],
          links: [{ label: 'Repository', href: gh('brok-shard-template') }],
        },
      ],
    },
    {
      title: 'Trust and outside services',
      elements: [
        {
          id: 'hub',
          name: 'Brokspace Hub',
          kind: 'trust',
          tech: 'Supabase, Alpha',
          summary:
            'Catalog of shards and integrations with evidence and trust signals; publishing needs a login.',
          responsibilities: [
            'Catalog, publishers, evidence, trust signals',
            'Publish API',
            'Connectors (remote MCP)',
          ],
          technologies: ['Supabase: Postgres, Auth, Edge Functions, PGMQ', 'TypeScript, SQL'],
          links: [
            { label: 'Hub guide', href: '/docs/hub' },
            {
              label: 'ADR 0008',
              href: 'https://github.com/brokspace/brok/blob/main/docs/adr/0008-supabase-as-hub-backend.md',
            },
          ],
        },
        {
          id: 'check',
          name: 'brok-shard-check',
          kind: 'trust',
          tech: 'Rust, GitHub Action',
          summary: 'Reproducible checks for shards and skills.',
          responsibilities: [
            'Manifest, package and skill validation',
            'Tree hash, SARIF, SBOM, Sigstore attestations',
          ],
          technologies: ['Rust', 'GitHub Actions', 'Sigstore'],
          links: [{ label: 'Repository', href: gh('brok-shard-check') }],
        },
        {
          id: 'llm',
          name: 'LLM providers',
          kind: 'external',
          tech: 'OpenAI-compatible',
          summary: 'Ollama, LM Studio or hosted APIs.',
          responsibilities: ['Chat completions for brok ask'],
          technologies: ['OpenAI-compatible API'],
          links: [{ label: 'Local LLM', href: '/docs/local-llm' }],
        },
        {
          id: 'storage',
          name: 'Object storage and Qdrant',
          kind: 'store',
          tech: 'optional',
          summary: 'S3, R2 or MinIO for brok sync; Qdrant as an optional vector server.',
          responsibilities: ['Share index snapshots between machines', 'Replicate vectors (opt-in)'],
          technologies: ['S3 API', 'Qdrant'],
          links: [{ label: 'Vector server', href: '/docs/vector-server' }],
        },
      ],
    },
  ],
  relations: [
    { from: 'dev', to: 'brok', label: 'runs' },
    { from: 'vscode', to: 'brok', label: 'spawns, parses --json from' },
    { from: 'obsidian-plugin', to: 'brok', label: 'calls the loopback HTTP API of' },
    { from: 'agents', to: 'brok', label: 'call MCP tools of' },
    { from: 'brok', to: 'brok-agent', label: 'runs on the bus' },
    { from: 'brok', to: 'tool-shards', label: 'runs on the bus' },
    { from: 'brok', to: 'skill-shards', label: 'reads skills and contexts of' },
    { from: 'sdk', to: 'brok', label: 'defines the contract of' },
    { from: 'sdk', to: 'brok-agent', label: 'defines the contract of' },
    { from: 'brok-agent', to: 'llm', label: 'sends chat completions to' },
    { from: 'brok', to: 'hub', label: 'searches, installs, publishes on' },
    { from: 'template', to: 'check', label: 'runs in CI' },
    { from: 'check', to: 'hub', label: 'sends verdict and evidence to' },
    { from: 'brok', to: 'storage', label: 'syncs to' },
  ],
};
