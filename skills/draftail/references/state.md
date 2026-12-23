# State and persistence

Derived from `docs/reference/controlled-component.md`, `docs/reference/content-storage.md`, and the Draft.js EditorState, Modifier, and SelectionState API references in this repository.

- Controlled editors take an `EditorState` instance and an immediate `onChange`. Debounce expensive persistence, not the state update Draft.js needs to keep typing and selection consistent.
- Uncontrolled editors use `rawContentState` and `onSave`. `createEditorStateFromRaw(null)` creates an empty state; `serialiseEditorStateToRaw` follows Draftail's empty-content convention. Do not treat raw JSON or HTML as an EditorState.
- ContentState holds blocks and entity data. EditorState also holds selection, decorator, undo and redo stacks. Recreating an editor from raw data discards this editing context unless deliberately restored.
- Apply content changes with Draft.js Modifier and EditorState.push so undo works. Use a suitable change type. Entity ranges must reference an entity created on the content being edited.
- Selection anchor and focus can be reversed. Use start/end accessors when traversing content; use the original selection when calling Modifier. JavaScript/Draft.js offsets count UTF-16 code units.
- For derived decorators that depend on external settings, force their recalculation without losing selection, content, decorator, or either history stack. A plain createWithContent call loses those stacks. Content-neutral refreshes should not add undo steps.

The playground's MaxLength control illustrates this last pattern; a threshold change needs all blocks to redraw, not just the active one.
