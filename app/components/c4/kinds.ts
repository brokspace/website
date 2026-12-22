import type { C4Kind, C4Level } from './types';

export interface KindStyle {
  label: string;
  /** Block classes: a tinted background and a left accent, no outline. */
  block: string;
  /** The legend swatch and the panel badge. */
  swatch: string;
}

export const kindStyles: Record<C4Kind, KindStyle> = {
  person: {
    label: 'Person',
    block: 'border-l-forge-500 bg-forge-500/10 hover:bg-forge-500/20 focus-visible:bg-forge-500/25',
    swatch: 'bg-forge-500',
  },
  app: {
    label: 'Editor or app',
    block: 'border-l-amber-500 bg-amber-500/10 hover:bg-amber-500/20 focus-visible:bg-amber-500/25',
    swatch: 'bg-amber-500',
  },
  core: {
    label: 'brok core',
    block: 'border-l-blue-500 bg-blue-500/10 hover:bg-blue-500/20 focus-visible:bg-blue-500/25',
    swatch: 'bg-blue-500',
  },
  contract: {
    label: 'Public contract',
    block: 'border-l-violet-500 bg-violet-500/10 hover:bg-violet-500/20 focus-visible:bg-violet-500/25',
    swatch: 'bg-violet-500',
  },
  shard: {
    label: 'Shard',
    block: 'border-l-emerald-500 bg-emerald-500/10 hover:bg-emerald-500/20 focus-visible:bg-emerald-500/25',
    swatch: 'bg-emerald-500',
  },
  trust: {
    label: 'Trust and distribution',
    block: 'border-l-rose-500 bg-rose-500/10 hover:bg-rose-500/20 focus-visible:bg-rose-500/25',
    swatch: 'bg-rose-500',
  },
  store: {
    label: 'Data store',
    block: 'border-l-cyan-500 bg-cyan-500/10 hover:bg-cyan-500/20 focus-visible:bg-cyan-500/25',
    swatch: 'bg-cyan-500',
  },
  external: {
    label: 'Outside Brokspace',
    block: 'border-l-zinc-400 bg-zinc-500/10 hover:bg-zinc-500/20 focus-visible:bg-zinc-500/25',
    swatch: 'bg-zinc-400',
  },
  planned: {
    label: 'Planned',
    block:
      'border-l-zinc-400 border-dashed bg-transparent hover:bg-zinc-500/10 focus-visible:bg-zinc-500/20 text-fd-muted-foreground',
    swatch: 'border border-dashed border-zinc-400 bg-transparent',
  },
};

export const levelLabels: Record<C4Level, string> = {
  context: 'C4 · System context',
  container: 'C4 · Containers',
  component: 'C4 · Components',
};
