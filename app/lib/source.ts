import { remarkMdxMermaid } from 'fumadocs-core/mdx-plugins';
import { llms, loader } from 'fumadocs-core/source';
import { applyMdxPreset } from 'fumadocs-mdx/config';
import { defineDocs } from 'fumadocs-mdx/macro';
import { createElement } from 'react';
import { i18n } from './i18n';
import { docIcons } from './icons';
import { remarkC4 } from './remark-c4';
import { docsRoute } from './shared';

export const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    async: true,
    // Mermaid code blocks become <Mermaid /> (app/components/mermaid.tsx), c4 blocks <C4Diagram /> (app/components/c4).
    mdxOptions: applyMdxPreset({ remarkPlugins: (plugins) => [remarkMdxMermaid, remarkC4, ...plugins] }),
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
});

export const source = loader({
  source: docs.toFumadocsSource(),
  baseUrl: docsRoute,
  i18n,
  // `icon:` in frontmatter and `---[Icon]Section---` in meta.json name an icon of app/lib/icons.ts.
  icon(name) {
    if (name && name in docIcons) return createElement(docIcons[name as keyof typeof docIcons]);
  },
});

export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${await page.data.getText('processed')}`,
});
