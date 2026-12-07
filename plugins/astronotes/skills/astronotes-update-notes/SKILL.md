---
name: astronotes-update-notes
description: Write confirmed decisions and changes back to Astronotes, with links. Use after a decision, a completed change, or a durable fact the user confirmed. Do not use for guesses or secrets.
---

# Update Astronotes notes

Edit access is required. Call `whoami`. If the connection is read only, call `request_access` with `access` set to `edit` and wait for the owner. Do not approve it yourself, and do not write until `workspace_status` says the request is active.

1. Call `recall_context` first. To change an existing note, call `update_context` with the note, the confirmed update, and a `change_title`. Name related notes with `[[title]]` links. If it returns a permission decision, follow it. Do not work around a refusal with a lower-level write.
2. For a new website note, call `vault_templates`, then `vault_create` with `template` and `title`. Link it with `vault_link` using a relation from `vault_ontology`. A body change through `vault_set` must send `base_version` from `vault_get`. If the result says the version is stale, read the note again, merge, and retry.
3. For older platform notes only, use `templates`, `create_note`, `set_note` with `base_version` from `get_note`, and `link_notes`.
4. Never store passwords, keys, tokens, or payment details. Do not invent facts. After a successful write, if the tool returns `suggested_next_step`, offer a graph refresh once. Record the person's answer with `vault_refresh_preference` only after they reply.
5. Reply with the notes you added or updated and the links between them, including each note `url`.
