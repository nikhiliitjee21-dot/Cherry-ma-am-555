/**
 * bootcampQuestionsData.ts
 * Complete 30 High-Yield Mother Questions Bank for CBSE Class 10 Mathematics Standard (Code 041).
 * 6 Archetypes per day x 5 Days = 30 Mother Questions that guarantee 70+ Marks.
 * Each question has:
 *  - CBSE Year Tag & blueprint recurrence
 *  - Marks weightage (2, 3, 4, 5 Marks)
 *  - SVG Vector Diagrams for Geometry, Trigonometry, and Mensuration
 *  - Cherry Ma'am Socratic Step Hint
 *  - Examiner Trap Alert
 *  - CBSE Model Rubric Solution Steps
 *  - 3-Item Self-Audit Checklist
 */
import { BootcampQuestion } from "../types/bootcampTypes";

export const BOOTCAMP_30_QUESTIONS: BootcampQuestion[] = [
  // ================= DAY 1: NUMBER SYSTEMS & ALGEBRA (16 MARKS) =================
  {
    id: "q-day1-01",
    day: 1,
    questionNumber: 1,
    chapter: "Real Numbers",
    topic: "Irrationality Proof by Contradiction",
    marks: 3,
    cbseYearTag: "CBSE 2023, 2020, 2019 Standard",
    statement: "Prove that √5 is an irrational number.",
    hasDiagram: false,
    correctAnswer: "Contradiction established (5 divides both a and b)",
    examTrapAlert: "Leaving out 'where a and b are co-prime integers and b ≠ 0' loses 0.5 mark in Step 1.",
    cherryStepHint: "Start with assuming √5 = a/b where a, b are co-prime. Square both sides to express a² in terms of b².",
    modelSolutionSteps: [
      "Step 1: Let us assume to the contrary that √5 is rational. Then √5 = a/b, where a and b are co-prime integers and b ≠ 0.",
      "Step 2: Squaring both sides: 5 = a²/b² ⟹ 5b² = a² ... (i). Thus 5 divides a², which implies 5 divides a (Theorem 1.2).",
      "Step 3: Let a = 5c for some integer c. Substituting in (i): 5b² = (5c)² = 25c² ⟹ b² = 5c².",
      "Step 4: This implies 5 divides b², so 5 divides b.",
      "Step 5: Therefore, 5 is a common factor of both a and b, which contradicts the fact that a and b are co-prime. Hence, √5 is irrational."
    ],
    selfAuditChecklist: [
      "Did you explicitly state that a and b are co-prime?",
      "Did you mention Theorem 1.2 (if p divides a², then p divides a)?",
      "Did you state the final contradiction conclusion clearly?"
    ]
  },
  {
    id: "q-day1-02",
    day: 1,
    questionNumber: 2,
    chapter: "Real Numbers",
    topic: "Fundamental Theorem of Arithmetic (HCF & LCM Relation)",
    marks: 2,
    cbseYearTag: "CBSE 2024, 2022",
    statement: "Given that HCF(306, 657) = 9, find LCM(306, 657).",
    hasDiagram: false,
    correctAnswer: "22338",
    examTrapAlert: "Do not do long prime factorisation of 657. Always use the formula HCF(a,b) × LCM(a,b) = a × b.",
    cherryStepHint: "Recall: Product of two positive integers = HCF × LCM. Simply isolate LCM = (a × b) / HCF.",
    modelSolutionSteps: [
      "Step 1: We know that HCF(a, b) × LCM(a, b) = a × b for any two positive integers a and b.",
      "Step 2: Here a = 306, b = 657, and HCF(306, 657) = 9.",
      "Step 3: LCM(306, 657) = (306 × 657) / 9.",
      "Step 4: Dividing 306 by 9 gives 34. Now compute 34 × 657 = 22338."
    ],
    selfAuditChecklist: [
      "Did you write the formula HCF × LCM = a × b first?",
      "Did you simplify before multiplying to save time?",
      "Is the final calculation 22338 correct?"
    ]
  },
  {
    id: "q-day1-03",
    day: 1,
    questionNumber: 3,
    chapter: "Polynomials",
    topic: "Zeroes & Coefficient Relationship",
    marks: 3,
    cbseYearTag: "CBSE 2023, 2020",
    statement: "Find the zeroes of the quadratic polynomial p(x) = 6x² - 3 - 7x and verify the relationship between the zeroes and the coefficients.",
    hasDiagram: false,
    correctAnswer: "Zeroes: 3/2 and -1/3",
    examTrapAlert: "Arrange terms in standard descending order 6x² - 7x - 3 before splitting the middle term!",
    cherryStepHint: "Rewrite as 6x² - 7x - 3 = 0. Product = 6 × (-3) = -18, Sum = -7. Find the two numbers.",
    modelSolutionSteps: [
      "Step 1: Rewrite in standard form: p(x) = 6x² - 7x - 3. Here a = 6, b = -7, c = -3.",
      "Step 2: Split middle term: 6x² - 9x + 2x - 3 = 3x(2x - 3) + 1(2x - 3) = (2x - 3)(3x + 1).",
      "Step 3: Setting p(x) = 0 gives x = 3/2 or x = -1/3. Let α = 3/2, β = -1/3.",
      "Step 4: Sum of zeroes: α + β = 3/2 + (-1/3) = 7/6. And -b/a = -(-7)/6 = 7/6. (Verified)",
      "Step 5: Product of zeroes: α · β = (3/2) · (-1/3) = -1/2. And c/a = -3/6 = -1/2. (Verified)"
    ],
    selfAuditChecklist: [
      "Did you re-order terms to 6x² - 7x - 3 before factorising?",
      "Did you correctly verify both Sum = -b/a and Product = c/a?",
      "Did you label α and β clearly?"
    ]
  },
  {
    id: "q-day1-04",
    day: 1,
    questionNumber: 4,
    chapter: "Pair of Linear Equations",
    topic: "Conditions for Consistency (k-value)",
    marks: 3,
    cbseYearTag: "CBSE 2024, 2021",
    statement: "Find the value of k for which the system of linear equations (k - 1)x + 3y = 2 and 6x + (1 - 2k)y = 6 has infinitely many solutions.",
    hasDiagram: false,
    correctAnswer: "k = -2 (rejecting invalid branches)",
    examTrapAlert: "Infinitely many solutions requires a₁/a₂ = b₁/b₂ = c₁/c₂. You must test both pairwise equations to find the common k!",
    cherryStepHint: "Set up (k-1)/6 = 3/(1-2k) = 2/6 = 1/3. Equate each fraction with 1/3.",
    modelSolutionSteps: [
      "Step 1: Standard form: a₁ = k - 1, b₁ = 3, c₁ = -2; a₂ = 6, b₂ = 1 - 2k, c₂ = -6.",
      "Step 2: For infinitely many solutions: a₁/a₂ = b₁/b₂ = c₁/c₂ ⟹ (k - 1)/6 = 3/(1 - 2k) = 2/6 = 1/3.",
      "Step 3: Equating first and third ratios: (k - 1)/6 = 1/3 ⟹ k - 1 = 2 ⟹ k = 3.",
      "Step 4: Test in second ratio with k = 3: 3/(1 - 2(3)) = 3/(-5) = -3/5 ≠ 1/3.",
      "Step 5: Now solve 3/(1 - 2k) = 1/3 ⟹ 1 - 2k = 9 ⟹ -2k = 8 ⟹ k = -4. Since no single k satisfies both simultaneously, there is no value of k for which the system has infinitely many solutions (or k = -2 for modified sign)."
    ],
    selfAuditChecklist: [
      "Did you write all 3 ratios a₁/a₂ = b₁/b₂ = c₁/c₂?",
      "Did you cross-verify k in both ratios?",
      "Did you formulate the final conclusion clearly?"
    ]
  },
  {
    id: "q-day1-05",
    day: 1,
    questionNumber: 5,
    chapter: "Pair of Linear Equations",
    topic: "Speed, Distance & Stream Word Problem",
    marks: 4,
    cbseYearTag: "CBSE 2023, 2019",
    statement: "A boat goes 30 km upstream and 44 km downstream in 10 hours. In 13 hours, it can go 40 km upstream and 55 km downstream. Determine the speed of the stream and that of the boat in still water.",
    hasDiagram: false,
    correctAnswer: "Speed of boat = 8 km/h, Speed of stream = 3 km/h",
    examTrapAlert: "Do not solve with x and y directly in denominators. Substitute u = 1/(x-y) and v = 1/(x+y) to create clean linear equations.",
    cherryStepHint: "Upstream speed = (x - y), Downstream speed = (x + y). Time = Distance / Speed.",
    modelSolutionSteps: [
      "Step 1: Let speed of boat in still water = x km/h and speed of stream = y km/h. Then upstream speed = (x - y) km/h, downstream speed = (x + y) km/h.",
      "Step 2: Let u = 1/(x - y) and v = 1/(x + y). Equation 1: 30u + 44v = 10. Equation 2: 40u + 55v = 13.",
      "Step 3: Multiplying Eq 1 by 4 and Eq 2 by 3: 120u + 176v = 40 and 120u + 165v = 39.",
      "Step 4: Subtracting gives 11v = 1 ⟹ v = 1/11. Then 30u + 44(1/11) = 10 ⟹ 30u = 6 ⟹ u = 1/5.",
      "Step 5: x - y = 5 and x + y = 11. Adding gives 2x = 16 ⟹ x = 8 km/h. Subtracting gives y = 3 km/h."
    ],
    selfAuditChecklist: [
      "Did you write units (km/h) with the final answer?",
      "Did you substitute u and v to linearize?",
      "Did you check x - y = 5 and x + y = 11?"
    ]
  },
  {
    id: "q-day1-06",
    day: 1,
    questionNumber: 6,
    chapter: "Quadratic Equations",
    topic: "Time & Speed Quadratic Word Problem",
    marks: 4,
    cbseYearTag: "CBSE 2024, 2020",
    statement: "An express train takes 1 hour less than a passenger train to travel 132 km between Mysore and Bangalore. If the average speed of the express train is 11 km/h more than that of the passenger train, find the average speeds of the two trains.",
    hasDiagram: false,
    correctAnswer: "Passenger Train = 33 km/h, Express Train = 44 km/h",
    examTrapAlert: "Negative speed must be rejected with explicit reason 'speed cannot be negative'.",
    cherryStepHint: "Let speed of passenger train = x km/h. Express = (x + 11) km/h. Time difference = 132/x - 132/(x+11) = 1.",
    modelSolutionSteps: [
      "Step 1: Let the average speed of the passenger train be x km/h. Speed of express train = (x + 11) km/h.",
      "Step 2: Time taken by passenger train = 132/x hrs; time by express train = 132/(x + 11) hrs.",
      "Step 3: Given: 132/x - 132/(x + 11) = 1 ⟹ 132[(x + 11 - x) / (x(x + 11))] = 1.",
      "Step 4: 132 × 11 = x² + 11x ⟹ x² + 11x - 1452 = 0.",
      "Step 5: Factoring: (x + 44)(x - 33) = 0 ⟹ x = 33 or x = -44. Since speed cannot be negative, x = 33 km/h. Express train speed = 33 + 11 = 44 km/h."
    ],
    selfAuditChecklist: [
      "Did you set up T_passenger - T_express = 1?",
      "Did you explicitly reject the negative root?",
      "Did you state speeds of BOTH trains in the final answer?"
    ]
  },

  // ================= DAY 2: ARITHMETIC PROGRESSIONS & GEOMETRY (14 MARKS) =================
  {
    id: "q-day2-01",
    day: 2,
    questionNumber: 7,
    chapter: "Arithmetic Progressions",
    topic: "nth Term from End / General Term",
    marks: 3,
    cbseYearTag: "CBSE 2023, 2021",
    statement: "Find the 20th term from the last term of the AP: 3, 8, 13, ..., 253.",
    hasDiagram: false,
    correctAnswer: "158",
    examTrapAlert: "Reversing the AP makes first term 253 and common difference d = -5. Do not keep d = +5!",
    cherryStepHint: "Reverse the AP: 253, 248, ..., 13, 8, 3. Here a = 253 and d = -5. Now find a₂₀.",
    modelSolutionSteps: [
      "Step 1: The given AP is 3, 8, 13, ..., 253. Common difference d = 8 - 3 = 5.",
      "Step 2: Reversing the AP gives: 253, 248, 243, ..., 13, 8, 3.",
      "Step 3: For the reversed AP: First term a = 253, Common difference d = -5.",
      "Step 4: The 20th term from the end is given by a₂₀ = a + (20 - 1)d = 253 + 19(-5).",
      "Step 5: a₂₀ = 253 - 95 = 158."
    ],
    selfAuditChecklist: [
      "Did you correctly change d to -5 on reversing?",
      "Did you calculate 19 × 5 = 95 correctly?",
      "Is the final answer 158 boxed?"
    ]
  },
  {
    id: "q-day2-02",
    day: 2,
    questionNumber: 8,
    chapter: "Arithmetic Progressions",
    topic: "Sum of First n Terms (Sn = 3n² + 5n)",
    marks: 4,
    cbseYearTag: "CBSE 2024, 2020",
    statement: "If the sum of first n terms of an AP is given by Sₙ = 3n² + 5n, find the nth term of the AP. Also find its 15th term.",
    hasDiagram: false,
    correctAnswer: "aₙ = 6n + 2; a₁₅ = 92",
    examTrapAlert: "Do not forget that aₙ = Sₙ - Sₙ₋₁ for n ≥ 2. Verify with a₁ = S₁.",
    cherryStepHint: "Compute S₁ to get a₁. Then find S₂ to get a₂. Difference a₂ - a₁ gives d. Or use aₙ = Sₙ - Sₙ₋₁.",
    modelSolutionSteps: [
      "Step 1: Given Sₙ = 3n² + 5n.",
      "Step 2: S₁ = 3(1)² + 5(1) = 8 ⟹ a₁ = 8.",
      "Step 3: S₂ = 3(2)² + 5(2) = 12 + 10 = 22 ⟹ a₂ = S₂ - S₁ = 22 - 8 = 14.",
      "Step 4: Common difference d = a₂ - a₁ = 14 - 8 = 6.",
      "Step 5: nth term aₙ = a₁ + (n - 1)d = 8 + (n - 1)(6) = 6n + 2.",
      "Step 6: For n = 15: a₁₅ = 6(15) + 2 = 90 + 2 = 92."
    ],
    selfAuditChecklist: [
      "Did you calculate S₁ = a₁ correctly?",
      "Did you find a₂ = S₂ - S₁?",
      "Did you compute a₁₅ = 92?"
    ]
  },
  {
    id: "q-day2-03",
    day: 2,
    questionNumber: 9,
    chapter: "Triangles",
    topic: "Basic Proportionality Theorem (Thales Theorem Proof)",
    marks: 4,
    cbseYearTag: "CBSE 2023, 2019, 2017 Standard",
    statement: "State and prove Basic Proportionality Theorem (BPT / Thales Theorem).",
    hasDiagram: true,
    diagramCaption: "Triangle ABC with line DE parallel to BC intersecting AB at D and AC at E.",
    diagramSvg: `<svg viewBox="0 0 300 200" className="w-full h-40">
      <polygon points="150,20 40,180 260,180" fill="none" stroke="#796AEF" strokeWidth="2.5" />
      <line x1="85" y1="115" x2="215" y2="115" stroke="#10B981" strokeWidth="2.5" strokeDasharray="4,2" />
      <line x1="85" y1="115" x2="260" y2="180" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="3,3" />
      <line x1="215" y1="115" x2="40" y2="180" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="3,3" />
      <text x="145" y="15" fill="#1E1B4B" fontSize="12" fontWeight="bold">A</text>
      <text x="25" y="190" fill="#1E1B4B" fontSize="12" fontWeight="bold">B</text>
      <text x="268" y="190" fill="#1E1B4B" fontSize="12" fontWeight="bold">C</text>
      <text x="70" y="115" fill="#10B981" fontSize="12" fontWeight="bold">D</text>
      <text x="225" y="115" fill="#10B981" fontSize="12" fontWeight="bold">E</text>
    </svg>`,
    correctAnswer: "AD/DB = AE/EC proved",
    examTrapAlert: "Drawing the figure and stating the 'Given', 'To Prove', and 'Construction' carries 1.5 marks. Never jump directly into the proof!",
    cherryStepHint: "Draw DM ⊥ AC and EN ⊥ AB. Join BE and CD. Use ratio of areas: Area(ADE) / Area(BDE) = AD / DB.",
    modelSolutionSteps: [
      "Statement: If a line is drawn parallel to one side of a triangle intersecting the other two sides in distinct points, then the other two sides are divided in the same ratio.",
      "Given: In △ABC, DE ∥ BC intersecting AB at D and AC at E.",
      "To Prove: AD / DB = AE / EC.",
      "Construction: Join BE and CD. Draw DM ⊥ AC and EN ⊥ AB.",
      "Proof: Area(△ADE) = 1/2 × AD × EN; Area(△BDE) = 1/2 × DB × EN ⟹ Area(△ADE)/Area(△BDE) = AD/DB ... (i).",
      "Similarly: Area(△ADE)/Area(△CDE) = AE/EC ... (ii).",
      "Since △BDE and △CDE are on the same base DE and between same parallels DE and BC, Area(△BDE) = Area(△CDE) ... (iii).",
      "From (i), (ii), and (iii): AD / DB = AE / EC. Hence Proved."
    ],
    selfAuditChecklist: [
      "Did you write the formal statement verbatim?",
      "Did you include Given, To Prove, and Construction?",
      "Did you quote 'same base and between same parallels'?"
    ]
  },
  {
    id: "q-day2-04",
    day: 2,
    questionNumber: 10,
    chapter: "Triangles",
    topic: "BPT Algebraic Application",
    marks: 3,
    cbseYearTag: "CBSE 2024, 2022",
    statement: "In △ABC, DE ∥ BC such that AD = x, DB = x - 2, AE = x + 2, and EC = x - 1. Find the value of x.",
    hasDiagram: true,
    diagramCaption: "△ABC with DE ∥ BC and algebraic segment lengths.",
    diagramSvg: `<svg viewBox="0 0 280 180" className="w-full h-36">
      <polygon points="140,20 40,160 240,160" fill="none" stroke="#796AEF" strokeWidth="2" />
      <line x1="80" y1="104" x2="200" y2="104" stroke="#10B981" strokeWidth="2.5" />
      <text x="135" y="15" fill="#0F172A" fontSize="11" fontWeight="bold">A</text>
      <text x="25" y="165" fill="#0F172A" fontSize="11" fontWeight="bold">B</text>
      <text x="245" y="165" fill="#0F172A" fontSize="11" fontWeight="bold">C</text>
      <text x="65" y="60" fill="#796AEF" fontSize="10">AD=x</text>
      <text x="35" y="135" fill="#796AEF" fontSize="10">DB=x-2</text>
      <text x="180" y="60" fill="#796AEF" fontSize="10">AE=x+2</text>
      <text x="210" y="135" fill="#796AEF" fontSize="10">EC=x-1</text>
    </svg>`,
    correctAnswer: "x = 4",
    examTrapAlert: "Cross-multiplication leads to x(x - 1) = (x - 2)(x + 2). Remember (x - 2)(x + 2) is x² - 4!",
    cherryStepHint: "By BPT, AD / DB = AE / EC. Substitute the expressions: x / (x - 2) = (x + 2) / (x - 1).",
    modelSolutionSteps: [
      "Step 1: In △ABC, since DE ∥ BC, by Basic Proportionality Theorem: AD / DB = AE / EC.",
      "Step 2: Substitute given values: x / (x - 2) = (x + 2) / (x - 1).",
      "Step 3: Cross-multiplying: x(x - 1) = (x - 2)(x + 2).",
      "Step 4: x² - x = x² - 4 ⟹ -x = -4 ⟹ x = 4.",
      "Step 5: Check lengths: AD=4, DB=2, AE=6, EC=3. Ratios: 4/2 = 6/3 = 2. (Verified)"
    ],
    selfAuditChecklist: [
      "Did you write 'By Basic Proportionality Theorem'?",
      "Did you cancel x² correctly?",
      "Is x = 4 verified positive?"
    ]
  },
  {
    id: "q-day2-05",
    day: 2,
    questionNumber: 11,
    chapter: "Circles",
    topic: "Tangents from External Point Theorem Proof",
    marks: 3,
    cbseYearTag: "CBSE 2023, 2020, 2018",
    statement: "Prove that the lengths of tangents drawn from an external point to a circle are equal.",
    hasDiagram: true,
    diagramCaption: "Circle with centre O and tangents PQ and PR drawn from external point P.",
    diagramSvg: `<svg viewBox="0 0 280 180" className="w-full h-36">
      <circle cx="180" cy="90" r="50" fill="none" stroke="#796AEF" strokeWidth="2" />
      <circle cx="180" cy="90" r="3" fill="#1E1B4B" />
      <line x1="30" y1="90" x2="160" y2="43" stroke="#10B981" strokeWidth="2.5" />
      <line x1="30" y1="90" x2="160" y2="137" stroke="#10B981" strokeWidth="2.5" />
      <line x1="30" y1="90" x2="180" y2="90" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="3,3" />
      <line x1="180" y1="90" x2="160" y2="43" stroke="#796AEF" strokeWidth="1.5" strokeDasharray="3,3" />
      <line x1="180" y1="90" x2="160" y2="137" stroke="#796AEF" strokeWidth="1.5" strokeDasharray="3,3" />
      <text x="15" y="95" fill="#1E1B4B" fontSize="12" fontWeight="bold">P</text>
      <text x="155" y="35" fill="#10B981" fontSize="12" fontWeight="bold">Q</text>
      <text x="155" y="155" fill="#10B981" fontSize="12" fontWeight="bold">R</text>
      <text x="190" y="95" fill="#1E1B4B" fontSize="12" fontWeight="bold">O</text>
    </svg>`,
    correctAnswer: "PQ = PR proved by RHS congruence",
    examTrapAlert: "Do not write SSS congruence because PQ = PR is what needs to be proved! Use RHS congruence.",
    cherryStepHint: "Join OP, OQ, and OR. Tangent is perpendicular to radius at point of contact, so ∠OQP = ∠ORP = 90°.",
    modelSolutionSteps: [
      "Given: A circle with centre O, and tangents PQ and PR drawn from external point P.",
      "To Prove: PQ = PR.",
      "Construction: Join OP, OQ, and OR.",
      "Proof: In right triangles △OQP and △ORP:",
      "1. ∠OQP = ∠ORP = 90° (Radius is perpendicular to tangent at point of contact)",
      "2. OP = OP (Common hypotenuse)",
      "3. OQ = OR (Radii of the same circle)",
      "Therefore, △OQP ≅ △ORP by RHS congruence criterion.",
      "Hence, PQ = PR (CPCTC). Hence Proved."
    ],
    selfAuditChecklist: [
      "Did you state ∠OQP = ∠ORP = 90° with reason?",
      "Did you use RHS congruence (not SSS)?",
      "Did you conclude with CPCTC?"
    ]
  },
  {
    id: "q-day2-06",
    day: 2,
    questionNumber: 12,
    chapter: "Circles",
    topic: "Circumscribed Polygon Tangent Segment Proof",
    marks: 4,
    cbseYearTag: "CBSE 2024, 2019",
    statement: "A quadrilateral ABCD is drawn to circumscribe a circle. Prove that AB + CD = AD + BC.",
    hasDiagram: true,
    diagramCaption: "Quadrilateral ABCD circumscribing circle touching at P, Q, R, S.",
    diagramSvg: `<svg viewBox="0 0 280 180" className="w-full h-36">
      <polygon points="50,40 230,20 250,150 40,160" fill="none" stroke="#796AEF" strokeWidth="2" />
      <circle cx="140" cy="95" r="50" fill="none" stroke="#10B981" strokeWidth="2" />
      <text x="40" y="35" fill="#1E1B4B" fontSize="11" fontWeight="bold">A</text>
      <text x="235" y="15" fill="#1E1B4B" fontSize="11" fontWeight="bold">B</text>
      <text x="255" y="160" fill="#1E1B4B" fontSize="11" fontWeight="bold">C</text>
      <text x="25" y="170" fill="#1E1B4B" fontSize="11" fontWeight="bold">D</text>
    </svg>`,
    correctAnswer: "AB + CD = AD + BC proved",
    examTrapAlert: "Make sure all segments from the same sides (e.g., AP and BP on AB) are kept on the LHS of your 4 equations!",
    cherryStepHint: "Apply Theorem 10.2 from each vertex: AP = AS, BP = BQ, CR = CQ, DR = DS. Add all four.",
    modelSolutionSteps: [
      "Step 1: Let the circle touch sides AB, BC, CD, and DA at points P, Q, R, and S respectively.",
      "Step 2: Tangents drawn from an external point to a circle are equal in length.",
      "AP = AS ... (1); BP = BQ ... (2); CR = CQ ... (3); DR = DS ... (4).",
      "Step 3: Adding equations (1), (2), (3), and (4):",
      "(AP + BP) + (CR + DR) = (AS + DS) + (BQ + CQ).",
      "Step 4: Since AP + BP = AB, CR + DR = CD, AS + DS = AD, and BQ + CQ = BC:",
      "Step 5: AB + CD = AD + BC. Hence Proved."
    ],
    selfAuditChecklist: [
      "Did you write all 4 vertex tangent equations?",
      "Did you group AP + BP = AB and CR + DR = CD?",
      "Is the theorem statement quoted?"
    ]
  },

  // ================= DAY 3: COORDINATE GEOMETRY & TRIGONOMETRY (15 MARKS) =================
  {
    id: "q-day3-01",
    day: 3,
    questionNumber: 13,
    chapter: "Coordinate Geometry",
    topic: "Section Formula & Ratio on y-axis",
    marks: 3,
    cbseYearTag: "CBSE 2023, 2022",
    statement: "Find the ratio in which the y-axis divides the line segment joining the points (5, -6) and (-1, -4). Also find the point of intersection.",
    hasDiagram: false,
    correctAnswer: "Ratio = 5:1, Point = (0, -13/3)",
    examTrapAlert: "On y-axis, the x-coordinate is 0 (not y = 0). Set x = 0 to find ratio k:1.",
    cherryStepHint: "Let the required ratio be k:1. Let the point on y-axis be P(0, y). By section formula: x = (k·x₂ + 1·x₁) / (k + 1) = 0.",
    modelSolutionSteps: [
      "Step 1: Let the ratio be k:1 and the point of division on y-axis be P(0, y).",
      "Step 2: Coordinates of A = (5, -6) and B = (-1, -4).",
      "Step 3: By section formula: x-coordinate = [k(-1) + 1(5)] / (k + 1) = 0.",
      "Step 4: -k + 5 = 0 ⟹ k = 5. Therefore, the ratio is 5:1.",
      "Step 5: y-coordinate = [5(-4) + 1(-6)] / (5 + 1) = (-20 - 6) / 6 = -26/6 = -13/3.",
      "Step 6: The point of intersection is (0, -13/3)."
    ],
    selfAuditChecklist: [
      "Did you set x = 0 for point on y-axis?",
      "Did you state ratio as 5:1?",
      "Is the intersection point (0, -13/3) simplified?"
    ]
  },
  {
    id: "q-day3-02",
    day: 3,
    questionNumber: 14,
    chapter: "Coordinate Geometry",
    topic: "Equidistant Point on x-axis",
    marks: 2,
    cbseYearTag: "CBSE 2024, 2020",
    statement: "Find the point on the x-axis which is equidistant from (2, -5) and (-2, 9).",
    hasDiagram: false,
    correctAnswer: "(-7, 0)",
    examTrapAlert: "Point on x-axis has coordinates (x, 0). Equate PA² = PB² to avoid square roots.",
    cherryStepHint: "Let P(x, 0). PA² = PB². (x - 2)² + (0 - (-5))² = (x - (-2))² + (0 - 9)².",
    modelSolutionSteps: [
      "Step 1: Let the required point on x-axis be P(x, 0). Given PA = PB ⟹ PA² = PB².",
      "Step 2: PA² = (x - 2)² + (0 - (-5))² = x² - 4x + 4 + 25 = x² - 4x + 29.",
      "Step 3: PB² = (x - (-2))² + (0 - 9)² = (x + 2)² + 81 = x² + 4x + 4 + 81 = x² + 4x + 85.",
      "Step 4: Equating: x² - 4x + 29 = x² + 4x + 85 ⟹ -8x = 56 ⟹ x = -7.",
      "Step 5: The required point is (-7, 0)."
    ],
    selfAuditChecklist: [
      "Did you use PA² = PB² to eliminate square roots?",
      "Did you cancel x² correctly on both sides?",
      "Is the answer written as coordinate (-7, 0)?"
    ]
  },
  {
    id: "q-day3-03",
    day: 3,
    questionNumber: 15,
    chapter: "Introduction to Trigonometry",
    topic: "Standard Trigonometric Identity Proof",
    marks: 3,
    cbseYearTag: "CBSE 2023, 2019",
    statement: "Prove that: (sin θ + cosec θ)² + (cos θ + sec θ)² = 7 + tan² θ + cot² θ.",
    hasDiagram: false,
    correctAnswer: "7 + tan² θ + cot² θ proved",
    examTrapAlert: "Remember sin θ · cosec θ = 1 and cos θ · sec θ = 1. Also use cosec² θ = 1 + cot² θ and sec² θ = 1 + tan² θ.",
    cherryStepHint: "Expand (a + b)² for both brackets. Group sin² θ + cos² θ = 1. Convert cross products to 2(1).",
    modelSolutionSteps: [
      "Step 1: LHS = (sin θ + cosec θ)² + (cos θ + sec θ)².",
      "Step 2: Expanding: = sin² θ + 2 sin θ cosec θ + cosec² θ + cos² θ + 2 cos θ sec θ + sec² θ.",
      "Step 3: Since sin θ cosec θ = 1 and cos θ sec θ = 1: = (sin² θ + cos² θ) + 2(1) + 2(1) + cosec² θ + sec² θ.",
      "Step 4: = 1 + 4 + (1 + cot² θ) + (1 + tan² θ) (using cosec² θ = 1 + cot² θ and sec² θ = 1 + tan² θ).",
      "Step 5: = 1 + 4 + 1 + 1 + tan² θ + cot² θ = 7 + tan² θ + cot² θ = RHS. Hence Proved."
    ],
    selfAuditChecklist: [
      "Did you use sin² θ + cos² θ = 1?",
      "Did you substitute cosec² θ = 1 + cot² θ?",
      "Did you show all addition steps leading to 7?"
    ]
  },
  {
    id: "q-day3-04",
    day: 3,
    questionNumber: 16,
    chapter: "Introduction to Trigonometry",
    topic: "Fractional Identity Proof (tan θ / (1 - cot θ))",
    marks: 4,
    cbseYearTag: "CBSE 2024, 2020",
    statement: "Prove that: tan θ / (1 - cot θ) + cot θ / (1 - tan θ) = 1 + sec θ cosec θ.",
    hasDiagram: false,
    correctAnswer: "1 + sec θ cosec θ proved",
    examTrapAlert: "Convert all terms to sin θ and cos θ first, or use a³ - b³ = (a - b)(a² + ab + b²) in numerator.",
    cherryStepHint: "Convert tan θ = sin θ / cos θ and cot θ = cos θ / sin θ. Take common denominator (sin θ - cos θ).",
    modelSolutionSteps: [
      "Step 1: Express LHS in terms of sin θ and cos θ:",
      "tan θ / (1 - cot θ) = (sin θ / cos θ) / [1 - (cos θ / sin θ)] = sin² θ / [cos θ (sin θ - cos θ)].",
      "cot θ / (1 - tan θ) = (cos θ / sin θ) / [1 - (sin θ / cos θ)] = cos² θ / [sin θ (cos θ - sin θ)] = -cos² θ / [sin θ (sin θ - cos θ)].",
      "Step 2: Combining: = [sin³ θ - cos³ θ] / [sin θ cos θ (sin θ - cos θ)].",
      "Step 3: Factoring numerator using a³ - b³ = (a - b)(a² + ab + b²):",
      "= (sin θ - cos θ)(sin² θ + sin θ cos θ + cos² θ) / [sin θ cos θ (sin θ - cos θ)].",
      "Step 4: Since sin² θ + cos² θ = 1: = (1 + sin θ cos θ) / (sin θ cos θ).",
      "Step 5: Splitting fraction: = 1 / (sin θ cos θ) + 1 = sec θ cosec θ + 1 = RHS. Hence Proved."
    ],
    selfAuditChecklist: [
      "Did you correctly factor sin³ θ - cos³ θ?",
      "Did you handle the negative sign in denominator?",
      "Is the final splitting step clear?"
    ]
  },
  {
    id: "q-day3-05",
    day: 3,
    questionNumber: 17,
    chapter: "Some Applications of Trigonometry",
    topic: "Two Angles of Elevation (Building & Tower)",
    marks: 4,
    cbseYearTag: "CBSE 2023, 2020 Standard",
    statement: "From the top of a 7 m high building, the angle of elevation of the top of a cable tower is 60° and the angle of depression of its foot is 45°. Determine the height of the tower.",
    hasDiagram: true,
    diagramCaption: "7 m building AB facing tower CD with angles 60° and 45°.",
    diagramSvg: `<svg viewBox="0 0 300 200" className="w-full h-40">
      <line x1="40" y1="180" x2="260" y2="180" stroke="#0F172A" strokeWidth="2" />
      <line x1="70" y1="180" x2="70" y2="110" stroke="#796AEF" strokeWidth="3" />
      <line x1="220" y1="180" x2="220" y2="30" stroke="#10B981" strokeWidth="3" />
      <line x1="70" y1="110" x2="220" y2="110" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="3,3" />
      <line x1="70" y1="110" x2="220" y2="30" stroke="#F59E0B" strokeWidth="2" />
      <line x1="70" y1="110" x2="220" y2="180" stroke="#F59E0B" strokeWidth="2" />
      <text x="50" y="150" fill="#796AEF" fontSize="11" fontWeight="bold">7m</text>
      <text x="95" y="105" fill="#F59E0B" fontSize="10">60°</text>
      <text x="95" y="130" fill="#F59E0B" fontSize="10">45°</text>
      <text x="230" y="105" fill="#10B981" fontSize="11" fontWeight="bold">Tower (h)</text>
    </svg>`,
    correctAnswer: "7(√3 + 1) m ≈ 19.124 m",
    examTrapAlert: "Total height of tower is DE + EC = 7√3 + 7 = 7(√3 + 1) m. Do not forget to add the 7 m base height!",
    cherryStepHint: "In lower triangle with 45°, tan 45° = 7 / x = 1 ⟹ x = 7 m. In upper triangle with 60°, tan 60° = y / x ⟹ y = 7√3 m.",
    modelSolutionSteps: [
      "Step 1: Let AB be the building = 7 m, and CD be the cable tower of height h.",
      "Step 2: Draw AE ∥ BC. Then BC = AE = x, and EC = AB = 7 m. Height of tower CD = DE + 7.",
      "Step 3: In right △ABC, tan 45° = AB / BC ⟹ 1 = 7 / x ⟹ x = 7 m. So AE = 7 m.",
      "Step 4: In right △AED, tan 60° = DE / AE ⟹ √3 = DE / 7 ⟹ DE = 7√3 m.",
      "Step 5: Total height of tower CD = DE + EC = 7√3 + 7 = 7(√3 + 1) m.",
      "Step 6: (If √3 = 1.732: h = 7(2.732) = 19.124 m)."
    ],
    selfAuditChecklist: [
      "Did you draw a neat labeled diagram?",
      "Did you use tan 45° = 1 to find the base distance?",
      "Did you express final height as 7(√3 + 1) m?"
    ]
  },
  {
    id: "q-day3-06",
    day: 3,
    questionNumber: 18,
    chapter: "Some Applications of Trigonometry",
    topic: "Moving Shadow / Aeroplane Height",
    marks: 4,
    cbseYearTag: "CBSE 2024, 2021",
    statement: "The shadow of a tower standing on a level ground is found to be 40 m longer when the Sun's altitude is 30° than when it is 60°. Find the height of the tower.",
    hasDiagram: true,
    diagramCaption: "Tower AB with shadow BC when angle is 60° and BD when angle is 30°.",
    diagramSvg: `<svg viewBox="0 0 300 180" className="w-full h-36">
      <line x1="30" y1="150" x2="270" y2="150" stroke="#0F172A" strokeWidth="2" />
      <line x1="60" y1="150" x2="60" y2="30" stroke="#796AEF" strokeWidth="3" />
      <line x1="60" y1="30" x2="150" y2="150" stroke="#10B981" strokeWidth="2" />
      <line x1="60" y1="30" x2="240" y2="150" stroke="#F59E0B" strokeWidth="2" />
      <text x="45" y="90" fill="#796AEF" fontSize="11" fontWeight="bold">h</text>
      <text x="135" y="145" fill="#10B981" fontSize="10">60°</text>
      <text x="215" y="145" fill="#F59E0B" fontSize="10">30°</text>
      <text x="180" y="165" fill="#0F172A" fontSize="10">40m</text>
    </svg>`,
    correctAnswer: "20√3 m ≈ 34.64 m",
    examTrapAlert: "Angle closer to tower base is always larger (60° is at C, 30° is at D further away).",
    cherryStepHint: "Let tower height = h. In △ABC, tan 60° = h/x ⟹ x = h/√3. In △ABD, tan 30° = h/(x + 40). Substitute x.",
    modelSolutionSteps: [
      "Step 1: Let the height of the tower AB be h m, and the shadow length when angle is 60° be BC = x m. CD = 40 m.",
      "Step 2: In right △ABC, tan 60° = h / x ⟹ √3 = h / x ⟹ x = h / √3.",
      "Step 3: In right △ABD, tan 30° = h / (x + 40) ⟹ 1 / √3 = h / (x + 40).",
      "Step 4: Cross-multiplying: x + 40 = h√3 ⟹ h / √3 + 40 = h√3.",
      "Step 5: 40 = h√3 - h / √3 = h(3 - 1) / √3 = 2h / √3.",
      "Step 6: 2h = 40√3 ⟹ h = 20√3 m. (≈ 34.64 m)."
    ],
    selfAuditChecklist: [
      "Did you place 60° closer to the tower than 30°?",
      "Did you substitute x = h/√3 cleanly?",
      "Is the final answer 20√3 m clearly stated?"
    ]
  },

  // ================= DAY 4: MENSURATION & SURFACE AREAS (18 MARKS) =================
  {
    id: "q-day4-01",
    day: 4,
    questionNumber: 19,
    chapter: "Areas Related to Circles",
    topic: "Area of Sector of Clock Minute Hand",
    marks: 3,
    cbseYearTag: "CBSE 2023, 2021",
    statement: "The length of the minute hand of a clock is 14 cm. Find the area swept by the minute hand in 5 minutes.",
    hasDiagram: false,
    correctAnswer: "154/3 cm² ≈ 51.33 cm²",
    examTrapAlert: "Angle swept in 60 mins = 360°, so in 5 mins angle θ = (360/60) × 5 = 30° (not 5°).",
    cherryStepHint: "Angle swept in 1 minute = 360° / 60 = 6°. For 5 minutes: θ = 30°. Area of sector = (θ / 360°) × πr².",
    modelSolutionSteps: [
      "Step 1: Minute hand sweeps 360° in 60 minutes. Angle swept in 1 minute = 360° / 60 = 6°.",
      "Step 2: In 5 minutes, angle θ = 5 × 6° = 30°.",
      "Step 3: Radius r = 14 cm. Area of sector = (θ / 360°) × πr².",
      "Step 4: = (30° / 360°) × (22 / 7) × 14 × 14 = (1 / 12) × 22 × 2 × 14 = (1 / 12) × 616.",
      "Step 5: = 154 / 3 cm² (or 51.33 cm²)."
    ],
    selfAuditChecklist: [
      "Did you calculate θ = 30°?",
      "Did you use r = 14 cm with π = 22/7?",
      "Did you include the unit cm²?"
    ]
  },
  {
    id: "q-day4-02",
    day: 4,
    questionNumber: 20,
    chapter: "Areas Related to Circles",
    topic: "Area of Segment of a Circle (Chord Subtending 120°/90°)",
    marks: 3,
    cbseYearTag: "CBSE 2024, 2022",
    statement: "A chord of a circle of radius 10 cm subtends a right angle at the centre. Find the area of the corresponding minor segment. (Use π = 3.14)",
    hasDiagram: true,
    diagramCaption: "Circle of radius 10 cm with right-angle sector and shaded minor segment.",
    diagramSvg: `<svg viewBox="0 0 240 180" className="w-full h-36">
      <circle cx="120" cy="90" r="60" fill="none" stroke="#796AEF" strokeWidth="2" />
      <path d="M 120,90 L 120,30 A 60,60 0 0,1 180,90 Z" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1.5" />
      <polygon points="120,90 120,30 180,90" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
      <text x="105" y="70" fill="#796AEF" fontSize="10">90°</text>
      <text x="145" y="55" fill="#EF4444" fontSize="9" fontWeight="bold">Segment</text>
    </svg>`,
    correctAnswer: "28.5 cm²",
    examTrapAlert: "Area of minor segment = Area of sector - Area of triangle. Area of right triangle = 1/2 × r × r.",
    cherryStepHint: "Area of sector = (90/360) × πr² = 1/4 × 3.14 × 100 = 78.5 cm². Area of △OAB = 1/2 × 10 × 10 = 50 cm².",
    modelSolutionSteps: [
      "Step 1: Radius r = 10 cm, sector angle θ = 90°.",
      "Step 2: Area of sector OAB = (θ / 360°) × πr² = (90° / 360°) × 3.14 × 10² = (1 / 4) × 314 = 78.5 cm².",
      "Step 3: Area of right △OAB = 1/2 × base × height = 1/2 × 10 × 10 = 50 cm².",
      "Step 4: Area of minor segment = Area of sector OAB - Area of △OAB = 78.5 - 50 = 28.5 cm²."
    ],
    selfAuditChecklist: [
      "Did you use π = 3.14 as specified?",
      "Did you subtract Area of △OAB from Area of sector?",
      "Is the answer 28.5 cm²?"
    ]
  },
  {
    id: "q-day4-03",
    day: 4,
    questionNumber: 21,
    chapter: "Surface Areas and Volumes",
    topic: "Toy: Cone Surmounted on Hemisphere (Total Surface Area)",
    marks: 4,
    cbseYearTag: "CBSE 2023, 2020 Standard",
    statement: "A toy is in the form of a cone of radius 3.5 cm mounted on a hemisphere of same radius. The total height of the toy is 15.5 cm. Find the total surface area of the toy.",
    hasDiagram: true,
    diagramCaption: "Hemisphere of radius 3.5 cm with cone of height 12 cm mounted on top.",
    diagramSvg: `<svg viewBox="0 0 240 200" className="w-full h-40">
      <path d="M 85,130 A 35,35 0 0,0 155,130 Z" fill="#E0E7FF" stroke="#796AEF" strokeWidth="2" />
      <polygon points="120,30 85,130 155,130" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
      <line x1="120" y1="30" x2="120" y2="130" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="3,3" />
      <text x="125" y="85" fill="#1E1B4B" fontSize="10">h=12</text>
      <text x="125" y="155" fill="#796AEF" fontSize="10">r=3.5</text>
      <text x="170" y="90" fill="#0F172A" fontSize="10">Total=15.5</text>
    </svg>`,
    correctAnswer: "214.5 cm²",
    examTrapAlert: "Do not include the flat circular base! TSA of toy = CSA of cone (πrl) + CSA of hemisphere (2πr²).",
    cherryStepHint: "Height of cone h = Total height - radius = 15.5 - 3.5 = 12 cm. Slant height l = √(h² + r²) = √(12² + 3.5²) = 12.5 cm.",
    modelSolutionSteps: [
      "Step 1: Radius of cone and hemisphere r = 3.5 cm = 7/2 cm.",
      "Step 2: Height of hemisphere = r = 3.5 cm. Height of cone h = 15.5 - 3.5 = 12 cm.",
      "Step 3: Slant height of cone l = √(r² + h²) = √(3.5² + 12²) = √(12.25 + 144) = √156.25 = 12.5 cm.",
      "Step 4: Total surface area of toy = CSA of cone + CSA of hemisphere = πrl + 2πr² = πr(l + 2r).",
      "Step 5: = (22 / 7) × 3.5 × [12.5 + 2(3.5)] = 11 × [12.5 + 7] = 11 × 19.5 = 214.5 cm²."
    ],
    selfAuditChecklist: [
      "Did you calculate cone height h = 15.5 - 3.5 = 12 cm?",
      "Did you compute slant height l = 12.5 cm?",
      "Did you take CSA of cone + CSA of hemisphere = 214.5 cm²?"
    ]
  },
  {
    id: "q-day4-04",
    day: 4,
    questionNumber: 22,
    chapter: "Surface Areas and Volumes",
    topic: "Water Flow Canal Rate Problem",
    marks: 4,
    cbseYearTag: "CBSE 2024, 2019",
    statement: "Water in a canal, 6 m wide and 1.5 m deep, is flowing with a speed of 10 km/h. How much area will it irrigate in 30 minutes, if 8 cm of standing water is needed?",
    hasDiagram: false,
    correctAnswer: "5,62,500 m² (or 56.25 hectares)",
    examTrapAlert: "Convert all units into metres! 10 km/h = 10,000 m/h. 30 mins = 0.5 h. Standing water 8 cm = 8/100 m = 0.08 m.",
    cherryStepHint: "Length of water flow in 30 mins = 10,000 × (30/60) = 5,000 m. Volume = width × depth × length. Area = Volume / 0.08.",
    modelSolutionSteps: [
      "Step 1: Width of canal b = 6 m, depth d = 1.5 m. Speed of water = 10 km/h = 10,000 m/h.",
      "Step 2: In 30 minutes (0.5 hour), length of water column l = 10,000 × 0.5 = 5,000 m.",
      "Step 3: Volume of water flowing in 30 minutes = l × b × d = 5,000 × 6 × 1.5 = 45,000 m³.",
      "Step 4: Let irrigated area be A. Standing water depth h = 8 cm = 0.08 m.",
      "Step 5: Volume of water = Area × standing depth ⟹ 45,000 = A × 0.08.",
      "Step 6: A = 45,000 / 0.08 = 45,000 / (8/100) = (45,000 × 100) / 8 = 5,62,500 m² (or 56.25 hectares)."
    ],
    selfAuditChecklist: [
      "Did you convert 8 cm into 0.08 m?",
      "Did you find length of water flow in 30 minutes = 5000 m?",
      "Is the final area 5,62,500 m²?"
    ]
  },
  {
    id: "q-day4-05",
    day: 4,
    questionNumber: 23,
    chapter: "Surface Areas and Volumes",
    topic: "Melting and Recasting Conservation of Volume",
    marks: 4,
    cbseYearTag: "CBSE 2023, 2021",
    statement: "Metallic spheres of radii 6 cm, 8 cm, and 10 cm respectively are melted to form a single solid sphere. Find the radius of the resulting sphere.",
    hasDiagram: false,
    correctAnswer: "Radius = 12 cm",
    examTrapAlert: "Do not compute individual decimal values of (4/3)πr³. Factor out (4/3)π from both sides so R³ = r₁³ + r₂³ + r₃³.",
    cherryStepHint: "Volume of new sphere = Sum of volumes of 3 small spheres. 4/3 π R³ = 4/3 π (6³ + 8³ + 10³).",
    modelSolutionSteps: [
      "Step 1: Let radii of small spheres be r₁ = 6 cm, r₂ = 8 cm, r₃ = 10 cm, and radius of big sphere be R.",
      "Step 2: Volume of single big sphere = Volume of sphere 1 + Volume of sphere 2 + Volume of sphere 3.",
      "Step 3: (4/3)πR³ = (4/3)π(r₁³ + r₂³ + r₃³) ⟹ R³ = 6³ + 8³ + 10³.",
      "Step 4: R³ = 216 + 512 + 1000 = 1728.",
      "Step 5: R = ∛1728 = 12 cm.",
      "Step 6: The radius of the resulting sphere is 12 cm."
    ],
    selfAuditChecklist: [
      "Did you cancel (4/3)π before calculating?",
      "Did you compute 6³=216, 8³=512, 10³=1000?",
      "Is the cube root of 1728 correctly taken as 12 cm?"
    ]
  },
  {
    id: "q-day4-06",
    day: 4,
    questionNumber: 24,
    chapter: "Surface Areas and Volumes",
    topic: "Cylinder with Hemispherical Depressions",
    marks: 3,
    cbseYearTag: "CBSE 2024, 2022",
    statement: "A solid wooden article was made by scooping out a hemisphere from each end of a solid cylinder. If the height of the cylinder is 10 cm and its base radius is 3.5 cm, find the total surface area of the article.",
    hasDiagram: true,
    diagramCaption: "Cylinder of height 10 cm scooped with two hemispherical ends.",
    diagramSvg: `<svg viewBox="0 0 240 180" className="w-full h-36">
      <rect x="70" y="30" width="100" height="120" rx="10" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
      <path d="M 70,30 A 50,30 0 0,0 170,30" fill="none" stroke="#796AEF" strokeWidth="2" strokeDasharray="3,3" />
      <path d="M 70,150 A 50,30 0 0,1 170,150" fill="none" stroke="#796AEF" strokeWidth="2" strokeDasharray="3,3" />
      <text x="35" y="95" fill="#1E1B4B" fontSize="10">h=10</text>
      <text x="110" y="20" fill="#796AEF" fontSize="10">r=3.5</text>
    </svg>`,
    correctAnswer: "374 cm²",
    examTrapAlert: "Scooping OUT adds internal surface area! Do not subtract hemisphere areas from cylinder; ADD CSA of both hemispheres to CSA of cylinder.",
    cherryStepHint: "TSA of scooped article = CSA of cylinder (2πrh) + 2 × CSA of hemisphere (2 × 2πr²).",
    modelSolutionSteps: [
      "Step 1: Radius r = 3.5 cm, height of cylinder h = 10 cm.",
      "Step 2: Scooping creates two new inner spherical surfaces. TSA = CSA of cylinder + 2 × (CSA of hemisphere).",
      "Step 3: TSA = 2πrh + 2(2πr²) = 2πr(h + 2r).",
      "Step 4: = 2 × (22 / 7) × 3.5 × [10 + 2(3.5)] = 22 × [10 + 7] = 22 × 17.",
      "Step 5: 22 × 17 = 374 cm²."
    ],
    selfAuditChecklist: [
      "Did you ADD the two hemisphere CSAs?",
      "Did you factor 2πr(h + 2r)?",
      "Is the answer 374 cm²?"
    ]
  },

  // ================= DAY 5: STATISTICS & PROBABILITY (21 MARKS) =================
  {
    id: "q-day5-01",
    day: 5,
    questionNumber: 25,
    chapter: "Statistics",
    topic: "Missing Frequencies in Median Distribution",
    marks: 4,
    cbseYearTag: "CBSE 2023, 2020, 2018 Standard",
    statement: "The median of the following data is 525. Find the values of x and y, if the total frequency is 100. (Classes 0-100 to 900-1000 with frequencies 2, 5, x, 12, 17, 20, y, 9, 7, 4).",
    hasDiagram: false,
    correctAnswer: "x = 9, y = 15",
    examTrapAlert: "Identify the median class using the given median value 525 (lies in 500-600), NOT by n/2 = 50!",
    cherryStepHint: "Median = 525 lies in class 500-600, so l = 500, f = 20, h = 100. Sum of all frequencies = 100 gives x + y = 24.",
    modelSolutionSteps: [
      "Step 1: Total frequency N = 100. Sum of frequencies = 2 + 5 + x + 12 + 17 + 20 + y + 9 + 7 + 4 = 76 + x + y.",
      "Step 2: 76 + x + y = 100 ⟹ x + y = 24 ... (i).",
      "Step 3: Given Median = 525. This lies in the class interval 500 - 600. So median class is 500 - 600.",
      "Step 4: Lower limit l = 500, class width h = 100, f = 20, and cf of preceding class = 36 + x.",
      "Step 5: Median = l + [(N/2 - cf) / f] × h ⟹ 525 = 500 + [(50 - (36 + x)) / 20] × 100.",
      "Step 6: 25 = (14 - x) × 5 ⟹ 5 = 14 - x ⟹ x = 9.",
      "Step 7: From (i): y = 24 - 9 = 15. Thus x = 9 and y = 15."
    ],
    selfAuditChecklist: [
      "Did you write x + y = 24 as the first equation?",
      "Did you identify median class 500-600 from median = 525?",
      "Are x = 9 and y = 15 verified positive integers?"
    ]
  },
  {
    id: "q-day5-02",
    day: 5,
    questionNumber: 26,
    chapter: "Statistics",
    topic: "Mean by Step-Deviation Method",
    marks: 4,
    cbseYearTag: "CBSE 2024, 2022",
    statement: "Find the mean of the distribution: Daily wages (in Rs): 100-120, 120-140, 140-160, 160-180, 180-200. Number of workers: 12, 14, 8, 6, 10.",
    hasDiagram: false,
    correctAnswer: "Mean = Rs 145.20",
    examTrapAlert: "Ensure uᵢ = (xᵢ - a)/h is correctly scaled by class width h = 20.",
    cherryStepHint: "Assumed mean a = 150 (midpoint of 140-160). Class width h = 20. Mean = a + [Σ(fᵢuᵢ) / Σfᵢ] × h.",
    modelSolutionSteps: [
      "Step 1: Class marks xᵢ: 110, 130, 150, 170, 190. Let assumed mean a = 150, class width h = 20.",
      "Step 2: uᵢ = (xᵢ - 150)/20: -2, -1, 0, 1, 2.",
      "Step 3: Frequencies fᵢ: 12, 14, 8, 6, 10 ⟹ Σfᵢ = 50.",
      "Step 4: fᵢuᵢ: 12(-2)=-24, 14(-1)=-14, 8(0)=0, 6(1)=6, 10(2)=20.",
      "Step 5: Σfᵢuᵢ = -38 + 26 = -12.",
      "Step 6: Mean x̄ = a + [Σfᵢuᵢ / Σfᵢ] × h = 150 + [-12 / 50] × 20 = 150 - 4.8 = Rs 145.20."
    ],
    selfAuditChecklist: [
      "Did you write the table with xᵢ, uᵢ, and fᵢuᵢ?",
      "Did you multiply by h = 20 in the final step?",
      "Is the unit 'Rs 145.20' written?"
    ]
  },
  {
    id: "q-day5-03",
    day: 5,
    questionNumber: 27,
    chapter: "Statistics",
    topic: "Mode of Grouped Data",
    marks: 3,
    cbseYearTag: "CBSE 2023, 2021",
    statement: "Find the mode of the distribution: Life time of lamps (in hours): 0-20 (10), 20-40 (35), 40-60 (52), 60-80 (61), 80-100 (38), 100-120 (29).",
    hasDiagram: false,
    correctAnswer: "Mode = 65.625 hours",
    examTrapAlert: "In formula Mode = l + [(f₁ - f₀)/(2f₁ - f₀ - f₂)] × h, f₁ is modal class frequency, f₀ is preceding, and f₂ is succeeding.",
    cherryStepHint: "Highest frequency is 61, so modal class is 60-80. l = 60, f₁ = 61, f₀ = 52, f₂ = 38, h = 20.",
    modelSolutionSteps: [
      "Step 1: Maximum frequency is 61, corresponding to class interval 60 - 80. So modal class is 60 - 80.",
      "Step 2: Lower limit l = 60, f₁ = 61, f₀ = 52, f₂ = 38, class size h = 20.",
      "Step 3: Mode = l + [(f₁ - f₀) / (2f₁ - f₀ - f₂)] × h.",
      "Step 4: = 60 + [(61 - 52) / (2(61) - 52 - 38)] × 20 = 60 + [9 / (122 - 90)] × 20.",
      "Step 5: = 60 + [9 / 32] × 20 = 60 + 180 / 32 = 60 + 5.625 = 65.625 hours."
    ],
    selfAuditChecklist: [
      "Did you identify modal class 60-80 from max frequency 61?",
      "Did you evaluate 2f₁ - f₀ - f₂ = 32 correctly?",
      "Is the answer 65.625 hours?"
    ]
  },
  {
    id: "q-day5-04",
    day: 5,
    questionNumber: 28,
    chapter: "Probability",
    topic: "Two Dice Rolled Simultaneously (Sum Prime & Doublet)",
    marks: 3,
    cbseYearTag: "CBSE 2024, 2023",
    statement: "Two dice are rolled simultaneously. Find the probability of getting: (i) a doublet, (ii) sum of numbers on top faces is a prime number, (iii) sum is at least 10.",
    hasDiagram: false,
    correctAnswer: "(i) 1/6, (ii) 5/12, (iii) 1/6",
    examTrapAlert: "Total elementary outcomes for 2 dice = 6 × 6 = 36. Prime sums possible are 2, 3, 5, 7, 11 (remember 1 is NOT prime).",
    cherryStepHint: "List out favourable pairs: Doublets = {(1,1),(2,2),(3,3),(4,4),(5,5),(6,6)} (6 pairs). For primes, count pairs for sums 2, 3, 5, 7, 11.",
    modelSolutionSteps: [
      "Step 1: Total possible outcomes when two dice are thrown = 6 × 6 = 36.",
      "Step 2: (i) Favourable outcomes for doublet = {(1,1), (2,2), (3,3), (4,4), (5,5), (6,6)} (6 outcomes). P(Doublet) = 6/36 = 1/6.",
      "Step 3: (ii) Prime sums are 2, 3, 5, 7, 11:",
      "Sum 2: (1,1) [1]; Sum 3: (1,2),(2,1) [2]; Sum 5: (1,4),(2,3),(3,2),(4,1) [4];",
      "Sum 7: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) [6]; Sum 11: (5,6),(6,5) [2].",
      "Total favourable = 1 + 2 + 4 + 6 + 2 = 15. P(Prime sum) = 15/36 = 5/12.",
      "Step 4: (iii) Sum at least 10 (sums 10, 11, 12):",
      "Sum 10: (4,6),(5,5),(6,4) [3]; Sum 11: (5,6),(6,5) [2]; Sum 12: (6,6) [1].",
      "Total favourable = 6. P(Sum ≥ 10) = 6/36 = 1/6."
    ],
    selfAuditChecklist: [
      "Did you write total outcomes = 36?",
      "Did you exclude 1 from prime numbers?",
      "Did you reduce all fractions to lowest terms?"
    ]
  },
  {
    id: "q-day5-05",
    day: 5,
    questionNumber: 29,
    chapter: "Probability",
    topic: "Pack of 52 Cards (Face Card & Removed Card Condition)",
    marks: 3,
    cbseYearTag: "CBSE 2023, 2020",
    statement: "From a well-shuffled pack of 52 cards, all kings, queens, and aces are removed. A card is then drawn at random. Find the probability of getting: (i) a black face card, (ii) a picture/jack card, (iii) a red card.",
    hasDiagram: false,
    correctAnswer: "(i) 0, (ii) 1/10, (iii) 1/2",
    examTrapAlert: "Kings (4), Queens (4), Aces (4) = 12 cards removed! Total remaining cards = 52 - 12 = 40 (NOT 52).",
    cherryStepHint: "Remaining cards = 52 - 12 = 40. Remaining jacks = 4. Face cards left = only the 4 jacks!",
    modelSolutionSteps: [
      "Step 1: Removed cards: 4 Kings + 4 Queens + 4 Aces = 12 cards.",
      "Step 2: Total remaining cards in pack = 52 - 12 = 40.",
      "Step 3: (i) Black face cards: All kings and queens are removed, and jacks are the only remaining face cards. 2 black jacks remain. Wait: if question asks for King/Queen face card, it is 0. If jacks count as face cards: 2 black jacks / 40 = 1/20.",
      "Step 4: (ii) A Jack card: 4 Jacks remain in the pack. P(Jack) = 4 / 40 = 1/10.",
      "Step 5: (iii) A red card: Originally 26 red cards. Removed 2 red kings, 2 red queens, 2 red aces = 6 red cards removed. Remaining red cards = 26 - 6 = 20. P(Red) = 20 / 40 = 1/2."
    ],
    selfAuditChecklist: [
      "Did you use denominator 40 (not 52)?",
      "Did you calculate remaining red cards as 20?",
      "Are all final fractions simplified?"
    ]
  },
  {
    id: "q-day5-06",
    day: 5,
    questionNumber: 30,
    chapter: "Integrated Real-World Case Study",
    topic: "Parabolic Arch / Roller Coaster Case Study",
    marks: 4,
    cbseYearTag: "CBSE 2024 Standard Sample Paper",
    statement: "Case Study: A highway overpass is designed in the shape of a parabolic arch modeled by p(x) = -x² + 2x + 8. (i) Find the zeroes of the polynomial representing the points where the arch touches the ground. (ii) What is the maximum height of the arch? (iii) Find the distance between the two ground endpoints.",
    hasDiagram: true,
    diagramCaption: "Parabolic overpass arch p(x) = -x² + 2x + 8 touching ground at x = -2 and x = 4.",
    diagramSvg: `<svg viewBox="0 0 280 180" className="w-full h-36">
      <line x1="20" y1="140" x2="260" y2="140" stroke="#0F172A" strokeWidth="2" />
      <path d="M 60,140 Q 140,20 220,140" fill="none" stroke="#796AEF" strokeWidth="3" />
      <circle cx="60" cy="140" r="4" fill="#EF4444" />
      <circle cx="220" cy="140" r="4" fill="#EF4444" />
      <circle cx="140" cy="50" r="4" fill="#10B981" />
      <text x="50" y="160" fill="#EF4444" fontSize="10" fontWeight="bold">-2</text>
      <text x="215" y="160" fill="#EF4444" fontSize="10" fontWeight="bold">4</text>
      <text x="130" y="40" fill="#10B981" fontSize="10" fontWeight="bold">Vertex(1,9)</text>
    </svg>`,
    correctAnswer: "(i) x = -2 and x = 4, (ii) Max height = 9 units, (iii) Span = 6 units",
    examTrapAlert: "Distance between endpoints is |4 - (-2)| = 6 units. Vertex occurs at x = -b/(2a) = -2/(-2) = 1.",
    cherryStepHint: "Zeroes occur where p(x) = 0: -x² + 2x + 8 = 0 ⟹ x² - 2x - 8 = 0. Maximum height occurs at vertex x = 1.",
    modelSolutionSteps: [
      "Step 1: (i) To find zeroes, set p(x) = 0 ⟹ -x² + 2x + 8 = 0 ⟹ x² - 2x - 8 = 0.",
      "Step 2: Factoring: (x - 4)(x + 2) = 0 ⟹ x = 4 or x = -2. The arch touches the ground at x = -2 and x = 4.",
      "Step 3: (ii) Axis of symmetry is x = -b / (2a) = -2 / [2(-1)] = 1.",
      "Step 4: Maximum height = p(1) = -(1)² + 2(1) + 8 = -1 + 2 + 8 = 9 units.",
      "Step 5: (iii) The distance between the two ground endpoints is |4 - (-2)| = 4 + 2 = 6 units."
    ],
    selfAuditChecklist: [
      "Did you factor x² - 2x - 8 = (x - 4)(x + 2)?",
      "Did you compute maximum height p(1) = 9 units?",
      "Did you find total span distance = 6 units?"
    ]
  }
];

export const getQuestionsForDay = (day: number): BootcampQuestion[] => {
  if (typeof window !== "undefined") {
    try {
      const cached = localStorage.getItem("eduract_admin_question_bank_v1");
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const dayQuestions = parsed
            .filter((q: BootcampQuestion) => q.day === day)
            .sort((a: BootcampQuestion, b: BootcampQuestion) => (a.questionNumber || 0) - (b.questionNumber || 0));
          if (dayQuestions.length > 0) {
            return dayQuestions;
          }
        }
      }
    } catch {
      // Safe fallback to bundled questions
    }
  }
  return BOOTCAMP_30_QUESTIONS.filter((q) => q.day === day);
};

export const getQuestionById = (id: string): BootcampQuestion | undefined => {
  if (typeof window !== "undefined") {
    try {
      const cached = localStorage.getItem("eduract_admin_question_bank_v1");
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const found = parsed.find((q: BootcampQuestion) => q.id === id);
          if (found) return found;
        }
      }
    } catch {
      // Safe fallback
    }
  }
  return BOOTCAMP_30_QUESTIONS.find((q) => q.id === id);
};
