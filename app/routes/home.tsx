import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  BookOpen,
  Bot,
  Brain,
  Check,
  Clock,
  Code2,
  Download,
  GitCommitHorizontal,
  HardDrive,
  Layers,
  ListChecks,
  Menu,
  MessageSquareText,
  MonitorSmartphone,
  Package,
  PanelsTopLeft,
  Rocket,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  Store,
  Terminal,
  X,
} from 'lucide-react';
import { type ReactNode, useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Command } from '@/components/landing/copy-button';
import { InstallTabs } from '@/components/landing/install-tabs';
import { LanguageSwitch } from '@/components/landing/language-switch';
import { AskScene } from '@/components/landing/mockups';
import { Recording } from '@/components/landing/recording';
import { UseCases } from '@/components/landing/use-cases';
import { Logo, Mark } from '@/components/logo';
import { cn } from '@/lib/cn';
import { fetchStars, formatStars, useStars } from '@/lib/github';
import { i18n, langFromPath, localize, ogLocale } from '@/lib/i18n';
import { type Messages, t } from '@/lib/messages';
import { appName, links, siteUrl } from '@/lib/shared';
import { useLang, useMessages } from '@/lib/use-lang';
import type { Route } from './+types/home';

export function meta({ location }: Route.MetaArgs) {
  const lang = langFromPath(location.pathname);
  const m = t(lang);
  const title = `${appName}: ${m.tagline}`;
  const url = `${siteUrl}${localize(lang, '/')}`.replace(/\/$/, '') || siteUrl;
  return [
    { title },
    { name: 'description', content: m.meta.description },
    { property: 'og:title', content: title },
    { property: 'og:description', content: m.meta.description },
    { property: 'og:url', content: url },
    { property: 'og:image', content: `${siteUrl}/og-cover.png` },
    { property: 'og:type', content: 'website' },
    { property: 'og:locale', content: ogLocale[lang] },
    { name: 'twitter:card', content: 'summary_large_image' },
    { tagName: 'link', rel: 'canonical', href: url },
    ...i18n.languages.map((other) => ({
      tagName: 'link',
      rel: 'alternate',
      hrefLang: other === 'pt-br' ? 'pt-BR' : other,
      href: `${siteUrl}${localize(other, '/')}`.replace(/\/$/, ''),
    })),
    { tagName: 'link', rel: 'alternate', hrefLang: 'x-default', href: siteUrl },
  ];
}

export async function loader() {
  return { stars: await fetchStars(process.env.GITHUB_TOKEN) };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const stars = useStars(loaderData.stars);
  const m = useMessages();

  return (
    <div className="dark flex min-h-screen flex-col bg-nordic text-snow">
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-snow px-3 py-2 text-nordic focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {m.nav.skip}
      </a>
      <Header stars={stars} />
      <main id="main" className="flex-1">
        <Hero />
        <Features />
        <UseCasesSection />
        <GetStarted />
        <Learn />
      </main>
      <Footer />
    </div>
  );
}

/** A link to a page of the site, in the current language. */
function SiteLink({ to, ...props }: React.ComponentProps<typeof Link> & { to: string }) {
  return <Link to={localize(useLang(), to)} {...props} />;
}

const container = 'mx-auto max-w-6xl px-5 sm:px-8';

/* ------------------------------------------------------------------ */

function Header({ stars }: { stars: number | null }) {
  const m = useMessages().nav;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const sections: [string, string][] = [
    ['#features', m.features],
    ['#use-cases', m.useCases],
    ['#get-started', m.getStarted],
    ['#learn', m.learn],
  ];

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b transition-colors duration-300',
        scrolled ? 'border-white/8 bg-nordic/85 backdrop-blur-xl' : 'border-transparent',
      )}
    >
      <nav aria-label={m.main} className={cn(container, 'flex h-16 items-center gap-6')}>
        <SiteLink
          to="/"
          aria-label={m.home}
          className="rounded-md focus-visible:outline-2 focus-visible:outline-forge"
        >
          <Logo />
        </SiteLink>
        <div className="hidden items-center gap-1 text-sm text-mist lg:flex">
          {sections.map(([href, label]) => (
            <a key={href} href={href} className={navLink}>
              {label}
            </a>
          ))}
          <SiteLink to="/docs" className={navLink}>
            {m.docs}
          </SiteLink>
          <a href={links.hub} className={navLink}>
            {m.hub}
            <ArrowUpRight className="ml-0.5 size-3.5" aria-hidden="true" />
          </a>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <LanguageSwitch />
          <div className="hidden sm:block">
            <StarsPill stars={stars} />
          </div>
          <a
            href="#get-started"
            className="hidden h-9 items-center rounded-full bg-snow px-4 text-sm font-medium text-nordic transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge sm:inline-flex"
          >
            {m.install}
          </a>
          <MobileMenu sections={sections} />
        </div>
      </nav>
    </header>
  );
}

