import { isSvgTagBoundary, isPollHeaderBoundary } from "./introBeatGating";

/**
 * Returns numeric rank for the active teaching phase.
 * 1: intro -> 2: concept -> 3: example -> 4: doubt -> 5: transition/idle/done
 */
export function getPhaseRank(phase?: string): number {
  if (!phase) return 5;
  const p = phase.toLowerCase();
  if (p === "intro") return 1;
  if (p === "concept") return 2;
  if (p === "example") return 3;
  if (p === "doubt") return 4;
  if (p === "transition" || p === "graduation" || p === "completed" || p === "idle") return 5;
  return 5;
}

/**
 * Checks if a section header contains keywords indicating Phase 2 (Concept).
 */
function isConceptSectionHeader(lower: string): boolean {
  return (
    lower.includes("decode") ||
    lower.includes("concept") ||
    lower.includes("theory") ||
    lower.includes("law") ||
    lower.includes("principle") ||
    lower.includes("definition") ||
    lower.includes("paribhasha") ||
    lower.includes("statement") ||
    lower.includes("formula") ||
    lower.includes("diagram") ||
    lower.includes("figure") ||
    lower.includes("visual") ||
    lower.includes("illustration") ||
    lower.includes("circuit") ||
    lower.includes("graph") ||
    lower.includes("svg") ||
    lower.includes("🎨") ||
    lower.includes("📊") ||
    lower.includes("📐") ||
    lower.includes("equation") ||
    lower.includes("reaction") ||
    lower.includes("chemical") ||
    lower.includes("abhikriya") ||
    lower.includes("अभिक्रिया") ||
    lower.includes("derivation") ||
    lower.includes("📖") ||
    lower.includes("💡") ||
    lower.includes("property") ||
    lower.includes("properties") ||
    lower.includes("point") ||
    lower.includes("points") ||
    lower.includes("observation") ||
    lower.includes("observations") ||
    lower.includes("lakshan") ||
    lower.includes("visheshata") ||
    lower.includes("samikaran") ||
    lower.includes("sutra") ||
    lower.includes("unit") ||
    lower.includes("balanced") ||
    lower.includes("reactant") ||
    lower.includes("product") ||
    lower.includes("part 2") ||
    lower.includes("part 3") ||
    lower.includes("key")
  );
}

/**
 * Maps section headers to their required teaching phase rank (1 to 4).
 */
export function getSectionRequiredPhaseRank(headerText: string, sectionIndex?: number): number {
  if (sectionIndex === 0) return 1;

  if (isSvgTagBoundary(headerText) || isPollHeaderBoundary(headerText)) {
    return 1;
  }

  const lower = headerText.toLowerCase();

  if (
    lower.includes("poll") ||
    lower.includes("prediction") ||
    lower.includes("❓") ||
    lower.includes("sawaal") ||
    lower.includes("warmup") ||
    lower.includes("hook") ||
    lower.includes("option")
  ) {
    return 1;
  }

  // Phase 4 Check: Doubt solver, cognitive breakdown, confusion
  if (
    lower.includes("doubt solver") ||
    lower.includes("cognitive breakdown") ||
    lower.includes("doubt") ||
    lower.includes("misconception") ||
    lower.includes("mnemonic") ||
    lower.includes("jugaad") ||
    lower.includes("topper") ||
    lower.includes("🧠") ||
    lower.includes("🔍") ||
    lower.includes("confuse")
  ) {
    return 4;
  }

  // Phase 3 Check: Worked example, numerical, step 1, step 2, trap alert, calculation
  // (CRITICAL: Evaluate BEFORE isConceptSectionHeader so "Step 1: Formula & Substitution"
  // is assigned Rank 3 and does NOT get prematurely marked as Rank 2 Concept!)
  if (
    lower.includes("worked example") ||
    lower.includes("worked numerical") ||
    lower.includes("example") ||
    lower.includes("deep dive") ||
    lower.includes("numerical") ||
    lower.includes("calculation") ||
    lower.includes("step 1") ||
    lower.includes("step 2") ||
    lower.includes("step 3") ||
    lower.includes("step-1") ||
    lower.includes("step-2") ||
    lower.includes("given data") ||
    lower.includes("given values") ||
    lower.includes("final answer") ||
    lower.includes("final result") ||
    lower.includes("boxed answer") ||
    lower.includes("problem") ||
    lower.includes("case study") ||
    lower.includes("exam trap") ||
    lower.includes("trap alert") ||
    lower.includes("trap") ||
    lower.includes("pitfall") ||
    lower.includes("common mistake") ||
    lower.includes("warning") ||
    lower.includes("⚠️") ||
    lower.includes("🎯") ||
    lower.includes("🔬") ||
    lower.includes("🧪")
  ) {
    return 3;
  }

  if (isConceptSectionHeader(lower)) {
    return 2;
  }

  return sectionIndex === 0 ? 1 : 2;
}

