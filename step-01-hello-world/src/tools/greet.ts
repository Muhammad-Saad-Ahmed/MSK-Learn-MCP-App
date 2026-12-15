import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

// One Zod schema gives us the TypeScript type, the runtime check and the
// JSON Schema the model reads.
const GreetInput = z.object({
	name: z
		.string()
		.trim()
		.min(1)
		.max(100)
		.describe("The person's name to greet, for example \"Ali\"."),
});

const GreetOutput = z.object({
	greeting: z.string().describe("The full greeting sentence."),
});

export function registerGreet(server: McpServer): void {
	server.registerTool(
		"greet",
		{
			title: "Greet a person",
			description:
				"Say hello to a person by name and welcome them to Stockroom. Use this when the user asks you to greet, welcome or say hello to someone. Do not use it for questions about the time.",
			inputSchema: GreetInput,
			outputSchema: GreetOutput,
			annotations: {
				readOnlyHint: true,
				destructiveHint: false,
				idempotentHint: true,
				openWorldHint: false,
			},
		},
		async ({ name }) => {
			const output = { greeting: `Hello, ${name}! Welcome to Stockroom.` };
			return {
				content: [{ type: "text", text: output.greeting }],
				structuredContent: output,
			};
		},
	);
}