/** The section links, Docs and Hub below the lg breakpoint, in a disclosure panel. */
function MobileMenu({ sections }: { sections: [string, string][] }) {
  const m = useMessages().nav;
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const installHref = '#get-started';
  const item = 'flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-snow hover:bg-white/6';
  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={m.menu}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex size-9 items-center justify-center rounded-full border border-white/10 text-mist hover:text-snow focus-visible:outline-2 focus-visible:outline-forge"
      >
        {open ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
      </button>
      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-16 border-b border-white/8 bg-nordic/95 px-5 pt-2 pb-4 backdrop-blur-xl sm:px-8"
        >
          <ul className="mx-auto flex max-w-6xl flex-col text-[15px]">
            {sections.map(([href, label]) => (
              <li key={href}>
                <a href={href} className={item} onClick={close}>
                  {label}
                </a>
              </li>
            ))}
            <li>
              <SiteLink to="/docs" className={item} onClick={close}>
                {m.docs}
              </SiteLink>
            </li>
            <li>
              <a href={links.hub} className={item}>
                {m.hub}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </li>
            <li className="sm:hidden">
              <a
                href={installHref}
                className={cn(item, 'mt-2 justify-center bg-snow font-medium text-nordic hover:bg-white')}
                onClick={close}
              >
                {m.install}
              </a>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}

const navLink =
  'inline-flex items-center rounded-full px-3 py-1.5 transition-colors hover:bg-white/6 hover:text-snow focus-visible:outline-2 focus-visible:outline-forge';

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function StarsPill({ stars, className }: { stars: number | null; className?: string }) {
  const m = useMessages().stars;
  return (
    <a
      href={links.brok}
      className={cn(
        'group inline-flex h-9 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] pr-3 pl-2.5 text-sm text-mist transition-colors hover:border-white/20 hover:text-snow focus-visible:outline-2 focus-visible:outline-forge',
        className,
      )}
      aria-label={stars === null ? m.onGitHub : m.label(stars)}
    >
      <GitHubIcon className="size-4" />
      <span className="hidden sm:inline">{m.star}</span>
      <span className="flex items-center gap-1 border-l border-white/10 pl-2 tabular-nums">
        <Star className="size-3.5 text-forge transition-transform group-hover:scale-110" aria-hidden="true" />
        {stars === null ? 'GitHub' : formatStars(stars)}
      </span>
    </a>
  );
}

/* ------------------------------------------------------------------ */

const primaryButton =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-forge px-6 py-2 text-center font-medium text-nordic shadow-[0_8px_30px_-6px_rgba(255,138,61,0.55)] transition-[background-color,transform] hover:-translate-y-px hover:bg-forge-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge';
const secondaryButton =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-2 text-center text-[15px] sm:px-6 sm:text-base bg-white/[0.04] font-medium text-snow backdrop-blur transition-colors hover:border-white/30 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge';

function Hero() {
  const m = useMessages().hero;
  const editors = ['VS Code', 'Cursor', 'Devin Desktop', 'Kiro', 'VSCodium'];
  return (
    <section className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-folds absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,black,transparent)]"
      />
      <img
        src="/brand/ridges.svg"
        alt=""
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-[55%] w-full object-cover object-bottom opacity-80 [mask-image:linear-gradient(to_bottom,transparent,black_35%)]"
      />
      <div className={cn(container, 'pt-10 pb-20 sm:pt-14 sm:pb-28')}>
        <div className="mx-auto max-w-4xl text-center">
          <SiteLink
            to="/docs/vscode"
            className="inline-flex max-w-full animate-rise items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] py-1 pr-3 pl-1 text-[13px] text-mist backdrop-blur transition-colors hover:border-forge/40 hover:text-snow"
          >
            <span className="shrink-0 rounded-full bg-forge/15 px-2 py-0.5 text-xs font-medium text-forge-300">
              {m.badge}
            </span>
            <span className="truncate">{m.announcement}</span>
            <ArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
          </SiteLink>
          <h1 className="mt-6 animate-rise text-[clamp(2.75rem,7vw,5rem)] leading-[0.98] font-bold tracking-[-0.035em] text-balance [animation-delay:80ms]">
            {m.titleTop}{' '}
            <span className="bg-gradient-to-br from-forge-300 via-forge to-forge-600 bg-clip-text text-transparent">
              {m.titleAccent}
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl animate-rise text-lg leading-relaxed text-pretty text-mist [animation-delay:160ms]">
            {m.lead}
          </p>
          <div className="mt-8 flex animate-rise flex-col items-stretch justify-center gap-3 [animation-delay:240ms] sm:flex-row sm:items-center">
            <a href={links.marketplace} className={primaryButton}>
              <Download className="size-4" aria-hidden="true" />
              {m.primary}
            </a>
            <a href={links.openVsx} className={secondaryButton}>
              {m.secondary}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
          <SiteLink
            to="/docs/quickstarts/editor"
            className="mt-5 inline-flex animate-rise items-center gap-1.5 text-sm font-medium text-mist [animation-delay:300ms] hover:text-snow"
          >
            {m.quickstart}
            <ArrowRight className="size-4" aria-hidden="true" />
          </SiteLink>
        </div>

        <div className="mx-auto mt-12 max-w-5xl animate-rise [animation-delay:420ms]">
          <figure>
            <Recording
              clip={{ name: 'hero-chat', alt: m.alt, width: 1440, height: 900 }}
              className="shadow-[0_40px_120px_-40px_rgba(255,138,61,0.35)]"
              fallback={<AskScene />}
            />
            <figcaption className="mt-3 text-center text-xs text-ink-400">{m.caption}</figcaption>
          </figure>
        </div>

        <div className="mx-auto mt-10 flex max-w-5xl flex-col items-center gap-3 rounded-2xl border border-white/8 bg-nordic/70 px-5 py-4 backdrop-blur sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6">
          <span className="font-mono text-[11px] tracking-widest text-ink-400 uppercase">{m.runsIn}</span>
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
            {editors.map((editor) => (
              <li key={editor} className="flex items-center gap-1.5 text-snow">
                <Check className="size-3.5 text-forge" aria-label={m.available} />
                {editor}
              </li>
            ))}
            <li className="flex items-center gap-1.5 text-mist">
              <Terminal className="size-3.5" aria-hidden="true" />
              {m.cli}
              <span className="rounded-full border border-white/12 px-1.5 text-[10px] tracking-wide text-ink-400 uppercase">
                {m.optional}
              </span>
            </li>
            <li className="flex items-center gap-1.5 text-mist">
              <MonitorSmartphone className="size-3.5" aria-hidden="true" />
              {m.desktop}
              <span className="rounded-full border border-white/12 px-1.5 text-[10px] tracking-wide text-ink-400 uppercase">
                {m.soon}
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function SectionHeading({
  id,
  eyebrow,
  title,
  children,
  action,
}: {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="font-mono text-xs tracking-[0.3em] text-forge uppercase">{eyebrow}</p>
        <h2
          id={id}
          className="mt-4 text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.02] font-bold tracking-[-0.035em] text-balance"
        >
          {title}
        </h2>
        {children && <p className="mt-5 text-lg leading-relaxed text-pretty text-mist">{children}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

function ArrowLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <SiteLink to={to} className="inline-flex items-center gap-1.5 font-medium text-forge hover:underline">
      {children}
      <ArrowRight className="size-4" aria-hidden="true" />
    </SiteLink>
  );
}

function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'rounded-md border border-white/10 bg-[#0D1116]/80 px-2 py-1 font-mono text-[11px] text-ink-200',
        className,
      )}
    >
      {children}
    </span>
  );
}

