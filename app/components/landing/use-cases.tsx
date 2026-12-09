import { ArrowRight, Film, Sparkles } from 'lucide-react';
import { type ComponentType, useState } from 'react';
import { Link } from 'react-router';
import { cn } from '@/lib/cn';
import { localize } from '@/lib/i18n';
import type { Messages } from '@/lib/messages';
import { useLang, useMessages } from '@/lib/use-lang';
import { AcrossScene, AskScene, MemoryScene, ReviewScene, type Start } from './mockups';
import { type Clip, Recording } from './recording';

type Id = keyof Messages['useCases']['items'];

/**
 * The use cases of the home page, in order. Each shows either a recording of
 * the extension (`clip`, files in public/media/, see `Recording`) or an
 * animated illustration (`Scene`).
 *
 * The recordings show the real extension in VS Code. Their answers come from
 * a stand-in model with sample answers, so they are captioned as
 * illustrations with sample data; set `real: true` only for a clip recorded
 * with a real model.
 */
const USE_CASES: {
  id: Id;
  docs: string;
  clip?: Clip & { real?: boolean };
  Scene?: ComponentType<{ start?: Start }>;
}[] = [
  {
    id: 'search',
    docs: '/docs/quickstarts/editor',
    clip: {
      name: 'use-case-search',
      alt: 'Searching by meaning in VS Code. Ctrl+Alt+F switches the message box to Search, "where do we refresh tokens" is sent, the first result is rotateRefreshToken even though the query shares no word with it, and picking it opens those lines.',
      width: 1440,
      height: 900,
    },
  },
  {
    id: 'ask',
    docs: '/docs/quickstarts/editor',
    Scene: AskScene,
    clip: {
      name: 'use-case-ask',
      alt: 'Asking about selected code in the Brokspace chat. The requireSession function is attached with @selection, "What can make this return 401?" is answered with three checks and its sources, and selecting a source opens its lines.',
      width: 1440,
      height: 900,
    },
  },
  {
    id: 'across',
    docs: '/docs/cookbooks/search-across-repositories',
    Scene: AcrossScene,
    clip: {
      name: 'use-case-across',
      alt: 'In larkspur-web, Brokspace: Link a Workspace links ../larkspur-api from the Command Palette. A search for "refresh the token on 401" then returns results from both repositories, those from the linked one marked @larkspur-api, and selecting one opens the file from larkspur-api.',
      width: 1440,
      height: 900,
    },
  },
  {
    id: 'review',
    docs: '/docs/cookbooks/review-and-commit',
    Scene: ReviewScene,
    clip: {
      name: 'use-case-review',
      alt: 'Reviewing a staged change. /review staged in the Brokspace chat lists findings with severity, file and line and ends with a verdict, then Write Commit Message in Source Control fills in the commit message.',
      width: 1440,
      height: 900,
    },
  },
  {
    id: 'memory',
    docs: '/docs/cookbooks/memory-and-handover',
    Scene: MemoryScene,
    clip: {
      name: 'use-case-memory',
      alt: 'Saving a decision as a memory. Two lines of code are selected, Ctrl+Alt+M opens the prompt, the note is saved as a shared decision, and a later question about the profile cache is answered citing that memory.',
      width: 1440,
      height: 900,
    },
  },
];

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
          {current.clip ? (
            <Recording
              clip={current.clip}
              className="shadow-[0_40px_120px_-40px_rgba(255,138,61,0.35)]"
              fallback={Scene && <Scene start="begin" />}
            />
          ) : (
            Scene && <Scene start="begin" />
          )}
          <figcaption className="mt-3 flex items-center gap-1.5 text-xs text-ink-400">
            {current.clip ? (
              <Film className="size-3.5" aria-hidden="true" />
            ) : (
              <Sparkles className="size-3.5" aria-hidden="true" />
            )}
            {current.clip?.real ? m.recording : current.clip ? m.sample : m.illustration}
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
