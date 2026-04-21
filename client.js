import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

function printResult(label, result) {
	const payload = result.structuredContent ?? result;
	console.log(`\n${label}:`);
	console.log(JSON.stringify(payload, null, 2));
}

async function main() {
	const transport = new StdioClientTransport({
		command: process.execPath,
		args: ["server.js"],
		cwd: process.cwd(),
	});

	const client = new Client(
		{
			name: "demo-mcp-client",
			version: "1.0.0",
		},
		{
			capabilities: {},
		}
	);

	await client.connect(transport);

	const tools = await client.listTools();
	printResult("Available tools", tools);

	const getUserInfoResult = await client.callTool({
		name: "getUserInfo",
		arguments: {
			userId: "123",
		},
	});
	printResult("getUserInfo result", getUserInfoResult);

	const updateUserEmailResult = await client.callTool({
		name: "updateUserEmail",
		arguments: {
			userId: "123",
			newEmail: "alice.new@example.com",
		},
	});
	printResult("updateUserEmail result", updateUserEmailResult);

	await client.close();
}

main().catch((error) => {
	console.error("MCP client failed:", error);
	process.exit(1);
});
