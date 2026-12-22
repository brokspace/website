// Copies the user guides from brokspace/brok (docs/*.md) into
// content/docs/, so the CLI repository stays their single source of truth.
//
//   node scripts/sync-docs.mjs                  # from ../brok if present, else a fresh clone of main
//   node scripts/sync-docs.mjs --from ~/code/brok
//   node scripts/sync-docs.mjs --from ~/code/brok --ref staging   # GitHub links point to that branch
//
// For each guide: the `# Title` becomes frontmatter (`title`, and the first
// sentence as `description`), links between guides become /docs/... URLs,
// and links to other files of the repository point to GitHub. The output is
// committed, so the site builds without network access.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, posix, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = 'https://github.com/brokspace/brok';
const GUIDES = [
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
  'http-endpoint',
  'troubleshooting',
  'vector-server',
  'configuration',
  'pocket-context',
  'token-efficiency',
  'architecture',
  'architecture/01-ecosystem',
  'architecture/02-brok-internals',
  'architecture/03-flows',
  'architecture/04-pocket-context-and-graphrag',
];

// Guides published under another path: content/docs/<path>.md, at /docs/<path> (`/index` dropped).
const SITE_PATHS = {
  architecture: 'architecture/index',
  troubleshooting: 'troubleshooting/brok-cli',
  'architecture/01-ecosystem': 'architecture/ecosystem',
  'architecture/02-brok-internals': 'architecture/brok-internals',
  'architecture/03-flows': 'architecture/flows',
  'architecture/04-pocket-context-and-graphrag': 'architecture/pocket-context-and-graphrag',
};
// Other names a guide is linked by.
const ALIASES = { 'architecture/README': 'architecture' };
const sitePath = (name) => SITE_PATHS[name] ?? name;
const siteUrl = (name) => `/docs/${sitePath(name).replace(/\/?index$/, '')}`;

// Titles the site words differently: the product calls skills "Quick Skills".
const SITE_TITLES = { skills: 'Quick Skills' };

// Sidebar icons (app/lib/icons.ts) of the synced guides.
const SITE_ICONS = {
  'getting-started': 'Terminal',
  offline: 'WifiOff',
  concepts: 'Puzzle',
  levels: 'Workflow',
  'meta-workspace': 'Map',
  'local-llm': 'Server',
  skills: 'Sparkles',
  'shard-tutorial': 'FileCode',
  shards: 'Package',
  'shards-other-languages': 'Boxes',
  integrations: 'Cable',
  memory: 'Brain',
  obsidian: 'NotebookPen',
  troubleshooting: 'LifeBuoy',
  'vector-server': 'Database',
  configuration: 'Settings',
  'pocket-context': 'Backpack',
  'token-efficiency': 'Gauge',
};

// Mermaid diagrams the site draws as interactive C4 diagrams (app/components/c4/diagrams):
// guide -> `## heading` of the section -> diagram id. The first Mermaid block of that section becomes a
// ```c4 block (app/lib/remark-c4.ts). The sync fails when a section or its diagram is gone, so a change in
// brok/docs is noticed instead of silently showing the old diagram.
const C4_DIAGRAMS = {
  'architecture/01-ecosystem': { 'The map': 'ecosystem-containers' },
  'architecture/02-brok-internals': {
    Crates: 'brok-components',
    'Where things live on disk': 'brok-storage',
    'The index': 'brok-index',
    'The bus and shards': 'brok-bus',
  },
  'architecture/04-pocket-context-and-graphrag': { 'End to end': 'pocket-context' },
};

const root = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);
const fromArg = args.includes('--from') ? args[args.indexOf('--from') + 1] : undefined;
const REF = args.includes('--ref') ? args[args.indexOf('--ref') + 1] : 'main';

let source = fromArg ? resolve(fromArg) : resolve(root, '..', 'brok');
let cleanup;
if (!existsSync(join(source, 'docs', 'getting-started.md'))) {
  const dir = mkdtempSync(join(tmpdir(), 'brok-docs-'));
  execFileSync('git', ['clone', '--quiet', '--depth', '1', '--branch', 'main', `${REPO}.git`, dir], {
    stdio: 'inherit',
  });
  source = dir;
  cleanup = () => rmSync(dir, { recursive: true, force: true });
}
const commit = execFileSync('git', ['-C', source, 'rev-parse', '--short', 'HEAD']).toString().trim();

