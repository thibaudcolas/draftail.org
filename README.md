# [draftail.org](https://www.draftail.org/) [<img src="https://raw.githubusercontent.com/thibaudcolas/draftail.org/main/.github/draftail-logo.svg?sanitize=true" width="90" height="90" align="right">](https://www.draftail.org/)

> [Draftail](https://www.draftail.org/)'s website for [documentation](https://www.draftail.org/docs/introduction/getting-started), [demos](https://www.draftail.org/examples), and [blog articles](https://www.draftail.org/blog/).

## Contributing

See anything you like in here? Anything missing? We welcome all support, whether on bug reports, feature requests, code, design, reviews, tests, documentation, and more. Please have a look at our [contribution guidelines](CONTRIBUTING.md).

If you just want to set up the project on your own computer, the contribution guidelines also contain all of the setup commands.

## Runnable starter

See the [getting-started starter](examples/getting-started/README.md) for a runnable Draftail 2.0.0 example with pinned React 16 dependencies and a lockfile.

## Documentation MCP server

Connect an MCP client to `https://www.draftail.org/mcp` using Streamable HTTP. The public server requires no API key. It covers the next, unreleased Draftail documentation and the bundled Draft.js reference.

Use `search` with a query such as `custom link entities`, then pass a result ID such as `introduction/entities` to `fetch` for the full Markdown page. Both tools are read-only. See [local development and testing](CONTRIBUTING.md#documentation-mcp-server).

## Draftail skill

The [Draftail skill](skills/draftail/SKILL.md) helps coding agents work with entities, editor state, persistence, and Wagtail integrations. To use it in a project that supports agent skills, copy the entire `skills/draftail` directory to `.agents/skills/draftail` in that project.

See the [skill evaluations](evals/README.md) for three reproducible coding tasks and their verification steps.

## Credits

The Draftail website is built with [Docusaurus](https://docusaurus.io/). Its search is powered by [Algolia DocSearch](https://docsearch.algolia.com/), and the site is powered by [Netlify](https://www.netlify.com/). Image credit: [FxEmojis](https://github.com/mozilla/fxemoji).
