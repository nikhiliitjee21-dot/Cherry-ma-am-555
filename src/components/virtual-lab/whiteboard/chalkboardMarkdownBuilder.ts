/**
 * chalkboardMarkdownBuilder.ts
 * Builds structured chalkboard lecture notes formatted in Markdown & LaTeX
 * for rendering directly on the Classroom Whiteboard.
 */
import { ExperimentContext } from "./whiteboardTypes";
import { getExperimentChalkboardSvg } from "./svgs";

/**
 * Builds the complete, structured markdown notes to be rendered on the Classroom Whiteboard
 */
export function buildExperimentChalkboardContent(
  experiment: ExperimentContext,
  currentParams: Record<string, number> = {},
  observations: any[] = []
): string {
  const title = experiment.title || "Virtual Lab Experiment";
  const hindiTitle = experiment.hindiTitle ? ` (${experiment.hindiTitle})` : "";
  const subject = experiment.subject ? experiment.subject.toUpperCase() : "STEM";
  const category = experiment.category || "Laboratory Science";
  const aim = experiment.aim || "To investigate the governing physical laws and verify theoretical predictions through virtual simulation.";
  const conceptFormula = experiment.conceptFormula || "";
  const explanation = experiment.explanation || "";
  const apparatus = experiment.apparatus || [];
  const procedure = experiment.procedure || [];
  const precautions = experiment.precautions || [];
  const vivaQuestions = experiment.vivaQuestions || [];

  // Generate SVG Schematic
  const svgDiagram = experiment.svgDiagram || getExperimentChalkboardSvg(experiment.id || "", currentParams);

  // Format Live Parameters Section
  let paramsMarkdown = "";
  if (Object.keys(currentParams).length > 0) {
    paramsMarkdown = `### 📊 Live Parameter Values Set in Lab (वर्तमान मान):\n` +
      Object.entries(currentParams)
        .map(([key, val]) => {
          const cfg = experiment.paramConfigs?.find((c) => c.key === key);
          const label = cfg?.label || key;
          const unit = cfg?.unit ? ` ${cfg.unit}` : "";
          return `- **${label}:** \`${val}${unit}\``;
        })
        .join("\n") +
      "\n\n";
  }

  // Format Procedure Section
  let procedureMarkdown = "";
  if (procedure.length > 0) {
    procedureMarkdown = `### 🧪 Step-by-Step Experimental Procedure (प्रयोग विधि):\n` +
      procedure
        .map((step) => {
          const num = step.stepNumber || 1;
          const stitle = step.title ? `**${step.title}**: ` : "";
          const tip = step.tip ? ` *(Tip: ${step.tip})*` : "";
          return `${num}. ${stitle}${step.instruction}${tip}`;
        })
        .join("\n") +
      "\n\n";
  }

  // Format Apparatus Section
  let apparatusMarkdown = "";
  if (apparatus.length > 0) {
    apparatusMarkdown = `### 🧰 Required Apparatus & Setup (आवश्यक उपकरण):\n` +
      apparatus.map((item) => `- ${item}`).join("\n") +
      "\n\n";
  }

  // Format Precautions Section
  let precautionsMarkdown = "";
  if (precautions.length > 0) {
    precautionsMarkdown = `### ⚠️ Important Precautions & Exam Traps (सावधानियां):\n` +
      precautions.map((p) => `- ⚠️ ${p}`).join("\n") +
      "\n\n";
  }

  // Format Viva Questions Section
  let vivaMarkdown = "";
  if (vivaQuestions.length > 0) {
    vivaMarkdown = `### ❓ Viva-Voce Conceptual Questions (मौखिक प्रश्नोत्तर):\n` +
      vivaQuestions
        .map((vq) => {
          const formulaStr = vq.formula ? ` *(Formula: \`$$${vq.formula}$$\`)*` : "";
          return `- **Q:** ${vq.question}\n  **A:** ${vq.answer}${formulaStr}`;
        })
        .join("\n\n") +
      "\n\n";
  }

  // Combine full markdown
  return `# 🔬 ${title}${hindiTitle}
**Subject:** ${subject} | **Category:** ${category} | **Mode:** Virtual Lab Whiteboard Explanation

### 🎯 Objective & Aim (प्रयोग का उद्देश्य):
${aim}

${svgDiagram}

${conceptFormula ? `### 💡 Core Governing Formulas & Principle (मूल सिद्धांत व सूत्र):\n$$${conceptFormula}$$\n\n` : ""}${explanation ? `**Conceptual Explanation:**\n${explanation}\n\n` : ""}${paramsMarkdown}${apparatusMarkdown}${procedureMarkdown}${precautionsMarkdown}${vivaMarkdown}---
*Notes synchronized live from STEM Virtual Lab Studio with Cherry Ma'am.*`;
}
