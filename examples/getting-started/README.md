# Draftail getting started

A runnable version of the Draftail 2.0.0 getting-started example, using React 16.14.0 and Draft.js 0.10.5 to match its peer dependencies. The starter has its own dependencies and shares the repository's pnpm lockfile.

From the repository root, using Node 26:

```sh
pnpm install --frozen-lockfile
pnpm --filter draftail-getting-started start
```

Open the local URL printed by Vite. Type in the editor, move focus outside it to save, and reload to check that your content persists for this browser session.

To check the production bundle:

```sh
pnpm --filter draftail-getting-started run build
pnpm --filter draftail-getting-started run serve
```

This starter reproduces the supported dependency versions for Draftail 2.0.0. Its legacy transitive dependencies have known npm audit findings; it is a learning example, not a recommendation to adopt this stack for a new production application.
