# Demo with MCP with NodeJS
* [FastMCP](https://www.npmjs.com/package/fastmcp)

## Initial project
```
$npm init -y
$npm install @modelcontextprotocol/sdk mcp-handler zod express axios fastmcp
```

Start the server
```
$node server.js
```

## Testwith client
```
$node client.js
```

## Add MCP server to workspace with config in VSCode
```
{
  "mcp.servers": [
    {
      "name": "MCP Server",
      "command": "node server.js",
      "port": 3000
    }
  ]
}
```