/**
 * Returns sequential sub-beat rank within a phase for Part-by-Part progression:
 * 1: Definition / Core Law (Part 1)
 * 2: Key Concepts / Bullet points (Part 2)
 * 3: Formula / Chemical Reaction / Equations (Part 3)
 * 4: Worked Example / Numerical (Part 4)
 * 5: Pitfall / Trap / Doubt (Part 5)
 */
export function getSectionSubBeatRank(headerText: string, sectionIndex?: number): number {
  if (sectionIndex === 0) return 1;

  if (isPollHeaderBoundary(headerText)) return 3;
  if (isSvgTagBoundary(headerText)) return 2;

  const lower = headerText.toLowerCase();

  if (
    lower.includes("definition") ||
    lower.includes("paribhasha") ||
    lower.includes("statement") ||
    lower.includes("mission") ||
    lower.includes("core law")
  ) {
    return 1;
  }

  if (
    lower.includes("key concept") ||
    lower.includes("💡") ||
    lower.includes("property") ||
    lower.includes("properties") ||
    lower.includes("principle") ||
    lower.includes("inertia") ||
    lower.includes("lakshan") ||
    lower.includes("visheshata") ||
    lower.includes("observations") ||
    lower.includes("sub-point")
  ) {
    return 2;
  }

  // Phase 3: Worked Example Sub-Beats (1: Problem/Given, 2: Step 1, 3: Step 2/Result)
  // (CRITICAL: Evaluate Step 1 before generic formula so "Step 1: Formula" gets subBeatRank 2!)
  if (
    lower.includes("step 1") ||
    lower.includes("step-1") ||
    lower.includes("step 01") ||
    lower.includes("substitution")
  ) {
    return 2;
  }

  if (
    lower.includes("step 2") ||
    lower.includes("step-2") ||
    lower.includes("step 02") ||
    lower.includes("final answer") ||
    lower.includes("boxed answer") ||
    lower.includes("final result") ||
    (lower.includes("calculation") && !lower.includes("deep dive"))
  ) {
    return 3;
  }

  if (
    lower.includes("worked example") ||
    lower.includes("worked numerical") ||
    lower.includes("numerical") ||
    lower.includes("given data") ||
    lower.includes("given values") ||
    lower.includes("🔬") ||
    lower.includes("🧪")
  ) {
    return 1;
  }

  if (
    lower.includes("formula") ||
    lower.includes("reaction") ||
    lower.includes("chemical") ||
    lower.includes("⚗️") ||
    lower.includes("abhikriya") ||
    lower.includes("अभिक्रिया") ||
    lower.includes("📐") ||
    lower.includes("equation") ||
    lower.includes("samikaran") ||
    lower.includes("mathematical") ||
    lower.includes("derivation") ||
    lower.includes("si unit")
  ) {
    return 3;
  }

  // Phase 4: Doubt Solver Sub-Beats (1: Inquiry/Breakdown, 2: Visual/Jugaad, 3: Checkpoint)
  if (
    lower.includes("doubt solver") ||
    lower.includes("cognitive breakdown") ||
    lower.includes("doubt") ||
    lower.includes("misconception") ||
    lower.includes("🔍")
  ) {
    if (lower.includes("jugaad") || lower.includes("mnemonic") || lower.includes("trick") || lower.includes("analogy")) {
      return 2;
    }
    if (lower.includes("checkpoint") || lower.includes("fortification") || lower.includes("clarity")) {
      return 3;
    }
    return 1;
  }

  if (lower.includes("jugaad") || lower.includes("mnemonic") || lower.includes("🧠")) {
    return 2;
  }

  // Phase 3: Exam Trap Alert / Warnings (aligned with Sub-Beat 3)
  if (
    lower.includes("pitfall") ||
    lower.includes("trap") ||
    lower.includes("warning") ||
    lower.includes("mistake") ||
    lower.includes("⚠️")
  ) {
    return 3;
  }

  return Math.min(5, Math.max(1, (sectionIndex || 0) + 1));
}
