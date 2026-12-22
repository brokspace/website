---

title: "Inside `brok`"
description: "subgraph LIBS[\"Libraries\"] direction LR corec[\"brok-core<br/>workspace discovery, brok.yml,<br/>partitions, git, memory, knowledge,<br/>ADRs, verify, trust, secrets\"]:::core index[\"brok-index<br/>chunking, Arrow schema, BM25,<br/>embeddings, stores, hybrid search,<br/>Context Packs, timeline, insights\"]:::core bus[\"brok-bus<br/>listener, sessions, router actor,<br/>token auth, topic ACLs\"]:::core shard[\"brok-shard<br/>registry, installer, Hub client,<br/>attestations, supervisor,<br/>sandbox, confinement, telemetry\"]:::core skills[\"brok-skills<br/>embedded skills, import,<br/>check, recommend\"]:::core sync[\"brok-sync<br/>index snapshots to<br/>S3, R2, MinIO\"]:::core end"
---

<!-- Generated from https://github.com/brokspace/brok/blob/main/docs/architecture/02-brok-internals.md by scripts/sync-docs.mjs. Edit it there. -->

`brok` is one Rust binary built from a Cargo workspace. Libraries never print; only `brok-cli` talks to the terminal.
Native backends (tree-sitter, ONNX Runtime, LanceDB) sit behind cargo features so a pure-Rust build always works.

## Crates

```c4
brok-components
```

| Crate         | Owns                                                                             | Notable modules                                                                                                                                                                                                        |
| ------------- | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `brok-core`   | Workspace model and everything on disk that is not the index                     | `workspace.rs`, `config.rs`, `partition.rs`, `memory.rs`, `knowledge.rs`, `adr.rs`, `verify/`, `review/`, `secrets.rs`, `state.rs`                                                                                     |
| `brok-index`  | Retrieval                                                                        | `chunk/` (tree-sitter AST, text, OpenAPI, SQL), `bm25.rs`, `embed/` (Qwen3-Embedding or nomic via ONNX), `store/` (Arrow, LanceDB, ANN), `qdrant.rs`, `search.rs`, `pack.rs`, `context.rs`, `memory.rs`, `timeline.rs` |
| `brok-bus`    | The local event broker hosted by `brok run`                                      | `router.rs`, `session.rs`, `auth.rs`                                                                                                                                                                                   |
| `brok-shard`  | Shard lifecycle and trust                                                        | `manifest.rs`, `install.rs`, `hub.rs`, `hub_install.rs`, `hub_policy.rs`, `attest/`, `registry.rs`, `supervisor.rs`, `sandbox.rs`, `os_sandbox.rs`, `confine/`, `treehash.rs`, `telemetry.rs`                          |
| `brok-skills` | Agent Skills shipped in the binary and from skill shards                         | `import.rs`, `check.rs`, `recommend.rs`                                                                                                                                                                                |
| `brok-sync`   | `brok sync push and pull`: generations, manifests, staged activation, encryption | `engine.rs`, `remote.rs`, `manifest.rs`, `crypto.rs`                                                                                                                                                                   |
| `brok-cli`    | Commands, daemon, MCP server, terminal UI                                        | `cmd/*.rs`, `daemon.rs`, `integrations.rs`, `ui.rs`                                                                                                                                                                    |

## Where things live on disk

```c4
brok-storage
```

`BROKSPACE_HOME` moves `~/.brokspace`, `BROK_CONFIG_DIR` the user configuration directory, `BROK_MODELS_DIR` the
model cache. Installed shards are **per workspace**: there is no global shard install today.

## The index

```c4
brok-index
```

- **Hybrid search** (`brok search`, MCP `brok_search`) fuses BM25 and vector rankings; it falls back to BM25 when
  embeddings are off. `--scope workspace` adds Meta Workspace members.
- **Context Packs** (`brok pack`, MCP `brok_pack`, bus `index:pack`) gather decisions, risks, conventions, code and
  recent commits for one task, within a token limit, with no model, network or daemon. Code is found by the words and
  names of the task over BM25 (no call graph, no embeddings). Same input, same pack.
- **Memory** is Markdown with front matter in four scopes (`private`, `shared`, `global`, `obsidian`). The engineering
  knowledge model (ADR 0027) works out each item's **standing** (`suggestion`, `repository`, `confirmed`) and
  **status** (`active`, `needs-review`, `stale`, `superseded`) and links it to **evidence**.

## The bus and shards

```c4
brok-bus
```

A shard is described by `shard.json`: identity, entrypoint and runtime (native or a command such as `python3`),
`skills` directories, topics to publish and subscribe, filesystem, network, programs and environment permissions,
build and release binaries. A skill shard has `skills` and no entrypoint. The bus authenticates every session and
enforces topic grants; filesystem and network permissions are enforced by the OS only where the Linux sandbox is on
(ADR 0030), and shown as declared elsewhere (ADR 0037).

## Integrations

| Integration                                       | How                                                                                                       | Status    |
| ------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | --------- |
| Coding agents                                     | `brok mcp` (stdio MCP: search, pack, decisions, timeline, memory, insights) and `brok skill export`       | available |
| LLM providers                                     | `llm.providers` in `brok.yml`, any OpenAI-compatible endpoint; local fallback chain; agent CLIs as models | available |
| Git                                               | source-control provider contract, Git is the only adapter                                                 | available |
| Object storage                                    | `brok sync` to S3, R2, MinIO                                                                              | available |
| Vector server                                     | Qdrant replica (opt-in)                                                                                   | available |
| Engineering-context and agent-execution providers | contracts in brok-agent                                                                                   | planned   |
