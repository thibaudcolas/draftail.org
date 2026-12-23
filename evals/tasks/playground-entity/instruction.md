# Insert a playground entity

Implement `/app/answer.cjs`, exporting a CommonJS function `createEntity(state, type, data, text, mutability = "IMMUTABLE")`.

The playground's inline entity helper must insert at a caret or replace the selected text (including backward selections), attach the supplied entity to every inserted character, and preserve text outside the selection. Respect explicit mutability, preserve existing formatting outside the replaced range, and make the operation undoable. Return the next Draft.js EditorState. Use the installed Draft.js library.
