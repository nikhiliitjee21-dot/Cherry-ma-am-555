/**
 * corsConfig.ts
 * Configures dynamic Cross-Origin Resource Sharing (CORS) for standalone or multi-domain deployments.
 * Supports environment-configured allowed origins (e.g. student and admin domains)
 * while preserving seamless local development and unified single-domain execution.
 */
import { Express, Request, Response, NextFunction } from "express";

/**
 * Parses and returns allowed origins list from environment variables
 */
export function getAllowedOrigins(): string[] {
  const envOrigins = process.env.CORS_ALLOWED_ORIGINS;
  if (!envOrigins || envOrigins.trim() === "*" || envOrigins.trim() === "") {
    return ["*"];
  }
  return envOrigins
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);
}

/**
 * Express middleware to handle CORS headers and preflight OPTIONS requests
 */
export function setupCorsMiddleware(app: Express): void {
  const allowedOrigins = getAllowedOrigins();

  app.use((req: Request, res: Response, next: NextFunction) => {
    const origin = req.headers.origin;

    if (origin) {
      const isExplicitlyAllowed = allowedOrigins.includes(origin);
      const isLocalOrPreview =
        origin.startsWith("http://localhost:") ||
        origin.startsWith("http://127.0.0.1:") ||
        origin.includes(".run.app") ||
        origin.includes(".aistudio-preview.com");

      if (isExplicitlyAllowed || isLocalOrPreview) {
        res.setHeader("Access-Control-Allow-Origin", origin);
        res.setHeader("Access-Control-Allow-Credentials", "true");
      } else if (allowedOrigins.includes("*")) {
        // Safe wildcard without reflecting untrusted origin or exposing credentials
        res.setHeader("Access-Control-Allow-Origin", "*");
      }
    } else if (allowedOrigins.includes("*")) {
      res.setHeader("Access-Control-Allow-Origin", "*");
    }

    res.setHeader(
      "Access-Control-Allow-Methods",
      "GET, POST, PUT, DELETE, PATCH, OPTIONS"
    );
    const requestedHeaders = req.headers["access-control-request-headers"];
    res.setHeader(
      "Access-Control-Allow-Headers",
      requestedHeaders ||
        "Content-Type, Authorization, X-Requested-With, Accept, Origin, Range, X-App-Mode, x-gemini-api-key, x-api-key, *"
    );
    res.setHeader("Access-Control-Expose-Headers", "Content-Range, X-Content-Range");
    res.setHeader("Access-Control-Max-Age", "86400");

    // Handle preflight OPTIONS request immediately
    if (req.method === "OPTIONS") {
      res.sendStatus(204);
      return;
    }

    next();
  });
}
