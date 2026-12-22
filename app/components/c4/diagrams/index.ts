import type { C4Diagram } from '../types';
import { brokBus } from './brok-bus';
import { brokComponents } from './brok-components';
import { brokIndex } from './brok-index';
import { brokStorage } from './brok-storage';
import { ecosystemContainers } from './ecosystem-containers';
import { pocketContext } from './pocket-context';
import { systemContext } from './system-context';

/**
 * Every C4 diagram by id. Docs use one as <C4Diagram id="..." /> (.mdx) or as a ```c4 fence holding the id
 * (.md, written by scripts/sync-docs.mjs in place of a Mermaid diagram).
 */
export const diagrams: Record<string, C4Diagram> = Object.fromEntries(
  [systemContext, ecosystemContainers, brokComponents, brokStorage, brokIndex, brokBus, pocketContext].map(
    (d) => [d.id, d],
  ),
);
