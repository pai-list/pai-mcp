import { describe, it, expect } from "vitest";
import worker from "../worker.js";

describe("PAI MCP Edge Gateway Worker (src/worker.ts)", () => {
  it("should return JSON health status with Pi Developers MCP compatibility on GET /health", async () => {
    const request = new Request("https://mcp.axiomid.app/health");
    const response = await worker.fetch(request);

    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toContain("application/json");

    const data = (await response.json()) as Record<string, unknown>;
    expect(data).toEqual({
      name: "pai-mcp-gateway",
      version: "0.3.0",
      protocolVersion: "2026-07-28",
      status: "live",
      piDevelopersMcpCompatible: true,
      piDevelopersMcpUrl: "https://developers.minepi.com/mcp",
      note: "Stateless MCP Edge Gateway for PAI Protocol",
    });
  });

  it("should expose federated MCP manifest on GET /.well-known/mcp.json", async () => {
    const response = await worker.fetch(new Request("https://mcp.axiomid.app/.well-known/mcp.json"));
    expect(response.status).toBe(200);

    const data = (await response.json()) as {
      servers: Array<{ name: string; url?: string; endpoint?: string }>;
      piverifyDiscovery: string;
      claimBridge: string;
    };
    expect(data.servers.map((s) => s.name)).toEqual(["pai-mcp", "pi-developers"]);
    expect(data.servers[1].endpoint).toBe("https://developers.minepi.com/mcp");
    expect(data.piverifyDiscovery).toBe("https://piverify.axiomid.app/.well-known/piverify.json");
    expect(data.claimBridge).toBe("https://axiomid.app/claim");
  });

  it("should expose Official Pi Developers MCP OAuth 2.1 PKCE status on GET /api/pi-mcp/status", async () => {
    const response = await worker.fetch(new Request("https://mcp.axiomid.app/api/pi-mcp/status"));
    expect(response.status).toBe(200);

    const data = (await response.json()) as {
      piDevelopersMcp: {
        endpoint: string;
        auth: { pkce: string; scopes: string[] };
        compatibleClients: string[];
      };
    };
    expect(data.piDevelopersMcp.endpoint).toBe("https://developers.minepi.com/mcp");
    expect(data.piDevelopersMcp.auth.pkce).toBe("S256");
    expect(data.piDevelopersMcp.auth.scopes).toContain("apps:write");
    expect(data.piDevelopersMcp.compatibleClients).toContain("Antigravity");
  });

  it("should return quad-lingual HTML interactive console showcasing Pi MCP on GET /", async () => {
    const request = new Request("https://mcp.axiomid.app/");
    const response = await worker.fetch(request);

    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toContain("text/html");
    const text = await response.text();
    expect(text).toContain("<!doctype html>");
    expect(text).toContain("PAI MCP Gateway");
    expect(text).toContain("developers.minepi.com/mcp");
    expect(text).toContain("PI DEVELOPERS MCP COMPATIBLE");
    expect(text).toContain("data-lang=\"ar\"");
    expect(text).toContain("data-lang=\"zh\"");
    expect(text).toContain("data-lang=\"hi\"");
  });

  it("should return HTML interactive console on GET /console", async () => {
    const request = new Request("https://mcp.axiomid.app/console");
    const response = await worker.fetch(request);

    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toContain("text/html");
    const text = await response.text();
    expect(text).toContain("PAI MCP Gateway");
  });

  it("should return 404 for unknown routes", async () => {
    const request = new Request("https://mcp.axiomid.app/nonexistent");
    const response = await worker.fetch(request);

    expect(response.status).toBe(404);
    const text = await response.text();
    expect(text).toBe("not found");
  });

  it("should handle JSON-RPC POST /mcp request for tools/list (8 tools incl. Pi MCP & PiVerify)", async () => {
    const payload = {
      jsonrpc: "2.0",
      id: 42,
      method: "tools/list",
    };
    const request = new Request("https://mcp.axiomid.app/mcp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const response = await worker.fetch(request);
    expect(response.status).toBe(200);

    const data = (await response.json()) as {
      jsonrpc: string;
      id: number;
      result: { tools: Array<{ name: string }> };
    };
    expect(data.jsonrpc).toBe("2.0");
    expect(data.id).toBe(42);
    expect(data.result).toBeDefined();
    expect(data.result.tools.length).toBe(8);
    expect(data.result.tools.map((t) => t.name)).toContain("pi_developers_mcp_status");
    expect(data.result.tools.map((t) => t.name)).toContain("piverify_kya_delegate");
  });

  it("should handle JSON-RPC POST /mcp tools/call for pi_developers_mcp_status", async () => {
    const payload = {
      jsonrpc: "2.0",
      id: 101,
      method: "tools/call",
      params: {
        name: "pi_developers_mcp_status",
        arguments: { client: "Antigravity" },
      },
    };
    const request = new Request("https://mcp.axiomid.app/mcp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const response = await worker.fetch(request);
    expect(response.status).toBe(200);

    const data = (await response.json()) as {
      jsonrpc: string;
      id: number;
      result: { status: string; tool: string; content: Array<{ text: string }> };
    };
    expect(data.jsonrpc).toBe("2.0");
    expect(data.id).toBe(101);
    expect(data.result.status).toBe("success");
    expect(data.result.tool).toBe("pi_developers_mcp_status");
    const parsedContent = JSON.parse(data.result.content[0].text) as {
      status: string;
      piDevelopersMcp: { endpoint: string };
    };
    expect(parsedContent.status).toBe("compatible");
    expect(parsedContent.piDevelopersMcp.endpoint).toBe("https://developers.minepi.com/mcp");
  });

  it("should return JSON-RPC -32600 error on malformed JSON in POST /mcp", async () => {
    const request = new Request("https://mcp.axiomid.app/mcp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{ malformed json",
    });

    const response = await worker.fetch(request);
    expect(response.status).toBe(200);
    const data = (await response.json()) as { error: { code: number } };
    expect(data.error.code).toBe(-32600);
  });

  it("should return 404 for POST requests without recognized method", async () => {
    const payload = {
      jsonrpc: "2.0",
      id: 102,
      method: "custom/unknown",
    };
    const request = new Request("https://mcp.axiomid.app/mcp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const response = await worker.fetch(request);
    expect(response.status).toBe(404);
  });
});
