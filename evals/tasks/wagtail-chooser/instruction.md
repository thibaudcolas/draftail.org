# Apply a Wagtail link chooser result

Implement `/app/answer.cjs`, exporting a CommonJS function `chooseLink(state, result)` for a Wagtail-style inline LINK source. `result` is null for cancellation; otherwise it contains `url`, optional `title`, optional `id`, and optional `prefer_this_title_as_link_text`.

Cancellation returns the original state. At a caret, insert the title or, if empty/missing, the URL. With a selection, preserve its text unless the preference flag is true, in which case replace it with the title or URL. Handle backward selections. Create a MUTABLE LINK whose data contains url and id (when supplied), but no title or preference flag. Preserve surrounding content and make the edit undoable. Return an EditorState; the caller handles closing the modal and onComplete. Use real Draft.js APIs.
