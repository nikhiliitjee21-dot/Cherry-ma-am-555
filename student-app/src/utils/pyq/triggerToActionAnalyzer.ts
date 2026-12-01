/**
 * triggerToActionAnalyzer.ts
 * Engine for Tool 2: Exam Hall Trigger-to-Action Cheat Code Map.
 * Provides AI prompts and comprehensive curated cheat-sheet datasets for Class 10 CBSE Maths & Science.
 */

import { TriggerToActionReport, TriggerToActionItem } from "../../types/triggerToActionTypes";

export function buildTriggerToActionPrompt(
  subject: string,
  grade: string,
  board: string,
  pyqTextContent?: string
): string {
  return `You are a legendary CBSE Exam Paper Strategist and Master Maths/Science Coach.
Your task is to eliminate the student's exam hall confusion ("How do I start this question?") by extracting a comprehensive, chapter-by-chapter "Trigger-to-Action Cheat Code Map" from past 10-year board questions (PYQs).

Subject: ${subject}
Grade: ${grade}
Board: ${board}

${pyqTextContent ? `REFERENCE PYQ TEXT/CONTEXT:\n"""\n${pyqTextContent.slice(0, 10000)}\n"""` : ""}

Generate a strict JSON response conforming to this exact TypeScript structure:
{
  "subject": "${subject}",
  "grade": "${grade}",
  "board": "${board}",
  "yearsSpan": "2015-2025 (10-Year Horizon)",
  "executiveMnemonicAdvice": "Master the trigger words: When you read the question, do not look for the final answer first. Spot the trigger word, draw the exact opening diagram/statement, and write the core formula immediately.",
  "totalTriggersCount": <number>,
  "chaptersCount": <number>,
  "categories": ["Algebra", "Geometry", "Trigonometry", "Mensuration", "Coordinate Geometry", "Number Systems", "Statistics & Probability"],
  "triggers": [
    {
      "id": "trig-1",
      "chapterName": "Quadratic Equations",
      "category": "Algebra",
      "triggerPhrase": "has real and equal roots",
      "immediateFirstStep": "Write standard form $ax^2 + bx + c = 0$, explicitly list $a=..., b=..., c=...$, then immediately set Discriminant $D = 0$.",
      "diagramSketchGuide": "No diagram required. Underline the coefficient of x carefully including negative signs.",
      "coreFormulaOrTheorem": "$D = b^2 - 4ac = 0$",
      "commonExaminerTrap": "Forgetting that $(-k)^2 = +k^2$, or missing that $a \\neq 0$ if variable is in quadratic coefficient.",
      "marksTypical": "2M or 3M",
      "frequencyLevel": "Guaranteed Every Year"
    }
  ]
}

Ensure:
1. Every major recurring question type has a clear Trigger Phrase, Immediate First Step, and Core Formula/Theorem.
2. Return ONLY clean, valid JSON without backticks, markdown markers, or surrounding commentary.`;
}

export function getCuratedTriggerToActionReport(
  subject = "Mathematics",
  grade = "Class 10",
  board = "CBSE"
): TriggerToActionReport {
  const normSubject = subject.toLowerCase();

  if (normSubject.includes("sci")) {
    return getCuratedScienceTriggers(grade, board);
  }

  return getCuratedMathsTriggers(grade, board);
}