function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="rounded border border-white/15 border-b-white/25 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[11px] text-snow">
      {children}
    </kbd>
  );
}

type FeatureId = keyof Messages['features']['items'];
type LabelId = keyof Messages['features']['labels'];

const FEATURES: { id: FeatureId; label: LabelId; to: string; icon: ReactNode; thumb: ReactNode }[] = [
  {
    id: 'search',
    label: 'editor',
    to: '/docs/vscode',
    icon: <Search className="size-4" />,
    thumb: (
      <div className="w-full max-w-[15rem] space-y-1.5">
        <Chip className="flex items-center gap-1.5">
          <Search className="size-3 text-forge" aria-hidden="true" /> rate limit per tenant
        </Chip>
        <p className="truncate font-mono text-[10.5px] text-forge-300">throttle/tenant.guard.ts:12-47</p>
        <p className="truncate font-mono text-[10.5px] text-ink-400">billing/README.md:30-58</p>
      </div>
    ),
  },
  {
    id: 'ask',
    label: 'editor',
    to: '/docs/vscode',
    icon: <MessageSquareText className="size-4" />,
    thumb: (
      <div className="w-full max-w-[15rem] space-y-1.5 text-[11px]">
        <p className="ml-auto w-fit rounded-md border border-white/12 bg-white/[0.04] px-2 py-1 text-snow">
          Where is auth handled?
        </p>
        <p className="text-ink-200">In session.ts: createSession signs the token…</p>
        <p className="font-mono text-[10.5px] text-forge-300">session.ts:12-48</p>
      </div>
    ),
  },
  {
    id: 'review',
    label: 'editor',
    to: '/docs/cookbooks/review-and-commit',
    icon: <GitCommitHorizontal className="size-4" />,
    thumb: (
      <div className="w-full max-w-[15rem] space-y-1 font-mono text-[10.5px]">
        <p className="text-[#7FD99A]">+ user.tokenVersion += 1;</p>
        <p className="text-[#FF9B8A]">- return this.issue(token);</p>
        <p className="mt-1.5 rounded border border-white/10 bg-[#0D1116]/80 px-2 py-1 text-snow">
          feat(auth): rotate refresh tokens
        </p>
      </div>
    ),
  },
  {
    id: 'memory',
    label: 'editor',
    to: '/docs/memory',
    icon: <Brain className="size-4" />,
    thumb: (
      <div className="w-full max-w-[15rem] rounded-md border border-forge/30 bg-forge/8 p-2.5">
        <p className="text-[11px] text-snow">Profiles are cached for 5 minutes</p>
        <p className="mt-1 font-mono text-[10px] text-ink-400">decision · shared</p>
      </div>
    ),
  },
  {
    id: 'workspace',
    label: 'editor',
    to: '/docs/meta-workspace',
    icon: <Layers className="size-4" />,
    thumb: (
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <Chip>acme-web</Chip>
        <span className="font-mono text-[10px] text-ink-500">+</span>
        <Chip>acme-api</Chip>
        <Chip>shared-lib</Chip>
      </div>
    ),
  },
  {
    id: 'agents',
    label: 'agents',
    to: '/docs/quickstarts/coding-agents',
    icon: <Bot className="size-4" />,
    thumb: (
      <div className="flex flex-wrap justify-center gap-1.5">
        <Chip>brok_search</Chip>
        <Chip>brok_memory_save</Chip>
        <Chip>/ask-brok</Chip>
        <Chip>/grill-me</Chip>
      </div>
    ),
  },
  {
    id: 'local',
    label: 'local',
    to: '/docs/local-llm',
    icon: <HardDrive className="size-4" />,
    thumb: (
      <div className="flex flex-wrap justify-center gap-1.5">
        <Chip className="border-forge/40 text-snow">ollama · qwen2.5-coder:7b</Chip>
        <Chip>lm studio</Chip>
        <Chip>~/.brokspace</Chip>
      </div>
    ),
  },
  {
    id: 'shards',
    label: 'build',
    to: '/docs/shards',
    icon: <Blocks className="size-4" />,
    thumb: (
      <div className="flex items-center gap-2 font-mono text-[10.5px]">
        <Chip>file:changed</Chip>
        <ArrowRight className="size-3 text-ink-500" aria-hidden="true" />
        <Chip className="text-forge-300">your shard</Chip>
      </div>
    ),
  },
  {
    id: 'knowledge',
    label: 'editor',
    to: '/docs/memory#engineering-knowledge',
    icon: <ShieldCheck className="size-4" />,
    thumb: (
      <div className="w-full max-w-[15rem] rounded-md border border-white/10 bg-[#0D1116]/80 p-2.5">
        <p className="text-[11px] text-snow">Tokens expire after an hour</p>
        <p className="mt-1 font-mono text-[10px] text-ink-400">auth.rs:10-40</p>
        <p className="mt-1 font-mono text-[10px] text-forge-300">needs-review · code changed</p>
      </div>
    ),
  },
  {
    id: 'brokAgents',
    label: 'editor',
    to: '/docs/vscode#brok-agents',
    icon: <ListChecks className="size-4" />,
    thumb: (
      <div className="w-full max-w-[15rem] space-y-1 font-mono text-[10.5px]">
        <p className="text-[#7FD99A]">✓ code-review</p>
        <p className="text-snow">● tdd · running</p>
        <p className="text-ink-400">○ pr · waiting</p>
      </div>
    ),
  },
  {
    id: 'levels',
    label: 'agents',
    to: '/docs/levels',
    icon: <SlidersHorizontal className="size-4" />,
    thumb: (
      <div className="flex flex-wrap justify-center gap-1.5">
        <Chip>Default</Chip>
        <Chip>Guided</Chip>
        <Chip className="border-forge/40 text-snow">Copilot</Chip>
        <Chip>Autonomous</Chip>
      </div>
    ),
  },
  {
    id: 'pack',
    label: 'agents',
    to: '/docs/memory#context-packs',
    icon: <Package className="size-4" />,
    thumb: (
      <div className="w-full max-w-[15rem] space-y-1.5">
        <Chip className="block truncate">brok pack "rotate the signing keys"</Chip>
        <p className="truncate font-mono text-[10.5px] text-ink-400">code · decisions · risks · commits</p>
      </div>
    ),
  },
];

