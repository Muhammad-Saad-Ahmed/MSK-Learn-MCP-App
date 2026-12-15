import { createMcpHandler } from "agents/mcp/server";
import { createServer } from "./server.ts";

// Created ONCE, when the Worker isolate starts. The handler holds no request
// data: it only knows how to answer /mcp by calling createServer() for each
// request. That is what keeps this server stateless.
const mcpHandler = createMcpHandler(createServer, { route: "/mcp" });

export default {
	fetch(request, env, ctx): Promise<Response> | Response {
		const url = new URL(request.url);
		if (url.pathname === "/mcp") {
			return mcpHandler(request, env, ctx);
		}
		return new Response("Not found. The MCP endpoint is /mcp.", { status: 404 });
	},
} satisfies ExportedHandler;
