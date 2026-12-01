/**
 * server.ts
 * Standalone Backend API & WebSocket Server Entrypoint (v2.9.0)
 */
import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

if (!process.env.STANDALONE_API) {
  process.env.STANDALONE_API = "true";
}

const distServer = path.join(process.cwd(), "dist", "server.cjs");
const isProduction = process.env.NODE_ENV === "production";

if (isProduction && fs.existsSync(distServer)) {
  const require = createRequire(import.meta.url);
  require(distServer);
} else {
  import("./src/backend/serverApp");
}
