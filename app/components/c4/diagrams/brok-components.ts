import type { C4Diagram } from '../types';

const crate = (name: string) => `https://github.com/brokspace/brok/tree/main/crates/${name}`;

/** Inside brok, "Crates": the Cargo workspace as C4 components. */
export const brokComponents: C4Diagram = {
  id: 'brok-components',
  level: 'component',
  title: 'Crates of the brok binary',
  description:
    'One Rust binary from a Cargo workspace. Only brok-cli talks to the terminal; libraries never print. Native backends sit behind cargo features.',
  columns: [
    {
      title: 'Interface',
      elements: [
        {
          id: 'cli',
          name: 'brok-cli',
          kind: 'core',
          tech: 'the brok binary',
          summary: 'Commands, daemon, MCP server and terminal UI.',
          responsibilities: [
            'One module per subcommand (src/cmd/*)',
            'Hosts brok run (daemon) and brok mcp',
            'Agent integrations and export',
          ],
          technologies: ['Rust', 'MCP stdio'],
          links: [{ label: 'Source', href: crate('brok-cli') }],
        },
      ],
    },
    {
      title: 'Libraries',
      elements: [
        {
          id: 'index',
          name: 'brok-index',
          kind: 'core',
          tech: 'retrieval',
          summary: 'Chunking, BM25, embeddings, stores, hybrid search and Context Packs.',
          responsibilities: [
            'Chunk with tree-sitter, Markdown, OpenAPI, SQL',
            'Hybrid search with RRF',
            'Context Packs, timeline, insights',
          ],
          technologies: ['tree-sitter', 'ONNX Runtime', 'Arrow', 'LanceDB (feature)', 'Qdrant (opt-in)'],
          links: [{ label: 'Source', href: crate('brok-index') }],
        },
        {
          id: 'bus',
          name: 'brok-bus',
          kind: 'core',
          tech: 'event broker',
          summary: 'The local bus hosted by brok run.',
          responsibilities: [
            'Router actor for topics and patterns',
            'Session token auth',
            'Topic ACLs from manifest grants',
          ],
          technologies: ['Unix socket or named pipe'],
          links: [{ label: 'Source', href: crate('brok-bus') }],
        },
        {
          id: 'shard',
          name: 'brok-shard',
          kind: 'core',
          tech: 'lifecycle and trust',
          summary: 'Registry, installer, Hub client, attestations, supervisor and sandbox.',
          responsibilities: [
            'Install and lock shards',
            'Verify Hub digests and attestations',
            'Supervise, sandbox, confine',
          ],
          technologies: ['Sigstore', 'Landlock (Linux)'],
          links: [{ label: 'Source', href: crate('brok-shard') }],
        },
        {
          id: 'skills',
          name: 'brok-skills',
          kind: 'core',
          summary: 'Agent Skills shipped in the binary and from skill shards.',
          responsibilities: ['Import, check and recommend skills'],
          technologies: ['Agent Skills (SKILL.md)'],
          links: [{ label: 'Quick Skills', href: '/docs/skills' }],
        },
        {
          id: 'sync',
          name: 'brok-sync',
          kind: 'core',
          summary: 'brok sync push and pull of index snapshots.',
          responsibilities: ['Generations and manifests', 'Staged activation, encryption'],
          technologies: ['S3, R2, MinIO'],
          links: [{ label: 'Source', href: crate('brok-sync') }],
        },
      ],
    },
    {
      title: 'Foundation',
      elements: [
        {
          id: 'core',
          name: 'brok-core',
          kind: 'core',
          tech: 'workspace model',
          summary: 'Everything on disk that is not the index.',
          responsibilities: [
            'Workspace discovery, brok.yml, partitions, git',
            'Memory, knowledge, ADRs',
            'Verify, review, secrets, state',
          ],
          technologies: ['Rust', 'git'],
          links: [{ label: 'Source', href: crate('brok-core') }],
        },
        {
          id: 'sdk',
          name: 'brok-sdk',
          kind: 'contract',
          tech: 'separate repository',
          summary: 'Manifest, protocol and client shared with every shard.',
          responsibilities: ['shard.json manifest and schema', 'Bus wire protocol'],
          technologies: ['Rust (crates.io)'],
          links: [{ label: 'Repository', href: 'https://github.com/brokspace/brok-sdk' }],
        },
      ],
    },
  ],
  relations: [
    { from: 'cli', to: 'index', label: 'uses' },
    { from: 'cli', to: 'bus', label: 'hosts' },
    { from: 'cli', to: 'shard', label: 'uses' },
    { from: 'cli', to: 'skills', label: 'uses' },
    { from: 'cli', to: 'sync', label: 'uses' },
    { from: 'cli', to: 'core', label: 'uses' },
    { from: 'index', to: 'core', label: 'depends on' },
    { from: 'shard', to: 'core', label: 'depends on' },
    { from: 'skills', to: 'core', label: 'depends on' },
    { from: 'sync', to: 'core', label: 'depends on' },
    { from: 'shard', to: 'sdk', label: 'reads manifests with' },
    { from: 'bus', to: 'sdk', label: 'speaks the protocol of' },
  ],
};
