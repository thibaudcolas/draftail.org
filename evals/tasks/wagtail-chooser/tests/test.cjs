const { createRequire } = require("node:module")
const requireApp = createRequire(
  `${process.env.EVAL_APP || "/app"}/package.json`,
)
const { test } = require("node:test")
const assert = require("node:assert/strict")
const { ContentState, EditorState, convertToRaw } = requireApp("draft-js")
const chooseLink = requireApp("./answer.cjs")
function fixture(start, end) {
  const state = EditorState.createWithContent(
    ContentState.createFromText("Hello world!"),
  )
  return EditorState.forceSelection(
    state,
    state.getSelection().merge({
      anchorOffset: start,
      focusOffset: end,
      isBackward: start > end,
    }),
  )
}
test("cancel retains identity", () => {
  const state = fixture(6, 11)
  assert.equal(chooseLink(state, null), state)
})
for (const [start, end, prefer, title, expected] of [
  [6, 11, false, "Page", "Hello world!"],
  [11, 6, false, "Page", "Hello world!"],
  [6, 11, true, "Page", "Hello Page!"],
  [11, 6, true, "Page", "Hello Page!"],
  [6, 6, false, "Page", "Hello Pageworld!"],
  [6, 6, false, "", "Hello /about/world!"],
  [6, 11, true, undefined, "Hello /about/!"],
]) {
  test(`chooser ${start}:${end} preference=${prefer} title=${title}`, () => {
    const state = fixture(start, end)
    const result = {
      url: "/about/",
      title,
      prefer_this_title_as_link_text: prefer,
      id: 7,
    }
    const next = chooseLink(state, result)
    const raw = convertToRaw(next.getCurrentContent())
    assert.equal(raw.blocks[0].text, expected)
    const length = start !== end && !prefer ? 5 : (title || "/about/").length
    assert.deepEqual(raw.blocks[0].entityRanges, [
      { offset: 6, length, key: 0 },
    ])
    assert.deepEqual(raw.entityMap[0], {
      type: "LINK",
      mutability: "MUTABLE",
      data: { url: "/about/", id: 7 },
    })
    assert.deepEqual(
      convertToRaw(EditorState.undo(next).getCurrentContent()),
      convertToRaw(state.getCurrentContent()),
    )
  })
}
test("external URL omits absent id", () => {
  const next = chooseLink(fixture(0, 5), { url: "https://example.org" })
  assert.deepEqual(convertToRaw(next.getCurrentContent()).entityMap[0].data, {
    url: "https://example.org",
  })
})
