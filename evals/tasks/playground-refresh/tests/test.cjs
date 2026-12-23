const { createRequire } = require("node:module")
const requireApp = createRequire(
  `${process.env.EVAL_APP || "/app"}/package.json`,
)
const { test } = require("node:test")
const assert = require("node:assert/strict")
const { ContentState, EditorState, CompositeDecorator, Modifier } =
  requireApp("draft-js")
const refresh = requireApp("./answer.cjs")
for (const decorated of [true, false]) {
  test(`refresh preserves editing context, decorator=${decorated}`, () => {
    let threshold = 100
    const decorator = decorated
      ? new CompositeDecorator([
          {
            strategy(block, callback) {
              if (block.getLength() > threshold)
                callback(threshold, block.getLength())
            },
            component: () => null,
          },
        ])
      : null
    let state = EditorState.createWithContent(
      ContentState.createFromText("first line\nsecond line"),
      decorator,
    )
    state = EditorState.push(
      state,
      Modifier.insertText(state.getCurrentContent(), state.getSelection(), "X"),
      "insert-characters",
    )
    state = EditorState.push(
      state,
      Modifier.splitBlock(state.getCurrentContent(), state.getSelection()),
      "split-block",
    )
    state = EditorState.undo(state)
    assert(state.getUndoStack().size > 0)
    assert(state.getRedoStack().size > 0)
    threshold = 2
    const next = refresh(state)
    assert.notEqual(next, state)
    assert.equal(next.getCurrentContent(), state.getCurrentContent())
    assert(next.getSelection().equals(state.getSelection()))
    assert.equal(next.getDecorator(), state.getDecorator())
    assert(next.getUndoStack().equals(state.getUndoStack()))
    assert(next.getRedoStack().equals(state.getRedoStack()))
    assert.equal(
      EditorState.redo(next).getCurrentContent().getPlainText(),
      EditorState.redo(state).getCurrentContent().getPlainText(),
    )
    if (decorated) {
      next
        .getCurrentContent()
        .getBlocksAsArray()
        .forEach((block) => {
          const decorations = next
            .getBlockTree(block.getKey())
            .map((range) => range.get("decoratorKey"))
          assert(
            decorations.some((key) => key !== null),
            "every block should gain a decoration after threshold change",
          )
          assert(
            state
              .getBlockTree(block.getKey())
              .every((range) => range.get("decoratorKey") === null),
            "original cached decorations were empty",
          )
        })
    }
  })
}
