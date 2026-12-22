import { ArrowDownRight, ArrowUpLeft, ChevronDown, ChevronRight, ExternalLink, X } from 'lucide-react';
import { Fragment, useCallback, useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router';
import { diagrams } from './diagrams';
import { kindStyles, levelLabels } from './kinds';
import type { C4Element, C4Kind, C4Link, C4Diagram as Diagram } from './types';

/**
 * An interactive C4 diagram: blocks in columns, one color per kind. A block opens a details panel (beside the
 * diagram on wide screens, a bottom sheet on small ones); Esc or the close button returns focus to the block.
 * The full text of the diagram is also in a <details> list, so it reads without JavaScript.
 */
export function C4Diagram({ id }: { id: string }) {
  const diagram = diagrams[id];
  if (!diagram) throw new Error(`Unknown C4 diagram "${id}" (app/components/c4/diagrams)`);
  return <DiagramView diagram={diagram} />;
}

function DiagramView({ diagram }: { diagram: Diagram }) {
  const [selected, setSelected] = useState<string | null>(null);
  const panelId = useId();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const blockRefs = useRef(new Map<string, HTMLButtonElement>());
  const elements = diagram.columns.flatMap((c) => c.elements);
  const byId = new Map(elements.map((e) => [e.id, e]));
  const current = selected ? byId.get(selected) : undefined;

  const selectedRef = useRef(selected);
  selectedRef.current = selected;

  const close = useCallback(() => {
    const prev = selectedRef.current;
    setSelected(null);
    if (prev) blockRefs.current.get(prev)?.focus();
  }, []);

  useEffect(() => {
    if (!selected) return;
    headingRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [selected, close]);

  const kinds = [...new Set(elements.map((e) => e.kind))];

  return (
    <figure className="not-prose my-6 rounded-xl border bg-fd-card p-4 text-sm">
      <figcaption className="mb-4">
        <span className="font-mono text-xs text-fd-muted-foreground uppercase tracking-wide">
          {levelLabels[diagram.level]}
        </span>
        <span className="mt-1 block font-semibold text-base text-fd-foreground">{diagram.title}</span>
        <span className="mt-1 block text-fd-muted-foreground">{diagram.description}</span>
      </figcaption>

      <div>
        <ol className="flex flex-col gap-2 md:flex-row md:items-stretch">
          {diagram.columns.map((column, index) => (
            <Fragment key={column.title}>
              {index > 0 && (
                <li aria-hidden className="flex items-center justify-center text-fd-muted-foreground">
                  <ChevronDown className="size-4 md:hidden" />
                  <ChevronRight className="hidden size-4 md:block" />
                </li>
              )}
              <li className="min-w-0 flex-1">
                <h3 className="mb-2 font-medium text-fd-muted-foreground text-xs uppercase tracking-wide">
                  {column.title}
                </h3>
                <ul className="flex flex-col gap-2">
                  {column.elements.map((element) => (
                    <li key={element.id}>
                      <button
                        type="button"
                        ref={(node) => {
                          if (node) blockRefs.current.set(element.id, node);
                          else blockRefs.current.delete(element.id);
                        }}
                        aria-expanded={selected === element.id}
                        aria-controls={panelId}
                        onClick={() => setSelected(selected === element.id ? null : element.id)}
                        className={`c4-block w-full rounded-md border-l-4 px-3 py-2 text-left outline-none transition-colors ${kindStyles[element.kind].block} ${selected === element.id ? 'font-semibold' : ''}`}
                      >
                        <span className="block font-medium text-fd-foreground">{element.name}</span>
                        {element.tech && (
                          <span className="block font-mono text-fd-muted-foreground text-xs">
                            {element.tech}
                          </span>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              </li>
            </Fragment>
          ))}
        </ol>

        <section
          id={panelId}
          aria-label="Block details"
          hidden={!current}
          className="fixed inset-x-0 bottom-0 z-50 max-h-[70vh] overflow-y-auto rounded-t-xl border-t bg-fd-popover p-4 shadow-2xl md:inset-x-auto md:top-0 md:right-0 md:max-h-none md:w-96 md:rounded-none md:border-t-0 md:border-l"
        >
          {current && (
            <Details
              element={current}
              diagram={diagram}
              byId={byId}
              headingRef={headingRef}
              onClose={close}
              onSelect={setSelected}
            />
          )}
        </section>
      </div>

      <Legend kinds={kinds} />

      <details className="mt-3 text-fd-muted-foreground">
        <summary className="cursor-pointer rounded px-1 outline-none focus-visible:bg-fd-accent">
          Text description
        </summary>
        <TextDescription diagram={diagram} byId={byId} />
      </details>
    </figure>
  );
}

function Details({
  element,
  diagram,
  byId,
  headingRef,
  onClose,
  onSelect,
}: {
  element: C4Element;
  diagram: Diagram;
  byId: Map<string, C4Element>;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onClose: () => void;
  onSelect: (id: string) => void;
}) {
  const outgoing = diagram.relations.filter((r) => r.from === element.id);
  const incoming = diagram.relations.filter((r) => r.to === element.id);
  return (
    <div>
      <div className="flex items-start justify-between gap-2">
        <div>
          <KindBadge kind={element.kind} />
          <h4
            ref={headingRef}
            tabIndex={-1}
            className="mt-1 font-semibold text-base text-fd-foreground outline-none"
          >
            {element.name}
          </h4>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="rounded-md p-1 text-fd-muted-foreground outline-none hover:bg-fd-accent focus-visible:bg-fd-accent"
        >
          <X className="size-4" />
        </button>
      </div>
      <p className="mt-2 text-fd-foreground">{element.summary}</p>
      <Section title="Responsibilities" items={element.responsibilities} />
      <Section title="Technologies" items={element.technologies} />
      {(outgoing.length > 0 || incoming.length > 0) && (
        <>
          <h5 className="mt-3 font-medium text-fd-muted-foreground text-xs uppercase">Relations</h5>
          <ul className="mt-1 space-y-1">
            {outgoing.map((r) => (
              <RelationItem
                key={`o-${r.to}`}
                icon="out"
                label={r.label}
                other={byId.get(r.to)}
                onSelect={onSelect}
              />
            ))}
            {incoming.map((r) => (
              <RelationItem
                key={`i-${r.from}`}
                icon="in"
                label={`${byId.get(r.from)?.name} ${r.label} this`}
                other={byId.get(r.from)}
                onSelect={onSelect}
              />
            ))}
          </ul>
        </>
      )}
      {element.links && element.links.length > 0 && (
        <>
          <h5 className="mt-3 font-medium text-fd-muted-foreground text-xs uppercase">Links</h5>
          <ul className="mt-1 space-y-1">
            {element.links.map((link) => (
              <li key={link.href}>
                <DocLink link={link} />
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

function RelationItem({
  icon,
  label,
  other,
  onSelect,
}: {
  icon: 'in' | 'out';
  label: string;
  other?: C4Element;
  onSelect: (id: string) => void;
}) {
  if (!other) return null;
  const Icon = icon === 'out' ? ArrowDownRight : ArrowUpLeft;
  return (
    <li>
      <button
        type="button"
        onClick={() => onSelect(other.id)}
        className="flex w-full items-start gap-1.5 rounded px-1 py-0.5 text-left outline-none hover:bg-fd-accent focus-visible:bg-fd-accent"
      >
        <Icon aria-hidden className="mt-0.5 size-3.5 shrink-0 text-fd-muted-foreground" />
        <span>{icon === 'out' ? `${label} ${other.name}` : label}</span>
      </button>
    </li>
  );
}

function Section({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <>
      <h5 className="mt-3 font-medium text-fd-muted-foreground text-xs uppercase">{title}</h5>
      <ul className="mt-1 list-disc space-y-0.5 pl-5">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  );
}

function DocLink({ link }: { link: C4Link }) {
  const className =
    'inline-flex items-center gap-1 rounded px-1 text-fd-primary underline-offset-2 outline-none hover:underline focus-visible:bg-fd-accent';
  if (link.href.startsWith('/')) {
    return (
      <Link to={link.href} className={className}>
        {link.label}
      </Link>
    );
  }
  return (
    <a href={link.href} className={className} target="_blank" rel="noreferrer noopener">
      {link.label}
      <ExternalLink aria-hidden className="size-3" />
    </a>
  );
}

function KindBadge({ kind }: { kind: C4Kind }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-fd-muted-foreground text-xs">
      <span aria-hidden className={`size-2.5 rounded-sm ${kindStyles[kind].swatch}`} />
      {kindStyles[kind].label}
    </span>
  );
}

function Legend({ kinds }: { kinds: C4Kind[] }) {
  return (
    <ul aria-label="Legend" className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
      {kinds.map((kind) => (
        <li key={kind}>
          <KindBadge kind={kind} />
        </li>
      ))}
    </ul>
  );
}

function TextDescription({ diagram, byId }: { diagram: Diagram; byId: Map<string, C4Element> }) {
  return (
    <div className="mt-2 space-y-3">
      {diagram.columns.map((column) => (
        <div key={column.title}>
          <p className="font-medium text-fd-foreground">{column.title}</p>
          <ul className="list-disc pl-5">
            {column.elements.map((e) => (
              <li key={e.id}>
                <strong className="text-fd-foreground">{e.name}</strong> ({kindStyles[e.kind].label}
                {e.tech ? `, ${e.tech}` : ''}): {e.summary}
                {e.technologies.length > 0 && ` Technologies: ${e.technologies.join(', ')}.`}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div>
        <p className="font-medium text-fd-foreground">Relations</p>
        <ul className="list-disc pl-5">
          {diagram.relations.map((r) => (
            <li key={`${r.from}-${r.to}-${r.label}`}>
              {byId.get(r.from)?.name} {r.label} {byId.get(r.to)?.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