const texts = Object.fromEntries(
  GUIDES.map((name) => [
    name,
    readFileSync(join(source, 'docs', `${name}.md`), 'utf8').replace(/\r\n/g, '\n'),
  ]),
);
const titles = Object.fromEntries(
  GUIDES.map((name) => [name, SITE_TITLES[name] ?? texts[name].match(/^# (.+)$/m)[1].trim()]),
);

for (const name of GUIDES) {
  const out = convert(name, texts[name]);
  writeFileSync(join(root, 'content', 'docs', `${sitePath(name)}.md`), out);
  console.log(`content/docs/${sitePath(name)}.md`);
}
cleanup?.();
console.log(`synced from brokspace/brok@${commit}`);

function convert(name, text) {
  const lines = text.split('\n');
  const titleLine = lines.findIndex((line) => line.startsWith('# '));
  const title = titles[name];
  const body = lines
    .slice(titleLine + 1)
    .join('\n')
    .replace(/^\n+/, '');

  // First paragraph of prose, first sentence of it.
  const paragraph = body.split('\n\n').find((p) => p.trim() && !/^[|#>`\-*!<]/.test(p.trim())) ?? '';
  const plain = paragraph
    .replace(/\s+/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[`*_]/g, '')
    .trim();
  const description = (plain.match(/^.*?[.!?](\s|$)/)?.[0] ?? plain).trim();

  const rewritten = withC4Diagrams(name, body).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_match, text, href) => {
    const target = rewriteLink(name, href);
    // `[skills.md](skills.md)` reads better as the guide's title.
    const guide = text.match(/^([a-z0-9-]+)\.md$/);
    const label = guide && titles[guide[1]] ? titles[guide[1]] : text;
    return `[${label}](${target})`;
  });
  const source = `${REPO}/blob/${REF}/docs/${name}.md`;
  return [
    '---',
    `title: ${yaml(title)}`,
    `description: ${yaml(description)}`,
    ...(SITE_ICONS[name] ? [`icon: ${SITE_ICONS[name]}`] : []),
    '---',
    '',
    `<!-- Generated from ${source} by scripts/sync-docs.mjs. Edit it there. -->`,
    '',
    rewritten.trimEnd(),
    '',
  ].join('\n');
}

function withC4Diagrams(name, body) {
  let out = body;
  for (const [heading, id] of Object.entries(C4_DIAGRAMS[name] ?? {})) {
    if (!existsSync(join(root, 'app', 'components', 'c4', 'diagrams', `${id}.ts`))) {
      throw new Error(`C4 diagram ${id} has no app/components/c4/diagrams/${id}.ts`);
    }
    const section = new RegExp(
      `(^## ${heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\n(?:(?!^## |^\`\`\`mermaid)[\\s\\S])*?)^\`\`\`mermaid\n[\\s\\S]*?^\`\`\`$`,
      'm',
    );
    if (!section.test(out))
      throw new Error(`${name}.md: no Mermaid diagram under "## ${heading}" for C4 diagram ${id}`);
    out = out.replace(section, (_m, before) => `${before}\`\`\`c4\n${id}\n\`\`\``);
  }
  return out;
}

function rewriteLink(from, href) {
  if (/^(https?:|mailto:|#)/.test(href)) {
    return href;
  }
  const [path, hash] = href.split('#');
  const anchor = hash ? `#${hash}` : '';
  // The path from docs/, as GUIDES names it.
  const resolved = posix.normalize(posix.join(posix.dirname(from), path));
  const guide = resolved.match(/^([A-Za-z0-9/-]+)\.md$/)?.[1];
  const known = guide && (ALIASES[guide] ?? guide);
  if (known && GUIDES.includes(known)) {
    return `${siteUrl(known)}${anchor}`;
  }
  // Anything else in the repository: link to it on GitHub.
  const target = new URL(path, `${REPO}/blob/${REF}/docs/${from}`).toString();
  return `${target}${anchor}`;
}

function yaml(value) {
  return JSON.stringify(value);
}
