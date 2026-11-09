import express from "express";
import http from "http";
import { WebSocketServer } from "ws";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes";
import documentRoutes from "./routes/documentRoutes";
import studyRoutes from "./routes/studyRoutes";
import guideRoutes from "./routes/guideRoutes";
import pyqRoutes from "./routes/pyqRoutes";
import podcastRoutes from "./routes/podcastRoutes";
import visualRoutes from "./routes/visualRoutes";
import magicStudioRoutes from "./routes/magicStudioRoutes";
import healthRoutes from "./routes/healthRoutes";
import { registerWebSocketUpgrade, registerWebSocketHandlers } from "./routes/wsRoutes";
import { setupNetworkEnvironment, setupExpressParsers, mountViteOrStatic } from "./config/serverMiddleware";
import { setupCorsMiddleware } from "./config/corsConfig";
import { createRateLimiter } from "./config/rateLimiter";

// Initialize environment & networking
dotenv.config();
process.env.DISABLE_HMR = "true";
setupNetworkEnvironment();

function resolveServerPort(): number {
  const portArgIndex = process.argv.indexOf("--port");
  if (portArgIndex !== -1 && process.argv[portArgIndex + 1]) {
    const parsed = parseInt(process.argv[portArgIndex + 1], 10);
    if (!isNaN(parsed) && parsed > 0) return parsed;
  }
  if (process.env.DEFAULT_APP_PORT) {
    const parsed = parseInt(process.env.DEFAULT_APP_PORT, 10);
    if (!isNaN(parsed) && parsed > 0) return parsed;
  }
  if (process.env.PORT && process.env.PORT !== "8080") {
    const parsed = parseInt(process.env.PORT, 10);
    if (!isNaN(parsed) && parsed > 0) return parsed;
  }
  return 3000;
}

const PORT = resolveServerPort();
const app = express();

setupCorsMiddleware(app);
setupExpressParsers(app);

// Apply rate-limiting to heavy AI generation and document extraction routes
const aiRateLimiter = createRateLimiter({ windowMs: 60 * 1000, maxRequests: 50 });
app.use("/api/upload", aiRateLimiter);
app.use("/api/generate-", aiRateLimiter);
app.use("/api/curriculum", aiRateLimiter);

// Anti-spam shield for document context and PYQ routes (100 req/min)
const generalRateLimiter = createRateLimiter({ windowMs: 60 * 1000, maxRequests: 100 });
app.use("/api/active-document", generalRateLimiter);
app.use("/api/clear-document", generalRateLimiter);
app.use("/api/pyq-", generalRateLimiter);

// Mount Modular API Routes
app.use(healthRoutes);
app.use(authRoutes);
app.use(documentRoutes);
app.use(studyRoutes);
app.use(guideRoutes);
app.use(pyqRoutes);
app.use(podcastRoutes);
app.use(visualRoutes);
app.use(magicStudioRoutes);

// Create HTTP server
const server = http.createServer(app);
server.setTimeout(300000);
server.keepAliveTimeout = 65000;
server.headersTimeout = 66000;

// Create WebSocket servers
const wss = new WebSocketServer({ noServer: true });
const wssConcierge = new WebSocketServer({ noServer: true });
const wssKiaraLive = new WebSocketServer({ noServer: true });
const wssGuideLive = new WebSocketServer({ noServer: true });

// Attach Upgrade Handler and Connection Listeners
registerWebSocketUpgrade(server, { wss, wssConcierge, wssKiaraLive, wssGuideLive });
registerWebSocketHandlers({ wss, wssConcierge, wssKiaraLive, wssGuideLive });

// Mount Vite or static production asset delivery
mountViteOrStatic(app, server, PORT).catch((err) => {
  console.error("[Server] Error during Vite middleware startup:", err);
});

export { app, server };
