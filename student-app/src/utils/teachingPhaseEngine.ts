/**
 * teachingPhaseEngine.ts
 * Unified teaching state transition engine for Cherry Ma'am Socratic Classroom.
 * Shared between backend (cherrySocket, cherryToolDispatcher) and client (liveMessageProcessor, toolCallDispatcher).
 * Enforces monotonic forward progression within topics while supporting free Socratic doubt detours.
 * Strict < 230 LOC, 100% modular architecture.
 */

export type TeachingPhase =
  | "intro"
  | "concept"
  | "doubt"
  | "transition"
  | "complete";

export type ChunkArchetype = "theory" | "application" | "summary";

/**
 * Inspects chunk text/markdown to determine its pedagogical archetype:
 * - application: Contains formulas, chemical reactions/compounds, numericals, steps.
 * - summary: Pure review/milestone recap.
 * - theory: Conceptual definition, principles, laws.
 */
export function detectChunkArchetype(content: string): ChunkArchetype {
  if (!content || typeof content !== "string") return "theory";
  const lower = content.toLowerCase();

  if (
    lower.includes("chapter milestone") ||
    lower.includes("summary & recap") ||
    lower.includes("quick recap") ||
    lower.includes("key takeaways")
  ) {
    return "summary";
  }

  if (
    lower.includes("example:") ||
    lower.includes("examples:") ||
    lower.includes("worked numerical") ||
    lower.includes("worked example") ||
    lower.includes("numerical problem") ||
    lower.includes("numerical example") ||
    lower.includes("ch4") ||
    lower.includes("methane") ||
    lower.includes("acetic acid") ||
    lower.includes("given data") ||
    lower.includes("given values") ||
    lower.includes("step 1") ||
    lower.includes("step 2") ||
    lower.includes("📝 worked") ||
    /\\implies|\\therefore/i.test(content)
  ) {
    return "application";
  }

  return "theory";
}

export const VALID_TEACHING_PHASES: readonly TeachingPhase[] = [
  "intro",
  "concept",
  "doubt",
  "transition",
  "complete",
];

export const PHASE_RANKS: Record<TeachingPhase, number> = {
  intro: 0,
  concept: 1,
  doubt: 2,
  transition: 3,
  complete: 4,
};

export function getTeachingPhaseRank(phase: unknown): number {
  const p = normalizeTeachingPhase(phase);
  return p ? PHASE_RANKS[p] : 0;
}

const PHASE_ALIASES: Record<string, TeachingPhase> = {
  intro: "intro", intros: "intro", introduction: "intro", hook: "intro", poll: "intro", prichey: "intro",
  concept: "concept", concepts: "concept", theory: "concept", concept_decoding: "concept", notes: "concept",
  // "example" aliases naturally normalize to "concept" (worked steps and formulas are integral part of concept)
  example: "concept", examples: "concept", explain: "concept", explaining: "concept", explanation: "concept",
  explanating: "concept", numerical: "concept", numericals: "concept", application: "concept",
  doubt: "doubt", doubts: "doubt", doubt_solving: "doubt", practice: "doubt", qa: "doubt", questions: "doubt", query: "doubt",
  // "transition" aliases smoothly normalize to "concept" (there is no artificial intermediate transition phase)
  transition: "concept", transitions: "concept", summary: "concept", conclusion: "concept", recap: "concept",
  next_topic: "concept", assessment: "concept", checkpoint: "concept", quiz: "concept", test: "concept",
  complete: "complete", completed: "complete", finish: "complete", finished: "complete", graduation: "complete",
};

export const ALLOWED_TRANSITIONS: Record<TeachingPhase, TeachingPhase[]> = {
  intro: [...VALID_TEACHING_PHASES],
  concept: [...VALID_TEACHING_PHASES],
  doubt: [...VALID_TEACHING_PHASES],
  transition: [...VALID_TEACHING_PHASES],
  complete: [...VALID_TEACHING_PHASES],
};

export function normalizeTeachingPhase(rawPhase: unknown): TeachingPhase | null {
  if (typeof rawPhase !== "string") return null;
  const cleaned = rawPhase.toLowerCase().trim();
  return PHASE_ALIASES[cleaned] || null;
}

export interface PhaseTransitionResult {
  success: boolean;
  phase: TeachingPhase;
  warning?: string;
}

/**
 * Reconciles current phase with requested phase.
 * Prevents accidental backward regression within an active topic while supporting Socratic detours.
 */
export function resolveTeachingPhaseTransition(
  currentPhaseStr: string,
  requestedRaw: unknown,
  topicChanged: boolean = false
): PhaseTransitionResult {
  const currentPhase: TeachingPhase = normalizeTeachingPhase(currentPhaseStr) || "intro";
  const requestedPhase = normalizeTeachingPhase(requestedRaw);

  if (!requestedPhase) {
    return {
      success: false,
      phase: currentPhase,
      warning: `Unknown teaching phase: "${String(requestedRaw)}". Must be one of: ${VALID_TEACHING_PHASES.join(", ")}`,
    };
  }

  // Topic changes allow full reset to intro/concept
  if (topicChanged) {
    return { success: true, phase: requestedPhase };
  }

  const curRank = PHASE_RANKS[currentPhase];
  const reqRank = PHASE_RANKS[requestedPhase];

  // Prevent jumping directly to "complete" from intro or concept
  if (requestedPhase === "complete" && (currentPhase === "intro" || currentPhase === "concept")) {
    return {
      success: false,
      phase: currentPhase,
      warning: `Cannot jump to 'complete' directly from '${currentPhase}'. Lesson must progress through 'doubt' and 'transition' first.`,
    };
  }

  // Monotonic forward progress or Socratic doubt detour/return
  if (reqRank >= curRank || requestedPhase === "doubt" || currentPhase === "doubt") {
    return { success: true, phase: requestedPhase };
  }

  // Suppress backward jitter within the same topic
  return {
    success: true,
    phase: currentPhase,
    warning: `Suppressed backward phase transition from "${currentPhase}" to "${requestedPhase}" within topic.`,
  };
}

