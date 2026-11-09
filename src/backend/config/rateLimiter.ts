/**
 * rateLimiter.ts
 * Lightweight in-memory sliding-window rate limiter for heavy AI endpoints.
 * Strict < 60 LOC, 100% modular.
 */
import { Request, Response, NextFunction } from "express";

interface RateLimitRecord {
  count: number;
  resetAt: number;
}

const ipMap = new Map<string, RateLimitRecord>();

// Periodic cleanup every 5 minutes to release stale memory
setInterval(() => {
  const now = Date.now();
  for (const [ip, rec] of ipMap.entries()) {
    if (rec.resetAt < now) {
      ipMap.delete(ip);
    }
  }
}, 5 * 60 * 1000).unref();

export function createRateLimiter(options: {
  windowMs?: number;
  maxRequests?: number;
  message?: string;
} = {}) {
  const windowMs = options.windowMs || 60 * 1000;
  const maxRequests = options.maxRequests || 45;
  const message = options.message || "Too many requests. Please wait a moment before trying again.";

  return (req: Request, res: Response, next: NextFunction) => {
    const ip = (req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim() || req.socket.remoteAddress || "unknown";
    const now = Date.now();
    const record = ipMap.get(ip);

    if (!record || record.resetAt < now) {
      ipMap.set(ip, { count: 1, resetAt: now + windowMs });
      return next();
    }

    record.count++;
    if (record.count > maxRequests) {
      return res.status(429).json({
        success: false,
        error: message,
        retryAfterMs: Math.max(0, record.resetAt - now),
      });
    }

    next();
  };
}
