const { EditorState } = require("draft-js")
module.exports = (state) =>
  EditorState.set(
    EditorState.createWithContent(
      state.getCurrentContent(),
      state.getDecorator(),
    ),
    {
      selection: state.getSelection(),
      undoStack: state.getUndoStack(),
      redoStack: state.getRedoStack(),
    },
  )
