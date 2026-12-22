import type { C4Diagram } from '../types';

/** Inside brok, "The bus and shards": components of brok run. */
export const brokBus: C4Diagram = {
  id: 'brok-bus',
  level: 'component',
  title: 'The bus and shards',
  description:
    'brok run hosts the bus. Every session is authenticated and topic grants come from the shard manifest; filesystem and network limits are enforced by the OS only where the Linux sandbox is on.',
  columns: [
    {
      title: 'Callers',
      elements: [
        {
          id: 'operator',
          name: 'brok CLI',
          kind: 'core',
          tech: 'operator',
          summary: 'Commands such as brok ask publish requests on the bus.',
          responsibilities: ['Authenticate with the daemon token'],
          technologies: ['Rust'],
        },
      ],
    },
    {
      title: 'brok run (daemon)',
      elements: [
        {
          id: 'router',
          name: 'Router actor',
          kind: 'core',
          summary: 'Routes messages by topic and pattern; replies go to the requester only.',
          responsibilities: ['Topics and patterns', 'Correlation of requests and replies'],
          technologies: ['Unix socket or named pipe'],
          links: [
            {
              label: 'ADR 0003',
              href: 'https://github.com/brokspace/brok/blob/main/docs/adr/0003-local-event-bus-with-capability-acls.md',
            },
          ],
        },
        {
          id: 'grants',
          name: 'Grants',
          kind: 'core',
          summary: 'Topic ACLs from the capabilities each manifest declares.',
          responsibilities: ['Allow or deny publish and subscribe per topic'],
          technologies: ['shard.json'],
        },
        {
          id: 'supervisor',
          name: 'Supervisor',
          kind: 'core',
          summary: 'Starts, restarts and health-checks shards.',
          responsibilities: ['Start, restart, health', 'Metrics; OTLP export opt-in'],
          technologies: ['OTLP (opt-in)'],
        },
        {
          id: 'index-service',
          name: 'Index service',
          kind: 'core',
          tech: 'index:search, index:pack',
          summary: 'Answers search and pack requests from shards.',
          responsibilities: ['Serve the workspace index on the bus'],
          technologies: ['brok-index'],
        },
      ],
    },
    {
      title: 'Shards',
      elements: [
        {
          id: 'agent',
          name: 'brok-agent',
          kind: 'shard',
          tech: 'agent:ask, file:changed',
          summary: 'The system shard.',
          responsibilities: ['RAG answers', 'Change tracking'],
          technologies: ['Rust', 'brok-sdk'],
          links: [{ label: 'Repository', href: 'https://github.com/brokspace/brok-agent' }],
        },
        {
          id: 'others',
          name: 'Other shards',
          kind: 'shard',
          summary: 'Any installed tool shard, native or a command such as python3.',
          responsibilities: ['Publish and subscribe to granted topics'],
          technologies: ['brok-sdk: Rust, TypeScript, Python, Java'],
          links: [{ label: 'Shards', href: '/docs/shards' }],
        },
      ],
    },
    {
      title: 'Isolation',
      elements: [
        {
          id: 'sandbox',
          name: 'Sandbox',
          kind: 'trust',
          tech: 'Landlock on Linux',
          summary: 'Sandbox environment; declared versus enforced permissions are shown.',
          responsibilities: ['Enforce filesystem and network permissions where available'],
          technologies: ['Landlock (ADR 0030)'],
        },
      ],
    },
  ],
  relations: [
    { from: 'operator', to: 'router', label: 'publishes to (token auth)' },
    { from: 'router', to: 'grants', label: 'checks' },
    { from: 'router', to: 'index-service', label: 'routes to' },
    { from: 'router', to: 'agent', label: 'delivers to' },
    { from: 'router', to: 'others', label: 'delivers to' },
    { from: 'supervisor', to: 'agent', label: 'runs' },
    { from: 'supervisor', to: 'others', label: 'runs' },
    { from: 'sandbox', to: 'agent', label: 'confines' },
    { from: 'sandbox', to: 'others', label: 'confines' },
  ],
};
