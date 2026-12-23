const { EditorState, Modifier } = require("draft-js")
module.exports = (state, result) => {
  if (result === null) return state
  const data = { url: result.url }
  if (result.id !== undefined) data.id = result.id
  const content = state
    .getCurrentContent()
    .createEntity("LINK", "MUTABLE", data)
  const key = content.getLastCreatedEntityKey()
  const selection = state.getSelection()
  const replace =
    selection.isCollapsed() || result.prefer_this_title_as_link_text
  const next = replace
    ? Modifier.replaceText(
        content,
        selection,
        result.title || result.url,
        undefined,
        key,
      )
    : Modifier.applyEntity(content, selection, key)
  return EditorState.push(
    state,
    next,
    replace ? "insert-characters" : "apply-entity",
  )
}
