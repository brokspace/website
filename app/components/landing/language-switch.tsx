import { Languages } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { cn } from '@/lib/cn';
import { htmlLang, langFromPath, locales, shortLabel, switchLang } from '@/lib/i18n';
import { useMessages } from '@/lib/use-lang';

/** EN / PT / ES / 中文 links to the same page in each language. */
export function LanguageSwitch({ className }: { className?: string }) {
  const { pathname } = useLocation();
  const current = langFromPath(pathname);
  const m = useMessages().nav;

  return (
    <nav
      aria-label={m.language}
      className={cn(
        'inline-flex h-9 items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.03] px-1 text-xs',
        className,
      )}
    >
      <Languages className="mx-1 hidden size-3.5 text-ink-400 sm:block" aria-hidden="true" />
      {locales.map(({ locale, name }) => (
        <Link
          key={locale}
          to={switchLang(pathname, locale)}
          hrefLang={htmlLang[locale]}
          lang={htmlLang[locale]}
          title={name}
          aria-current={locale === current ? 'true' : undefined}
          className={cn(
            'rounded-full px-2 py-1 font-medium uppercase transition-colors',
            locale === current ? 'bg-white/10 text-snow' : 'text-mist hover:text-snow',
          )}
        >
          {shortLabel[locale]}
        </Link>
      ))}
    </nav>
  );
}
