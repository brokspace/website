import { createGetUrl } from 'fumadocs-core/source';
import { i18n } from './i18n';

export const appName = 'Brokspace';
export const siteUrl = 'https://brokspace.org';
export const tagline = 'The Meta Workspace for AI-powered Software Engineering.';
export const pitch = 'One workspace. Multiple repositories. Connected engineering intelligence.';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';
export const docsContentRoute = '/llms.mdx/docs';

export const gitConfig = {
  user: 'brokspace',
  repo: 'website',
  branch: 'main',
};

export const links = {
  github: 'https://github.com/brokspace',
  brok: 'https://github.com/brokspace/brok',
  discussions: 'https://github.com/brokspace/brok/discussions',
  releases: 'https://github.com/brokspace/brok/releases/latest',
  vscode: 'https://github.com/brokspace/vscode',
  sdk: 'https://github.com/brokspace/brok-sdk',
  agent: 'https://github.com/brokspace/brok-agent',
  shardTemplate: 'https://github.com/brokspace/brok-shard-template',
  example: 'https://github.com/brokspace/example-nestjs',
  marketplace: 'https://marketplace.visualstudio.com/items?itemName=brokspace.brokspace',
  hub: 'https://hub.brokspace.org',
  openVsx: 'https://open-vsx.org/extension/brokspace/brokspace',
};

/**
 * Guides synced from brokspace/brok by scripts/sync-docs.mjs: edited there, not here.
 * Page path in content/docs (without `.md`) -> source in brok `docs/` (without `.md`).
 */
export const syncedGuides: Record<string, string> = {
  ...Object.fromEntries(
    [
      'getting-started',
      'offline',
      'concepts',
      'levels',
      'meta-workspace',
      'local-llm',
      'skills',
      'shard-tutorial',
      'shards',
      'shards-other-languages',
      'integrations',
      'memory',
      'obsidian',
      'troubleshooting',
      'vector-server',
      'configuration',
      'pocket-context',
      'token-efficiency',
    ].map((name) => [name, name]),
  ),
  'architecture/index': 'architecture',
  'architecture/ecosystem': 'architecture/01-ecosystem',
  'architecture/brok-internals': 'architecture/02-brok-internals',
  'architecture/flows': 'architecture/03-flows',
  'architecture/pocket-context-and-graphrag': 'architecture/04-pocket-context-and-graphrag',
};

/** `getting-started.md` is the getting-started guide. Translations are written here, in `.mdx`. */
export function isSyncedGuide(path: string) {
  return path.endsWith('.md') && path.replace(/\.md$/, '') in syncedGuides;
}

export function editUrl(path: string) {
  if (isSyncedGuide(path))
    return `${links.brok}/blob/main/docs/${syncedGuides[path.replace(/\.md$/, '')]}.md`;
  return `https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/${gitConfig.branch}/content/docs/${path}`;
}

const getContentUrl = createGetUrl(docsContentRoute, i18n);

export function getPageMarkdownUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'content.md'];

  return { segments, url: getContentUrl(segments, page.locale) };
}

const getImageUrl = createGetUrl(docsImageRoute, i18n);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.webp'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
