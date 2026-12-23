import { readFileSync } from "node:fs"
import {
  createMcpHandler,
  McpServer,
  originValidationResponse,
} from "@modelcontextprotocol/server"
import type { Config } from "@netlify/functions"
import MiniSearch from "minisearch"
import { z } from "zod"
import { indexOptions, indexPath } from "../lib/docs.mts"

export const config: Config = {
  path: "/mcp",
  rateLimit: { windowLimit: 100, windowSize: 60, aggregateBy: ["ip"] },
}

const index = MiniSearch.loadJSON(readFileSync(indexPath, "utf8"), indexOptions)
const annotations = { readOnlyHint: true, openWorldHint: false }

function page(id: string, title: string) {
  return { id, title, url: `https://www.draftail.org/docs/next/${id}` }
}

function result(data: object) {
  return { content: [{ type: "text" as const, text: JSON.stringify(data) }] }
}

function createServer() {
  const server = new McpServer({ name: "draftail-docs", version: "1.0.0" })
  server.registerTool(
    "search",
    {
      description:
        "Search the next (unreleased) Draftail and Draft.js documentation. Use fetch with a result ID for the full page.",
      inputSchema: z.object({ query: z.string().trim().min(1).max(256) }),
      annotations,
    },
    ({ query }) => {
      const matches = index.search(query, {
        boost: { title: 5, headings: 3, description: 2 },
        boostDocument: (id) => (id.startsWith("draft-js/") ? 1 : 1.4),
        prefix: (term) => term.length >= 4,
      })
      return result({
        results: matches.slice(0, 10).map(({ id, title }) => page(id, title)),
      })
    },
  )
  server.registerTool(
    "fetch",
    {
      description:
        "Read a Markdown page from the next (unreleased) documentation by its search result ID.",
      inputSchema: z.object({ id: z.string().min(1).max(256) }),
      annotations,
    },
    ({ id }) => {
      const doc = index.getStoredFields(id)
      if (!doc) {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: "Unknown page ID. Use search to find a page.",
            },
          ],
        }
      }
      return result({ ...page(id, String(doc.title)), text: doc.text })
    },
  )
  return server
}

const handler = createMcpHandler(createServer, {
  maxSubscriptions: 0,
  maxRequestBodySize: 65536,
})

export default async function mcp(request: Request) {
  if (request.method !== "POST") {
    return new Response(null, { status: 405, headers: { Allow: "POST" } })
  }
  return (
    originValidationResponse(request, [
      "www.draftail.org",
      "draftail.org",
      "localhost",
      "127.0.0.1",
    ]) ?? handler.fetch(request)
  )
}
