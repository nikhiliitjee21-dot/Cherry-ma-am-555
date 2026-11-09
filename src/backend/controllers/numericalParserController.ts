/**
 * numericalParserController.ts
 * Express Controller for AI Physics Numerical Problem Parsing.
 * Strict < 90 LOC.
 */
import { Request, Response } from "express";
import { sendApiError } from "../config/gemini";
import { parsePhysicsNumericalProblem } from "../services/numericalParserService";

export async function parsePhysicsProblemHandler(req: Request, res: Response) {
  try {
    const { problemText = "", grade = "Class 11", subject = "physics" } = req.body;

    if (!problemText || typeof problemText !== "string" || !problemText.trim()) {
      return res.status(400).json({
        success: false,
        error: "problemText is required to parse a physics numerical problem.",
      });
    }

    const result = await parsePhysicsNumericalProblem(problemText.trim(), grade, subject);
    return res.json({ success: true, ...result });
  } catch (err: any) {
    console.error("[Numerical Parser Controller] Error:", err);
    return sendApiError(res, "Failed to parse physics numerical problem", err);
  }
}
