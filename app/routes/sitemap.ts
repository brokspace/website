import { alternates, i18n, localize } from '@/lib/i18n';
import { siteUrl } from '@/lib/shared';
import { source } from '@/lib/source';

/**
 * `/sitemap.xml`: the home page and every docs page in every language, each
 * with its `hreflang` alternates. A page without a translation is listed too:
 * it is served in English under the language prefix (lib/i18n.ts).
 */
export async function loader() {
  const paths = ['/', ...source.getPages(i18n.defaultLanguage).map((page) => page.url)];

  const urls = paths.flatMap((path) =>
    i18n.languages.map((lang) => {
      const loc = `${siteUrl}${localize(lang, path)}`.replace(/\/$/, '') || siteUrl;
      const links = alternates(siteUrl, path)
        .map(
          ({ hrefLang, href }) => `    <xhtml:link rel="alternate" hreflang="${hrefLang}" href="${href}"/>`,
        )
        .join('\n');
      return `  <url>\n    <loc>${loc}</loc>\n${links}\n  </url>`;
    }),
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
