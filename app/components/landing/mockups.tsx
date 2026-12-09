/**
 * Animated illustrations of the Brokspace extension, drawn with HTML and CSS
 * (no video, a few kilobytes). Each scene is a timeline: `t` is the time in
 * milliseconds since the scene started, and every element appears at a fixed
 * time. They are illustrations with sample data, labelled as such on the
 * page; swap one for a real recording in `use-cases.tsx` (`media`).
 *
 * The server renders the final frame, so the page reads well without
 * JavaScript and with reduced motion, where the scenes do not move.
 */
import {
  Check,
  ChevronRight,
  Files,
  GitBranch,
  History,
  Paperclip,
  Plus,
  Search,
  SendHorizontal,
  Settings,
  Sparkles,
} from 'lucide-react';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/cn';

const HOLD_MS = 3200;

/** Where a scene starts: its final frame (rendered on the server) or its first one. */
export type Start = 'end' | 'begin';

/** Milliseconds into a looping scene of `total` ms, paused off screen. */
export function useTimeline(total: number, start: Start = 'end') {
  const [t, setT] = useState(total);
  useEffect(() => {
    if (start === 'begin' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) setT(0);
  }, [start]);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    if (ref.current) observer.observe(ref.current);
    let last = performance.now();
    let id = requestAnimationFrame(function tick(now) {
      const step = Math.min(now - last, 100);
      last = now;
      if (visible && document.visibilityState === 'visible') {
        setT((value) => (value + step > total + HOLD_MS ? 0 : value + step));
      }
      id = requestAnimationFrame(tick);
    });
    return () => {
      cancelAnimationFrame(id);
      observer.disconnect();
    };
  }, [total]);

  return { t, ref };
}

/** The first `n` characters of `text`, typed from `start` at `speed` ms per character. */
function typed(text: string, t: number, start: number, speed = 38) {
  return text.slice(0, Math.max(0, Math.floor((t - start) / speed)));
}

function Appear({
  at,
  t,
  children,
  className,
}: {
  at: number;
  t: number;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'transition-[opacity,transform] duration-300',
        t >= at ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-1 opacity-0',
        className,
      )}
    >
      {children}
    </div>
  );
}

function Caret({ on = true }: { on?: boolean }) {
  if (!on) return null;
  return (
    <span
      aria-hidden="true"
      className="ml-px inline-block h-[1.05em] w-px translate-y-[0.18em] animate-caret bg-forge"
    />
  );
}

/* ------------------------------------------------------------------ */
/* The window and the workbench                                        */

export function Window({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl border border-white/10 bg-[#0D1116] text-left shadow-[0_40px_120px_-40px_rgba(255,138,61,0.35),0_0_0_1px_rgba(0,0,0,0.6)]',
        className,
      )}
    >
      <div className="relative flex h-9 items-center border-b border-white/8 px-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </div>
        <span className="absolute inset-x-16 truncate text-center font-mono text-[11px] text-ink-400">
          {title}
        </span>
      </div>
      {children}
    </div>
  );
}

type Token = [string, string?];
const kw = 'text-[#C792EA]';
const fn = 'text-[#9CC8FF]';
const str = 'text-[#C3E88D]';
const com = 'text-ink-500';

function Code({
  lines,
  from = 1,
  highlight,
}: {
  lines: Token[][];
  from?: number;
  highlight?: [number, number];
}) {
  return (
    <div className="py-3 font-mono text-[11.5px] leading-[1.75] text-ink-200">
      {lines.map((line, i) => {
        const n = from + i;
        const lit = highlight && n >= highlight[0] && n <= highlight[1];
        return (
          <div
            // biome-ignore lint/suspicious/noArrayIndexKey: static lines
            key={i}
            className={cn('flex whitespace-pre pr-3 transition-colors duration-500', lit && 'bg-forge/12')}
          >
            <span className="w-9 shrink-0 pr-3 text-right text-ink-500 select-none">{n}</span>
            <span>
              {line.map(([text, className], j) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: static tokens
                <span key={j} className={className}>
                  {text}
                </span>
              ))}
            </span>
          </div>
        );
      })}
    </div>
  );
}

const SESSION_TS: Token[][] = [
  [['import', kw], [' { api, store } '], ['from', kw], [" './client'", str], [';']],
  [],
  [['/** Exchanges a refresh token for a new session. */', com]],
  [['export async function ', kw], ['refreshSession', fn], ['(token: string) {']],
  [
    ['  const', kw],
    [' { data } = '],
    ['await', kw],
    [' api.'],
    ['post', fn],
    ['('],
    ["'/auth/refresh'", str],
    [', { token });'],
  ],
  [['  return', kw], [' store.'], ['save', fn], ['(data);']],
  [['}']],
  [],
  [['export function ', kw], ['isExpired', fn], ['(session: Session) {']],
  [['  return', kw], [' session.expiresAt <= Date.'], ['now', fn], ['();']],
  [['}']],
];

