# Ascension Legends Platform Architecture

## Purpose

This document defines the package boundaries for the future AAA RPG platform
without introducing gameplay or changing the existing Discord bot.

The current production behavior remains in `artifacts/discord-bot`. The
architecture packages under `lib/` are deliberately runtime-neutral contracts
that can be consumed by Discord Activities, a web client, and a future mobile
client.

## Package map

| Surface | Package | Responsibility |
| --- | --- | --- |
| Frontend | `@workspace/frontend` | Client bootstrap contract shared by platform shells |
| Backend | `@workspace/backend` | Service/module composition contracts |
| Game Engine | `@workspace/game-engine` | Pure deterministic engine boundary; no I/O |
| Assets | `@workspace/assets` | Versioned, target-aware asset descriptors and resolution |
| Audio | `@workspace/audio` | Audio cue and manifest contracts |
| Characters | `@workspace/characters` | Character definitions and immutable snapshots |
| UI | `@workspace/ui` | Surface adapters, themes, and capabilities |
| Shared Types | `@workspace/shared-types` | Branded IDs, runtime context, pagination, health |
| APIs | `@workspace/apis` | Versioned API envelopes and endpoint contracts |
| Utilities | `@workspace/utilities` | Runtime-neutral result and version primitives |

## Dependency direction

`shared-types` is the foundation. `characters`, `assets`, `ui`, `apis`, and
`utilities` may depend on it. `game-engine` depends on character snapshots and
utility contracts. `backend` composes APIs and engines. `frontend` consumes
APIs, assets, audio, UI, and shared types.

No package in this layer imports Discord.js, Express, MongoDB, Redis, or a
browser framework. Those integrations stay in their existing artifacts or
future platform-specific adapters.

## Non-negotiable boundaries

1. The game engine is pure and deterministic. It receives snapshots and
   configuration; it does not perform I/O.
2. API contracts are versioned and platform-neutral.
3. Client shells own rendering, routing, and platform lifecycle.
4. Assets and audio are addressed by stable IDs and content metadata, not
   hard-coded local paths.
5. Existing `artifacts/discord-bot` services remain the current integration
   layer until an explicit migration is planned.

## Creating a future client

Create a platform-specific artifact or shell that implements
`@workspace/frontend`'s `FrontendApplication` contract. Keep platform APIs in
the shell adapter and communicate with the backend through `@workspace/apis`.
Do not import Discord-specific handlers into web, Activity, or mobile UI code.