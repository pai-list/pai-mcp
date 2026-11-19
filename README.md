# PAI MCP Gateway (`@pai/mcp`)

Model Context Protocol (MCP) server and Cloudflare Worker (`pai-mcp-gateway`) serving live agent discovery and tool execution for [mcp.axiomid.app](https://mcp.axiomid.app).

> Ecosystem note: [`pai-list/pai-gateways`](https://github.com/pai-list/pai-gateways) mirrors the combined gateway codebase as an experimental unified repo; `pai-list/pai-mcp` remains the active deployment source for `pai-mcp-gateway`.

## Architecture & Source Files (`src/` & `wrangler.jsonc`)

| Component | Path / Binding | Purpose |
|---|---|---|
| **Worker Entrypoint** | [`src/worker.ts`](./src/worker.ts) | Cloudflare Worker handler (`pai-mcp-gateway`, `nodejs_compat`) serving interactive console + MCP HTTP endpoints |
| **MCP Server / CLI** | [`src/index.ts`](./src/index.ts) | `@modelcontextprotocol/sdk` server implementation (`pai-mcp` binary / programmatic entrypoint) |
| **Al-Mizan Router** | [`src/al-mizan-worker.ts`](./src/al-mizan-worker.ts) | Weighted routing and verification gateway helpers |
| **Durable Object & Bindings** | [`wrangler.jsonc`](./wrangler.jsonc) | Durable Object `PAIMCP`, Workers `AI`, D1 databases (`DB_INDUCT`, `DB_SKILLS`, `DB_GHOST`), KV `CONFIG` |
| **Test Suite** | [`src/__tests__/`](./src/__tests__/) | 5 Vitest test files (`mcp.test.ts`, `mcp-protocol.test.ts`, `al-mizan-router.test.ts`, `gateway-worker.test.ts`, `tools.test.ts`) |

## Scripts (`package.json`)

```bash
npm install
npm run dev        # tsc --watch
npm run build      # tsc compile to dist/
npm run typecheck  # tsc --noEmit
npm test           # vitest run (all 5 test files)
```

Deploy to Cloudflare Workers with Wrangler:

```bash
npx wrangler deploy
```

## License

MIT — see [`LICENSE`](./LICENSE). Part of [PAI Universe (`pai-list`)](https://github.com/pai-list).
