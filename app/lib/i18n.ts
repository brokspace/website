import { defineI18n } from 'fumadocs-core/i18n';

/**
 * English at `/` and `/docs/...`; Brazilian Portuguese, Spanish and Simplified
 * Chinese under `/pt-br`, `/es` and `/zh-cn`. Translated docs sit next to the
 * English ones (`vscode.pt-br.mdx`, `meta.es.json`); a page without a
 * translation shows the English one.
 */
export const i18n = defineI18n({
  languages: ['en', 'pt-br', 'es', 'zh-cn'],
  defaultLanguage: 'en',
  hideLocale: 'default-locale',
  parser: 'dot',
});

export type Lang = (typeof i18n.languages)[number];

export const locales: { name: string; locale: Lang }[] = [
  { name: 'English', locale: 'en' },
  { name: 'Português (Brasil)', locale: 'pt-br' },
  { name: 'Español', locale: 'es' },
  { name: '简体中文', locale: 'zh-cn' },
];

/** The short label of each language in the header switcher. */
export const shortLabel: Record<Lang, string> = { en: 'EN', 'pt-br': 'PT', es: 'ES', 'zh-cn': '中文' };

/** `<html lang>`, `hreflang` and `og:locale` values. */
export const htmlLang: Record<Lang, string> = { en: 'en', 'pt-br': 'pt-BR', es: 'es', 'zh-cn': 'zh-CN' };
export const ogLocale: Record<Lang, string> = {
  en: 'en_US',
  'pt-br': 'pt_BR',
  es: 'es_ES',
  'zh-cn': 'zh_CN',
};

export function isLang(value: string | undefined): value is Lang {
  return i18n.languages.includes(value as Lang);
}

/** The language of a pathname: `/pt-br/...` is Portuguese, `/es/...` Spanish, `/zh-cn/...` Chinese, everything else English. */
export function langFromPath(pathname: string): Lang {
  const first = pathname.split('/')[1];
  return isLang(first) && first !== i18n.defaultLanguage ? first : i18n.defaultLanguage;
}

/** A site path in `lang`: `localize('pt-br', '/docs/vscode')` is `/pt-br/docs/vscode`. */
export function localize(lang: Lang, path: string): string {
  if (lang === i18n.defaultLanguage || !path.startsWith('/')) return path;
  return path === '/' ? `/${lang}` : `/${lang}${path}`;
}

/** The same page in another language. */
export function switchLang(pathname: string, to: Lang): string {
  const from = langFromPath(pathname);
  const bare = from === i18n.defaultLanguage ? pathname : pathname.slice(from.length + 1) || '/';
  return localize(to, bare);
}

/**
 * `<link rel="alternate" hreflang>` for a site path in every language, plus
 * `x-default` (English). `path` is the English path, for example `/docs/vscode`.
 */
export function alternates(siteUrl: string, path: string) {
  const href = (lang: Lang) => `${siteUrl}${localize(lang, path)}`.replace(/\/$/, '') || siteUrl;
  return [
    ...i18n.languages.map((lang) => ({ hrefLang: htmlLang[lang], href: href(lang) })),
    { hrefLang: 'x-default', href: href(i18n.defaultLanguage) },
  ];
}

/** The English path of a localized one: `/es/docs/vscode` is `/docs/vscode`. */
export function unlocalize(pathname: string): string {
  return switchLang(pathname, i18n.defaultLanguage);
}
