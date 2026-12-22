interface Node {
  type: string;
  lang?: string | null;
  value?: string;
  children?: Node[];
}

/**
 * Turns a ```c4 code block holding a diagram id into <C4Diagram id="..." /> (app/components/c4). Plain `.md` pages
 * cannot hold JSX, so scripts/sync-docs.mjs writes these blocks in place of the Mermaid diagrams it replaces.
 */
export function remarkC4() {
  return (tree: Node) => {
    const walk = (node: Node) => {
      if (!node.children) return;
      node.children = node.children.map((child) => {
        if (child.type === 'code' && child.lang === 'c4' && child.value?.trim()) {
          return {
            type: 'mdxJsxFlowElement',
            name: 'C4Diagram',
            attributes: [{ type: 'mdxJsxAttribute', name: 'id', value: child.value.trim() }],
            children: [],
          } as Node;
        }
        walk(child);
        return child;
      });
    };
    walk(tree);
  };
}