/** VS Code's layout: activity bar, a side view or the editor, and the Brokspace panel on the right. */
function Workbench({
  file,
  side,
  editor,
  panel,
  overlay,
  active = 'files',
}: {
  file: string;
  side?: ReactNode;
  editor: ReactNode;
  panel?: ReactNode;
  overlay?: ReactNode;
  active?: 'files' | 'scm';
}) {
  return (
    <div className="relative flex h-[380px] text-[12px] sm:h-[420px]">
      <div className="hidden w-10 shrink-0 flex-col items-center gap-4 border-r border-white/6 bg-[#0B0E12] pt-3 text-ink-500 sm:flex">
        <Files className={cn('size-4', active === 'files' && 'text-snow')} />
        <Search className="size-4" />
        <GitBranch className={cn('size-4', active === 'scm' && 'text-snow')} />
      </div>
      {side && (
        <div className="hidden w-48 shrink-0 border-r border-white/6 bg-[#0F1318] md:block">{side}</div>
      )}
      <div
        className={cn(
          'min-w-0 flex-1 flex-col',
          side && panel ? 'hidden' : panel ? 'hidden sm:flex' : 'flex',
        )}
      >
        <div className="flex h-8 shrink-0 items-center border-b border-white/6 bg-[#0B0E12]">
          <span className="flex h-full items-center border-r border-white/6 border-t border-t-forge bg-[#0D1116] px-3 font-mono text-[11px] text-snow">
            {file}
          </span>
        </div>
        <div className="min-h-0 flex-1 overflow-hidden">{editor}</div>
      </div>
      {panel && (
        <div
          className={cn(
            'flex w-full flex-col border-l border-white/6 bg-[#11151A]',
            side ? 'min-w-0 flex-1' : 'shrink-0 sm:w-[46%]',
          )}
        >
          {panel}
        </div>
      )}
      {overlay}
    </div>
  );
}

/** The Brokspace chat view: tabs, messages and the message box. */
function ChatPanel({
  children,
  input,
  model = 'qwen2.5-coder:7b',
  workspace = 'acme-web',
}: {
  children: ReactNode;
  input: ReactNode;
  model?: string;
  workspace?: string;
}) {
  return (
    <>
      <div className="flex h-8 shrink-0 items-center gap-4 border-b border-white/6 px-3 text-[11px] text-ink-400">
        <span className="flex h-full items-center gap-1.5 border-b border-forge text-snow">Assistant</span>
        <History className="size-3.5" aria-hidden="true" />
        <Settings className="size-3.5" aria-hidden="true" />
        <span className="ml-auto font-medium text-snow">{workspace}</span>
      </div>
      <div className="min-h-0 flex-1 space-y-2.5 overflow-hidden p-3">{children}</div>
      <div className="m-2 rounded-lg border border-white/10 bg-[#0B0E12] p-2">
        <div className="min-h-[2.4em] px-1 text-[12px] text-snow">{input}</div>
        <div className="mt-1 flex items-center gap-2 text-ink-400">
          <Plus className="size-3.5" aria-hidden="true" />
          <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[10px]">
            Default
          </span>
          <span className="ml-auto rounded-full border border-white/10 px-2 py-0.5 font-mono text-[10px]">
            {model}
          </span>
          <SendHorizontal className="size-3.5 text-forge" aria-hidden="true" />
        </div>
      </div>
    </>
  );
}

function UserBubble({ children }: { children: ReactNode }) {
  return (
    <div className="ml-auto w-fit max-w-[85%] rounded-lg border border-white/12 bg-white/[0.04] px-2.5 py-1.5 text-snow">
      {children}
    </div>
  );
}

function Meta({ children }: { children: ReactNode }) {
  return <p className="flex items-center gap-1 text-[11px] text-ink-400">{children}</p>;
}

