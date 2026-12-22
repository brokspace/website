import type { C4Diagram } from '../types';

const gh = (repo: string) => `https://github.com/brokspace/${repo}`;

/** Docs home, "The pieces": brok as one system and who it talks to. */
export const systemContext: C4Diagram = {
  id: 'system-context',
  level: 'context',
  title: 'Brokspace on your machine',
  description:
    'brok runs locally. Editors, coding agents and the terminal call it; it calls your model and installs shards from the Hub.',
  columns: [
    {
      title: 'Interfaces',
      elements: [
        {
          id: 'vscode',
          name: 'VS Code extension',
          kind: 'app',
          tech: 'TypeScript',
          summary: 'Search, chat, memory, levels and shards inside VS Code, Cursor, Devin Desktop and Kiro.',
          responsibilities: [
            'Spawns brok and parses its --json output',
            'Shows a consent screen for Hub install links',
          ],
          technologies: ['TypeScript', 'VS Code and Open VSX'],
          links: [{ label: 'VS Code guide', href: '/docs/vscode' }],
        },
        {
          id: 'agents',
          name: 'Coding agents',
          kind: 'external',
          tech: 'MCP over stdio',
          summary:
            'Claude Code, Codex, Cursor, Copilot and others, using brok as an MCP server and exported skills.',
          responsibilities: [
            'Ask brok for search hits and Context Packs',
            'Read decisions, memory and the timeline',
          ],
          technologies: ['Model Context Protocol (stdio)', 'Agent Skills'],
          links: [{ label: 'Integrations', href: '/docs/integrations' }],
        },
        {
          id: 'terminal',
          name: 'Terminal',
          kind: 'person',
          tech: 'brok CLI',
          summary: 'You, running brok commands directly.',
          responsibilities: ['brok init, search, pack, ask, review', 'Approve shard permissions'],
          technologies: ['brok CLI'],
          links: [{ label: 'Getting started', href: '/docs/getting-started' }],
        },
      ],
    },
    {
      title: 'Your machine',
      elements: [
        {
          id: 'brok',
          name: 'brok',
          kind: 'core',
          tech: 'Rust',
          summary:
            'One binary: workspace index, hybrid search, Context Packs, memory, local bus and shard runtime.',
          responsibilities: [
            'Index the workspace and answer searches',
            'Build bounded, cited Context Packs without a model',
            'Run shards on the local bus with granted topics',
          ],
          technologies: ['Rust', 'tree-sitter', 'ONNX Runtime', 'Arrow'],
          links: [
            { label: 'Inside brok', href: '/docs/architecture/brok-internals' },
            { label: 'Repository', href: gh('brok') },
          ],
        },
        {
          id: 'brok-agent',
          name: 'brok-agent',
          kind: 'shard',
          tech: 'Rust, system shard',
          summary: 'The system shard: change tracking, pre-index review and RAG answers for brok ask.',
          responsibilities: ['Answer agent:ask with sources', 'Keep the prompt within the context budget'],
          technologies: ['Rust', 'brok-sdk'],
          links: [{ label: 'Repository', href: gh('brok-agent') }],
        },
      ],
    },
    {
      title: 'Outside',
      elements: [
        {
          id: 'model',
          name: 'Your model',
          kind: 'external',
          tech: 'OpenAI-compatible',
          summary: 'Any OpenAI-compatible endpoint: Ollama, LM Studio or a hosted API.',
          responsibilities: ['Generate answers from the context brok-agent assembles'],
          technologies: ['OpenAI-compatible chat completions'],
          links: [{ label: 'Local LLM', href: '/docs/local-llm' }],
        },
        {
          id: 'hub',
          name: 'Brokspace Hub',
          kind: 'trust',
          tech: 'Alpha',
          summary: 'Catalog of shards and integrations with verification evidence.',
          responsibilities: ['Resolve versions, digests and verdicts', 'Show trust signals per package'],
          technologies: ['Supabase: Postgres, Auth, Edge Functions'],
          links: [{ label: 'Hub guide', href: '/docs/hub' }],
        },
      ],
    },
  ],
  relations: [
    { from: 'vscode', to: 'brok', label: 'spawns, parses --json from' },
    { from: 'agents', to: 'brok', label: 'call MCP tools of' },
    { from: 'terminal', to: 'brok', label: 'runs commands of' },
    { from: 'brok', to: 'brok-agent', label: 'routes agent:ask to' },
    { from: 'brok-agent', to: 'model', label: 'sends chat completions to' },
    { from: 'brok', to: 'hub', label: 'installs shards from' },
  ],
};
