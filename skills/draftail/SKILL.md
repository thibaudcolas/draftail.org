---
name: draftail
description: Integrate and extend the Draftail rich-text editor, including Draft.js entities, plugins, controlled state, persistence, and Wagtail feature integration. Use for Draftail application work, not generic React editing.
---

# Draftail

Check the application's installed Draftail, Draft.js, and React versions before choosing APIs. This documentation website's React version is not the editor's peer dependency contract.

Choose the smallest extension surface: `blockTypes` for block formatting, `inlineStyles` for text formatting, `entityTypes` for structured data, decorators for derived display, controls for editor actions, and plugins for editing event interception.

Read [state and persistence](references/state.md) for controlled editors, serialisation, selections, and undo history. Read [entities and integrations](references/entities.md) for chooser workflows, paste handlers, and Wagtail integrations.

Use the target project's conventions and tests. Distinguish the editor's raw ContentState from persisted HTML and from EditorState. A toolbar control alone does not define server-side HTML conversion.

For further detail, consult the matching version of the Draftail documentation: [API](https://www.draftail.org/docs/api), [entities](https://www.draftail.org/docs/entities), and [plugins](https://www.draftail.org/docs/plugins). Local documentation, when supplied, is preferable for reproducibility.
