---
name: Workspace package links
description: Local pnpm workspace-link behavior when adding new composite libraries
---

After adding a new workspace package dependency, `pnpm install --lockfile-only`
can update the lockfile without refreshing the dependent package's local
`node_modules/@workspace` link. A subsequent `pnpm install --offline` refreshes
the links before running the root TypeScript project-reference build.

**Why:** The repository uses composite TypeScript libraries whose package
exports resolve through pnpm workspace links; stale links can look like missing
modules even when the dependency and lockfile are correct.