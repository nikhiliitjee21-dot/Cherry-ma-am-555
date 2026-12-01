/**
 * magicStudioRoutes.ts
 * Express router for Magic Studio presets and image transformations.
 * Adheres strictly to < 300 LOC, safe validation, and clean REST patterns.
 */
import { Router, Request, Response } from "express";
import { processMagicStudioTransform } from "../services/magicStudioService";
import { sendApiError } from "../config/gemini";
import { DEFAULT_MAGIC_PRESETS, MagicStudioPresetMeta, MagicStudioRequest } from "../../types/magicStudio";

const router = Router();

export const MAGIC_STUDIO_PRESETS: MagicStudioPresetMeta[] = DEFAULT_MAGIC_PRESETS;

router.get("/api/magic-studio/presets", (_req: Request, res: Response) => {
  return res.json({ success: true, presets: MAGIC_STUDIO_PRESETS });
});

router.post("/api/magic-studio/transform", async (req: Request, res: Response) => {
  try {
    const { presetId, images, topicHint, classGrade, subject } = req.body as MagicStudioRequest;

    if (!presetId) {
      return res.status(400).json({ success: false, error: "presetId is required." });
    }

    if (!images || !Array.isArray(images) || images.length === 0) {
      return res.status(400).json({ success: false, error: "At least one source image is required." });
    }

    const result = await processMagicStudioTransform(
      { presetId, images, topicHint, classGrade, subject },
      req
    );

    return res.json({ success: true, result });
  } catch (err: any) {
    console.error("[MagicStudioRoutes] Transformation error:", err);
    return sendApiError(res, "Magic Studio transformation failed", err);
  }
});

export default router;
