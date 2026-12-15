import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

const GetTimeInput = z.object({
	timezone: z
		.string()
		.min(1)
		.max(64)
		.optional()
		.describe(
			'An IANA timezone name such as "Asia/Karachi" or "Europe/London". Leave it out to get UTC.',
		),
});

const GetTimeOutput = z.object({
	timezone: z.string().describe("The timezone used."),
	iso: z.string().describe("The current instant as an ISO 8601 UTC timestamp."),
	local: z.string().describe("The current date and time in that timezone, readable."),
});

// True if the runtime knows this IANA timezone name.
function isValidTimezone(timezone: string): boolean {
	try {
		new Intl.DateTimeFormat("en-US", { timeZone: timezone });
		return true;
	} catch {
		return false;
	}
}

export function registerGetTime(server: McpServer): void {
	server.registerTool(
		"get_time",
		{
			title: "Get the current time",
			description:
				"Get the current date and time, in UTC or in a given IANA timezone (for example \"Asia/Karachi\" for Lahore or Karachi). Use this when the user asks what time or date it is anywhere. Do not use it to greet people.",
			inputSchema: GetTimeInput,
			outputSchema: GetTimeOutput,
			annotations: {
				readOnlyHint: true,
				destructiveHint: false,
				// Not idempotent in result: the time changes on every call.
				idempotentHint: false,
				openWorldHint: false,
			},
		},
		async ({ timezone }) => {
			const zone = timezone ?? "UTC";

			// A clear, recoverable error instead of a crash, so the model can retry.
			if (!isValidTimezone(zone)) {
				return {
					isError: true,
					content: [
						{
							type: "text",
							text: `Unknown timezone "${zone}". Use an IANA name like "Asia/Karachi" or "America/New_York".`,
						},
					],
				};
			}

			const now = new Date();
			const local = new Intl.DateTimeFormat("en-GB", {
				timeZone: zone,
				dateStyle: "full",
				timeStyle: "long",
			}).format(now);
			const output = { timezone: zone, iso: now.toISOString(), local };

			return {
				content: [{ type: "text", text: `It is ${local} (${zone}).` }],
				structuredContent: output,
			};
		},
	);
}
