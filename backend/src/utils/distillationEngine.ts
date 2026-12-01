import { ConceptInfographicData } from "../types";
export { universalInfographicResponseSchema } from "./infographicSchema";

/**
 * Builds STAGE 1: Content Distillation Prompt (The Filter)
 * Removes conversational fluff and isolates 6 cognitive pillars strictly bound to source text.
 */
export function buildStage1DistillationPrompt(params: {
  topic: string;
  subject: string;
  grade: string;
  chapter?: string;
  rawText: string;
}): string {
  return `You are Cherry Ma'am's Principal Academic Content Distiller & Curriculum Architect.
Your task is STAGE 1 (THE FILTER): Deeply distill and extract high-yield concepts from the source material into 6 CORE COGNITIVE PILLARS.

=== 🛑 STRICT GROUNDING & SOURCE-BOUND FIDELITY MANDATE ===
- You MUST base all extracted insights, concepts, formulas, definitions, case studies, and exam traps STRICTLY and ONLY on the provided uploaded document / source material content below.
- DO NOT invent, hallucinate, or import arbitrary topics, formulas, or concepts from unrelated chapters.
- If the uploaded document is about a specific topic, ALL 6 pillars MUST strictly reflect the exact content of that uploaded document and nothing else.

=== RAW SOURCE MATERIAL ===
- Topic / Concept: "${params.topic}"
- Subject: "${params.subject}"
- Target Grade / Standard: "${params.grade}"
${params.chapter ? `- Chapter Reference: "${params.chapter}"` : ""}
- Source Material Content:
"""
${params.rawText ? params.rawText.slice(0, 14000) : "Extract strictly grounded concepts for " + params.topic}
"""

=== CRITICAL DISTILLATION MANDATE (THE 6 CORE PILLARS) ===
1. 100% SOURCE-BOUND FLUFF REMOVAL: Strip conversational filler, greetings, and generic banter. Keep only verified academic facts present in or directly derived from the source text.
2. EXTRACT 6 COMPLETE PILLARS FOR 100% 1-PAGE REVISION FROM SOURCE MATERIAL:
   - PILLAR 1: Core Fundamental Definition & Essential Taxonomy (Crisp 2-sentence first-principles definition strictly from source).
   - PILLAR 2: Master Formula Bank & Laws (Governing boxed formulas, equations, or key rules present in the source with balanced LaTeX).
   - PILLAR 3: Center Hero Visual Schematic (Apparatus, sequence, stages, flow, or diagram points discussed in the source).
   - PILLAR 4: 4 Distinct Scenario Case Studies (4 distinct conditions, examples, cases, or classifications present in the source text).
   - PILLAR 5: Exam Traps & Silly Mistake Alerts (3 specific traps, misconceptions, or common student mistakes directly related to the source topic).
   - PILLAR 6: Real-World Application & 10-Second Mnemonic Hook strictly relevant to the source topic.

=== FORMATTING INSTRUCTIONS ===
- Output crisp, high-density Markdown with clear bullet points.
- Format all mathematical, chemical, and quantitative equations in clean standard LaTeX ($...$ or $$...$$).
- Keep descriptions precise, source-faithful, academic, and free of vague generalizations.`;
}

/**
 * Builds STAGE 2: Universal Bento JSON Synthesis Prompt
 */
