
import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import * as z from "zod/v4";

const server = new McpServer({
  name: "instabridge",
  version: "1.0.0"
});

server.registerTool(
  "instabridge_status",
  {
    description: "Check the status of InstaBridge",
    inputSchema: {}
  },
  async () => ({
    content: [
      {
        type: "text",
        text: "InstaBridge is running. Instagram integration is not connected yet."
      }
    ])
  }
);

server.registerTool(
  "greet",
  {
    description: "Test the InstaBridge MCP server",
    inputSchema: {
      name: z.string()
    }
  },
  async ({ name }) => ({
    content: [
      {
        type: "text",
        text: `Hello ${name}! Welcome to InstaBridge.`
      }
    ])
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch(console.error);
