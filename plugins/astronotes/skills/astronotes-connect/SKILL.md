---
name: astronotes-connect
description: Connect this session to Astronotes and choose a workspace. Use when Astronotes tools are missing or unauthorized, when the user asks to connect a vault, or before the first note read or write in a chat.
---

# Connect Astronotes

The plugin registers the remote MCP server `astronotes` at `https://astronotes.ai/mcp` (Streamable HTTP). Do not put a token, key, or password in config, chat, or a note.

1. If the tools are not available, ask the person to start sign-in in this client and leave that session open. Claude Code: `/mcp`, choose `astronotes`, then Authenticate. Cursor or Grok Bot: enable the Astronotes server and choose sign-in. ChatGPT: Plugins, add a custom MCP server, paste `https://astronotes.ai/mcp`, choose OAuth. The client runs OAuth 2.1 with PKCE S256 and dynamic client registration. A person signs in with an emailed code or a passkey and approves. An agent cannot approve itself. Never ask for the email code.
2. On the approval screen, read only is the default. The person can choose read and edit. The access token lasts 30 days. The client also receives a rotating refresh token that expires after 90 days without use. They can disconnect the agent on the Agents page. Each workspace grant is for that workspace only.
3. Call `list_workspaces`, then `whoami`. Tell them the agent name, whether access is read or edit, and when it expires.
4. If the list is empty, ask whether they want a new vault or access to an existing one. For a new vault, ask for a name and what it is for, then call `create_workspace`. Give them the approval link the tool returns. Poll `workspace_status` until it is active, denied, or expired. To join a vault, call `request_access` and wait. The call does not grant access.
5. Pick one workspace slug for this chat and say which one you are using.
