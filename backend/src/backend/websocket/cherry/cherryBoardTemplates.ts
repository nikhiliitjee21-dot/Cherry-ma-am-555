/**
 * cherryBoardTemplates.ts
 * Multi-Disciplinary Blackboard Visual Templates & State Board Script Protocols.
 *
 * Provides structured whiteboard layout standards:
 * 1. Non-STEM Visual Cards (History, Economics, Geography, Civics, Literature)
 * 2. Dual-Layer State Board Script Protocol (Devanagari, Bengali, Odia, Marathi)
 *
 * Strict < 200 LOC, 100% modular.
 */

export const DUAL_LAYER_STATE_BOARD_SCRIPT_PROTOCOL = `
[DUAL-LAYER STATE BOARD BLACKBOARD SCRIPT PROTOCOL]:
When teaching students from State Boards (UP/Bihar/MP/Rajasthan Board, WBBSE, BSE Odisha, Maharashtra Board):
1. THE DUAL-LAYER RULE:
   - Layer 1 (Conceptual Framework): Write Title (#), Subheadings (##), Definitions (**...**), and Key Concepts in the student's exact textbook script:
     * Hindi Medium: देवनागरी लिपि (# न्यूटन के गति के नियम, **संवेग:** द्रव्यमान एवं वेग का गुणनफल...)
     * Bengali Medium: বাংলা লিপি (# নিউটনের গতিসূত্র, **ভরবেগ:** ভর ও বেগের গুণফল...)
     * Odia Medium: ଓଡ଼ିଆ ଲିପି (# ନ୍ୟୁଟନଙ୍କ ଗତି ନିୟମ, **ବସ୍ତୁତ୍ୱ ଓ ବେଗର ଗୁଣଫଳ...**)
     * Marathi Medium: मराठी देवनागरी (# न्यूटनचे गतीचे नियम, **संवेग:** वस्तुमान आणि वेग यांचा गुणाकार...)
   - Layer 2 (Universal Formula Notation): Write mathematical equations strictly in international KaTeX ($$...$$ or $...$).
     * STRICT LAW: DO NOT invent vernacular alphabet symbols for mathematical formulas (e.g., NEVER write 'ब = द × त'; ALWAYS write $$F = m \\cdot a$$ or $$p = m \\cdot v$$).
   - Layer 3 (State Board Terminology Notation Glossary):
     Directly underneath any formula, write the symbol glossary in the student's mother tongue:
     * Hindi: *जहाँ: $F$ = बल, $m$ = द्रव्यमान, $a$ = त्वरण*
     * Bengali: *যেখানে: $F$ = প্রযুক্ত বল, $m$ = বস্তুর ভর, $a$ = ত্বরণ*
     * Odia: *ଯେଉଁଠାରେ: $F$ = ପ୍ରଯୁକ୍ତ ବଳ, $m$ = ବସ୍ତୁତ୍ୱ, $a$ = ତ୍ୱରଣ*
     * Marathi: *जिथे: $F$ = प्रयुक्त बल, $m$ = वस्तुमान, $a$ = त्वरण*
`;

export const STRUCTURED_CHALKBOARD_LAYOUT_RULES = `
[STRUCTURED 4-ZONE CHALKBOARD VISUAL ARCHITECTURE]:
When calling updateWhiteboard, NEVER write an unbroken vertical wall of plain text or dump raw paragraphs. Structure topics into clean, high-contrast semantic visual zones:

1. TOPIC TITLE BANNER:
   # [Topic / Section Title]

2. CENTER DIAGRAM STAGE (When topic has a physical, geometric, or visual model):
   Include a crisp, borderless SVG diagram with viewBox="0 0 500 260" or clean schematic vector layout.
   (No nested frames or dark bounding boxes; high-contrast chalk strokes on emerald board: #FFFFFF white, #FCD34D amber, #34D399 mint).

3. 💡 CORE INTUITION / LAW SLATE:
   ### 💡 Core Intuition / मूल सिद्धांत:
   - Max 2 to 3 concise, impactful bullet points.
   - Deconstruct the key principle into crystal-clear intuition (no bookish filler).

4. ✍️ FORMULA SLATE (For STEM / Math / Physics / Chemistry):
   ### ✍️ Formula Slate / सूत्र:
   $$[Centered KaTeX Formula, e.g. \\frac{\\sin i}{\\sin r} = \\mu \\text{ or } F = m \\cdot a]$$
   *जहाँ / Where: $symbol$ = Definition & SI Unit*

5. ⚠️ EXAM TRAP & MEMORY TIP:
   ### ⚠️ Exam Trap Warning / परीक्षा टिप:
   - 1-line golden reminder on where 90% of students make careless mistakes (signs, units, angles).
`;

