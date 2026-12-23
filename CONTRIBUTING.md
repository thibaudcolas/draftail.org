# Contribution Guidelines

Thank you for considering to help this project.

We welcome all support, whether on bug reports, feature requests, code, design, reviews, tests, documentation, and more.

## Development

### Install

> Clone the project on your computer, and install [Node](https://nodejs.org) and [pnpm](https://pnpm.io/installation). This project also uses [nvm](https://github.com/creationix/nvm).

```sh
nvm install "$(cat .node-version)"
# Install all project dependencies, including the runnable starter.
pnpm install --frozen-lockfile
```

The pnpm version is pinned in `package.json`. Run the install command in each new Git worktree. Each worktree gets its own `node_modules` with links to the shared pnpm store, so worktrees on the same filesystem reuse installed packages. Run `pnpm store path` to see the store location.

If you previously installed with npm, remove the old `node_modules` directories at the repository root and in `examples/getting-started/` before the first pnpm install.

### Working on the project

```sh
# Start the dev server at http://localhost:3000.
pnpm start

# Production build, and local preview of it.
pnpm run build
pnpm run serve

# Lint, format, and type-check (also run in CI).
pnpm run lint
pnpm run format

# Browser smoke tests against the production build.
pnpm exec playwright install chromium
pnpm --filter draftail-getting-started run build
pnpm run build
pnpm run test:smoke
```

The browser suite checks desktop and mobile layouts, documentation navigation, demo frame loading and keyboard exit, and starter persistence. Hosted demos use fixtures in CI so external outages do not fail site changes; check the live demos separately before releases.

Git hooks are installed automatically with `pnpm install` (via `pnpm run prepare`). They format staged files, run Biome, Prettier, and `tsc --noEmit`, and validate commit messages with commitlint.

### Releases

The website is automatically published on every push to main, with [Netlify](https://www.netlify.com). The search engine index is automatically rebuilt every 24hrs. Full config: [algolia/docsearch-configs:draftail.json](https://github.com/algolia/docsearch-configs/blob/master/configs/draftail.json)

## Documentation management

- Documentation for the upcoming version lives in `docs/`. Published versions are snapshot in `versioned_docs/`, listed in `versions.json`.
- To release a new documentation version, run `pnpm run version X.Y.Z`.
- Always use [relative file links](https://docusaurus.io/docs/markdown-features/links) to `.md` files inside Markdown docs to preserve link validation, and in-editor file navigation.

## Favicons

Favicons generated with [RealFaviconGenerator](https://realfavicongenerator.net/).

Original pencil icon is the [Noun project crayon](https://commons.wikimedia.org/wiki/File:Noun_project_-_crayon.svg) dedicated to the public domain (CC0) by D. Charbonnier.

## Icons

The wesite’s icons come from [IcoMoon](https://icomoon.io/). Emojis come from [FxEmojis](https://github.com/mozilla/fxemoji).

## Static editor content

The demo site contains static content exported with [draftjs_exporter](https://github.com/springload/draftjs_exporter). It is placed there for SEO, and also to make the loading experience nicer.

To regenerate it, get the serialised ContentState for the index page's editor (in `sessionStorage`), go to [the Draftail playground](http://playground.draftail.org/), and place the ContentState in the `sessionStorage` value of that editor.
