const { EditorState, Modifier } = require("draft-js")
module.exports = (state, type, data, text, mutability = "IMMUTABLE") => {
  const content = state.getCurrentContent().createEntity(type, mutability, data)
  const next = Modifier.replaceText(
    content,
    state.getSelection(),
    text,
    undefined,
    content.getLastCreatedEntityKey(),
  )
  return EditorState.push(state, next, "insert-characters")
}
