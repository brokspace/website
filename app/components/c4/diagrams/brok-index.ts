import type { C4Diagram } from '../types';

/** Inside brok, "The index": components of brok-index. */
export const brokIndex: C4Diagram = {
  id: 'brok-index',
  level: 'component',
  title: 'The index',
  description:
    'Files are chunked into partitions with BM25 and vectors. Search fuses both; Context Packs use words and names only, with no model.',
  columns: [
    {
      title: 'Input',
      elements: [
        {
          id: 'files',
          name: 'Workspace files',
          kind: 'external',
          tech: 'git-aware',
          summary: 'The files of the workspace; credentials and ignored paths are excluded.',
          responsibilities: ['Source of every chunk'],
          technologies: ['git'],
        },
        {
          id: 'knowledge',
          name: 'Memories, ADRs, git history',
          kind: 'store',
          summary: 'Engineering knowledge with standing, status and evidence (ADR 0027).',
          responsibilities: ['Decisions, risks, conventions', 'Recent commits of the files found'],
          technologies: ['Markdown', 'git'],
          links: [{ label: 'Memory', href: '/docs/memory' }],
        },
      ],
    },
    {
      title: 'Indexing',
      elements: [
        {
          id: 'chunker',
          name: 'Chunker',
          kind: 'core',
          summary: 'Splits files into chunks by syntax.',
          responsibilities: ['tree-sitter AST, Markdown, OpenAPI, SQL, text'],
          technologies: ['tree-sitter'],
        },
        {
          id: 'embed',
          name: 'Embeddings',
          kind: 'core',
          tech: 'ONNX',
          summary: 'Local embedding model, loaded on demand (ADR 0049).',
          responsibilities: ['Turn chunks into vectors'],
          technologies: ['ONNX Runtime', 'Qwen3-Embedding or nomic'],
        },
      ],
    },
    {
      title: 'Storage',
      elements: [
        {
          id: 'partitions',
          name: 'Partitions',
          kind: 'store',
          summary: 'cold: root repository; hot: each submodule.',
          responsibilities: ['Hold chunks, BM25 and vectors'],
          technologies: ['Arrow', 'LanceDB (optional)'],
          links: [{ label: 'Storage', href: '/docs/storage' }],
        },
        {
          id: 'bm25',
          name: 'BM25',
          kind: 'store',
          summary: 'Lexical index.',
          responsibilities: ['Rank by words and names'],
          technologies: ['Rust'],
        },
        {
          id: 'vectors',
          name: 'Vectors',
          kind: 'store',
          summary: 'Compact vectors; an ANN index above 100 000 chunks.',
          responsibilities: ['Rank by meaning'],
          technologies: ['int8 vectors', 'ANN'],
        },
        {
          id: 'qdrant',
          name: 'Qdrant replica',
          kind: 'store',
          tech: 'optional',
          summary: 'Opt-in vector server.',
          responsibilities: ['Serve vectors to large or shared setups'],
          technologies: ['Qdrant'],
          links: [{ label: 'Vector server', href: '/docs/vector-server' }],
        },
      ],
    },
    {
      title: 'Retrieval',
      elements: [
        {
          id: 'search',
          name: 'Hybrid search',
          kind: 'core',
          tech: 'brok search, brok_search',
          summary: 'Fuses BM25 and vector rankings with Reciprocal Rank Fusion; falls back to BM25.',
          responsibilities: [
            'Return path, lines, symbol and score',
            '--scope workspace adds Meta Workspace members',
          ],
          technologies: ['Reciprocal Rank Fusion'],
        },
        {
          id: 'pack',
          name: 'Context Pack',
          kind: 'core',
          tech: 'brok pack, brok_pack',
          summary: 'A bounded, cited pack for one task: no model, network or daemon. Same input, same pack.',
          responsibilities: [
            'Gather decisions, risks, conventions, code and commits',
            'Stay within a token limit',
          ],
          technologies: ['BM25'],
          links: [{ label: 'Token efficiency', href: '/docs/token-efficiency' }],
        },
      ],
    },
  ],
  relations: [
    { from: 'files', to: 'chunker', label: 'are read by' },
    { from: 'chunker', to: 'partitions', label: 'writes chunks to' },
    { from: 'embed', to: 'vectors', label: 'fills' },
    { from: 'partitions', to: 'bm25', label: 'hold' },
    { from: 'partitions', to: 'vectors', label: 'hold' },
    { from: 'vectors', to: 'qdrant', label: 'replicate to' },
    { from: 'bm25', to: 'search', label: 'rank for' },
    { from: 'vectors', to: 'search', label: 'rank for' },
    { from: 'bm25', to: 'pack', label: 'find code for' },
    { from: 'knowledge', to: 'pack', label: 'feed' },
    { from: 'knowledge', to: 'search', label: 'add memory hits to' },
  ],
};
