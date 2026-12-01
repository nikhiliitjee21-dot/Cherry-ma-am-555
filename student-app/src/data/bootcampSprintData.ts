/**
 * bootcampSprintData.ts
 * 10-Minute Formula Speed Sprint Data for CBSE Class 10 Maths Bootcamp.
 * 5 Rapid-Fire Questions per day designed to build instant formula recall & calculation agility.
 */

export interface SprintQuestion {
  id: string;
  day: number;
  questionNumber: number;
  prompt: string;
  options: { label: 'A' | 'B' | 'C' | 'D'; text: string }[];
  correctLabel: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  formulaNote: string;
}

export const BOOTCAMP_SPRINT_QUESTIONS: SprintQuestion[] = [
  // ================= DAY 1: NUMBER SYSTEMS & ALGEBRA =================
  {
    id: "sprint-d1-01",
    day: 1,
    questionNumber: 1,
    prompt: "If a = 2³ × 3 and b = 2 × 3 × 5, then what is HCF(a, b)?",
    options: [
      { label: "A", text: "6" },
      { label: "B", text: "12" },
      { label: "C", text: "120" },
      { label: "D", text: "30" },
    ],
    correctLabel: "A",
    explanation: "HCF is product of smallest powers of common prime factors: 2¹ × 3¹ = 6.",
    formulaNote: "HCF = Product of lowest powers of common prime factors.",
  },
  {
    id: "sprint-d1-02",
    day: 1,
    questionNumber: 2,
    prompt: "If α and β are the zeroes of polynomial p(x) = x² - 5x + 6, what is the value of (α + β)?",
    options: [
      { label: "A", text: "-5" },
      { label: "B", text: "5" },
      { label: "C", text: "6" },
      { label: "D", text: "-6" },
    ],
    correctLabel: "B",
    explanation: "Sum of zeroes α + β = -b/a = -(-5)/1 = 5.",
    formulaNote: "For ax² + bx + c, Sum = -b/a, Product = c/a.",
  },
  {
    id: "sprint-d1-03",
    day: 1,
    questionNumber: 3,
    prompt: "For a pair of linear equations, if a₁/a₂ ≠ b₁/b₂, what type of solution exists?",
    options: [
      { label: "A", text: "Infinitely Many Solutions" },
      { label: "B", text: "No Solution" },
      { label: "C", text: "Exactly One Unique Solution" },
      { label: "D", text: "Two Distinct Solutions" },
    ],
    correctLabel: "C",
    explanation: "When a₁/a₂ ≠ b₁/b₂, the lines intersect at exactly one point, giving a unique solution.",
    formulaNote: "a₁/a₂ ≠ b₁/b₂ ⟹ Intersecting lines & unique solution.",
  },
  {
    id: "sprint-d1-04",
    day: 1,
    questionNumber: 4,
    prompt: "What is the discriminant D of the quadratic equation 2x² - 4x + 3 = 0?",
    options: [
      { label: "A", text: "8 (Two real roots)" },
      { label: "B", text: "-8 (No real roots)" },
      { label: "C", text: "0 (Equal roots)" },
      { label: "D", text: "-4" },
    ],
    correctLabel: "B",
    explanation: "D = b² - 4ac = (-4)² - 4(2)(3) = 16 - 24 = -8. Since D < 0, there are no real roots.",
    formulaNote: "Discriminant D = b² - 4ac. If D < 0 ⟹ No real roots.",
  },
  {
    id: "sprint-d1-05",
    day: 1,
    questionNumber: 5,
    prompt: "If the product of zeroes of kx² - 4x - 7 is -7/2, what is the value of k?",
    options: [
      { label: "A", text: "2" },
      { label: "B", text: "-2" },
      { label: "C", text: "7" },
      { label: "D", text: "4" },
    ],
    correctLabel: "A",
    explanation: "Product of zeroes = c/a = -7/k = -7/2 ⟹ k = 2.",
    formulaNote: "Product = c/a. Equate -7/k = -7/2 ⟹ k = 2.",
  },

  // ================= DAY 2: ARITHMETIC PROGRESSIONS & GEOMETRY =================
  {
    id: "sprint-d2-01",
    day: 2,
    questionNumber: 1,
    prompt: "What is the common difference d of the AP: -5, -1, 3, 7, ...?",
    options: [
      { label: "A", text: "-4" },
      { label: "B", text: "4" },
      { label: "C", text: "6" },
      { label: "D", text: "-6" },
    ],
    correctLabel: "B",
    explanation: "d = a₂ - a₁ = -1 - (-5) = -1 + 5 = 4.",
    formulaNote: "Common difference d = aₙ - aₙ₋₁.",
  },
  {
    id: "sprint-d2-02",
    day: 2,
    questionNumber: 2,
    prompt: "What is the 10th term of the AP: 2, 7, 12, ...?",
    options: [
      { label: "A", text: "47" },
      { label: "B", text: "52" },
      { label: "C", text: "42" },
      { label: "D", text: "50" },
    ],
    correctLabel: "A",
    explanation: "a = 2, d = 5. a₁₀ = a + 9d = 2 + 9(5) = 2 + 45 = 47.",
    formulaNote: "aₙ = a + (n - 1)d.",
  },
  {
    id: "sprint-d2-03",
    day: 2,
    questionNumber: 3,
    prompt: "In △ABC, DE ∥ BC. If AD = 3 cm, DB = 4 cm, and AE = 6 cm, what is EC?",
    options: [
      { label: "A", text: "7 cm" },
      { label: "B", text: "8 cm" },
      { label: "C", text: "9 cm" },
      { label: "D", text: "6 cm" },
    ],
    correctLabel: "B",
    explanation: "By BPT, AD/DB = AE/EC ⟹ 3/4 = 6/EC ⟹ EC = (6 × 4) / 3 = 8 cm.",
    formulaNote: "Basic Proportionality Theorem: AD/DB = AE/EC.",
  },
  {
    id: "sprint-d2-04",
    day: 2,
    questionNumber: 4,
    prompt: "The lengths of two tangents drawn from an external point to a circle are:",
    options: [
      { label: "A", text: "Always Equal" },
      { label: "B", text: "Unequal" },
      { label: "C", text: "Reciprocal" },
      { label: "D", text: "Dependent on Radius" },
    ],
    correctLabel: "A",
    explanation: "Theorem 10.2: Tangents drawn from an external point to a circle are equal in length.",
    formulaNote: "PQ = PR (Tangents from common external point).",
  },
  {
    id: "sprint-d2-05",
    day: 2,
    questionNumber: 5,
    prompt: "The angle between a tangent to a circle and the radius through the point of contact is:",
    options: [
      { label: "A", text: "60°" },
      { label: "B", text: "45°" },
      { label: "C", text: "90°" },
      { label: "D", text: "180°" },
    ],
    correctLabel: "C",
    explanation: "Theorem 10.1: Tangent at any point of a circle is perpendicular (90°) to the radius through the point of contact.",
    formulaNote: "Radius ⊥ Tangent at point of contact (Angle = 90°).",
  },

  // ================= DAY 3: COORDINATE GEOMETRY & TRIGONOMETRY =================
  {
    id: "sprint-d3-01",
    day: 3,
    questionNumber: 1,
    prompt: "What is the distance of the point P(3, 4) from the origin (0, 0)?",
    options: [
      { label: "A", text: "7 units" },
      { label: "B", text: "5 units" },
      { label: "C", text: "25 units" },
      { label: "D", text: "1 unit" },
    ],
    correctLabel: "B",
    explanation: "Distance from origin = √(x² + y²) = √(3² + 4²) = √(9 + 16) = √25 = 5 units.",
    formulaNote: "Distance from origin = √(x² + y²).",
  },
  {
    id: "sprint-d3-02",
    day: 3,
    questionNumber: 2,
    prompt: "What is the midpoint of the line segment joining points (2, 6) and (4, 10)?",
    options: [
      { label: "A", text: "(3, 8)" },
      { label: "B", text: "(6, 16)" },
      { label: "C", text: "(1, 2)" },
      { label: "D", text: "(2, 4)" },
    ],
    correctLabel: "A",
    explanation: "Midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2) = ((2 + 4)/2, (6 + 10)/2) = (3, 8).",
    formulaNote: "Midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2).",
  },
  {
    id: "sprint-d3-03",
    day: 3,
    questionNumber: 3,
    prompt: "What is the value of (sin² 30° + cos² 30°)?",
    options: [
      { label: "A", text: "0" },
      { label: "B", text: "1/2" },
      { label: "C", text: "1" },
      { label: "D", text: "2" },
    ],
    correctLabel: "C",
    explanation: "Fundamental identity: sin² θ + cos² θ = 1 for any angle θ.",
    formulaNote: "sin² θ + cos² θ = 1.",
  },
  {
    id: "sprint-d3-04",
    day: 3,
    questionNumber: 4,
    prompt: "If tan θ = 4/3, what is the value of sin θ?",
    options: [
      { label: "A", text: "3/5" },
      { label: "B", text: "4/5" },
      { label: "C", text: "5/4" },
      { label: "D", text: "3/4" },
    ],
    correctLabel: "B",
    explanation: "tan θ = Opp/Adj = 4/3. Hypotenuse = √(4² + 3²) = 5. sin θ = Opp/Hyp = 4/5.",
    formulaNote: "3-4-5 Pythagorean triplet ⟹ sin θ = 4/5.",
  },
  {
    id: "sprint-d3-05",
    day: 3,
    questionNumber: 5,
    prompt: "A 10 m high pole casts a shadow of 10√3 m on ground. What is Sun's elevation angle?",
    options: [
      { label: "A", text: "45°" },
      { label: "B", text: "60°" },
      { label: "C", text: "30°" },
      { label: "D", text: "90°" },
    ],
    correctLabel: "C",
    explanation: "tan θ = Height / Shadow = 10 / (10√3) = 1/√3. Since tan 30° = 1/√3, θ = 30°.",
    formulaNote: "tan θ = Opp / Adj = 1/√3 ⟹ θ = 30°.",
  },

  // ================= DAY 4: MENSURATION & SURFACE AREAS =================
  {
    id: "sprint-d4-01",
    day: 4,
    questionNumber: 1,
    prompt: "What is the formula for area of a sector of angle θ of a circle with radius r?",
    options: [
      { label: "A", text: "(θ / 360°) × πr²" },
      { label: "B", text: "(θ / 180°) × 2πr" },
      { label: "C", text: "(θ / 360°) × 2πr" },
      { label: "D", text: "πr² / 4" },
    ],
    correctLabel: "A",
    explanation: "Area of sector = (θ / 360°) × πr².",
    formulaNote: "Sector Area = (θ / 360°) × πr².",
  },
  {
    id: "sprint-d4-02",
    day: 4,
    questionNumber: 2,
    prompt: "What is the Total Surface Area (TSA) of a solid hemisphere of radius r?",
    options: [
      { label: "A", text: "2πr²" },
      { label: "B", text: "3πr²" },
      { label: "C", text: "4πr²" },
      { label: "D", text: "(2/3)πr³" },
    ],
    correctLabel: "B",
    explanation: "TSA of solid hemisphere = Curved surface (2πr²) + Flat base (πr²) = 3πr².",
    formulaNote: "Solid Hemisphere TSA = 3πr² (CSA = 2πr²).",
  },
  {
    id: "sprint-d4-03",
    day: 4,
    questionNumber: 3,
    prompt: "What is the volume of a right circular cone of base radius r and height h?",
    options: [
      { label: "A", text: "πr²h" },
      { label: "B", text: "(1/3)πr²h" },
      { label: "C", text: "2πrh" },
      { label: "D", text: "(4/3)πr³" },
    ],
    correctLabel: "B",
    explanation: "Volume of a cone is exactly 1/3 the volume of a cylinder with same base and height: (1/3)πr²h.",
    formulaNote: "Cone Volume = (1/3)πr²h.",
  },
  {
    id: "sprint-d4-04",
    day: 4,
    questionNumber: 4,
    prompt: "Slant height l of a cone with radius r and height h is given by:",
    options: [
      { label: "A", text: "r + h" },
      { label: "B", text: "√(r² + h²)" },
      { label: "C", text: "√(h² - r²)" },
      { label: "D", text: "r² + h²" },
    ],
    correctLabel: "B",
    explanation: "By Pythagoras theorem on the vertical axial cross section: l² = r² + h² ⟹ l = √(r² + h²).",
    formulaNote: "Slant height l = √(r² + h²).",
  },
  {
    id: "sprint-d4-05",
    day: 4,
    questionNumber: 5,
    prompt: "When a solid metal sphere is melted and recast into a cylinder, which quantity stays constant?",
    options: [
      { label: "A", text: "Total Surface Area" },
      { label: "B", text: "Volume" },
      { label: "C", text: "Curved Surface Area" },
      { label: "D", text: "Radius" },
    ],
    correctLabel: "B",
    explanation: "Law of conservation of matter: In melting and recasting, Volume remains strictly conserved.",
    formulaNote: "Volume of initial solid = Volume of new solid.",
  },

  // ================= DAY 5: STATISTICS & PROBABILITY =================
  {
    id: "sprint-d5-01",
    day: 5,
    questionNumber: 1,
    prompt: "What is the empirical relationship between Mean, Median, and Mode?",
    options: [
      { label: "A", text: "Mode = 3 Median - 2 Mean" },
      { label: "B", text: "Mode = 2 Median - 3 Mean" },
      { label: "C", text: "Mean = 3 Median - Mode" },
      { label: "D", text: "Median = Mode + 2 Mean" },
    ],
    correctLabel: "A",
    explanation: "Empirical relationship: Mode = 3 Median - 2 Mean.",
    formulaNote: "Mode = 3 Median - 2 Mean.",
  },
  {
    id: "sprint-d5-02",
    day: 5,
    questionNumber: 2,
    prompt: "What is the class mark xᵢ for the class interval 10 - 25?",
    options: [
      { label: "A", text: "15" },
      { label: "B", text: "17.5" },
      { label: "C", text: "20" },
      { label: "D", text: "35" },
    ],
    correctLabel: "B",
    explanation: "Class mark = (Upper limit + Lower limit) / 2 = (25 + 10) / 2 = 35 / 2 = 17.5.",
    formulaNote: "Class mark = (Lower limit + Upper limit) / 2.",
  },
  {
    id: "sprint-d5-03",
    day: 5,
    questionNumber: 3,
    prompt: "In a continuous frequency distribution, the modal class is defined as the class with:",
    options: [
      { label: "A", text: "Maximum frequency" },
      { label: "B", text: "Minimum frequency" },
      { label: "C", text: "Cumulative frequency N/2" },
      { label: "D", text: "Highest class limit" },
    ],
    correctLabel: "A",
    explanation: "Modal class is the interval with highest/maximum frequency f₁.",
    formulaNote: "Modal Class = Class having maximum frequency.",
  },
  {
    id: "sprint-d5-04",
    day: 5,
    questionNumber: 4,
    prompt: "When a fair die is rolled, what is the probability of getting a prime number?",
    options: [
      { label: "A", text: "1/3" },
      { label: "B", text: "1/2" },
      { label: "C", text: "2/3" },
      { label: "D", text: "1/6" },
    ],
    correctLabel: "B",
    explanation: "Outcomes on die = {1, 2, 3, 4, 5, 6}. Primes = {2, 3, 5} (3 outcomes). P(Prime) = 3/6 = 1/2. (Note: 1 is neither prime nor composite).",
    formulaNote: "Primes on die = {2, 3, 5} ⟹ 3/6 = 1/2.",
  },
  {
    id: "sprint-d5-05",
    day: 5,
    questionNumber: 5,
    prompt: "Which of the following CANNOT be the probability of an event?",
    options: [
      { label: "A", text: "2/3" },
      { label: "B", text: "-1.5" },
      { label: "C", text: "15%" },
      { label: "D", text: "0.7" },
    ],
    correctLabel: "B",
    explanation: "Probability of any event E satisfies 0 ≤ P(E) ≤ 1. Probability can never be negative.",
    formulaNote: "0 ≤ P(E) ≤ 1 always.",
  },
];

export const getSprintQuestionsForDay = (day: number): SprintQuestion[] => {
  if (typeof window !== "undefined") {
    try {
      const cached = localStorage.getItem("eduract_admin_sprint_v1");
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const dayQuestions = parsed
            .filter((q: SprintQuestion) => q.day === day)
            .sort((a: SprintQuestion, b: SprintQuestion) => (a.questionNumber || 0) - (b.questionNumber || 0));
          if (dayQuestions.length > 0) {
            return dayQuestions;
          }
        }
      }
    } catch {
      // Safe fallback to bundled sprint questions
    }
  }
  return BOOTCAMP_SPRINT_QUESTIONS.filter((q) => q.day === day);
};