export function buildStage2SynthesisPrompt(params: {
  topic: string;
  subject: string;
  grade: string;
  chapter?: string;
  distilledContent: string;
}): string {
  return `You are Cherry Ma'am's Universal Educational Infographic Engine.
Your task is STAGE 2 (JSON SYNTHESIS): Convert the distilled academic notes into our Comprehensive Multi-Block Educational Infographic Layout.

=== 🛑 STRICT DOCUMENT-BOUND ZERO-HALLUCINATION LAW ===
- Every single field in the JSON (definitions, formulas, case studies, classifications, lab setups, conditions, exam traps, mnemonic, and takeaways) MUST BE 100% GROUNDED in the distilled source notes below.
- NEVER substitute or mix in unrelated topics. Everything must strictly match the uploaded document content!

=== DISTILLED SOURCE NOTES ===
- Topic: ${params.topic}
- Subject: ${params.subject}
- Grade: ${params.grade}
- Distilled Summary:
"""
${params.distilledContent}
"""

=== STRICT MULTI-SECTION ARCHITECTURAL CONTRACT ===
Generate a valid JSON object matching this schema:
1. 'metadata':
   - 'title': ALL CAPS main title matching the source topic (e.g. "${params.topic.toUpperCase()}")
   - 'subtitle': Concise one-phrase definition / thesis directly reflecting the source content
   - 'domain': "science" | "math_cs" | "humanities" | "commerce"
   - 'subjectBadge': "${params.subject.toUpperCase()}"
   - 'gradeBadge': "${params.grade.toUpperCase()}"
   - 'chapterBadge': "${(params.chapter || params.topic).toUpperCase()}"
   - 'tagBadge': "HIGH-YIELD REVISION"
   - 'weightageBadge': "High-Yield • 8-10 Marks"
   - 'moleculeFormulaLatex': Primary formula/equation in LaTeX (e.g. "NH_3", "\\\\vec{F}=m\\\\vec{a}", "a^2+b^2=c^2")
   - 'relativeMassOrWeight': Mass / Unit / Constant (e.g. "17 g/mol", "SI: N")
   - 'geometricStructure': Geometric shape or structural badge (e.g. "Pyramidal Molecule", "Trigonal", "Vector Plane")
2. 'overviewSection' (Two Parallel Overview Cards):
   - 'card1_occurrence':
     - 'cardTitle': "OCCURRENCE" (or "ORIGIN & BACKGROUND" / "TAXONOMY")
     - 'bullets': Array of 3 distinct bullet points grounded in text:
       - 'label': Short bold heading (e.g. "Free State", "Combined State")
       - 'text': 1-2 sentence factual description directly from notes
       - 'iconKey': "cloud" | "flask" | "bio" | "sparkles" | "book" | "scale" | "atom"
   - 'card2_forms':
     - 'cardTitle': "FORMS OF THE SUBSTANCE / CLASSIFICATION"
     - 'items': Array of 4 numbered items:
       - 'id': 1 to 4
       - 'name': Name of the form/class
       - 'description': Clear factual definition
       - 'badge': Short tag (e.g. "Dry", "High Pressure", "Dilute")
       - 'iconKey': "gas" | "cylinder" | "bottle" | "dropper" | "atom" | "layers" | "cube"
3. 'labOrPrepSection' (Deep-Dive Preparation / Fundamental Derivation):
   - 'sectionTitle': Laboratory preparation or primary foundational derivation
   - 'reactantsOrInputs': Clear reactants/inputs with physical states
   - 'reactionEquationLatex': Balanced equation in LaTeX
   - 'precautionsAndDrying': Factual notes on apparatus setup, tilt angle precaution, drying agent
   - 'collectionMethod': Collection method & scientific reason
   - 'unsuitableAlert': Critical alert callout:
     - 'title': "Unsuitability of Other Reagents / Common Trap"
     - 'warningText': Explanation of why common alternatives fail
     - 'reagentsOrExceptions': List of unsuitable reagents
     - 'balancedEquations': Array of chemical reactions showing side-reactions
4. 'manufactureOrProcessSection' (Industrial Manufacture / Governing Equilibrium):
   - 'sectionTitle': Industrial process name (e.g. "MANUFACTURE BY HABER'S PROCESS")
   - 'reactantsRatio': Reactants & volumetric ratio
   - 'reactionEquationLatex': Reversible/equilibrium equation in LaTeX
   - 'favourableConditions': Array of 4 key parameter condition rows (Temperature, Pressure, Catalyst, Promoter)
   - 'flowStages': Array of 4 to 5 sequential process stages
5. 'caseStudies': Array of 4 distinct scenario case studies with specific conditions and mathematical results.
6. 'examTrapsSection':
   - 'title': "EXAM PITFALLS & SILLY MISTAKES"
   - 'traps': 3 common student exam blunders with corrections.
7. 'mnemonicSection':
   - 'acronym': Catchy memory hook (e.g. "OIL RIG")
   - 'explanation': Clear explanation of the memory aid.
8. 'footerNote': One golden exam takeaway line.`;
}

/**
 * Normalizes universal output to legacy ConceptInfographicData
 */
export function adaptUniversalToLegacy(universal: any): any {
  if (!universal) return null;
  return {
    ...universal,
    mainTitle: universal.metadata?.title || "CONCEPT CHEAT SHEET",
    header: {
      subject: universal.metadata?.subjectBadge || "SCIENCE",
      grade: universal.metadata?.gradeBadge || "CLASS 10",
      chapter: universal.metadata?.chapterBadge || universal.metadata?.title || "CHAPTER SUMMARY",
      topicTag: universal.metadata?.tagBadge || "HIGH-YIELD REVISION",
      weightageBadge: universal.metadata?.weightageBadge || "8-10 Marks",
    },
    definitionPill: universal.metadata?.subtitle || "",
    conceptSection: {
      badgeText: "CORE FOUNDATION",
      definition: universal.metadata?.subtitle || "",
      primaryFormulaLatex: universal.metadata?.moleculeFormulaLatex || universal.metadata?.title || "",
    },
    footerNote: universal.footerNote || "Master the core formula, boundary conditions, and exam traps for full marks.",
  };
}

export { generateUniversalFallback } from "./infographicFallbackGenerator";
