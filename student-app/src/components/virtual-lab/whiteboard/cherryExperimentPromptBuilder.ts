/**
 * cherryExperimentPromptBuilder.ts
 * Builds the comprehensive spoken prompt to inject into Cherry Ma'am's live voice session
 * when transitioning from the Virtual Lab Studio to Classroom Whiteboard explanation.
 */
import { ExperimentContext } from "./whiteboardTypes";

/**
 * Builds the comprehensive spoken prompt to inject into Cherry Ma'am's live session
 */
export function buildCherryExperimentSpokenPrompt(
  experiment: ExperimentContext,
  currentParams: Record<string, number> = {},
  observations: any[] = [],
  studentName: string = "beta",
  studentGrade: string = "Class 10",
  studentBoard: string = "CBSE"
): string {
  const title = experiment.title || "Virtual Lab Experiment";
  const hindiTitle = experiment.hindiTitle || "";
  const aim = experiment.aim || "Investigating physical and chemical laws.";
  const conceptFormula = experiment.conceptFormula || "";
  const apparatus = (experiment.apparatus || []).join(", ");
  const currentParamsList = Object.entries(currentParams)
    .map(([k, v]) => `${k} = ${v}`)
    .join(", ");

  return `[SYSTEM TRIGGER: EXPERIMENT WHITEBOARD EXPLANATION WITH CHERRY MA'AM]:
Student "${studentName}" (Grade: ${studentGrade}, Board: ${studentBoard}) has clicked "Ask Cherry Ma'am to Explain on Whiteboard" from the Virtual Lab Studio for the experiment: "${title}"${hindiTitle ? ` (${hindiTitle})` : ""}.

COMPLETE EXPERIMENT CONTEXT FOR CHERRY MA'AM:
- Topic: ${title}
- Subject: ${experiment.subject || "Science"} | Category: ${experiment.category || "Lab"}
- Aim: ${aim}
- Core Formula: ${conceptFormula}
- Apparatus: ${apparatus}
- Live Slider Parameters set by student right now: ${currentParamsList || "Default baseline parameters"}
- Theory & Procedure: ${experiment.explanation || "Step-by-step experimental derivation"}
${experiment.cherryObservation?.examTrap ? `- Key Board Exam Trap: ${experiment.cherryObservation.examTrap}` : ""}

MANDATORY EXECUTION FOR CHERRY MA'AM:
1. Immediately call \`setTeachingState(phase='concept')\` and call \`updateWhiteboard\` to show the complete experiment chalkboard notes with the schematic diagram, LaTeX formulas, apparatus, procedure, and live parameter values.
2. In your signature energetic, sassy, warm Hinglish voice as Cherry Ma'am, greet the student enthusiastically:
   "Namaste ${studentName}! Wah, Virtual Lab me '${title}' experiment kar rahe the? Bahut hi badhiya topic choose kiya! Chalo blackboard par is pure experiment ko step-by-step crystal clear samajhte hain—iska aim, ray/circuit diagram, apparatus setup, aur mathematical formulas!"
3. Explain the experiment clearly in your warm Hinglish style:
   - Break down the Aim and why we perform this experiment.
   - Walk through the schematic diagram and apparatus drawn on the blackboard.
   - Explain the core governing formula (${conceptFormula}) and sign conventions/laws.
   - Connect the explanation directly to the live parameters the student set in the lab (${currentParamsList}).
   - Highlight the important precautions and board exam traps.
4. Conclude your explanation by asking a quick, engaging viva-voce conceptual check question to the student!`;
}
