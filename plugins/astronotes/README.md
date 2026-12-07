# Astronotes

Astronotes is a shared wiki and knowledge graph. People and agents edit the same markdown notes, so a new chat can start from the project as it is.

This plugin connects Claude Code, Cursor, and Grok Bot to the Astronotes MCP server and adds three skills. ChatGPT uses the same server as a custom connector. Setup for that is in [docs/chatgpt.md](docs/chatgpt.md).

All rights reserved.

## Server

| | |
| --- | --- |
| Address | `https://astronotes.ai/mcp` |
| Transport | Streamable HTTP. Claude Code uses `"type": "http"`. |
| Auth | OAuth 2.1 with PKCE (S256) and dynamic client registration. The plugin stores no token. |

An unauthenticated call returns `401` with `WWW-Authenticate: Bearer resource_metadata="https://astronotes.ai/.well-known/oauth-protected-resource/mcp"`. The client opens a browser. The person signs in with an emailed code or a passkey and approves the agent. An agent cannot approve itself. A new connection offers read and edit unless the app requested read only. The person can choose read only. The access token lasts 30 days. The client receives a rotating refresh token that expires after 90 days without use. Disconnect the agent on the Agents page.

Existing connections may still use `https://api.astronotes.ai/mcp`. New installs use `https://astronotes.ai/mcp`.

Public guide: [https://docs.astronotes.ai](https://docs.astronotes.ai). MCP reference: [https://astronotes.ai/docs/mcp](https://astronotes.ai/docs/mcp). Privacy: [https://astronotes.ai/privacy](https://astronotes.ai/privacy). Support: [https://astronotes.ai/support](https://astronotes.ai/support) (patrick@astronotes.ai). Logo: [https://astronotes.ai/logo.svg](https://astronotes.ai/logo.svg).

The connected service is free. This plugin does not ask for a card.

## Skills

The same `skills/` directory loads in Claude Code and in Cursor. In Claude Code the commands are prefixed with the plugin name.

| Skill | Use it when |
| --- | --- |
| `astronotes-connect` | Tools are missing, or you need to pick a workspace. |
| `astronotes-read-context` | A task starts and the vault may already describe the work. |
| `astronotes-update-notes` | A confirmed decision or change should be written back, with links. |

Claude Code commands: `/astronotes:astronotes-connect`, `/astronotes:astronotes-read-context`, `/astronotes:astronotes-update-notes`.

## Claude Code

After [podonnell105/astronotes-mcp](https://github.com/podonnell105/astronotes-mcp) is on its default branch:

```bash
claude plugin marketplace add podonnell105/astronotes-mcp
claude plugin install astronotes@astronotes
```

In a session:

```text
/plugin marketplace add podonnell105/astronotes-mcp
/plugin install astronotes@astronotes
```

Or both at once, on Claude Code 2.1.292 or later:

```bash
claude plugin install astronotes --marketplace podonnell105/astronotes-mcp
```

Then run `/mcp`, choose `astronotes`, and Authenticate.

From the private repository `podonnell105/astronotes-prod`, the marketplace name is `astronotes-prod`, so the plugin id is `astronotes@astronotes-prod`:

```bash
claude plugin marketplace add podonnell105/astronotes-prod
claude plugin install astronotes@astronotes-prod
```

One session, without installing:

```bash
claude --plugin-dir ./plugins/astronotes
```

## Cursor and Grok Bot

Cursor loads `.cursor-plugin/plugin.json`, `mcp.json`, and `skills/`. Grok Bot uses Cursor's plugin catalog, so the same marketplace entry is what Grok Bot installs. There is no separate Grok package.

**Team marketplace.** In the Cursor dashboard, open **Plugins & MCPs → New marketplace → Import from a repository** and paste:

```text
https://github.com/podonnell105/astronotes-mcp
```

Open **Customize**, install **Astronotes**, and sign in when the server asks. Grok Bot then sees the same plugin.

**This machine, before a catalog install.** Copy `plugins/astronotes` to `~/.cursor/plugins/local/astronotes` (the copy has to live inside that folder). Reload the window. Confirm the Astronotes skill and MCP server under Customize.

**Cursor Marketplace listing.** Submit the public repository at [cursor.com/marketplace/publish](https://cursor.com/marketplace/publish). Every listing is reviewed. Until that listing exists, use the team import or the local folder.

A direct connector, without this plugin's skills, is still the MCP URL. In Cursor, add a remote server named `astronotes` with `https://astronotes.ai/mcp`. In Grok Bot, open **Connect apps**, add a custom connector, choose **Remote HTTPS**, paste that address, and choose **Authorize**.

## ChatGPT

Follow [docs/chatgpt.md](docs/chatgpt.md). Paste `https://astronotes.ai/mcp` as a custom MCP server and choose OAuth. No token goes in the form.

## Files

```text
plugins/astronotes/
  .claude-plugin/plugin.json    Claude Code manifest
  .cursor-plugin/plugin.json    Cursor and Grok Bot manifest
  .mcp.json                     Claude Code MCP server
  mcp.json                      Cursor MCP server
  skills/                       shared skills
  docs/chatgpt.md               ChatGPT setup
  assets/logo.svg
```

The marketplace files for a git checkout of this repository are `.claude-plugin/marketplace.json` and `.cursor-plugin/marketplace.json` at the repository root. They point at `plugins/astronotes`.
