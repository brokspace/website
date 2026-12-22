import type { C4Diagram } from '../types';

/** Inside brok, "Where things live on disk". */
export const brokStorage: C4Diagram = {
  id: 'brok-storage',
  level: 'container',
  title: 'Where brok keeps its data',
  description:
    'Configuration and shared knowledge stay in the project; indexes, private memory and installed shards live in the workspace state in your home. BROKSPACE_HOME and BROK_CONFIG_DIR move them.',
  columns: [
    {
      title: 'Process',
      elements: [
        {
          id: 'brok',
          name: 'brok',
          kind: 'core',
          tech: 'Rust',
          summary: 'Reads and writes the three locations; reads an Obsidian vault when configured.',
          responsibilities: [
            'Never writes secrets into the project',
            'Installs shards per workspace (no global install)',
          ],
          technologies: ['Rust'],
          links: [{ label: 'Configuration', href: '/docs/configuration' }],
        },
      ],
    },
    {
      title: 'Project folder',
      elements: [
        {
          id: 'config',
          name: '.brokspace/brok.yml',
          kind: 'store',
          summary: 'Workspace configuration, committed, no secrets.',
          responsibilities: ['Partitions, index, LLM providers, levels, Hub'],
          technologies: ['YAML'],
          links: [{ label: 'Configuration', href: '/docs/configuration' }],
        },
        {
          id: 'shared-memory',
          name: '.brokspace-memory/',
          kind: 'store',
          summary: 'Shared memories, committed with the code.',
          responsibilities: ['Decisions, risks, conventions shared with the team'],
          technologies: ['Markdown with front matter'],
          links: [{ label: 'Memory', href: '/docs/memory' }],
        },
        {
          id: 'repo-knowledge',
          name: 'ADRs and conventions',
          kind: 'store',
          tech: 'read only',
          summary: 'docs/adr/*.md, AGENTS.md, CLAUDE.md, GLOSSARY.md, CONTRIBUTING.md.',
          responsibilities: ['Feed decisions and conventions into Context Packs'],
          technologies: ['Markdown'],
        },
      ],
    },
    {
      title: 'Workspace state',
      elements: [
        {
          id: 'partitions',
          name: 'Index partitions',
          kind: 'store',
          tech: '~/.brokspace/workspaces/<id>/databases',
          summary: 'cold (root repository) and hot/<id> (each submodule).',
          responsibilities: ['Chunks, BM25 and vectors per partition'],
          technologies: ['Arrow', 'LanceDB (optional)'],
        },
        {
          id: 'private-memory',
          name: 'Private memories',
          kind: 'store',
          tech: 'memory/',
          summary: 'Memories that stay on this machine.',
          responsibilities: ['Personal notes and decisions per workspace'],
          technologies: ['Markdown with front matter'],
          links: [{ label: 'Memory', href: '/docs/memory' }],
        },
        {
          id: 'shards',
          name: 'Installed shards',
          kind: 'store',
          tech: 'shards/<name>/ + shards.lock',
          summary: 'Shards of this workspace and the lockfile with digests and verdicts.',
          responsibilities: ['Pin versions, sources and tree hashes'],
          technologies: ['shards.lock v2'],
          links: [{ label: 'Shards', href: '/docs/shards' }],
        },
        {
          id: 'misc',
          name: 'Cache, logs, metrics',
          kind: 'store',
          summary: 'cache, logs, metrics, run, links, members, audit.',
          responsibilities: ['Local-first run metrics and audit trail'],
          technologies: ['Files'],
        },
      ],
    },
    {
      title: 'User and outside',
      elements: [
        {
          id: 'user-config',
          name: 'User configuration',
          kind: 'store',
          summary: 'config.yml, secrets and global memories; Hub tokens in the OS keyring.',
          responsibilities: ['Settings and memories shared by every workspace', 'Keep tokens out of files'],
          technologies: ['YAML', 'OS keyring'],
        },
        {
          id: 'vault',
          name: 'Obsidian vault',
          kind: 'external',
          tech: 'optional',
          summary: 'A vault brok reads as the obsidian memory scope.',
          responsibilities: ['Notes searchable next to code'],
          technologies: ['Markdown'],
          links: [{ label: 'Obsidian', href: '/docs/obsidian' }],
        },
      ],
    },
  ],
  relations: [
    { from: 'brok', to: 'config', label: 'reads' },
    { from: 'brok', to: 'shared-memory', label: 'reads and writes' },
    { from: 'brok', to: 'repo-knowledge', label: 'reads' },
    { from: 'brok', to: 'partitions', label: 'indexes into' },
    { from: 'brok', to: 'private-memory', label: 'reads and writes' },
    { from: 'brok', to: 'shards', label: 'installs into' },
    { from: 'brok', to: 'misc', label: 'writes' },
    { from: 'brok', to: 'user-config', label: 'reads' },
    { from: 'brok', to: 'vault', label: 'reads (optional)' },
  ],
};
