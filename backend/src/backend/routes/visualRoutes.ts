/**
 * visualRoutes.ts
 * Dedicated Express router for on-demand 3D scientific visual generation.
 * Strict < 300 LOC compliance and graceful error handling.
 */
import { Router, Request, Response } from "express";
import {
  generateScientificVisual,
  getCachedVisual,
} from "../services/visualGenerationService";

const router = Router();

/**
 * POST /api/visual/generate
 * Generates or fetches cached 3D visual for a scientific study topic
 */
router.post("/api/visual/generate", async (req: Request, res: Response) => {
  try {
    const {
      topicTitle,
      subject = "Physics",
      aspectRatio = "1:1",
      forceRefresh = false,
      customPrompt,
      topicId,
    } = req.body || {};

    if (!topicTitle || typeof topicTitle !== "string" || !topicTitle.trim()) {
      return res.status(400).json({
        success: false,
        error: "Missing required string parameter: topicTitle",
      });
    }

    const validAspectRatios = ["1:1", "4:3", "16:9", "3:4"] as const;
    const resolvedAspect = validAspectRatios.includes(aspectRatio) ? aspectRatio : "1:1";

    const result = await generateScientificVisual({
      topicId,
      topicTitle: topicTitle.trim(),
      subject,
      aspectRatio: resolvedAspect,
      forceRefresh: Boolean(forceRefresh),
      customPrompt,
      reqOrKey: req,
    });

    if (result.success && result.imageUrl) {
      return res.status(200).json({
        success: true,
        topicId,
        topicTitle: topicTitle.trim(),
        imageUrl: result.imageUrl,
        cached: result.cached,
        promptUsed: result.promptUsed,
      });
    }

    const statusCode = result.isQuota ? 429 : 500;
    return res.status(statusCode).json({
      success: false,
      error: result.error || "Failed to generate 3D scientific visual.",
      isQuota: Boolean(result.isQuota),
    });
  } catch (err: any) {
    console.error("[VisualRoutes] Unexpected error in /api/visual/generate:", err);
    return res.status(500).json({
      success: false,
      error: err?.message || "Internal server error during visual generation",
    });
  }
});

/**
 * GET /api/visual/cache
 * Check if a visual is already pre-generated in memory
 */
router.get("/api/visual/cache", (req: Request, res: Response) => {
  const topicTitle = req.query.topicTitle as string;
  const aspectRatio = (req.query.aspectRatio as string) || "1:1";

  if (!topicTitle) {
    return res.status(400).json({ success: false, error: "Missing topicTitle query param" });
  }

  const cachedUrl = getCachedVisual(topicTitle, aspectRatio as any);
  return res.status(200).json({
    cached: Boolean(cachedUrl),
    imageUrl: cachedUrl || null,
  });
});

export default router;
