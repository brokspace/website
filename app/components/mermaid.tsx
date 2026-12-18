import { useEffect, useId, useRef, useState } from 'react';

/**
 * Renders a Mermaid diagram in the browser. The source stays visible until the diagram is drawn, and when it fails.
 * The SVG comes from Mermaid with securityLevel 'strict', from our own docs.
 */
export function Mermaid({ chart }: { chart: string }) {
  const id = `mermaid-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const ref = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const { default: mermaid } = await import('mermaid');
      const dark = document.documentElement.classList.contains('dark');
      mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: dark ? 'dark' : 'default' });
      try {
        const { svg } = await mermaid.render(id, chart);
        if (cancelled || !ref.current) return;
        ref.current.innerHTML = svg;
        setDrawn(true);
      } catch {
        // Leave the source visible.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [chart, id]);

  return (
    <>
      <div
        ref={ref}
        className="my-6 flex justify-center overflow-x-auto [&_svg]:max-w-full"
        hidden={!drawn}
      />
      {!drawn && (
        <pre className="overflow-x-auto rounded-lg border p-4 text-sm">
          <code>{chart}</code>
        </pre>
      )}
    </>
  );
}
