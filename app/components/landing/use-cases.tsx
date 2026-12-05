import { ArrowRight, Film, Sparkles } from 'lucide-react';
import { type ComponentType, useState } from 'react';
import { Link } from 'react-router';
import { cn } from '@/lib/cn';
import { localize } from '@/lib/i18n';
import type { Messages } from '@/lib/messages';
import { useLang, useMessages } from '@/lib/use-lang';
import { AcrossScene, AskScene, MemoryScene, ReviewScene, type Start } from './mockups';

type Id = keyof Messages['useCases']['items'];

/**
 * The use cases of the home page, in order. Each shows either a real
 * recording (`media`) or an animated illustration (`Scene`).
 *
 * To swap an illustration for a recording: put the file in public/media/
 * (an MP4 or WebM loop, or a GIF) and set `media`, for example
 * `media: { src: '/media/use-case-ask.mp4', alt: '...', width: 1280, height: 800 }`.
 * The `Scene` is then ignored and the caption says "Real recording".
 */
const USE_CASES: {
  id: Id;
  docs: string;
  media?: { src: string; alt: string; width: number; height: number };
  Scene?: ComponentType<{ start?: Start }>;
}[] = [
  {
    id: 'search',
    docs: '/docs/quickstarts/editor',
    media: {
      src: '/media/vscode-search.gif',
      alt: 'Brokspace: Search in VS Code. A question is typed, results appear as you type, and picking one opens the matching lines.',
      width: 1000,
      height: 563,
    },
  },
  { id: 'ask', docs: '/docs/quickstarts/editor', Scene: AskScene },
  { id: 'across', docs: '/docs/cookbooks/search-across-repositories', Scene: AcrossScene },
  { id: 'review', docs: '/docs/cookbooks/review-and-commit', Scene: ReviewScene },
  { id: 'memory', docs: '/docs/cookbooks/memory-and-handover', Scene: MemoryScene },
];

function Media({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  if (/\.(mp4|webm)$/.test(src)) {
    return (
      <video
        src={src}
        aria-label={alt}
        width={width}
        height={height}
        autoPlay
        muted
        loop
        playsInline
        className="h-auto w-full rounded-xl border border-white/10"
      />
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      className="h-auto w-full rounded-xl border border-white/10 shadow-[0_40px_120px_-40px_rgba(255,138,61,0.35)]"
    />
  );
}

export function UseCases() {
  const lang = useLang();
  const m = useMessages().useCases;
  const [active, setActive] = useState<Id>('search');
  const current = USE_CASES.find((u) => u.id === active) ?? USE_CASES[0];
  const item = m.items[current.id];
  const Scene = current.Scene;

  return (
    <div className="mt-12">
      <div
        role="tablist"
        aria-label={m.tabs}
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {USE_CASES.map((u) => (
          <button
            key={u.id}
            type="button"
            role="tab"
            id={`use-case-${u.id}`}
            aria-selected={u.id === active}
            aria-controls="use-case-panel"
            onClick={() => setActive(u.id)}
            className={cn(
              'shrink-0 rounded-full border px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-forge',
              u.id === active
                ? 'border-forge/60 bg-forge/12 text-snow'
                : 'border-white/10 text-mist hover:border-white/20 hover:text-snow',
            )}
          >
            {m.items[u.id].tab}
          </button>
        ))}
      </div>

      <div
        id="use-case-panel"
        role="tabpanel"
        aria-labelledby={`use-case-${current.id}`}
        className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)] lg:items-center"
      >
        <div key={current.id} className="animate-rise">
          <h3 className="text-2xl font-semibold tracking-[-0.025em] text-balance sm:text-3xl">
            {item.title}
          </h3>
          <p className="mt-4 leading-relaxed text-mist">{item.body}</p>
          <p className="mt-6 font-mono text-[11px] tracking-widest text-ink-400 uppercase">{m.examples}</p>
          <ul className="mt-3 space-y-2">
            {item.examples.map((example) => (
              <li
                key={example}
                className="rounded-lg border border-white/8 bg-white/[0.03] px-3 py-2 font-mono text-[12.5px] text-ink-200"
              >
                {example}
              </li>
            ))}
          </ul>
          <Link
            to={localize(lang, current.docs)}
            className="mt-6 inline-flex items-center gap-1.5 font-medium text-forge hover:underline"
          >
            {m.howTo}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <figure key={`${current.id}-media`} className="min-w-0 animate-rise [animation-delay:80ms]">
          {current.media ? <Media {...current.media} /> : Scene && <Scene start="begin" />}
          <figcaption className="mt-3 flex items-center gap-1.5 text-xs text-ink-400">
            {current.media ? (
              <Film className="size-3.5" aria-hidden="true" />
            ) : (
              <Sparkles className="size-3.5" aria-hidden="true" />
            )}
            {current.media ? m.recording : m.illustration}
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
