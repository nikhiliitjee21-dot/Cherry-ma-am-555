/**
 * bootcampStepAuditData.ts
 * Master Step-Marking Audit Rubrics for EDURACT 5-Day Maths Bootcamp.
 * Exact CBSE Class 10 Marking Scheme (Step-by-Step Marks & Leakage Penalty Rules).
 */
import { BootcampQuestion, NotebookStepAuditData } from "../types/bootcampTypes";

export const CURATED_STEP_AUDITS: Record<string, NotebookStepAuditData> = {
  // Day 1 Question 1: √5 is irrational
  "q-day1-01": {
    questionId: "q-day1-01",
    totalMarks: 3,
    steps: [
      {
        stepNumber: 1,
        label: "Assumption & Co-prime Condition",
        marks: 0.5,
        examinerExpectation: "State 'Let √5 = a/b where a and b are co-prime integers and b ≠ 0'.",
        mandatoryKeywords: ["co-prime", "integers", "b ≠ 0"],
        leakagePenalty: 0.5,
        penaltyReason: "Omitting 'co-prime' loses 0.5 mark immediately in CBSE Board checking.",
        remediationSnippet: "Let us assume that √5 = a/b, where a and b are co-prime integers and b ≠ 0.",
      },
      {
        stepNumber: 2,
        label: "Squaring & Divisibility of a²",
        marks: 1.0,
        examinerExpectation: "Square both sides: 5b² = a² and cite theorem: '5 divides a² ⟹ 5 divides a'.",
        mandatoryKeywords: ["5b² = a²", "5 divides a²", "5 divides a"],
        leakagePenalty: 0.5,
        penaltyReason: "Writing '5 divides a' without mentioning '5 divides a²' loses 0.5 mark.",
        remediationSnippet: "5b² = a² ⟹ 5 divides a² ⟹ 5 divides a (by Theorem 1.2).",
      },
      {
        stepNumber: 3,
        label: "Substitution a = 5c & Divisibility of b²",
        marks: 1.0,
        examinerExpectation: "Substitute a = 5c ⟹ 5b² = 25c² ⟹ b² = 5c² ⟹ 5 divides b² ⟹ 5 divides b.",
        mandatoryKeywords: ["a = 5c", "b² = 5c²", "5 divides b"],
        leakagePenalty: 0.5,
        penaltyReason: "Calculation jump or missing 'b² = 5c²' deduction.",
        remediationSnippet: "Let a = 5c. Then 5b² = 25c² ⟹ b² = 5c² ⟹ 5 divides b.",
      },
      {
        stepNumber: 4,
        label: "Contradiction & Final Conclusion",
        marks: 0.5,
        examinerExpectation: "State that 5 is a common factor of both a and b, which contradicts that a and b are co-prime. Conclude √5 is irrational.",
        mandatoryKeywords: ["common factor", "contradicts", "co-prime", "irrational"],
        leakagePenalty: 0.5,
        penaltyReason: "Skipping explicit contradiction statement before final line.",
        remediationSnippet: "This contradicts the fact that a and b are co-prime. Hence, √5 is irrational.",
      },
    ],
    examinerProTip: "Examiners specifically look for the word 'co-prime' in Step 1 and the theorem citation in Step 2. Keep these two highlighted with a box in your answer sheet.",
  },

  // Day 1 Question 2: HCF × LCM
  "q-day1-02": {
    questionId: "q-day1-02",
    totalMarks: 2,
    steps: [
      {
        stepNumber: 1,
        label: "Formula Statement",
        marks: 0.5,
        examinerExpectation: "State 'HCF(a, b) × LCM(a, b) = a × b'.",
        mandatoryKeywords: ["HCF × LCM = a × b"],
        leakagePenalty: 0.5,
        penaltyReason: "Direct calculation without writing the standard formula loses 0.5 mark.",
        remediationSnippet: "We know that HCF(a, b) × LCM(a, b) = Product of numbers (a × b).",
      },
      {
        stepNumber: 2,
        label: "Substitution of Given Values",
        marks: 0.5,
        examinerExpectation: "Substitute a = 306, b = 657, HCF = 9 ⟹ 9 × LCM = 306 × 657.",
        mandatoryKeywords: ["9 × LCM", "306 × 657"],
        leakagePenalty: 0.5,
        penaltyReason: "Writing values incorrectly or skipping the equation setup.",
        remediationSnippet: "9 × LCM = 306 × 657 ⟹ LCM = (306 × 657) / 9.",
      },
      {
        stepNumber: 3,
        label: "Calculation & Final Answer Box",
        marks: 1.0,
        examinerExpectation: "Simplify: (306 / 9) = 34 ⟹ 34 × 657 = 22338.",
        mandatoryKeywords: ["22338", "34 × 657"],
        leakagePenalty: 0.5,
        penaltyReason: "Multiplication slip or omitting the final answer highlight.",
        remediationSnippet: "LCM(306, 657) = 34 × 657 = 22,338.",
      },
    ],
    examinerProTip: "Never multiply 306 × 657 first! Always divide 306 by 9 = 34 first, then multiply 34 × 657. This reduces calculation mistakes by 90%.",
  },
};

/**
 * Returns the exact step-marking audit data for a given question.
 * If not in curated dictionary, auto-generates a high-fidelity CBSE rubric from the question's model steps.
 */
export function getStepAuditForQuestion(question: BootcampQuestion): NotebookStepAuditData {
  if (CURATED_STEP_AUDITS[question.id]) {
    return CURATED_STEP_AUDITS[question.id];
  }

  // Synthesize from modelSolutionSteps
  const totalMarks = question.marks || 3;
  const rawSteps = question.modelSolutionSteps || [
    "Step 1: Write given values, formula and required statement.",
    "Step 2: Substitute values and show step-by-step mathematical working.",
    "Step 3: State final answer with proper units and conclusion.",
  ];

  const stepCount = Math.min(rawSteps.length, 4);
  const marksPerStep = parseFloat((totalMarks / stepCount).toFixed(1));

  const steps = rawSteps.slice(0, stepCount).map((stepText, idx) => {
    const stepNum = idx + 1;
    let label = `Step ${stepNum}: Solution Progress`;
    let expectation = stepText;
    let penaltyReason = "Incomplete step working or missing intermediate logic.";
    let keywords = ["Formula", "Calculation", "Step"];

    if (stepNum === 1) {
      label = "Given Data, Conditions & Formula";
      penaltyReason = "Missing formula or unstated given parameters.";
      keywords = ["Given", "Formula", "Theorem"];
    } else if (stepNum === stepCount) {
      label = "Final Value, Units & Conclusion Box";
      penaltyReason = "Missing unit (e.g. cm², litres, km/h) or calculation slip.";
      keywords = ["Unit", "Final Value", "Answer"];
    } else {
      label = `Intermediate Mathematical Derivation ${stepNum - 1}`;
      penaltyReason = "Sign mistake, skipped theorem reference, or algebraic error.";
      keywords = ["Substitute", "Simplify", "Equals"];
    }

    return {
      stepNumber: stepNum,
      label,
      marks: idx === stepCount - 1 ? parseFloat((totalMarks - marksPerStep * (stepCount - 1)).toFixed(1)) : marksPerStep,
      examinerExpectation: expectation,
      mandatoryKeywords: keywords,
      leakagePenalty: 0.5,
      penaltyReason,
      remediationSnippet: stepText,
    };
  });

  return {
    questionId: question.id,
    totalMarks,
    steps,
    examinerProTip: question.examTrapAlert || "Ensure every line has appropriate justification in brackets like (Given) or (By Theorem).",
  };
}
