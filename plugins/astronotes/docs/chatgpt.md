# ChatGPT

Astronotes does not ship a ChatGPT plugin package in this folder. ChatGPT connects to the same remote MCP server the other apps use.

Server: `https://astronotes.ai/mcp`

Transport: Streamable HTTP. Send JSON-RPC with `POST`. A call without a token returns `401` and a `WWW-Authenticate` header that points at the OAuth metadata.

Auth: OAuth 2.1 with PKCE (`S256`) and dynamic client registration. Leave headers empty. Do not paste a token into the connector form. The person signs in with an emailed code or a passkey, then approves the agent. An agent cannot approve itself. A new connection offers read and edit unless the app requested read only. The person can choose read only. The access token lasts 30 days, and the client receives a rotating refresh token.

Public docs: [https://docs.astronotes.ai](https://docs.astronotes.ai) and [https://astronotes.ai/docs/mcp](https://astronotes.ai/docs/mcp). Privacy: [https://astronotes.ai/privacy](https://astronotes.ai/privacy).

## Add it in ChatGPT

ChatGPT's help center describes custom MCP servers for Business, Enterprise, and Edu workspaces on the web. An admin or owner creates the connection. Developer mode is not required. Account and workspace policy can still block it.

1. Open **Plugins → + → Add custom MCP server**.
2. Name it **Astronotes**.
3. Under Connection, paste `https://astronotes.ai/mcp`.
4. Choose **OAuth**. Do not add a header or a client secret.
5. Read the risk warning, select **I understand and want to continue**, then **Create as a plugin**.
6. Sign in when ChatGPT opens Astronotes, enter the emailed code in that browser, and approve access. Then return to ChatGPT and wait for the tool scan to finish.
7. Ask: "List my Astronotes workspaces." A successful `list_workspaces` call confirms the connection.

Older ChatGPT interface: **Settings → Apps → Create**, paste the same URL, choose OAuth, then **Scan Tools → Create**.

If the tools disappear after the access token expires, connect again from Plugins. The refresh token is what keeps a connection alive between sessions. Disconnect the agent from the Astronotes Agents page when you want it to stop.

## Directory listing

A custom connector is enough for one workspace. A public listing in the ChatGPT and Codex directory is a separate submission:

1. Verify the publisher identity in the OpenAI Platform Dashboard (individual or business, matching the name you will publish).
2. Open the plugin submission portal. You need permission to create and submit apps.
3. Enter the MCP URL `https://astronotes.ai/mcp`, choose OAuth, and run **Scan Tools**.
4. Fill the listing: name, logo [https://astronotes.ai/logo.svg](https://astronotes.ai/logo.svg), description, website [https://astronotes.ai](https://astronotes.ai), support [https://astronotes.ai/support](https://astronotes.ai/support) (`patrick@astronotes.ai`), privacy [https://astronotes.ai/privacy](https://astronotes.ai/privacy), and terms [https://astronotes.ai/terms](https://astronotes.ai/terms).
5. Add test prompts and a reviewer account that can sign in without a second factor. Complete domain verification when the portal asks for `https://astronotes.ai/.well-known/openai-apps-challenge`.
6. Submit for review, then publish only after approval.

Do not put client secrets in the submission package. The server registers ChatGPT through dynamic client registration.
