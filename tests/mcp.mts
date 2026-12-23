import assert from "node:assert/strict"
import { globSync, readFileSync } from "node:fs"
import { sep } from "node:path"
import { after, before, test } from "node:test"
import {
  Client,
  StreamableHTTPClientTransport,
} from "@modelcontextprotocol/client"
import mcp from "../netlify/functions/mcp.mts"

const url = new URL("https://www.draftail.org/mcp")
const client = new Client({ name: "draftail-tests", version: "1.0.0" })

before(async () => {
  await client.connect(
    new StreamableHTTPClientTransport(url, {
      fetch: (input, init) => mcp(new Request(input, init)),
    }),
  )
})

after(() => client.close())

async function call(name: string, args: Record<string, string>) {
  const response = await client.callTool({ name, arguments: args })
  assert(!response.isError)
  const [content] = response.content
  assert.equal(content.type, "text")
  return JSON.parse(content.text)
}

test("exposes only read-only search and fetch tools", async () => {
  const { tools } = await client.listTools()
  assert.deepEqual(tools.map((tool) => tool.name).sort(), ["fetch", "search"])
  assert(tools.every((tool) => tool.annotations?.readOnlyHint))
})

test("search ranks Draftail guides and exact API names", async () => {
  for (const [query, id] of [
    ["custom link entities", "introduction/entities"],
    ["importing HTML", "guides/importing-and-exporting-html"],
    ["onSave", "reference/api"],
    ["EditorState", "draft-js/api-reference/editor-state"],
  ]) {
    const { results } = await call("search", { query })
    assert(results.length <= 10)
    assert.equal(results[0].id, id)
    const { text, ...page } = await call("fetch", { id })
    assert.deepEqual(page, results[0])
    assert(text.startsWith(`# ${page.title}\n`))
  }
  assert.deepEqual(await call("search", { query: "xyzzy987654321" }), {
    results: [],
  })
})

test("fetch returns the generated Markdown and next-version URL for every page", async () => {
  for (const file of globSync("**/*.md", { cwd: "build/docs" })) {
    const id = file.slice(0, -3).split(sep).join("/")
    const page = await call("fetch", { id })
    assert.equal(page.text, readFileSync(`build/docs/${file}`, "utf8"))
    assert.equal(page.url, `https://www.draftail.org/docs/next/${id}`)
  }
})

test("rejects invalid queries and unknown page IDs", async () => {
  for (const query of ["  ", "a".repeat(257)]) {
    assert(
      (await client.callTool({ name: "search", arguments: { query } })).isError,
    )
  }
  for (const id of ["../package.json", "https://example.org", "__proto__"]) {
    assert(
      (await client.callTool({ name: "fetch", arguments: { id } })).isError,
    )
  }
})

test("rejects GET and untrusted browser origins", async () => {
  assert.equal((await mcp(new Request(url))).status, 405)
  const request = new Request(url, {
    method: "POST",
    headers: { Origin: "https://example.org" },
  })
  assert.equal((await mcp(request)).status, 403)
})
