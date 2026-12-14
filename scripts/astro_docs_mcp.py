#!/usr/bin/env python3
"""Query the official Astro Docs MCP server (public, no auth).
Usage: python3 scripts/astro_docs_mcp.py "content collections static output"
Muse has no native registry for a no-auth custom MCP server, so this
helper is the verified project-local route. Endpoint: https://mcp.docs.astro.build/mcp
Uses curl because the endpoint streams chunked SSE that urllib truncates.
"""
import json, subprocess, sys
URL = "https://mcp.docs.astro.build/mcp"
def rpc(rid, method, params):
    payload = json.dumps({"jsonrpc": "2.0", "id": rid, "method": method, "params": params})
    out = subprocess.run(["curl", "-sS", "-X", "POST", URL,
        "-H", "Content-Type: application/json",
        "-H", "Accept: application/json, text/event-stream",
        "-d", payload], capture_output=True, text=True, timeout=60)
    if out.returncode != 0:
        raise RuntimeError("curl failed: " + out.stderr[:300])
    for line in out.stdout.splitlines():
        if line.startswith("data: "):
            return json.loads(line[6:])
    raise RuntimeError("No data frame in MCP response: " + out.stdout[:300])
def main():
    query = " ".join(sys.argv[1:]) or "Astro static output"
    init = rpc(1, "initialize", {"protocolVersion": "2025-03-26", "capabilities": {},
        "clientInfo": {"name": "tool-website", "version": "1.0"}})
    server = init.get("result", {}).get("serverInfo", {})
    print(f"# {server.get('name','Astro Docs')} v{server.get('version','?')} — query: {query}")
    out = rpc(2, "tools/call", {"name": "search_astro_docs",
                                "arguments": {"query": query}})
    for item in out.get("result", {}).get("content", []):
        print(item.get("text", "")[:8000])
if __name__ == "__main__":
    main()
