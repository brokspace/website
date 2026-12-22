import { useFumadocsLoader } from 'fumadocs-core/source/client';
import { Callout } from 'fumadocs-ui/components/callout';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page';
import { use } from 'react';
import { useMDXComponents } from '@/components/mdx';
import { alternates, i18n, type Lang, langFromPath, localize, unlocalize } from '@/lib/i18n';
import { baseOptions } from '@/lib/layout.shared';
import { t } from '@/lib/messages';
import { editUrl, getPageImageUrl, getPageMarkdownUrl, isSyncedGuide, siteUrl } from '@/lib/shared';
import { docs, source } from '@/lib/source';
import type { Route } from './+types/docs';

export async function loader({ params, request }: Route.LoaderArgs) {
  const lang = langFromPath(new URL(request.url).pathname);
  const slugs = params['*'].split('/').filter((v) => v.length > 0);
  const page = source.getPage(slugs, lang);
  if (!page) throw new Response('Not found', { status: 404 });

  return {
    lang,
    // The page in English: canonical and hreflang links name every language.
    url: unlocalize(new URL(request.url).pathname).replace(/\/$/, '') || '/docs',
    path: page.path,
    // Pages without a translation are served in English.
    untranslated: lang !== i18n.defaultLanguage && !page.path.includes(`.${lang}.`),
    markdownUrl: getPageMarkdownUrl(page).url,
    pageTree: await source.serializePageTree(source.getPageTree(lang)),
    imagePath: getPageImageUrl(page).url,
  };
}

function Content({
  lang,
  url,
  path,
  untranslated,
  markdownUrl,
  imagePath,
}: {
  lang: Lang;
  url: string;
  path: string;
  untranslated: boolean;
  markdownUrl: string;
  imagePath: string;
}) {
  const page = docs.getPage(path);
  if (!page) throw new Error(`unknown page: ${path}`);

  // content is loaded lazily, call `page.preload()` in your loader to avoid suspending
  const { toc } = use(page.load());
  const Mdx = page.body;

  return (
    <DocsPage toc={toc}>
      <title>{`${page.title} | Brokspace`}</title>
      <meta name="description" content={page.description} />
      <meta property="og:image" content={imagePath} />
      <link rel="canonical" href={`${siteUrl}${localize(lang, url)}`} />
      {alternates(siteUrl, url).map((link) => (
        <link key={link.hrefLang} rel="alternate" hrefLang={link.hrefLang} href={link.href} />
      ))}
      <DocsTitle>{page.title}</DocsTitle>
      {/* Synced guides open with their description as the first sentence. */}
      {!isSyncedGuide(path) && <DocsDescription>{page.description}</DocsDescription>}
      <div className="flex flex-row gap-2 items-center border-b -mt-4 pb-6">
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <ViewOptionsPopover markdownUrl={markdownUrl} githubUrl={editUrl(path)} />
      </div>
      <DocsBody>
        {untranslated && <Callout type="info">{t(lang).docs.untranslated}</Callout>}
        <Mdx components={useMDXComponents()} />
      </DocsBody>
    </DocsPage>
  );
}

export default function Page({ loaderData }: Route.ComponentProps) {
  const { lang, url, path, untranslated, pageTree, imagePath, markdownUrl } = useFumadocsLoader(loaderData);

  return (
    <DocsLayout {...baseOptions(lang)} tree={pageTree}>
      <Content
        lang={lang}
        url={url}
        path={path}
        untranslated={untranslated}
        markdownUrl={markdownUrl}
        imagePath={imagePath}
      />
    </DocsLayout>
  );
}
