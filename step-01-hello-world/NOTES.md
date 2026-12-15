# Step 01: Hello world, my notes

**Live MCP URL:** https://learn-mcp-step-01.msk-learn.workers.dev/mcp

Muhammad Saad Ahmed · 2026-12-15

## What this server is

A minimal remote MCP server on Cloudflare Workers, over Streamable HTTP at `/mcp`, with no auth yet. It has two read-only tools:

| Tool | Input | Returns |
| --- | --- | --- |
| `greet` | `name` (required, 1 to 100 characters) | `Hello, <name>! Welcome to Stockroom.` |
| `get_time` | `timezone` (optional IANA name, default UTC) | The current time in that zone; an unknown zone returns a clear `isError` result |

`src/index.ts` creates the `createMcpHandler` once at module level. For every request the handler calls the factory in `src/server.ts`, which builds a fresh `McpServer` and registers both tools, so no request data is ever shared.

## How to run, test and deploy

Run these from `step-01-hello-world/`:

| Command | What it does |
| --- | --- |
| `npm install` | Installs the pinned packages (`agents` 0.36.3, `@modelcontextprotocol/server` 2.4.0, `zod` 4) |
| `npm run dev` | Local Worker at `http://localhost:5173/mcp` |
| `npx @modelcontextprotocol/inspector` | MCP Inspector: Streamable HTTP, URL `http://localhost:5173/mcp` |
| `npm run typecheck` | `cf workers types && tsc` |
| `npm test` | Vitest in the Workers runtime: 20 concurrent `greet` calls each get their own name, an unknown timezone gives a clear error, and other paths return 404 |
| `npm run deploy` | `cf deploy` to my Cloudflare account (Worker `learn-mcp-step-01`) |

There are no secrets in this step, so there is no `.dev.vars`.

## What I learned while testing

- In the Inspector, an empty timezone box sends `""`, not "no field". `.optional()` allows a missing field but `.min(1)` rejects an empty string, so the SDK returns an input validation error before the tool runs.
- Quotes typed into the Inspector's box become part of the value (`"Asia/Karachi"` with quotes is an unknown timezone).
- `Asia/Lahore` is not an IANA zone; Pakistan's only zone is `Asia/Karachi`.
- Under the 2026-07-28 spec each request repeats its method and tool name in the `Mcp-Method` and `Mcp-Name` headers; without them the server answers 400.

## Practice

Practice: 1 C, 2 D, 3 A, 4 C, 5 A, 6 C, 7 B, 8 D, 9 A, 10 C, 11 D, 12 C, 13 B, 14 A, 15 B

Score: 11 / 15. Missed 1 (right: B, module-level objects are shared by concurrent requests), 9 (right: B, only a concurrent test can show shared state), 13 (right: A, only a local server can read a laptop's files) and 15 (right: D, no handshake or session; capabilities travel in `_meta` and `server/discover` answers). To reread: 17.4 Stateless servers, 17.1 MCP in one picture, 13.11 Tests first, field guide F8.

## Reflection

- **What I learned:** Maine apna pehla MCP server khud banaya, deploy kiya aur Claude aur ChatGPT dono se chalaya, aur detail mein samjha ke MCP request shuru se aakhir tak kaise kaam karti hai.
- **What was hard, and how I got past it:** Sab se mushkil MCP host, MCP client aur MCP server ka farq tha: kaun kahan hota hai aur kis position mein. Tests ki trace tables se samjha ke client hamesha host ke andar hota hai (Claude ya ChatGPT ke andar ka MCP hissa), aur server mera Worker `learn-mcp-step-01` hai.
- **What I will learn next on my own:** In concepts ko aur hands-on practice se pakka karna hai, taake host, client aur server ka flow bina soche samajh aa jaye.
