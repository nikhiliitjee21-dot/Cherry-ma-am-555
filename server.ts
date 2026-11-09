/**
 * server.ts
 * Production entrypoint coordinator (< 30 LOC) for AI Studio Cloud Run deployment.
 */
import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const distServer = path.join(process.cwd(), "dist", "server.cjs");
const isProduction = process.env.NODE_ENV === "production";

if (isProduction && fs.existsSync(distServer)) {
  const require = createRequire(import.meta.url);
  require(distServer);
} else {
  import("./src/backend/serverApp");
}
