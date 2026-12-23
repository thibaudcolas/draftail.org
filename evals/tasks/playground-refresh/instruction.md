# Refresh the playground's length decorations

The MaxLength control changes a threshold held outside EditorState. Implement `/app/answer.cjs`, exporting a CommonJS function `refreshDecorations(state)` that forces Draft.js to recalculate decorations across every block using the existing decorator and current external threshold.

Return a new EditorState without changing its content, selection, decorator identity, or undo/redo stacks. Do not add an undo step. The refresh must also work when no decorator is installed. This is a content-neutral refresh, not a content replacement.