function getCuratedMathsTriggers(grade: string, board: string): TriggerToActionReport {
  const triggers: TriggerToActionItem[] = [
    // 1. Real Numbers
    {
      id: "trig-math-1",
      chapterName: "Real Numbers",
      category: "Number Systems",
      triggerPhrase: "Prove that √3 or √5 or 3 + 2√5 is irrational",
      immediateFirstStep: "Write: 'Let us assume to the contrary that √p is rational. Hence √p = a/b, where a and b are co-prime integers (b ≠ 0).'",
      diagramSketchGuide: "No diagram. Layout contradiction steps cleanly.",
      coreFormulaOrTheorem: "Fundamental Theorem of Arithmetic & Contradiction Method: if $p \\mid a^2$, then $p \\mid a$.",
      commonExaminerTrap: "Forgetting to write 'a and b are co-prime' (lose 1 mark) or squaring both sides incorrectly.",
      marksTypical: "3M",
      frequencyLevel: "Guaranteed Every Year"
    },
    {
      id: "trig-math-2",
      chapterName: "Real Numbers",
      category: "Number Systems",
      triggerPhrase: "Find HCF and LCM and verify HCF × LCM = a × b",
      immediateFirstStep: "Express each number as product of its prime factors in exponential form: $a = p_1^{e_1} \\cdot p_2^{e_2}$.",
      diagramSketchGuide: "Draw prime factor tree or vertical factor ladder.",
      coreFormulaOrTheorem: "$\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b$",
      commonExaminerTrap: "Applying this formula to 3 numbers (HCF × LCM ≠ a × b × c for 3 numbers).",
      marksTypical: "2M",
      frequencyLevel: "High (5-7/10 Yrs)"
    },

    // 2. Polynomials
    {
      id: "trig-math-3",
      chapterName: "Polynomials",
      category: "Algebra",
      triggerPhrase: "Zeros α and β; find 1/α + 1/β or α² + β² or α³ + β³",
      immediateFirstStep: "Do NOT attempt to solve for α and β. Immediately write sum $\\alpha + \\beta = -b/a$ and product $\\alpha\\beta = c/a$.",
      diagramSketchGuide: "No diagram. Convert target expression purely into $(\\alpha+\\beta)$ and $\\alpha\\beta$.",
      coreFormulaOrTheorem: "$\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta$ and $\\frac{1}{\\alpha} + \\frac{1}{\\beta} = \\frac{\\alpha + \\beta}{\\alpha\\beta}$",
      commonExaminerTrap: "Sign mistakes in $-b/a$ when $b$ is already negative.",
      marksTypical: "2M or 3M",
      frequencyLevel: "Guaranteed Every Year"
    },
    {
      id: "trig-math-4",
      chapterName: "Polynomials",
      category: "Algebra",
      triggerPhrase: "One zero is reciprocal of the other",
      immediateFirstStep: "Let the zeros be $\\alpha$ and $\\frac{1}{\\alpha}$. Immediately write product of zeros: $\\alpha \\cdot \\frac{1}{\\alpha} = 1 = c/a$.",
      diagramSketchGuide: "Directly equate constant term to leading coefficient: $c = a$.",
      coreFormulaOrTheorem: "Product of zeroes $\\frac{c}{a} = 1 \\implies c = a$",
      commonExaminerTrap: "Trying to use sum of zeroes instead of product; product gives instant 1-step answer.",
      marksTypical: "1M or 2M",
      frequencyLevel: "Very High (8/10 Yrs)"
    },

    // 3. Pair of Linear Equations
    {
      id: "trig-math-5",
      chapterName: "Pair of Linear Equations in Two Variables",
      category: "Algebra",
      triggerPhrase: "Infinitely many solutions / No solution / Unique solution",
      immediateFirstStep: "Convert both equations to standard form $a_1x + b_1y + c_1 = 0$ and $a_2x + b_2y + c_2 = 0$, then write ratio table $a_1/a_2, b_1/b_2, c_1/c_2$.",
      diagramSketchGuide: "Keep signs of constant terms on the same side of equality for both equations.",
      coreFormulaOrTheorem: "Infinite: $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$ | No sol: $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\neq \\frac{c_1}{c_2}$ | Unique: $\\frac{a_1}{a_2} \\neq \\frac{b_1}{b_2}$",
      commonExaminerTrap: "Keeping $c_1$ on left and $c_2$ on right, resulting in reversed sign of $c_1/c_2$.",
      marksTypical: "2M or 3M",
      frequencyLevel: "Guaranteed Every Year"
    },
    {
      id: "trig-math-6",
      chapterName: "Pair of Linear Equations in Two Variables",
      category: "Algebra",
      triggerPhrase: "Upstream and downstream boat speed problem",
      immediateFirstStep: "Let speed of boat in still water = $x$ km/h, speed of stream = $y$ km/h. Speed upstream = $(x - y)$, Downstream = $(x + y)$.",
      diagramSketchGuide: "Draw flow arrow: Upstream $(\\leftarrow x-y)$, Downstream $(\\rightarrow x+y)$.",
      coreFormulaOrTheorem: "$\\text{Time} = \\frac{\\text{Distance}}{\\text{Speed}} \\implies \\frac{D_1}{x - y} + \\frac{D_2}{x + y} = T$",
      commonExaminerTrap: "Writing stream speed minus boat speed $(y - x)$. Boat must always be faster $(x > y)$.",
      marksTypical: "4M or 5M",
      frequencyLevel: "Very High (8/10 Yrs)"
    },

    // 4. Quadratic Equations
    {
      id: "trig-math-7",
      chapterName: "Quadratic Equations",
      category: "Algebra",
      triggerPhrase: "Has equal roots / real and equal roots",
      immediateFirstStep: "Identify coefficients $a, b, c$ from $ax^2 + bx + c = 0$. State condition $D = 0$ immediately.",
      diagramSketchGuide: "Write $D = b^2 - 4ac = 0$ as the very first line of the answer.",
      coreFormulaOrTheorem: "$b^2 - 4ac = 0 \\implies b^2 = 4ac$",
      commonExaminerTrap: "Dropping negative sign in $b^2$ or missing $k = 0$ rejection when $k$ is in $x^2$ term.",
      marksTypical: "2M or 3M",
      frequencyLevel: "Guaranteed Every Year"
    },
    {
      id: "trig-math-8",
      chapterName: "Quadratic Equations",
      category: "Algebra",
      triggerPhrase: "Train / Aeroplane speed reduced or delayed by t minutes",
      immediateFirstStep: "Let normal speed = $x$ km/h. New speed = $(x \\pm d)$ km/h. Convert minutes to hours: $t/60$ hours. Slower journey takes more time.",
      diagramSketchGuide: "Write equation: $\\text{Time}_{\\text{slower}} - \\text{Time}_{\\text{faster}} = \\frac{t}{60}$.",
      coreFormulaOrTheorem: "$\\frac{D}{x - d} - \\frac{D}{x} = \\frac{t}{60}$",
      commonExaminerTrap: "Subtracting in reverse order resulting in negative speed, or forgetting to divide minutes by 60.",
      marksTypical: "4M or 5M",
      frequencyLevel: "Guaranteed Every Year"
    },

    // 5. Arithmetic Progressions
    {
      id: "trig-math-9",
      chapterName: "Arithmetic Progressions",
      category: "Algebra",
      triggerPhrase: "Find which term is the first negative term",
      immediateFirstStep: "Write first term $a$ and common difference $d$ (note: $d < 0$). Set the strict inequality $a_n < 0$.",
      diagramSketchGuide: "No diagram. Solve for $n$ and take next immediate integer.",
      coreFormulaOrTheorem: "$a_n = a + (n - 1)d < 0 \\implies n > 1 - a/d$",
      commonExaminerTrap: "Changing inequality sign incorrectly when dividing by negative $d$.",
      marksTypical: "2M or 3M",
      frequencyLevel: "Very High (8/10 Yrs)"
    },
    {
      id: "trig-math-10",
      chapterName: "Arithmetic Progressions",
      category: "Algebra",
      triggerPhrase: "Sum of first n terms is given as S_n = An² + Bn",
      immediateFirstStep: "Find $n$-th term using formula $a_n = S_n - S_{n-1}$. For first term, simply calculate $a_1 = S_1$.",
      diagramSketchGuide: "Direct shortcut: $d = 2A$ (coefficient of $n^2$ multiplied by 2).",
      coreFormulaOrTheorem: "$a_n = S_n - S_{n-1}$ and $d = a_2 - a_1$",
      commonExaminerTrap: "Assuming $S_n$ is the $n$-th term instead of sum.",
      marksTypical: "3M",
      frequencyLevel: "High (5-7/10 Yrs)"
    },

    // 6. Triangles
    {
      id: "trig-math-11",
      chapterName: "Triangles",
      category: "Geometry",
      triggerPhrase: "A line is drawn parallel to one side intersecting other two sides (BPT)",
      immediateFirstStep: "Draw triangle $ABC$. Draw line $DE \\parallel BC$ with $D$ on $AB$ and $E$ on $AC$. Write 'Given, To Prove, Construction, Proof'.",
      diagramSketchGuide: "Construction: Join $BE$ and $CD$. Draw $DM \\perp AC$ and $EN \\perp AB$.",
      coreFormulaOrTheorem: "Basic Proportionality Theorem (Thales): $\\frac{AD}{DB} = \\frac{AE}{EC}$",
      commonExaminerTrap: "Forgetting to write the construction steps or area ratio justification.",
      marksTypical: "5M",
      frequencyLevel: "Guaranteed Every Year"
    },

    // 7. Coordinate Geometry
    {
      id: "trig-math-12",
      chapterName: "Coordinate Geometry",
      category: "Coordinate Geometry",
      triggerPhrase: "Point on x-axis equidistant from A and B",
      immediateFirstStep: "Let the point on x-axis be $P(x, 0)$. Write the distance condition: $PA = PB \\implies PA^2 = PB^2$.",
      diagramSketchGuide: "Sketch horizontal x-axis and point $P(x, 0)$ with $y = 0$.",
      coreFormulaOrTheorem: "$PA^2 = (x - x_1)^2 + (0 - y_1)^2 = (x - x_2)^2 + (0 - y_2)^2$",
      commonExaminerTrap: "Assuming point is $(0, y)$ instead of $(x, 0)$ on x-axis.",
      marksTypical: "2M or 3M",
      frequencyLevel: "Guaranteed Every Year"
    },
    {
      id: "trig-math-13",
      chapterName: "Coordinate Geometry",
      category: "Coordinate Geometry",
      triggerPhrase: "Find ratio in which line segment is divided by x-axis or y-axis",
      immediateFirstStep: "Assume ratio is $k : 1$. If divided by x-axis, equate y-coordinate to 0. If y-axis, equate x-coordinate to 0.",
      diagramSketchGuide: "Draw segment $A(x_1, y_1)$ to $B(x_2, y_2)$ with dividing point $P(x, 0)$ in ratio $k:1$.",
      coreFormulaOrTheorem: "Section Formula: $y_P = \\frac{k y_2 + 1 y_1}{k + 1} = 0 \\implies k = -\\frac{y_1}{y_2}$",
      commonExaminerTrap: "Using $m:n$ creates two unknowns; always use $k:1$ for single-step solving.",
      marksTypical: "3M",
      frequencyLevel: "Guaranteed Every Year"
    },

    // 8. Introduction to Trigonometry
    {
      id: "trig-math-14",
      chapterName: "Introduction to Trigonometry",
      category: "Trigonometry",
      triggerPhrase: "Prove identity containing tan, cot, sec, cosec",
      immediateFirstStep: "Convert all non-basic trigonometric terms into fundamental sine and cosine: $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta}$.",
      diagramSketchGuide: "Take LHS, simplify numerator and denominator separately by taking LCM.",
      coreFormulaOrTheorem: "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
      commonExaminerTrap: "Expanding terms without converting to sin and cos first, leading to messy algebra.",
      marksTypical: "3M or 4M",
      frequencyLevel: "Guaranteed Every Year"
    },

    // 9. Some Applications of Trigonometry
    {
      id: "trig-math-15",
      chapterName: "Some Applications of Trigonometry",
      category: "Trigonometry",
      triggerPhrase: "Shadow of tower increases by x meters when angle changes",
      immediateFirstStep: "Draw vertical tower $AB = h$. Draw ground line with two positions $C$ and $D$. Note: the point farther away has the smaller angle (e.g. $30^\\circ$ farther, $60^\\circ$ closer).",
      diagramSketchGuide: "Right triangles $\\Delta ABC$ and $\\Delta ABD$ sharing vertical height $h$.",
      coreFormulaOrTheorem: "$\\tan\\theta_1 = \\frac{h}{y}$ and $\\tan\\theta_2 = \\frac{h}{y + x}$, equate $h$ to solve for $y$ then $h$.",
      commonExaminerTrap: "Swapping angle positions ($60^\\circ$ must be closer to the foot than $30^\\circ$).",
      marksTypical: "4M or 5M",
      frequencyLevel: "Guaranteed Every Year"
    },

    // 10. Circles
    {
      id: "trig-math-16",
      chapterName: "Circles",
      category: "Geometry",
      triggerPhrase: "Tangents drawn from an external point to a circle",
      immediateFirstStep: "Draw circle $(O, r)$, external point $P$, and two tangents $PA$ and $PB$. Draw radii $OA \\perp PA$ and $OB \\perp PB$. Join $OP$.",
      diagramSketchGuide: "Mark $OA \\perp PA$ ($90^\\circ$) and $OB \\perp PB$ ($90^\\circ$).",
      coreFormulaOrTheorem: "Theorem 10.2: Lengths of tangents from external point are equal ($PA = PB$) via RHS congruence of $\\Delta OAP \\cong \\Delta OBP$.",
      commonExaminerTrap: "Forgetting to cite Theorem 10.1 (radius is perpendicular to tangent at point of contact).",
      marksTypical: "3M or 5M",
      frequencyLevel: "Guaranteed Every Year"
    },
    {
      id: "trig-math-17",
      chapterName: "Circles",
      category: "Geometry",
      triggerPhrase: "Quadrilateral circumscribing a circle, prove AB + CD = AD + BC",
      immediateFirstStep: "Label contact points $P, Q, R, S$ on sides $AB, BC, CD, DA$. Apply tangent theorem from each of the 4 vertices: $AP=AS, BP=BQ, CR=CQ, DR=DS$.",
      diagramSketchGuide: "Circle inscribed inside quadrilateral $ABCD$ touching at $P, Q, R, S$.",
      coreFormulaOrTheorem: "$AP = AS$, $BP = BQ$, $CR = CQ$, $DR = DS$; add all 4 equations column-wise.",
      commonExaminerTrap: "Adding mismatched sides so terms do not combine cleanly into full sides.",
      marksTypical: "3M",
      frequencyLevel: "Very High (8/10 Yrs)"
    },

    // 11. Surface Areas and Volumes
    {
      id: "trig-math-18",
      chapterName: "Surface Areas and Volumes",
      category: "Mensuration",
      triggerPhrase: "Solid is melted and recast into smaller shapes / cones / spheres",
      immediateFirstStep: "Write: 'Volume remains constant during recasting. Volume of original solid = Total Volume of $n$ new shapes'.",
      diagramSketchGuide: "Do NOT compute $\\pi$ numerical values early. Keep $\\pi$ intact so it cancels on both sides!",
      coreFormulaOrTheorem: "$V_{\\text{original}} = n \\times V_{\\text{new}} \\implies n = \\frac{V_{\\text{original}}}{V_{\\text{new}}}$",
      commonExaminerTrap: "Multiplying $\\frac{22}{7}$ early causing lengthy decimal calculations; $\\pi$ cancels out directly.",
      marksTypical: "3M or 5M",
      frequencyLevel: "Guaranteed Every Year"
    },
    {
      id: "trig-math-19",
      chapterName: "Surface Areas and Volumes",
      category: "Mensuration",
      triggerPhrase: "Total surface area of combined solid (e.g. cone on cylinder/hemisphere)",
      immediateFirstStep: "Identify exposed surfaces only! NEVER add individual total surface areas (internal touching surfaces are hidden).",
      diagramSketchGuide: "Draw combo solid and shade only the visible exterior surfaces.",
      coreFormulaOrTheorem: "$\\text{TSA}_{\\text{toy}} = \\text{CSA}_{\\text{cone}} + \\text{CSA}_{\\text{hemisphere}} = \\pi r l + 2\\pi r^2$",
      commonExaminerTrap: "Adding base circle area $\\pi r^2$ when the bases are joined and not exposed.",
      marksTypical: "4M or 5M",
      frequencyLevel: "Guaranteed Every Year"
    },

    // 12. Statistics
    {
      id: "trig-math-20",
      chapterName: "Statistics",
      category: "Statistics & Probability",
      triggerPhrase: "Find missing frequencies f1 and f2 when median is given",
      immediateFirstStep: "Make cumulative frequency ($cf$) column. Use the given median value to locate the median class directly in the class interval (not by $N/2$).",
      diagramSketchGuide: "Equation 1 from total frequency $\\sum f = N$. Equation 2 from median formula.",
      coreFormulaOrTheorem: "$\\text{Median} = l + \\left(\\frac{N/2 - cf}{f}\\right) \\times h$",
      commonExaminerTrap: "Using $cf$ of the median class instead of the preceding class ($cf$ must be of preceding class).",
      marksTypical: "4M or 5M",
      frequencyLevel: "Guaranteed Every Year"
    },
    {
      id: "trig-math-21",
      chapterName: "Statistics",
      category: "Statistics & Probability",
      triggerPhrase: "Empirical relationship between mean, median and mode",
      immediateFirstStep: "Write mnemonic: '3 Medians minus 2 Means equals 1 Mode'.",
      diagramSketchGuide: "Direct substitution formula.",
      coreFormulaOrTheorem: "$\\text{Mode} = 3\\text{Median} - 2\\text{Mean}$",
      commonExaminerTrap: "Confusing numbers 3 and 2 (e.g. writing $2\\text{Median} - 3\\text{Mean}$).",
      marksTypical: "1M",
      frequencyLevel: "High (5-7/10 Yrs)"
    },

    // 13. Probability
    {
      id: "trig-math-22",
      chapterName: "Probability",
      category: "Statistics & Probability",
      triggerPhrase: "Card drawn from well-shuffled deck of 52 cards",
      immediateFirstStep: "Total outcomes $n(S) = 52$. Note: 4 suits of 13 cards (26 Red, 26 Black). 12 Face cards (4 Kings, 4 Queens, 4 Jacks).",
      diagramSketchGuide: "Aces are NOT face cards (total face cards = 12, total honour cards = 16).",
      coreFormulaOrTheorem: "$P(E) = \\frac{\\text{Number of favorable outcomes } n(E)}{\\text{Total outcomes } n(S)}$",
      commonExaminerTrap: "Counting Ace as a face card, or forgetting that 'neither A nor B' means $52 - (A + B)$.",
      marksTypical: "2M or 3M",
      frequencyLevel: "Guaranteed Every Year"
    },
    {
      id: "trig-math-23",
      chapterName: "Probability",
      category: "Statistics & Probability",
      triggerPhrase: "Two dice thrown simultaneously",
      immediateFirstStep: "Total outcomes $n(S) = 6 \\times 6 = 36$. Write outcomes as pairs $(x, y)$. Doublets are $(1,1), (2,2), \\dots, (6,6)$ (6 outcomes).",
      diagramSketchGuide: "Quick sum diagonal: Min sum = 2, Max sum = 12. Most frequent sum is 7 (6 pairs).",
      coreFormulaOrTheorem: "$P(\\text{Sum} = k) = \\frac{\\text{pairs with sum } k}{36}$",
      commonExaminerTrap: "Taking total outcomes as 12 instead of 36.",
      marksTypical: "2M or 3M",
      frequencyLevel: "Very High (8/10 Yrs)"
    }
  ];

  return {
    subject: "Mathematics",
    grade,
    board,
    academicYear: "2025-2026",
    yearsSpan: "2015-2025 (10-Year Horizon)",
    executiveMnemonicAdvice: "Never stare at a question wondering how to solve it to the end. Spot the Trigger Keyword, draw the designated diagram or write the mandatory first line, and write the core formula. 70% of marks are awarded for these initial steps alone!",
    totalTriggersCount: triggers.length,
    chaptersCount: 13,
    categories: ["Algebra", "Geometry", "Trigonometry", "Mensuration", "Coordinate Geometry", "Number Systems", "Statistics & Probability"],
    triggers
  };
}

