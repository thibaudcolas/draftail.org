---
title: Documentation formats
description: Find the right Draftail documentation for your version, download Markdown, or connect an AI assistant to the docs with llms.txt, MCP or the Draftail skill.
---

# Documentation formats

If you’re building an editor, start with [Getting started](/docs/introduction/getting-started) or look up a prop in the [API reference](/docs/reference/api). If you’re writing content in Draftail, the [user guide](/docs/user-guides/user-guide) covers formatting, keyboard shortcuts and Markdown shortcuts.

## Versions and source files

By default, the website shows the docs for the latest stable release. Use the [versions page](/versions) to find the docs and release notes for the version you’ve installed, or to preview the next release.

On GitHub, you can browse the [source for the next release](https://github.com/thibaudcolas/draftail.org/tree/main/docs), find [snapshots of published versions](https://github.com/thibaudcolas/draftail.org/tree/main/versioned_docs) and [follow changes to the docs](https://github.com/thibaudcolas/draftail.org/commits/main/docs).

## Markdown and AI tools

We generate the Markdown files, `llms.txt` collections and MCP search index from the **next, unreleased version** of the developer docs. These formats cover Draftail and Draft.js. The user guide and blog are separate.

### Read one page as Markdown

Use Markdown to copy a page into a text editor or share it with an AI assistant without the site navigation. For example, the [Entities guide](/docs/next/introduction/entities) is available as [entities.md](https://www.draftail.org/docs/introduction/entities.md).

To get the Markdown URL from a developer page under `/docs/next/`, remove `next/` and add `.md` to the path.

### Find pages with llms.txt

Each collection has an index with page titles, descriptions and links to Markdown files. Download the `-full.txt` file to search offline or give an assistant the whole collection at once.

- **Draftail and Draft.js** – [llms.txt](https://www.draftail.org/llms.txt) · [llms-full.txt](https://www.draftail.org/llms-full.txt)
- **Draftail only** – [draftail-llms.txt](https://www.draftail.org/draftail-llms.txt) · [draftail-llms-full.txt](https://www.draftail.org/draftail-llms-full.txt)
- **Draft.js only** – [draft-js-llms.txt](https://www.draftail.org/draft-js-llms.txt) · [draft-js-llms-full.txt](https://www.draftail.org/draft-js-llms-full.txt)

### Search and read pages with MCP

An assistant that supports the Model Context Protocol (MCP) can look up pages as it works. Add the following server URL to your client and select **Streamable HTTP**. The server is public and read-only. You don’t need an API key.

```text
https://www.draftail.org/mcp
```

For example, ask your assistant “How do I add a custom link chooser to Draftail?” It can use `search` with the query `custom link entities`, then pass the result ID `introduction/entities` to `fetch` to read the full page as Markdown.

### Use the Draftail skill

The [Draftail skill](https://github.com/thibaudcolas/draftail.org/blob/main/skills/draftail/SKILL.md) gives coding agents instructions for working with editor state, saving content, adding entities and integrating Draftail with Wagtail.

If your agent supports project skills in `.agents/skills/`, copy the [complete skill folder](https://github.com/thibaudcolas/draftail.org/tree/main/skills/draftail) to `.agents/skills/draftail/` in your project. Include the `references` folder so the agent can read the detailed guidance.

## Blog feeds

To follow release announcements and articles, subscribe to the [Draftail blog](/blog) in your feed reader using [RSS](https://www.draftail.org/blog/rss.xml) or [Atom](https://www.draftail.org/blog/atom.xml).
