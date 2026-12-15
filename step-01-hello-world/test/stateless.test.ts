import { exports } from "cloudflare:workers";
import { describe, expect, it } from "vite-plus/test";

// Build one MCP tools/call request, the way a 2026-07-28 client sends it:
// no session, no initialize. The protocol version and client info travel
// with the request itself.
function toolCall(id: number, name: string, args: Record<string, unknown>): Request {
	return new Request("https://example.com/mcp", {
		method: "POST",
		headers: {
			"content-type": "application/json",
			accept: "application/json, text/event-stream",
			"mcp-protocol-version": "2026-07-28",
			// 2026-07-28 also repeats the method and tool name in headers, so
			// load balancers can route without reading the body.
			"mcp-method": "tools/call",
			"mcp-name": name,
		},
		body: JSON.stringify({
			jsonrpc: "2.0",
			id,
			method: "tools/call",
			params: {
				name,
				arguments: args,
				_meta: {
					"io.modelcontextprotocol/protocolVersion": "2026-07-28",
					"io.modelcontextprotocol/clientInfo": { name: "stateless-test", version: "1.0.0" },
					"io.modelcontextprotocol/clientCapabilities": {},
				},
			},
		}),
	});
}

// The server may answer as plain JSON or as one Server-Sent Event.
// Returns `any` on purpose: the test only reads a few known fields.
async function readJsonRpc(response: Response): Promise<any> {
	const text = await response.text();
	if (response.headers.get("content-type")?.includes("text/event-stream")) {
		const data = text
			.split("\n")
			.filter((line) => line.startsWith("data:"))
			.map((line) => line.slice(5).trim())
			.join("");
		return JSON.parse(data);
	}
	return JSON.parse(text);
}

describe("stateless MCP server", () => {
	it("gives each of 20 concurrent greet calls its own name", async () => {
		const names = Array.from({ length: 20 }, (_, i) => `User${i + 1}`);

		// Fire all 20 at once, so they overlap inside the same isolate.
		const responses = await Promise.all(
			names.map((name, i) => exports.default.fetch(toolCall(i + 1, "greet", { name }))),
		);

		for (const [i, response] of responses.entries()) {
			expect(response.status).toBe(200);
			const message = await readJsonRpc(response);
			expect(message.id).toBe(i + 1);
			expect(message.result.structuredContent.greeting).toBe(
				`Hello, ${names[i]}! Welcome to Stockroom.`,
			);
		}
	});

	it("returns a clear error for an unknown timezone", async () => {
		const response = await exports.default.fetch(toolCall(99, "get_time", { timezone: "Mars/Base" }));
		const message = await readJsonRpc(response);
		expect(message.result.isError).toBe(true);
		expect(message.result.content[0].text).toContain("Unknown timezone");
	});

	it("answers 404 outside /mcp", async () => {
		const response = await exports.default.fetch("https://example.com/");
		expect(response.status).toBe(404);
	});
});