function getCuratedScienceTriggers(grade: string, board: string): TriggerToActionReport {
  const triggers: TriggerToActionItem[] = [
    {
      id: "trig-sci-1",
      chapterName: "Light - Reflection and Refraction",
      category: "Physics",
      triggerPhrase: "Concave mirror / Convex lens produces virtual, erect and magnified image",
      immediateFirstStep: "Object must be placed between Pole and Focus (mirror) or Optical Centre and Focus (lens). Immediately draw principal axis, mark $F$ and $C/2F$.",
      diagramSketchGuide: "Draw ray 1 parallel to axis passing through focus, ray 2 through optical centre/pole. Dotted lines extend backwards.",
      coreFormulaOrTheorem: "$\\frac{1}{f} = \\frac{1}{v} + \\frac{1}{u}$ (Mirror) or $\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}$ (Lens); $m = -v/u$ (Mirror) or $+v/u$ (Lens)",
      commonExaminerTrap: "Sign convention: $u$ is ALWAYS negative; virtual image distance $v$ is negative in mirrors, positive in lenses.",
      marksTypical: "3M or 5M",
      frequencyLevel: "Guaranteed Every Year"
    },
    {
      id: "trig-sci-2",
      chapterName: "Electricity",
      category: "Physics",
      triggerPhrase: "Find equivalent resistance of series-parallel combination",
      immediateFirstStep: "Trace current from positive terminal of battery. Branches where current splits are in parallel; uninterrupted paths are in series.",
      diagramSketchGuide: "Redraw circuit step-by-step reducing parallel loops first.",
      coreFormulaOrTheorem: "Series: $R_s = R_1 + R_2$; Parallel: $\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2}$",
      commonExaminerTrap: "Forgetting to invert $\\frac{1}{R_p}$ at the end of parallel calculation.",
      marksTypical: "3M",
      frequencyLevel: "Guaranteed Every Year"
    },
    {
      id: "trig-sci-3",
      chapterName: "Chemical Reactions and Equations",
      category: "Chemistry",
      triggerPhrase: "Identify compound X which turns milky when gas Y is passed",
      immediateFirstStep: "Compound X is Slaked Lime $Ca(OH)_2$, gas Y is Carbon Dioxide $CO_2$. Milky substance is Calcium Carbonate $CaCO_3$.",
      diagramSketchGuide: "Write equation: $Ca(OH)_2(aq) + CO_2(g) \\rightarrow CaCO_3(s) \\downarrow + H_2O(l)$.",
      coreFormulaOrTheorem: "Excess $CO_2$ clears milkiness: $CaCO_3 + H_2O + CO_2 \\rightarrow Ca(HCO_3)_2(aq)$ (soluble).",
      commonExaminerTrap: "Missing state symbols $(s), (aq), (g)$ or missing the excess $CO_2$ second equation.",
      marksTypical: "3M",
      frequencyLevel: "Guaranteed Every Year"
    },
    {
      id: "trig-sci-4",
      chapterName: "Heredity",
      category: "Biology",
      triggerPhrase: "Monohybrid or Dihybrid cross (Tall vs Dwarf or Round-Yellow vs Wrinkled-Green)",
      immediateFirstStep: "Write parental genotypes ($TT \\times tt$ or $RRYY \\times rryy$). Draw Punnett square immediately for F1 and F2 generations.",
      diagramSketchGuide: "Punnett square grid with gametes along top and left borders.",
      coreFormulaOrTheorem: "Monohybrid F2 Phenotypic ratio = 3:1, Genotypic ratio = 1:2:1. Dihybrid F2 Phenotypic ratio = 9:3:3:1.",
      commonExaminerTrap: "Mixing up phenotypic ratio (physical look) and genotypic ratio (alleles).",
      marksTypical: "3M or 5M",
      frequencyLevel: "Guaranteed Every Year"
    }
  ];

  return {
    subject: "Science",
    grade,
    board,
    academicYear: "2025-2026",
    yearsSpan: "2015-2025 (10-Year Horizon)",
    executiveMnemonicAdvice: "In Science, spot the reaction/circuit/organism trigger word, state the governing scientific principle immediately, and draw the designated diagram with standard labels.",
    totalTriggersCount: triggers.length,
    chaptersCount: 4,
    categories: ["Physics", "Chemistry", "Biology"],
    triggers
  };
}
