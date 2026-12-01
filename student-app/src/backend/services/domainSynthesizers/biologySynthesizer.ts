import { ExtractedChapterInsights } from "../../../types";
import { UnifiedPosterData } from "../../../types/unifiedInfographicTypes";
import { synthesizeHumanEyePoster } from "./humanEyeSynthesizer";
import { synthesizeRespirationPoster } from "./respirationSynthesizer";
import { synthesizeDynamicInsightPoster } from "./dynamicInsightPosterSynthesizer";

/**
 * Universal Biology Poster Synthesizer Router
 * Seamlessly routes to specialized iconic posters (Human Eye, Respiration/4-Second Journey of Air)
 * or dynamically synthesizes publication-grade modules for any other biological topic.
 */
export function synthesizeBiologyPoster(
  insights: ExtractedChapterInsights,
  subject: string,
  grade: string,
  title: string
): UnifiedPosterData {
  const text = `${title} ${insights.chapterTitle || ""} ${insights.coreConcepts.join(" ")}`.toLowerCase();

  // 1. Respiration & The 4-Second Journey of Air
  if (
    text.includes("air") ||
    text.includes("journey") ||
    text.includes("respirat") ||
    text.includes("breath") ||
    text.includes("lung") ||
    text.includes("alveol") ||
    text.includes("gas exchange") ||
    text.includes("inhalation") ||
    text.includes("exhalation")
  ) {
    return synthesizeRespirationPoster(insights, subject, grade, title);
  }

  // 2. The Human Eye & Vision
  if (
    text.includes("eye") ||
    text.includes("vision") ||
    text.includes("cornea") ||
    text.includes("retina") ||
    text.includes("pupil") ||
    text.includes("accommodation") ||
    text.includes("myopia") ||
    text.includes("hypermetropia")
  ) {
    return synthesizeHumanEyePoster(insights, subject, grade, title);
  }

  // 3. Dynamic Biological Synthesis for any other chapter (Cell, Photosynthesis, Genetics, etc.)
  return synthesizeDynamicInsightPoster(insights, "biology", subject, grade, title);
}
