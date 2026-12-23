# Entities and integrations

Derived from `docs/introduction/entities.md`, `docs/guides/extensions-tutorial-linkify.md`, and `docs/draft-js/advanced-topics/Entities.md`. Integration context comes from Wagtail's ModalWorkflowSource and the playground's createEntity helper.

Draftail supplies no ready-made entity chooser. An inline entity needs a source and decorator; a block entity needs a source and block renderer. Prefer standard LINK and IMAGE types where their semantics fit paste handling.

Create entities with ContentState.createEntity, then getLastCreatedEntityKey. Use the resulting content for subsequent edits. Links are generally MUTABLE; embedded objects and fixed tokens are generally IMMUTABLE. The data schema belongs to the application: Wagtail links may have IDs and link types in addition to a URL.

For inline insertion, Modifier.insertText/replaceText attaches the entity key to the inserted text. To annotate existing selected text without replacing it, use RichUtils.toggleLink or Modifier.applyEntity followed by an appropriate state update. Preserve surrounding text and unrelated formatting. For block objects use AtomicBlockUtils.insertAtomicBlock with an entity-bearing placeholder, not a custom paragraph pretending to be an embed.

Chooser decisions matter: cancellation must not mutate content; a collapsed selection needs display text; a noncollapsed selection normally keeps the author's wording unless the chooser explicitly requests replacement. Keep entity data separate from chooser UI flags. Sources finish via onComplete; onClose has different focus semantics.

For paste handlers, return `handled` only when processing the paste and publishing the new state; otherwise return `not-handled`. Use the supplied current state/helpers rather than stale captured state. Entity attributes and allowlist constrain pasted data; they are not a substitute for server-side validation.

In Wagtail, pair client feature registration with the `register_rich_text_features` hook and ContentState import/export conversion rules. Inspect the installed Wagtail version and the application's existing feature conventions; a working toolbar does not prove persisted content round-trips correctly.
