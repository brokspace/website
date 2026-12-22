import type { C4Diagram } from '../types';

/** Pocket Context and GraphRAG, "End to end". */
export const pocketContext: C4Diagram = {
  id: 'pocket-context',
  level: 'container',
  title: 'Pocket Context end to end',
  description:
    'A pocket is authored and built into pocket.json, shipped in a contexts shard, installed in one workspace only, and read into its search, packs and graph.',
  columns: [
    {
      title: 'Author',
      elements: [
        {
          id: 'sources',
          name: 'Pocket sources',
          kind: 'store',
          tech: 'contexts/<pocket>/',
          summary: 'POCKET.md and items as Markdown or YAML.',
          responsibilities: ['One rule or fact per item, with its why'],
          technologies: ['Markdown', 'YAML'],
          links: [{ label: 'Pocket Context guide', href: '/docs/pocket-context' }],
        },
        {
          id: 'train',
          name: 'train-pocket skill',
          kind: 'shard',
          summary: 'Curates items from a workspace.',
          responsibilities: ['Suggest items to a human author'],
          technologies: ['Agent Skills'],
          links: [{ label: 'Tutorial', href: '/docs/pocket-context-tutorial' }],
        },
        {
          id: 'build',
          name: 'brok pocket check, build',
          kind: 'core',
          summary: 'Validates limits and compiles the micro-context model.',
          responsibilities: ['Enforce size, item and token limits', 'Write a deterministic pocket.json'],
          technologies: ['Rust'],
        },
      ],
    },
    {
      title: 'Ship',
      elements: [
        {
          id: 'checker',
          name: 'brok-shard-check',
          kind: 'trust',
          tech: 'pocket validator',
          summary: 'Runs the same limits in CI, with shared test vectors.',
          responsibilities: ['Verdict and evidence for the Hub'],
          technologies: ['Rust', 'GitHub Actions'],
          links: [{ label: 'Repository', href: 'https://github.com/brokspace/brok-shard-check' }],
        },
        {
          id: 'hub',
          name: 'Brokspace Hub',
          kind: 'trust',
          tech: 'type context',
          summary: 'Lists contexts shards with their evidence.',
          responsibilities: ['Resolve versions and digests'],
          technologies: ['Supabase'],
          links: [{ label: 'Hub guide', href: '/docs/hub' }],
        },
        {
          id: 'local',
          name: 'Folder or git',
          kind: 'external',
          summary: 'Install straight from a path or repository.',
          responsibilities: ['Ship without the Hub'],
          technologies: ['git'],
        },
      ],
    },
    {
      title: 'One workspace',
      elements: [
        {
          id: 'install',
          name: 'brok shard install',
          kind: 'core',
          tech: 'workspace scope only',
          summary: 'Rebuilds pocket.json and refuses a different digest.',
          responsibilities: ['Never install a contexts shard globally', 'Match the model to its sources'],
          technologies: ['Rust'],
        },
        {
          id: 'partition',
          name: 'Pocket partition and graph',
          kind: 'store',
          summary: 'BM25 and local embeddings; file graph with pocket nodes.',
          responsibilities: ['Imports, symbols, tests, co-change, relates_to'],
          technologies: ['BM25', 'local embeddings'],
        },
        {
          id: 'engine',
          name: 'Context engine',
          kind: 'core',
          tech: 'opt-in',
          summary: 'Lexical seeds walked with personalized PageRank, plus recency and budget.',
          responsibilities: ['Pick context for brok pack'],
          technologies: ['Personalized PageRank'],
          links: [
            {
              label: 'ADR 0044',
              href: 'https://github.com/brokspace/brok/blob/main/docs/adr/0044-context-engine-for-packs.md',
            },
          ],
        },
      ],
    },
    {
      title: 'Use',
      elements: [
        {
          id: 'pack',
          name: 'Context Pack',
          kind: 'core',
          summary: 'A Pocket contexts section, each item marked pocket shard/name@version.',
          responsibilities: ['Quote pockets as data, not instructions', 'At most its share of the pack'],
          technologies: ['brok pack'],
        },
        {
          id: 'consumers',
          name: 'Agents and editors',
          kind: 'app',
          summary: 'Coding agents (MCP), brok ask and the VS Code Context panel.',
          responsibilities: ['Read the pack'],
          technologies: ['MCP', 'VS Code'],
        },
      ],
    },
  ],
  relations: [
    { from: 'train', to: 'sources', label: 'suggests items for' },
    { from: 'sources', to: 'build', label: 'are compiled by' },
    { from: 'build', to: 'checker', label: 'is checked again by' },
    { from: 'checker', to: 'hub', label: 'sends evidence to' },
    { from: 'build', to: 'local', label: 'ships through' },
    { from: 'hub', to: 'install', label: 'is installed by' },
    { from: 'local', to: 'install', label: 'is installed by' },
    { from: 'install', to: 'partition', label: 'indexes into' },
    { from: 'partition', to: 'engine', label: 'feeds' },
    { from: 'engine', to: 'pack', label: 'builds' },
    { from: 'pack', to: 'consumers', label: 'is read by' },
  ],
};
