import { defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

// Typed Worker config (replaces wrangler.jsonc). compatibilityDate is today's
// date in UTC; Node.js compatibility (needed for AsyncLocalStorage inside
// createMcpHandler) is on by default for dates from 2026-08-04, so no flag.
export default defineConfig({
	worker: {
		name: "learn-mcp-step-01",
		compatibilityDate: "2026-12-15",
		entrypoint,
	},
});
