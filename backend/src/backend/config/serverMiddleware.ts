import express, { Express } from "express";
import http from "http";
import path from "path";
import fs from "fs";
import dns from "dns";
import { EnvHttpProxyAgent, setGlobalDispatcher } from "undici";

/**
 * Configures network DNS resolution and HTTP proxy dispatchers.
 */
export function setupNetworkEnvironment(): void {
  try {
    dns.setDefaultResultOrder("ipv4first");
  } catch (_) {}

  if (process.env.HTTP_PROXY || process.env.http_proxy || process.env.HTTPS_PROXY || process.env.https_proxy) {
    const globalAgent = new EnvHttpProxyAgent({
      headersTimeout: 300000,
      bodyTimeout: 300000,
      connectTimeout: 300000,
    });
    setGlobalDispatcher(globalAgent);
  }
}

/**
 * Mounts standard express parsers and payload error handlers.
 */
export function setupExpressParsers(app: Express): void {
  app.use(express.json({ limit: "25mb" }));
  app.use(express.urlencoded({ limit: "25mb", extended: true }));

  app.use((err: any, req: any, res: any, next: any) => {
    if (err && (err.status === 413 || err.type === "entity.too.large")) {
      console.error("[REST Server] Payload too large error caught:", err);
      return res.status(413).json({
        success: false,
        error: "Files are too large! Please upload smaller syllabus documents or images under 25MB total.",
      });
    }
    next(err);
  });
}

/**
 * Mounts Vite development middleware or production static asset delivery.
 * Supports Standalone API mode (via STANDALONE_API=true or SERVE_STATIC=false)
 * when backend is deployed on an independent API server or domain.
 */
export async function mountViteOrStatic(app: Express, server: http.Server, port: number): Promise<void> {
  server.on("error", (err: any) => {
    console.error("[Server] HTTP/WebSocket server error:", err);
  });

  const isStandaloneApi =
    process.env.STANDALONE_API === "true" || process.env.SERVE_STATIC === "false";
  const distPath = path.join(process.cwd(), "dist");
  const hasDist = fs.existsSync(path.join(distPath, "index.html"));
  const isCompiledBundle = typeof __filename !== "undefined" && __filename.includes("dist");
  const isProduction =
    process.env.NODE_ENV === "production" || isCompiledBundle;

  if (isStandaloneApi) {
    console.log("[Server] Running in Standalone API Mode (Frontend static delivery disabled).");
  } else if (!isProduction) {
    console.log("[Server] Mounting Vite developer middleware...");
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("[Server] Vite developer middleware mounted and ready.");
  } else {
    console.log(`[Server] Serving production static files from ${distPath}...`);
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  // Start listening only when all middleware and routes are mounted and ready
  if (!server.listening) {
    await new Promise<void>((resolve, reject) => {
      server.once("error", reject);
      server.listen(port, "0.0.0.0", () => {
        console.log(`[Server] Voice AI Assistant server running on http://0.0.0.0:${port}`);
        console.log(`  ➜  Local:   http://localhost:${port}/`);
        console.log(`  ➜  Network: http://0.0.0.0:${port}/`);
        resolve();
      });
    });
  }
}
