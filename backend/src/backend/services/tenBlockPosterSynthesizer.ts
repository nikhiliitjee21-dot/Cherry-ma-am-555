import { ExtractedChapterInsights, TenBlockPosterData } from "../../types";
import { getForcePressureTenBlockData } from "./tenBlockForcePressureData";
import { synthesizeGenericTenBlockPoster } from "./tenBlockGenericData";

export function buildTenBlockPosterData(
  insights: ExtractedChapterInsights
): TenBlockPosterData {
  const title = (insights.chapterTitle || "Force & Pressure").trim();
  const lowerTitle = title.toLowerCase();
  const subject = (insights.subject || "Physics").toUpperCase();
  const grade = (insights.grade || "Class 8").toUpperCase();

  const isForcePressure =
    lowerTitle.includes("force") ||
    lowerTitle.includes("pressure") ||
    lowerTitle.includes("thrust");

  if (isForcePressure) {
    return getForcePressureTenBlockData(grade, title);
  }

  return synthesizeGenericTenBlockPoster(insights, subject, grade, title);
}