function Features() {
  const m = useMessages().features;
  const soon: {
    id: keyof Messages['features']['soon'];
    icon: ReactNode;
    to?: string;
    href?: string;
    live?: boolean;
  }[] = [
    { id: 'hub', icon: <Store className="size-4" />, href: links.hub, live: true },
    { id: 'desktop', icon: <PanelsTopLeft className="size-4" /> },
    { id: 'floating', icon: <MonitorSmartphone className="size-4" /> },
  ];
  return (
    <section id="features" aria-labelledby="features-title" className="scroll-mt-16 border-t border-white/6">
      <div className={cn(container, 'py-24 sm:py-32')}>
        <SectionHeading
          id="features-title"
          eyebrow={m.eyebrow}
          title={m.title}
          action={<ArrowLink to="/docs/vscode">{m.docs}</ArrowLink>}
        >
          {m.lead}
        </SectionHeading>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => {
            const item = m.items[feature.id];
            return (
              <li key={feature.id}>
                <SiteLink
                  to={feature.to}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-ink-850/60 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-forge/35 focus-visible:outline-2 focus-visible:outline-forge"
                >
                  <div className="relative flex h-36 items-center justify-center overflow-hidden border-b border-white/6 bg-[radial-gradient(ellipse_80%_90%_at_50%_120%,rgba(255,138,61,0.16),transparent)] px-5">
                    <div
                      aria-hidden="true"
                      className="bg-folds absolute inset-0 opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent)]"
                    />
                    <div
                      aria-hidden="true"
                      className="relative w-full transition-transform duration-500 group-hover:scale-[1.03] flex justify-center"
                    >
                      {feature.thumb}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-ink-400 uppercase">
                      <span className="text-forge">{feature.icon}</span>
                      {m.labels[feature.label]}
                    </p>
                    <h3 className="mt-3 text-[17px] font-semibold tracking-[-0.015em]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-mist">{item.body}</p>
                  </div>
                </SiteLink>
              </li>
            );
          })}
        </ul>

        <h3 className="mt-16 font-mono text-xs tracking-[0.3em] text-ink-400 uppercase">{m.soonTitle}</h3>
        <ul className="mt-5 grid gap-4 md:grid-cols-3">
          {soon.map(({ id, icon, to, href, live }) => {
            const body = (
              <>
                <div className="flex items-center justify-between">
                  <span className="flex size-9 items-center justify-center rounded-lg border border-white/10 text-mist">
                    {icon}
                  </span>
                  <span className="rounded-full border border-white/12 px-2 py-0.5 font-mono text-[10px] tracking-wide text-ink-400 uppercase">
                    {live ? m.liveLabel : m.soonLabel}
                  </span>
                </div>
                <h4 className="mt-4 font-semibold">{m.soon[id].title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-400">{m.soon[id].body}</p>
              </>
            );
            const className = 'block h-full rounded-2xl border border-dashed border-white/12 p-5';
            return (
              <li key={id}>
                {href ? (
                  <a
                    href={href}
                    className={cn(
                      className,
                      'border-solid border-forge/30 transition-colors hover:border-forge/60',
                    )}
                  >
                    {body}
                  </a>
                ) : to ? (
                  <SiteLink to={to} className={cn(className, 'transition-colors hover:border-white/25')}>
                    {body}
                  </SiteLink>
                ) : (
                  <div className={className}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function UseCasesSection() {
  const m = useMessages().useCases;
  return (
    <section
      id="use-cases"
      className="relative isolate scroll-mt-16 overflow-hidden border-t border-white/6 bg-ink-850/40"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_60%_at_100%_0%,rgba(255,138,61,0.10),transparent)]"
      />
      <div className={cn(container, 'py-24 sm:py-32')}>
        <SectionHeading eyebrow={m.eyebrow} title={m.title}>
          {m.lead}
        </SectionHeading>
        <UseCases />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function StepCard({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <li className="relative flex min-w-0 flex-col rounded-2xl border border-white/8 bg-gradient-to-b from-white/[0.04] to-transparent p-6">
      <span className="flex size-9 items-center justify-center rounded-full border border-forge/40 bg-forge/10 font-mono text-sm text-forge">
        {n}
      </span>
      <h3 className="mt-5 text-lg font-semibold tracking-[-0.015em]">{title}</h3>
      <div className="mt-2 flex flex-1 flex-col text-sm leading-relaxed text-mist">{children}</div>
    </li>
  );
}

function GetStarted() {
  const m = useMessages().getStarted;
  return (
    <section id="get-started" className="scroll-mt-16 border-t border-white/6">
      <div className={cn(container, 'py-24 sm:py-32')}>
        <SectionHeading
          eyebrow={m.eyebrow}
          title={m.title}
          action={<ArrowLink to="/docs/quickstarts/editor">{m.quickstart}</ArrowLink>}
        >
          {m.lead}
        </SectionHeading>

        <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StepCard n={1} title={m.steps.install.title}>
            <p>{m.steps.install.body}</p>
            <div className="mt-5 flex flex-col gap-2">
              <a href={links.marketplace} className={cn(primaryButton, 'h-10 px-4 text-sm')}>
                <Download className="size-4" aria-hidden="true" />
                {m.marketplace}
              </a>
              <a href={links.openVsx} className={cn(secondaryButton, 'h-10 px-4 text-sm')}>
                {m.openVsx}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
            <Command command="code --install-extension brokspace.brokspace" className="mt-3 text-[11.5px]" />
          </StepCard>
          <StepCard n={2} title={m.steps.setup.title}>
            <p>{m.steps.setup.body}</p>
            <p className="mt-auto pt-5">
              <Chip>Brokspace: Set Up Workspace</Chip>
            </p>
          </StepCard>
          <StepCard n={3} title={m.steps.model.title}>
            <p>{m.steps.model.body}</p>
            <p className="mt-auto flex flex-wrap gap-1.5 pt-5">
              <Chip>Ollama</Chip>
              <Chip>LM Studio</Chip>
              <Chip>OpenAI-compatible</Chip>
              <Chip>Agent CLI</Chip>
            </p>
          </StepCard>
          <StepCard n={4} title={m.steps.use.title}>
            <p>{m.steps.use.body}</p>
            <dl className="mt-auto space-y-2 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <dt>{m.steps.use.search}</dt>
                <dd className="flex flex-wrap gap-1">
                  <Kbd>Ctrl</Kbd>
                  <Kbd>Alt</Kbd>
                  <Kbd>F</Kbd>
                </dd>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <dt>{m.steps.use.chat}</dt>
                <dd className="flex flex-wrap gap-1">
                  <Kbd>Ctrl</Kbd>
                  <Kbd>Shift</Kbd>
                  <Kbd>Alt</Kbd>
                  <Kbd>B</Kbd>
                </dd>
              </div>
            </dl>
            <p className="mt-3 text-xs text-ink-400">{m.steps.use.mac}</p>
          </StepCard>
        </ol>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
          <article className="min-w-0 rounded-2xl border border-white/8 p-6 sm:p-7">
            <p className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-ink-400 uppercase">
              <Terminal className="size-4 text-forge" aria-hidden="true" />
              {m.cli.eyebrow}
            </p>
            <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em]">{m.cli.title}</h3>
            <p className="mt-2 leading-relaxed text-mist">{m.cli.body}</p>
            <div className="mt-5">
              <InstallTabs />
            </div>
            <div className="mt-4">
              <ArrowLink to="/docs/getting-started">{m.cli.link}</ArrowLink>
            </div>
          </article>
          <article className="min-w-0 rounded-2xl border border-white/8 p-6 sm:p-7">
            <p className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-ink-400 uppercase">
              <Code2 className="size-4 text-forge" aria-hidden="true" />
              {m.build.eyebrow}
            </p>
            <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em]">{m.build.title}</h3>
            <p className="mt-2 leading-relaxed text-mist">{m.build.body}</p>
            <ul className="mt-5 divide-y divide-white/6 border-y border-white/6">
              {(
                [
                  ['/docs/quickstarts/coding-agents', m.build.agents],
                  ['/docs/shard-tutorial', m.build.shard],
                  ['/docs/integrations', m.build.integrations],
                ] as const
              ).map(([to, label]) => (
                <li key={to}>
                  <SiteLink
                    to={to}
                    className="group flex items-center justify-between py-3 text-snow hover:text-forge-300"
                  >
                    {label}
                    <ArrowRight
                      className="size-4 text-ink-500 transition-transform group-hover:translate-x-0.5 group-hover:text-forge"
                      aria-hidden="true"
                    />
                  </SiteLink>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

type LearnId = keyof Messages['learn']['items'];

const LEARN: {
  id: LearnId;
  kind: 'quickstart' | 'cookbook';
  minutes: number;
  to: string;
  icon: ReactNode;
}[] = [
  { id: 'editor', kind: 'quickstart', minutes: 5, to: '/docs/quickstarts/editor', icon: <Rocket /> },
  { id: 'agents', kind: 'quickstart', minutes: 5, to: '/docs/quickstarts/coding-agents', icon: <Bot /> },
  { id: 'localLlm', kind: 'quickstart', minutes: 10, to: '/docs/local-llm', icon: <HardDrive /> },
  { id: 'cli', kind: 'quickstart', minutes: 15, to: '/docs/getting-started', icon: <Terminal /> },
  {
    id: 'crossRepo',
    kind: 'cookbook',
    minutes: 10,
    to: '/docs/cookbooks/search-across-repositories',
    icon: <Layers />,
  },
  {
    id: 'review',
    kind: 'cookbook',
    minutes: 5,
    to: '/docs/cookbooks/review-and-commit',
    icon: <GitCommitHorizontal />,
  },
  { id: 'memory', kind: 'cookbook', minutes: 10, to: '/docs/cookbooks/memory-and-handover', icon: <Brain /> },
  { id: 'shard', kind: 'cookbook', minutes: 30, to: '/docs/shard-tutorial', icon: <Blocks /> },
];

function Learn() {
  const m = useMessages().learn;
  return (
    <section id="learn" className="relative isolate scroll-mt-16 overflow-hidden border-t border-white/6">
      <div
        aria-hidden="true"
        className="bg-folds absolute inset-0 -z-10 opacity-30 [mask-image:radial-gradient(ellipse_60%_70%_at_50%_100%,black,transparent)]"
      />
      <div className={cn(container, 'py-24 sm:py-32')}>
        <SectionHeading
          eyebrow={m.eyebrow}
          title={m.title}
          action={
            <SiteLink
              to="/docs"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-5 text-sm font-medium text-snow transition-colors hover:border-white/30 hover:bg-white/[0.05]"
            >
              <BookOpen className="size-4" aria-hidden="true" />
              {m.docs}
            </SiteLink>
          }
        >
          {m.lead}
        </SectionHeading>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LEARN.map(({ id, kind, minutes, to, icon }) => (
            <li key={id}>
              <SiteLink
                to={to}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-nordic/70 backdrop-blur transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-forge/35 focus-visible:outline-2 focus-visible:outline-forge"
              >
                <div
                  className={cn(
                    'relative flex h-24 items-end justify-between overflow-hidden border-b border-white/6 p-4',
                    kind === 'quickstart'
                      ? 'bg-[linear-gradient(135deg,rgba(255,138,61,0.22),rgba(255,138,61,0.02)_70%)]'
                      : 'bg-[linear-gradient(135deg,rgba(167,176,188,0.14),rgba(167,176,188,0.01)_70%)]',
                  )}
                >
                  <div aria-hidden="true" className="bg-folds absolute inset-0 opacity-30" />
                  <span
                    aria-hidden="true"
                    className="relative flex size-10 items-center justify-center rounded-xl border border-white/12 bg-nordic/80 text-forge [&_svg]:size-5"
                  >
                    {icon}
                  </span>
                  <span className="relative rounded-full border border-white/12 bg-nordic/80 px-2 py-0.5 font-mono text-[10px] tracking-wide text-mist uppercase">
                    {kind === 'quickstart' ? m.quickstart : m.cookbook}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-semibold tracking-[-0.015em] group-hover:text-forge-300">
                    {m.items[id].title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-mist">{m.items[id].body}</p>
                  <p className="mt-4 flex items-center justify-between text-xs text-ink-400">
                    <span className="flex items-center gap-1.5">
                      <Clock className="size-3.5" aria-hidden="true" />
                      {m.minutes(minutes)}
                    </span>
                    <span className="flex items-center gap-1 font-medium text-snow">
                      {m.read}
                      <ArrowRight
                        className="size-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </p>
                </div>
              </SiteLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Footer() {
  const all = useMessages();
  const m = all.footer;
  const columns: { title: string; items: { label: string; to: string; external?: boolean }[] }[] = [
    {
      title: m.product,
      items: [
        { label: m.vscode, to: '/docs/vscode' },
        { label: m.cli, to: '/docs/getting-started' },
        { label: m.hub, to: '/docs/hub' },
        { label: m.docs, to: '/docs' },
      ],
    },
    {
      title: m.learn,
      items: [
        { label: m.quickstarts, to: '/docs/quickstarts' },
        { label: m.cookbooks, to: '/docs/cookbooks' },
        { label: m.localLlm, to: '/docs/local-llm' },
        { label: 'llms.txt', to: '/llms.txt', external: true },
      ],
    },
    {
      title: m.build,
      items: [
        { label: m.skills, to: '/docs/skills' },
        { label: m.shards, to: '/docs/shards' },
        { label: m.integrations, to: '/docs/integrations' },
      ],
    },
    {
      title: m.community,
      items: [
        { label: 'GitHub', to: links.github, external: true },
        { label: m.discussions, to: links.discussions, external: true },
        { label: m.releases, to: links.releases, external: true },
      ],
    },
  ];

  return (
    <footer className="border-t border-white/6">
      <div
        className={cn(
          container,
          'grid grid-cols-2 gap-x-8 gap-y-12 py-14 md:grid-cols-[1.5fr_repeat(4,1fr)]',
        )}
      >
        <div className="col-span-2 md:col-span-1">
          <Mark className="h-9" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-400">{all.pitch}</p>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="text-sm font-medium text-snow">{column.title}</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-400">
              {column.items.map((item) => (
                <li key={item.label}>
                  {item.external ? (
                    <a href={item.to} className="transition-colors hover:text-snow">
                      {item.label}
                    </a>
                  ) : (
                    <SiteLink to={item.to} className="transition-colors hover:text-snow">
                      {item.label}
                    </SiteLink>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/6">
        <div
          className={cn(
            container,
            'flex flex-col gap-2 py-6 text-xs text-ink-500 sm:flex-row sm:items-center sm:justify-between',
          )}
        >
          <p>
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Brokspace. {m.license}
          </p>
          <p className="font-mono tracking-widest uppercase">{all.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
