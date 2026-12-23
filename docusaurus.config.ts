import type * as Preset from "@docusaurus/preset-classic"
import type { Config } from "@docusaurus/types"
import { themes as prismThemes } from "prism-react-renderer"

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: "Draftail",
  tagline:
    "📝🍸 A configurable rich text editor for React, built with Draft.js",
  url: "https://www.draftail.org/",
  baseUrl: "/",
  organizationName: "thibaudcolas",
  projectName: "draftail.org",
  favicon: "img/favicon/favicon.ico?v=2",
  onBrokenLinks: "log",
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: "log",
    },
  },
  presets: [
    [
      "@docusaurus/preset-classic",
      {
        docs: {
          showLastUpdateAuthor: true,
          showLastUpdateTime: true,
          editUrl: ({ versionDocsDirPath, docPath }) =>
            `https://github.com/thibaudcolas/draftail.org/edit/main/${versionDocsDirPath}/${docPath}`,
          path: "docs",
          sidebarPath: "./sidebars.ts",
          versions: {
            // The draft of the next unreleased version is not a canonical
            // destination, and the six legacy versions duplicate the current
            // documentation. Keep them reachable, but out of the index, so
            // search engines consolidate ranking signals on one copy per page.
            current: { noIndex: true },
            "1.4.0": { noIndex: true },
            "1.3.0": { noIndex: true },
            "1.2.1": { noIndex: true },
            "1.2.0": { noIndex: true },
            "1.1.0": { noIndex: true },
            "1.0.0": { noIndex: true },
          },
        },
        blog: {
          path: "blog",
          showReadingTime: true,
          blogTitle: "Draftail blog",
          blogDescription:
            "Release notes, changelogs, and articles about Draftail, the rich text editor for React built on Draft.js, and Wagtail CMS.",
          feedOptions: {
            type: ["rss", "atom"],
            xslt: true,
          },
          blogSidebarCount: "ALL",
          blogSidebarTitle: "Blog",
          // Useful options to enforce blogging best practices
          onInlineTags: "warn",
          onInlineAuthors: "warn",
          onUntruncatedBlogPosts: "warn",
        },
        theme: {
          customCss: ["./src/css/custom.css"],
        },
        sitemap: {
          lastmod: "date",
          changefreq: null,
          priority: null,
          // Only the released documentation and top-level pages belong in the
          // sitemap. Legacy/unreleased docs, search, and error pages do not.
          ignorePatterns: [
            "/docs/next/**",
            "/docs/1.*/**",
            "/search",
            "/404",
            "/blog/archive",
            "/blog/authors",
          ],
        },
      } satisfies Preset.Options,
    ],
  ],
  plugins: [
    [
      // https://github.com/rachfop/docusaurus-plugin-llms
      "docusaurus-plugin-llms",
      {
        generateLLMsTxt: true,
        generateLLMsFullTxt: true,
        generateMarkdownFiles: true,
        docsDir: "docs",
        includeBlog: false,
        excludeImports: true,
        removeDuplicateHeadings: true,
        title: "Draftail and Draft.js documentation",
        description:
          "Complete documentation for Draftail, a configurable rich text editor built with Draft.js. Also includes the Draft.js documentation directly combined into the Draftail documentation. This content tracks the Draftail main branch (next / pre-release). For the latest released version, see https://www.draftail.org/docs/reference/api.",
        includeOrder: [
          "docs/introduction/getting-started.md",
          "docs/reference/api.md",
          "docs/introduction/**/*.md",
          "docs/guides/**/*.md",
          "docs/reference/**/*.md",
        ],
        ignoreFiles: ["docs/user-guides/*"],
        includeUnmatchedLast: true,
        customLLMFiles: [
          {
            filename: "draftail-llms.txt",
            includePatterns: ["docs/**/*.md"],
            ignorePatterns: ["docs/draft-js/**/*.md"],
            fullContent: false,
            title: "Draftail documentation",
            description:
              "Complete documentation for Draftail, a configurable rich text editor built with Draft.js.",
          },
          {
            filename: "draftail-llms-full.txt",
            includePatterns: ["docs/**/*.md"],
            ignorePatterns: ["docs/draft-js/**/*.md"],
            fullContent: true,
            title: "Draftail documentation",
            description:
              "Complete documentation for Draftail, a configurable rich text editor built with Draft.js.",
          },
          {
            filename: "draft-js-llms.txt",
            includePatterns: ["docs/draft-js/**/*.md"],
            fullContent: false,
            title: "Draft.js documentation",
            description:
              "Documentation for the low-level Draft.js library to build rich text editors with React.",
          },
          {
            filename: "draft-js-llms-full.txt",
            includePatterns: ["docs/draft-js/**/*.md"],
            fullContent: true,
            title: "Draft.js documentation",
            description:
              "Documentation for the low-level Draft.js library to build rich text editors with React.",
          },
        ],
      },
    ],
  ],
  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ["scss"],
    },
    navbar: {
      title: "Draftail",
      logo: {
        src: "img/logo.svg",
      },
      items: [
        {
          to: "docs/introduction/getting-started",
          label: "Docs",
          position: "right",
        },
        {
          to: "docs/reference/api",
          label: "API",
          position: "right",
        },
        {
          to: "examples",
          label: "Examples",
          position: "right",
        },
        { to: "blog", label: "Blog", position: "right" },
        {
          to: "about",
          label: "About",
          position: "right",
        },
        {
          type: "docsVersionDropdown",
          position: "right",
        },
        {
          href: "https://github.com/wagtail/draftail",
          label: "GitHub",
          position: "right",
        },
      ],
    },
    image: "img/draftail-ui-screenshot.png",
    footer: {
      style: "dark",
      links: [
        {
          title: "Docs",
          items: [
            {
              label: "Getting Started",
              to: "docs/introduction/getting-started",
            },
            {
              label: "User Guide",
              to: "docs/user-guides/user-guide",
            },
            {
              label: "API Reference",
              to: "docs/reference/api",
            },
            {
              label: "Versions",
              to: "versions",
            },
            {
              label: "Documentation formats",
              to: "documentation-formats",
            },
          ],
        },
        {
          title: "Community",
          items: [
            {
              label: "Help",
              to: "help",
            },
            {
              label: "About",
              to: "about",
            },
            {
              label: "Code of conduct",
              to: "code-of-conduct",
            },
            {
              label: "Wagtail",
              href: "https://github.com/wagtail/wagtail",
            },
          ],
        },
        {
          title: "More",
          items: [
            {
              label: "Blog",
              to: "blog",
            },
            {
              label: "Demos (Storybook)",
              href: "https://demo.draftail.org/storybook/",
            },
            {
              label: "GitHub",
              href: "https://github.com/wagtail/draftail",
            },
            {
              label: "Author",
              href: "https://thib.me/",
            },
          ],
        },
      ],
      copyright: `Copyright © 2025 Thibaud Colas. <a href="https://github.com/thibaudcolas/draftail.org">Website content</a> available as <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>. Emoji visuals from <a href="https://github.com/mozilla/fxemoji">FxEmojis</a>. This site is powered by <a href="https://www.netlify.com/">Netlify</a>.`,
      logo: {
        src: "img/logo.svg",
        width: 66,
        height: 58,
        alt: "Draftail logo",
        href: "/",
      },
    },
    algolia: {
      appId: "BPY62S0W69",
      apiKey: "955c25bc248c31c769967251c34747a9",
      askAi: "PEufRDB0CoHu",
      indexName: "draftail",
      contextualSearch: true,
    },
  } satisfies Preset.ThemeConfig,
}

export default config
