import { index, type RouteConfig, route } from '@react-router/dev/routes';

// Kept in step with i18n.languages (lib/i18n.ts): route config cannot import app code.
const translated = ['pt-br', 'es', 'zh-cn'];

export default [
  // English at the root, other languages under /pt-br, /es and /zh-cn (see lib/i18n.ts).
  index('routes/home.tsx'),
  route('docs/*', 'routes/docs.tsx'),
  route('og/docs/*', 'routes/og.docs.tsx'),
  route('llms.mdx/docs/*', 'llms/mdx.ts'),
  ...translated.flatMap((lang) => [
    route(lang, 'routes/home.tsx', { id: `home-${lang}` }),
    route(`${lang}/docs/*`, 'routes/docs.tsx', { id: `docs-${lang}` }),
    route(`${lang}/og/docs/*`, 'routes/og.docs.tsx', { id: `og-docs-${lang}` }),
    route(`${lang}/llms.mdx/docs/*`, 'llms/mdx.ts', { id: `llms-mdx-${lang}` }),
  ]),
  route('api/search', 'routes/search.ts'),
  route('sitemap.xml', 'routes/sitemap.ts'),
  route('install.sh', 'routes/install.ts', { id: 'install-sh' }),
  route('install.ps1', 'routes/install.ts', { id: 'install-ps1' }),

  // LLM integration:
  route('llms.txt', 'llms/index.ts'),
  route('llms-full.txt', 'llms/full.ts'),

  route('404', 'routes/404.tsx'),
  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig;
