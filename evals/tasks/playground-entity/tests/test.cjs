const { createRequire } = require("node:module")
const requireApp = createRequire(
  `${process.env.EVAL_APP || "/app"}/package.json`,
)
const { test } = require("node:test")
const assert = require("node:assert/strict")
const { ContentState, EditorState, Modifier, SelectionState, convertToRaw } =
  requireApp("draft-js")
const createEntity = requireApp("./answer.cjs")
for (const [start, end, backward, mutability] of [
  [2, 2, false, undefined],
  [2, 5, false, "MUTABLE"],
  [2, 5, true, "IMMUTABLE"],
]) {
  test(`insert entity ${start}:${end}, backward=${backward}`, () => {
    let state = EditorState.createWithContent(
      ContentState.createFromText("abCDEfg"),
    )
    const key = state.getCurrentContent().getFirstBlock().getKey()
    const full = SelectionState.createEmpty(key).merge({
      anchorOffset: 0,
      focusOffset: 7,
    })
    state = EditorState.push(
      state,
      Modifier.applyInlineStyle(state.getCurrentContent(), full, "BOLD"),
      "change-inline-style",
    )
    state = EditorState.forceSelection(
      state,
      full.merge({
        anchorOffset: backward ? end : start,
        focusOffset: backward ? start : end,
        isBackward: backward,
      }),
    )
    const before = convertToRaw(state.getCurrentContent())
    const next = createEntity(
      state,
      "MENTION",
      { id: 42, label: "Ada" },
      "Ada",
      mutability,
    )
    const raw = convertToRaw(next.getCurrentContent())
    assert.equal(raw.blocks[0].text, start === end ? "abAdaCDEfg" : "abAdafg")
    assert.deepEqual(raw.blocks[0].entityRanges, [
      { offset: 2, length: 3, key: 0 },
    ])
    assert.deepEqual(raw.entityMap[0], {
      type: "MENTION",
      mutability: mutability || "IMMUTABLE",
      data: { id: 42, label: "Ada" },
    })
    assert(
      next.getCurrentContent().getFirstBlock().getInlineStyleAt(0).has("BOLD"),
    )
    assert(
      next
        .getCurrentContent()
        .getFirstBlock()
        .getInlineStyleAt(raw.blocks[0].text.length - 1)
        .has("BOLD"),
    )
    assert.deepEqual(
      convertToRaw(EditorState.undo(next).getCurrentContent()),
      before,
    )
  })
}
