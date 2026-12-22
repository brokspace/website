/** C4 model level a diagram is drawn at (https://c4model.com). */
export type C4Level = 'context' | 'container' | 'component';

/**
 * What a block is. Each kind has its own color (kinds.ts):
 * people, editor apps, the brok core, the brok-sdk contract, shards, trust and distribution, data stores,
 * systems outside Brokspace, and planned work.
 */
export type C4Kind =
  | 'person'
  | 'app'
  | 'core'
  | 'contract'
  | 'shard'
  | 'trust'
  | 'store'
  | 'external'
  | 'planned';

export interface C4Link {
  label: string;
  /** A site path (/docs/...) or an absolute URL. */
  href: string;
}

export interface C4Element {
  /** Unique in its diagram; relations name it. */
  id: string;
  name: string;
  kind: C4Kind;
  /** One short line under the name, such as "Rust" or "Supabase". */
  tech?: string;
  /** One sentence: what it is. */
  summary: string;
  responsibilities: string[];
  technologies: string[];
  links?: C4Link[];
}

export interface C4Column {
  title: string;
  elements: C4Element[];
}

export interface C4Relation {
  from: string;
  to: string;
  /** What flows, read as "<from> <label> <to>". */
  label: string;
}

export interface C4Diagram {
  id: string;
  level: C4Level;
  title: string;
  /** One or two sentences: the scope of the diagram. */
  description: string;
  /** Left to right: who asks, who answers, what is stored. */
  columns: C4Column[];
  relations: C4Relation[];
}
