import { ConceptInfographicData } from "../../types";
import { PosterDataResult } from "./usePosterData";

export function generatePosterMarkdown(
  data: ConceptInfographicData,
  posterData: PosterDataResult
): string {
  const title =
    data.mainTitle || (data as any).metadata?.title || "Visual Concept Cheat Sheet";
  const subject =
    data.header?.subject || (data as any).metadata?.subjectBadge || "SCIENCE";
  const grade =
    data.header?.grade || (data as any).metadata?.gradeBadge || "Class 10/11";
  const formula = data.observationSection?.formulaLatex || "";

  let md = `# ${title} (${subject} - ${grade})\n\n`;
  md += `**Definition / Core Summary**: ${
    posterData.cleanDefPill || data.definitionPill || ""
  }\n\n`;

  if (posterData.hasMultiBlockData) {
    if (posterData.occurrenceCardData?.bullets?.length) {
      md += `## 1. ${posterData.occurrenceCardData.cardTitle || "Natural Occurrence"}\n`;
      posterData.occurrenceCardData.bullets.forEach((b: any) => {
        md += `- **${b.label}**: ${b.text}\n`;
      });
      md += `\n`;
    }
    if (posterData.formsCardData?.items?.length) {
      md += `## 2. ${
        posterData.formsCardData.cardTitle || "Forms & Physical States"
      }\n`;
      posterData.formsCardData.items.forEach((item: any, idx: number) => {
        md += `${idx + 1}. **${item.name}** (${item.badge || ""}): ${
          item.description
        }\n`;
      });
      md += `\n`;
    }
    if (posterData.labPrepSectionData?.sectionTitle) {
      md += `## 3. ${posterData.labPrepSectionData.sectionTitle}\n`;
      if (posterData.labPrepSectionData.reactionEquationLatex) {
        md += `$$${posterData.labPrepSectionData.reactionEquationLatex}$$\n\n`;
      }
      md += `- **Reactants**: ${
        posterData.labPrepSectionData.reactantsOrInputs || ""
      }\n`;
      md += `- **Setup & Drying**: ${
        posterData.labPrepSectionData.precautionsAndDrying || ""
      }\n`;
      md += `- **Collection Method**: ${
        posterData.labPrepSectionData.collectionMethod || ""
      }\n`;
    }
  } else {
    if (formula) {
      md += `## Governing Formulation\n$$${formula}$$\n\n`;
    }
    if (data.caseStudies?.length) {
      md += `### Core Scenarios & Case Studies\n`;
      data.caseStudies.forEach((cs, idx) => {
        md += `${idx + 1}. **${cs.title}**: ${cs.observationText}\n`;
      });
      md += `\n`;
    }
  }

  return md;
}