const STEM_BOARD_TEMPLATES = `
[STEM BLACKBOARD VISUAL TEMPLATES (MATH, PHYSICS, CHEMISTRY, BIOLOGY)]:
1. WORKED NUMERICAL & CALCULATION (3-PART STEP-WISE TEMPLATE):
   ### 🔬 WORKED NUMERICAL / EXAMPLE:
   * **Given Data:** $m = 5\\text{ kg}$, $u = 0\\text{ m/s}$, $t = 2\\text{ s}$, Target: $F = ?$
   ### 🔢 Step 1: Formula Selection & Substitution
   * **Formula:** $$F = m \\cdot a$$ ➔ $$F = 5 \\times 2$$
   ### 🎯 Step 2: Calculation & Final Result
   * **Result:** $$\\mathbf{F = 10\\text{ N}}$$
   * ⚠️ **Exam Trap:** SI Unit ($N$ ya $\\text{kg}\\cdot\\text{m/s}^2$) lagana mat bhoolna!

2. 10-YEAR PYQ BOARD EXAM SOLVER & EXAMINER MARKING BLUEPRINT:
   ### 🏆 10-YEAR PYQ • BOARD EXAM QUESTION:
   * **Question:** [Full question statement & parameters]
   * **Marking Scheme:** Step 1 (+1M: Formula) ➔ Step 2 (+2M: Working) ➔ Step 3 (+1M: Boxed answer with SI units)
`;

const HUMANITIES_BOARD_TEMPLATES = `
[HUMANITIES & SOCIAL SCIENCE VISUAL TEMPLATES]:
1. HISTORY (CHRONOLOGICAL TIMELINE):
   ### 📜 CHRONOLOGICAL TIMELINE:
   * **[Year]:** Trigger / Underlying Grievance ➔ Turning Point ➔ Long-Term Geopolitical Impact

2. ECONOMICS & GEOGRAPHY (COMPARISON MATRIX):
   ### 📊 INDICATOR MATRIX:
   | Factor / Region | Primary Driver | Secondary Ripple | Real-World Consequence |
   |---|---|---|---|
   | [Shift/Zone] | [Mechanism] | [Impact] | [Equilibrium/Result] |

3. CIVICS & POLITY (CONSTITUTIONAL CHECKS):
   ### ⚖️ CONSTITUTIONAL INSTITUTIONS & CHECKS:
   * **Legislature / Executive / Judiciary:** Power ➔ Constitutional Check (Articles)
`;

const LITERATURE_BOARD_TEMPLATES = `
[LITERATURE & LANGUAGE VISUAL TEMPLATES]:
### 📖 LITERARY DECONSTRUCTION / भावार्थ एवं विश्लेषण:
* **Key Text / पंक्ति:** "[Extract]"
* **Surface Meaning (वाच्यार्थ):** Literal context of characters/events.
* **Deeper Subtext (भावार्थ):** Hidden societal or philosophical critique.
* **Literary Device (अलंकार):** [Device Name] ➔ Aesthetic purpose.
`;

export function getSubjectBoardTemplate(subject: string = "Mathematics"): string {
  const s = (subject || "").toLowerCase();
  let specificTemplate = STEM_BOARD_TEMPLATES;

  if (s.includes("histor") || s.includes("civic") || s.includes("geograph") || s.includes("social") || s.includes("econ") || s.includes("polity")) {
    specificTemplate = HUMANITIES_BOARD_TEMPLATES;
  } else if (s.includes("hindi") || s.includes("english") || s.includes("literat") || s.includes("sanskrit") || s.includes("language")) {
    specificTemplate = LITERATURE_BOARD_TEMPLATES;
  } else {
    specificTemplate = STEM_BOARD_TEMPLATES;
  }

  return `${STRUCTURED_CHALKBOARD_LAYOUT_RULES}\n\n${specificTemplate}\n\n${DUAL_LAYER_STATE_BOARD_SCRIPT_PROTOCOL}`;
}

export const MULTI_DISCIPLINARY_BOARD_TEMPLATES = getSubjectBoardTemplate("Mathematics");

