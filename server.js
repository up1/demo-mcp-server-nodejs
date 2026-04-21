import { FastMCP } from "fastmcp";
import { z } from "zod";

import { registerTools } from "./tools.js";

const server = new FastMCP({
	name: "demo-mcp-server",
	version: "1.0.0",
});

// Adapter to keep the existing registerTools(server.tool(...)) API.
const toolRegistrationAdapter = {
	tool(name, description, parameters, execute) {
		server.addTool({
			name,
			description,
			parameters: z.object(parameters),
			execute: async (args) => {
				const result = await execute(args);
				return {
					content: [
						{
							type: "text",
							text: JSON.stringify(result),
						},
					],
				};
			},
		});
	},
};

registerTools(toolRegistrationAdapter);

async function main() {
	await server.start({
		transportType: "stdio",
	});
}

main().catch((error) => {
	console.error("Failed to start MCP server:", error);
	process.exit(1);
});