function Source({ path, lines, symbol }: { path: string; lines: string; symbol?: string }) {
  return (
    <p className="flex items-baseline gap-1.5 font-mono text-[11px]">
      <span className="text-forge-300">
        {path}:{lines}
      </span>
      {symbol && <span className="truncate text-ink-400">· {symbol}</span>}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* Scenes                                                              */

const ASK_Q = 'How does the refresh flow work?';
const ASK_A =
  'The client posts its refresh token to /auth/refresh. refreshSession saves the new session, and AuthService.refresh rotates the token, so a stolen one works only once.';

export function AskScene({ start }: { start?: Start }) {
  const q = ASK_Q.length * 38;
  const a0 = q + 1500;
  const total = a0 + ASK_A.length * 14 + 1400;
  const { t, ref } = useTimeline(total, start);
  const sent = t >= q + 400;
  const streamed = sent ? ASK_A.slice(0, Math.max(0, Math.floor((t - a0) / 14))) : '';
  return (
    <div ref={ref}>
      <Window title="acme-web · Visual Studio Code">
        <Workbench
          file="session.ts"
          editor={<Code lines={SESSION_TS} highlight={t >= a0 + ASK_A.length * 14 ? [4, 7] : undefined} />}
          panel={
            <ChatPanel
              input={
                sent ? (
                  <span className="text-ink-500">Ask or search, / commands, # shards, @ context</span>
                ) : (
                  <>
                    {typed(ASK_Q, t, 0)}
                    <Caret />
                  </>
                )
              }
            >
              <Appear at={q + 400} t={t}>
                <UserBubble>{ASK_Q}</UserBubble>
              </Appear>
              <Appear at={q + 800} t={t}>
                <Meta>
                  <Paperclip className="size-3" aria-hidden="true" /> Context: src/auth/session.ts
                </Meta>
                <Meta>
                  <ChevronRight className="size-3" aria-hidden="true" /> Activity: 3 steps
                </Meta>
              </Appear>
              <p className="leading-relaxed text-ink-200">
                {streamed}
                <Caret on={sent && streamed.length > 0 && streamed.length < ASK_A.length} />
              </p>
              <Appear at={a0 + ASK_A.length * 14 + 200} t={t} className="space-y-1">
                <p className="text-[10px] tracking-widest text-ink-500 uppercase">Sources</p>
                <Source path="session.ts" lines="4-7" symbol="refreshSession" />
                <Source path="auth.service.ts" lines="58-91" symbol="refresh" />
              </Appear>
            </ChatPanel>
          }
        />
      </Window>
    </div>
  );
}

const ACROSS_Q = 'where do we refresh tokens';
const ACROSS_HITS: Hit[] = [
  ['acme-web', 'src/auth/session.ts', '4-7', 'refreshSession'],
  ['acme-api', 'src/auth/auth.controller.ts', '40-52', 'AuthController.refresh'],
  ['acme-api', 'src/auth/auth.service.ts', '58-91', 'AuthService.refresh'],
  ['shared-lib', 'src/http/retry.ts', '12-30', 'withTokenRefresh'],
];

function MembersView({ t, at }: { t: number; at: number }) {
  const members: [string, string][] = [
    ['acme-web', 'this workspace'],
    ['acme-api', 'member'],
    ['shared-lib', 'member'],
  ];
  return (
    <div className="p-3">
      <p className="text-[10px] font-semibold tracking-widest text-ink-400 uppercase">Meta Workspace</p>
      <ul className="mt-2 space-y-1.5">
        {members.map(([name, rel], i) => (
          <li key={name}>
            <Appear at={at + i * 250} t={t} className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-forge" />
              <span className="text-snow">{name}</span>
              <span className="ml-auto font-mono text-[10px] text-ink-500">{rel}</span>
            </Appear>
          </li>
        ))}
      </ul>
    </div>
  );
}

type Hit = [string | null, string, string, string];

/** The Brokspace: Search quick pick over the editor, typing a question and listing hits. */
function QuickPickScene({
  start,
  query,
  hits,
  side,
  title,
  highlight,
}: {
  start?: Start;
  query: string;
  hits: Hit[];
  side?: boolean;
  title: string;
  highlight?: [number, number];
}) {
  const q0 = 900;
  const r0 = q0 + query.length * 38 + 300;
  const total = r0 + hits.length * 260 + 900;
  const { t, ref } = useTimeline(total, start);
  return (
    <div ref={ref}>
      <Window title={title}>
        <Workbench
          file="session.ts"
          side={side ? <MembersView t={t} at={0} /> : undefined}
          editor={<Code lines={SESSION_TS} highlight={t >= total - 500 ? highlight : undefined} />}
          overlay={
            <div className="absolute inset-x-2 top-2 z-10 rounded-lg border border-white/12 bg-[#161B22] shadow-2xl sm:right-[4%] sm:left-[10%] sm:mx-auto sm:max-w-[560px]">
              <div className="flex items-center gap-2 border-b border-white/8 px-3 py-2">
                <Search className="size-3.5 text-forge" aria-hidden="true" />
                <span className="text-snow">
                  {typed(query, t, q0)}
                  <Caret />
                </span>
              </div>
              <ul className="py-1">
                {hits.map(([repo, path, lines, symbol], i) => (
                  <li key={path}>
                    <Appear
                      at={r0 + i * 260}
                      t={t}
                      className={cn('flex items-center gap-2 px-3 py-1.5', i === 0 && 'bg-forge/10')}
                    >
                      {repo && (
                        <span className="shrink-0 rounded border border-white/12 px-1.5 font-mono text-[10px] text-mist">
                          {repo}
                        </span>
                      )}
                      <span className="truncate font-mono text-[11px] text-forge-300">
                        {path}:{lines}
                      </span>
                      <span className="ml-auto hidden truncate text-[11px] text-ink-400 sm:inline">
                        {symbol}
                      </span>
                    </Appear>
                  </li>
                ))}
              </ul>
            </div>
          }
        />
      </Window>
    </div>
  );
}

export function AcrossScene({ start }: { start?: Start }) {
  return (
    <QuickPickScene
      start={start}
      query={ACROSS_Q}
      hits={ACROSS_HITS}
      side
      highlight={[4, 7]}
      title="acme-web · Visual Studio Code"
    />
  );
}

const DIFF: Token[][] = [
  [['  async ', kw], ['refresh', fn], ['(token: string) {']],
  [['    const', kw], [' user = '], ['await', kw], [' this.'], ['verify', fn], ['(token);']],
  [['+   user.tokenVersion += 1;', 'text-[#7FD99A]']],
  [
    ['+   await', 'text-[#7FD99A]'],
    [' this.users.', 'text-[#7FD99A]'],
    ['save', 'text-[#7FD99A]'],
    ['(user);', 'text-[#7FD99A]'],
  ],
  [['    return', kw], [' this.'], ['issue', fn], ['(user);']],
  [['  }']],
];

const COMMIT = 'feat(auth): rotate refresh tokens on every use';

export function ReviewScene({ start }: { start?: Start }) {
  const cmd = '/review staged';
  const sent = cmd.length * 45 + 300;
  const f0 = sent + 1300;
  const c0 = f0 + 2200;
  const total = c0 + COMMIT.length * 32 + 800;
  const { t, ref } = useTimeline(total, start);
  return (
    <div ref={ref}>
      <Window title="acme-api · Visual Studio Code">
        <Workbench
          file="auth.service.ts"
          active="scm"
          side={
            <div className="p-3">
              <p className="text-[10px] font-semibold tracking-widest text-ink-400 uppercase">
                Source Control
              </p>
              <div className="mt-2 flex items-start gap-1.5 rounded border border-white/10 bg-[#0B0E12] p-2">
                <span className="min-h-[3.2em] flex-1 text-[11px] leading-snug text-snow">
                  {t >= c0 ? typed(COMMIT, t, c0, 32) : <span className="text-ink-500">Message</span>}
                  {t >= c0 && <Caret on={t < c0 + COMMIT.length * 32} />}
                </span>
                <Sparkles
                  className={cn('size-3.5 shrink-0', t >= c0 - 300 ? 'text-forge' : 'text-ink-500')}
                  aria-hidden="true"
                />
              </div>
              <p className="mt-3 text-[10px] tracking-widest text-ink-500 uppercase">Staged changes</p>
              <p className="mt-1 font-mono text-[11px] text-mist">M auth.service.ts</p>
            </div>
          }
          editor={<Code lines={DIFF} from={58} />}
          panel={
            <ChatPanel
              workspace="acme-api"
              input={
                t >= sent ? (
                  <span className="text-ink-500">Ask or search, / commands, # shards, @ context</span>
                ) : (
                  <>
                    {typed(cmd, t, 0, 45)}
                    <Caret />
                  </>
                )
              }
            >
              <Appear at={sent} t={t}>
                <UserBubble>
                  <span className="font-mono">{cmd}</span>
                </UserBubble>
              </Appear>
              <Appear at={sent + 500} t={t}>
                <Meta>
                  <ChevronRight className="size-3" aria-hidden="true" /> Activity: reviewed 1 staged file
                </Meta>
              </Appear>
              <Appear at={f0} t={t} className="rounded-md border border-white/8 p-2">
                <p className="text-snow">
                  <span className="mr-1.5 rounded bg-forge/15 px-1 text-[10px] text-forge-300">question</span>
                  Old sessions stay valid until the access token expires.
                </p>
                <Source path="auth.service.ts" lines="60-61" />
              </Appear>
              <Appear at={f0 + 700} t={t} className="rounded-md border border-white/8 p-2">
                <p className="text-snow">
                  <span className="mr-1.5 rounded bg-white/8 px-1 text-[10px] text-mist">test</span>
                  No test covers a replayed refresh token.
                </p>
              </Appear>
            </ChatPanel>
          }
        />
      </Window>
    </div>
  );
}

const PROFILE_TS: Token[][] = [
  [['export async function ', kw], ['loadProfile', fn], ['(id: string) {']],
  [['  const', kw], [' cached = '], ['await', kw], [' redis.'], ['get', fn], ["('profile:' + id);"]],
  [['  if', kw], [' (cached) '], ['return', kw], [' JSON.'], ['parse', fn], ['(cached);']],
  [['  const', kw], [' profile = '], ['await', kw], [' db.profiles.'], ['find', fn], ['(id);']],
  [
    ['  await', kw],
    [' redis.'],
    ['set', fn],
    ["('profile:' + id, JSON."],
    ['stringify', fn],
    ['(profile), '],
    ["'EX'", str],
    [', 300);'],
  ],
  [['  return', kw], [' profile;']],
  [['}']],
];

const MEMORY = 'Profiles are cached for 5 minutes';

export function MemoryScene({ start }: { start?: Start }) {
  const i0 = 900;
  const saved = i0 + MEMORY.length * 40 + 500;
  const q0 = saved + 1600;
  const total = q0 + 2600;
  const { t, ref } = useTimeline(total, start);
  return (
    <div ref={ref}>
      <Window title="acme-api · Visual Studio Code">
        <Workbench
          file="profile.service.ts"
          side={
            <div className="p-3">
              <p className="text-[10px] font-semibold tracking-widest text-ink-400 uppercase">Memory</p>
              <Appear at={saved + 300} t={t} className="mt-2 rounded border border-forge/30 bg-forge/8 p-2">
                <p className="text-[11px] text-snow">{MEMORY}</p>
                <p className="mt-0.5 font-mono text-[10px] text-ink-400">decision · profile.service.ts:1-7</p>
              </Appear>
              <div className="mt-2 rounded border border-white/8 p-2">
                <p className="text-[11px] text-mist">Orders are idempotent per cart id</p>
                <p className="mt-0.5 font-mono text-[10px] text-ink-500">fact · shared</p>
              </div>
            </div>
          }
          editor={<Code lines={PROFILE_TS} from={1} highlight={t >= 300 ? [1, 7] : undefined} />}
          panel={
            <ChatPanel
              workspace="acme-api"
              input={<span className="text-ink-500">Ask or search, / commands, # shards, @ context</span>}
            >
              <Appear at={q0} t={t}>
                <UserBubble>How long are profiles cached?</UserBubble>
              </Appear>
              <Appear at={q0 + 900} t={t}>
                <p className="leading-relaxed text-ink-200">
                  Five minutes: loadProfile stores each profile in Redis with a 300 second expiry. Your team
                  decided to invalidate it on profile updates.
                </p>
              </Appear>
              <Appear at={q0 + 1400} t={t} className="space-y-1">
                <p className="text-[10px] tracking-widest text-ink-500 uppercase">Sources</p>
                <Source path="profile.service.ts" lines="1-7" symbol="loadProfile" />
                <p className="font-mono text-[11px] text-mist">memory · {MEMORY}</p>
              </Appear>
            </ChatPanel>
          }
          overlay={
            <div
              className={cn(
                'absolute inset-x-2 top-2 z-10 rounded-lg border border-white/12 bg-[#161B22] p-2 shadow-2xl transition-opacity duration-300 sm:inset-x-auto sm:left-[22%] sm:w-[min(440px,60%)]',
                t >= i0 - 300 && t < saved ? 'opacity-100' : 'pointer-events-none opacity-0',
              )}
            >
              <p className="px-1 pb-1.5 text-[11px] text-ink-400">
                What should Brokspace remember? One line: a decision, a fact, a convention.
              </p>
              <div className="rounded border border-forge/50 bg-[#0B0E12] px-2 py-1 text-snow">
                {typed(MEMORY, t, i0, 40)}
                <Caret />
              </div>
            </div>
          }
        />
        <div
          className={cn(
            'absolute right-3 bottom-3 flex items-center gap-2 rounded-md border border-white/10 bg-[#161B22] px-3 py-2 text-[11px] text-snow shadow-xl transition-opacity duration-300',
            t >= saved && t < q0 ? 'opacity-100' : 'opacity-0',
          )}
        >
          <Check className="size-3.5 text-forge" aria-hidden="true" /> Memory saved
        </div>
      </Window>
    </div>
  );
}
