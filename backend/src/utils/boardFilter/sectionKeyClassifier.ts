/**
 * sectionKeyClassifier.ts
 * Pedagogical key classification for blackboard markdown notes and sections.
 * Normalizes headers, handles emojis, and canonicalizes topic slugs.
 *
 * Strict < 150 LOC, 100% modular.
 */

export function classifySectionKey(headerLine: string): string {
  const clean = headerLine
    .replace(/^#+\s*/, "")
    .replace(/^(?:📌|💡|📐|⚗️|🧪|⚠️|🔍|📝|⚡|🎨|❓|🎯)\s*/, "")
    .replace(/^\d+[\s\.)\-]+/, "")
    .replace(/[*_]/g, "")
    .trim();
  const lower = clean.toLowerCase();

  // Diagnostic Socratic & Mistake Keys
  if (
    lower.includes("identified mistake") ||
    lower.includes("mistake diagnosis") ||
    lower.includes("identified error") ||
    lower.includes("galat step")
  ) {
    return "identified_mistakes";
  }

  if (
    lower.includes("verification result") ||
    lower.includes("100% correct")
  ) {
    return "verification_result";
  }

  if (
    lower.includes("correct step") ||
    lower.includes("correct solution") ||
    lower.includes("sahi step") ||
    lower.includes("worked solution")
  ) {
    return "correct_solution";
  }

  if (
    lower.includes("student attempt") ||
    lower.includes("student working") ||
    lower.includes("vidyarthi")
  ) {
    return "student_attempt";
  }

  if (
    lower.includes("socratic investigation") ||
    lower.includes("investigation card")
  ) {
    return "socratic_investigation";
  }

  if (
    lower.includes("never repeat") ||
    lower.includes("golden rule") ||
    (lower.includes("key rule") && lower.includes("mistake"))
  ) {
    return "mistake_rule";
  }

  // Doubt Solver Keys
  if (
    lower.includes("question / problem statement") ||
    lower.includes("problem statement") ||
    lower.includes("question statement") ||
    lower.includes("doubt question") ||
    (lower.includes("question") && !lower.includes("paper") && !lower.includes("weightage") && !lower.includes("exam"))
  ) {
    return "doubt_question";
  }

  if (
    lower.includes("step-by-step blackboard solution") ||
    lower.includes("step by step blackboard solution") ||
    lower.includes("blackboard solution") ||
    lower.includes("doubt solution")
  ) {
    return "doubt_solution";
  }

  if (
    lower.includes("socratic problem solving")
  ) {
    return "socratic_problem_solving";
  }

  // Visual Diagram / Schematic / Circuit / Ray Diagram / Vector Sketch
  if (
    lower.includes("diagram") ||
    lower.includes("schematic") ||
    lower.includes("circuit") ||
    lower.includes("ray diagram") ||
    lower.includes("vector sketch") ||
    lower.includes("svg") ||
    lower.includes("🎨") ||
    lower.includes("chitra") ||
    lower.includes("aarekh") ||
    lower.includes("चित्र") ||
    lower.includes("आरेख")
  ) {
    return "visual_diagram";
  }

  // Phase 1 Sub-Beat 3: Prediction Poll & Dilemma Card
  if (
    lower.includes("poll") ||
    lower.includes("prediction") ||
    lower.includes("gut-check") ||
    lower.includes("dilemma")
  ) {
    return "prediction_poll";
  }

  // Phase 4: Doubt Breakdown & Solver
  if (
    lower.includes("🔍") ||
    lower.includes("doubt") ||
    lower.includes("cognitive") ||
    lower.includes("breakdown") ||
    lower.includes("जिज्ञासा")
  ) {
    return "doubt_breakdown";
  }

  // Phase 3 Sub-Beat 3b: Exam Trap & Warnings
  if (
    lower.includes("⚠️") ||
    lower.includes("common mistake") ||
    lower.includes("trap") ||
    lower.includes("pitfall") ||
    lower.includes("सावधानी")
  ) {
    return "pitfall";
  }

  // Phase 3 Sub-Beat 2: Step 1 Formula Selection & Substitution
  if (
    lower.includes("step 1") ||
    lower.includes("step-1") ||
    lower.includes("step 01") ||
    (lower.includes("step") && lower.includes("substitution"))
  ) {
    return "example_step_1";
  }

  // Phase 3 Sub-Beat 3a: Step 2 Calculation & Final Result
  if (
    lower.includes("step 2") ||
    lower.includes("step-2") ||
    lower.includes("step 02") ||
    lower.includes("calculation") ||
    lower.includes("final result") ||
    lower.includes("final answer") ||
    lower.includes("boxed answer") ||
    lower.includes("boxed result")
  ) {
    return "example_step_2";
  }

  // Phase 3 Sub-Beat 1b: Given Data & Target Variables
  if (
    lower.includes("given data") ||
    lower.includes("given values") ||
    lower.includes("given:") ||
    lower.includes("दिया गया") ||
    lower.includes("to find") ||
    lower.includes("ज्ञात करना")
  ) {
    return "given_data";
  }

  // Phase 3 Sub-Beat 1a: Worked Example / Numerical Problem Statement
  if (
    lower.includes("worked example") ||
    lower.includes("worked numerical") ||
    lower.includes("problem statement") ||
    lower.includes("numerical") ||
    lower.includes("उदाहरण") ||
    (lower.includes("example") && !lower.includes("key concept"))
  ) {
    return "worked_example";
  }

  // Phase 2: Key Concepts
  if (
    lower.includes("💡") ||
    lower.includes("key concept") ||
    lower.includes("core concept") ||
    lower.includes("mukhya bindu") ||
    lower.includes("मुख्य बिंदु")
  ) {
    return "key_concepts";
  }

  // Phase 2: Core Formula & Equations
  if (
    lower.includes("📐") ||
    lower.includes("formula") ||
    lower.includes("equation") ||
    lower.includes("samikaran") ||
    lower.includes("sutra") ||
    lower.includes("सूत्र") ||
    lower.includes("समीकरण")
  ) {
    return "formulas";
  }

  // Phase 2: Chemical Reactions
  if (
    lower.includes("⚗️") ||
    lower.includes("🧪") ||
    lower.includes("reaction") ||
    lower.includes("chemical") ||
    lower.includes("अभिक्रिया")
  ) {
    return "reactions";
  }

  // Fallback: Normalized canonical alphanumeric/unicode slug
  const normalizedSlug = lower.replace(/[^\w\u0900-\u097F]/gi, "").slice(0, 35).trim();
  return normalizedSlug || "topic_title";
}
