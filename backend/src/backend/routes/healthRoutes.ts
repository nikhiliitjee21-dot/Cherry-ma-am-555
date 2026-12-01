/**
 * healthRoutes.ts
 * Health check & diagnostic routes for deployment platforms (Docker, Cloud Run, AWS, Render).
 */
import { Router, Request, Response } from "express";

const router = Router();

router.get("/api/health", (req: Request, res: Response) => {
  const isStandalone =
    process.env.STANDALONE_API === "true" || process.env.SERVE_STATIC === "false";

  res.status(200).json({
    status: "ok",
    service: "cherry-ai-backend",
    mode: isStandalone ? "standalone-api" : "unified",
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
    corsAllowedOrigins: process.env.CORS_ALLOWED_ORIGINS || "*",
  });
});

export default router;