/**
 * Detects the highest pedagogical phase represented by blackboard content.
 * Guarantees monotonic progression unless a new topic is explicitly introduced.
 */
export function detectTeachingPhaseFromContent(content: string, currentPhaseStr: string = "intro"): TeachingPhase {
  const currentPhase = normalizeTeachingPhase(currentPhaseStr) || "intro";
  if (!content || typeof content !== "string") return currentPhase;

  const lower = content.toLowerCase();
  let candidate: TeachingPhase = currentPhase;

  if (
    lower.includes("flashcard checkpoint") ||
    lower.includes("socratic checkpoint") ||
    lower.includes("⚡ checkpoint") ||
    lower.includes("⚡ flashcard") ||
    lower.includes("next topic") ||
    lower.includes("summary & recap") ||
    lower.includes("chapter milestone summary")
  ) {
    candidate = "transition";
  } else if (
    lower.includes("teacher's rough pad") ||
    lower.includes("teacher's rough work") ||
    lower.includes("scratchpad:") ||
    lower.includes("doubt solver") ||
    lower.includes("cognitive breakdown")
  ) {
    candidate = "doubt";
  } else if (
    lower.includes("definition") ||
    lower.includes("formula") ||
    lower.includes("📐") ||
    lower.includes("balanced equation") ||
    lower.includes("derivation") ||
    lower.includes("core intuition") ||
    lower.includes("key concept") ||
    lower.includes("💡") ||
    lower.includes("system") ||
    lower.includes("systems of") ||
    lower.includes("mukhya bindu") ||
    lower.includes("example:") ||
    lower.includes("examples:") ||
    lower.includes("worked numerical") ||
    lower.includes("worked example") ||
    lower.includes("numerical problem") ||
    lower.includes("numerical example") ||
    lower.includes("case 1") ||
    lower.includes("case 2") ||
    lower.includes("application:") ||
    lower.includes("applications:") ||
    /\bstep[-\s]*\d+\b/i.test(lower) ||
    lower.includes("given data") ||
    lower.includes("given values") ||
    lower.includes("📝 worked") ||
    lower.includes("⚡ derivation") ||
    lower.includes("derivation step") ||
    lower.includes("worked step") ||
    /\\implies|\\therefore/i.test(content)
  ) {
    candidate = "concept";
  }

  const res = resolveTeachingPhaseTransition(currentPhase, candidate, false);
  return res.phase;
}

/**
 * Detects pedagogical phase directly from spoken lecture audio transcripts.
 * Replaces naive single words with contextual phrases and strictly forbids backward regression.
 */
export function detectTeachingPhaseFromSpeech(speech: string, currentPhaseStr: string = "intro"): TeachingPhase {
  const currentPhase = normalizeTeachingPhase(currentPhaseStr) || "intro";
  if (!speech || typeof speech !== "string") return currentPhase;

  const lower = speech.toLowerCase();
  let candidate: TeachingPhase = currentPhase;

  // Phase 4: Transition / Summary / Next Topic (Multi-word phrases)
  if (
    /\b(next\s+topic|agla\s+topic|agle\s+topic|chalo\s+ab\s+aage|summary\s*(?:and|&)?\s*recap|quick\s+recap|socratic\s+checkpoint|checkpoint\s+poll|shuru\s+karte\s+hain\s+agla)\b/i.test(lower)
  ) {
    candidate = "transition";
  }
  // Phase 3: Doubt Solving Mode (Specifically when teacher announces doubt solving or student asks query)
  // NOTE: Rhetorical checks like "koi doubt toh nahi hai na?" must NOT trigger doubt phase!
  else if (
    /\b(aapka\s+doubt|doubt\s+solve\s+karte|let\s+me\s+clear\s+your\s+doubt|yeh\s+confusion\s+door\s+karte|rough\s+pad\s+par\s+dekho)\b/i.test(lower)
  ) {
    candidate = "doubt";
  }
  // Phase 2: Core Concept / Definition / Derivation / Worked Examples (All lecture content belongs to concept)
  else if (
    /\b(definition\s+dekhte|paribhasha\s+dekhte|concept\s+samajhte|let'?s\s+understand\s+the\s+concept|sutra\s+samajhte|formula\s+derive|core\s+law|equation\s+balance|derivation\s+start|samajhte\s+hain\s+ki|board\s+par\s+dekho|board\s+par\s+likha\s+hai|example\s+dekhte|examples\s+par\s+aate|jaise\s+ki\s+ch4|methane|acetic\s+acid|marsh\s+gas|worked\s+example|numerical\s+problem|example\s+solve|numerical\s+solve|chalo\s+solve\s+karte|step\s*1\b|pehla\s+step|step\s*2\b|doosra\s+step|calculate\s+karte|values\s+put\s+karte|substitute\s+karte|formula\s+me\s+rakhte)\b/i.test(lower)
  ) {
    candidate = "concept";
  }

  const res = resolveTeachingPhaseTransition(currentPhase, candidate, false);
  return res.phase;
}
