import { remarkMdxMermaid } from 'fumadocs-core/mdx-plugins';
import { llms, loader } from 'fumadocs-core/source';
import { applyMdxPreset } from 'fumadocs-mdx/config';
import { defineDocs } from 'fumadocs-mdx/macro';
import { i18n } from './i18n';
import { docsRoute } from './shared';

export const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    async: true,
    // Mermaid code blocks become <Mermaid /> (app/components/mermaid.tsx).
    mdxOptions: applyMdxPreset({ remarkPlugins: (plugins) => [remarkMdxMermaid, ...plugins] }),
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
});

export const source = loader({
  source: docs.toFumadocsSource(),
  baseUrl: docsRoute,
  i18n,
});

export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${await page.data.getText('processed')}`,
});
