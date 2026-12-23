import {
  existsSync,
  globSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs"
import { dirname, join, sep } from "node:path"
import MiniSearch from "minisearch"
import { indexOptions, indexPath } from "../netlify/lib/docs.mts"

const root = "build/docs"
const index = new MiniSearch(indexOptions)

// The generated Markdown tracks the next release, even though its URLs omit "next".
for (const file of globSync("**/*.md", { cwd: root }).sort()) {
  const id = file.slice(0, -3).split(sep).join("/")
  const text = readFileSync(join(root, file), "utf8")
  const title = text.match(/^# (.+)/)?.[1]
  if (!title || !existsSync(join(root, "next", id, "index.html"))) {
    throw new Error(`Missing title or matching /docs/next/ page for ${file}`)
  }

  index.add({
    id,
    title,
    description: text.match(/^# .+\n\n> (.+)/)?.[1] ?? "",
    headings: Array.from(
      text.matchAll(/^#{2,6} (.+)/gm),
      (match) => match[1],
    ).join(" "),
    text,
  })
}

if (!index.documentCount) throw new Error("No generated Markdown found")
mkdirSync(dirname(indexPath), { recursive: true })
writeFileSync(indexPath, JSON.stringify(index))
console.log(`Indexed ${index.documentCount} Markdown pages for MCP`)
