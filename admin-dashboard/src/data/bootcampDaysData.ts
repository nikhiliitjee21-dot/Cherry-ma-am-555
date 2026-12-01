/**
 * Master Curriculum Data for EDURACT 5-Day Maths Bootcamp (Mission 70+)
 * Exact CBSE Class 10 Mathematics Standard (Code 041) Blueprint
 */
import { BootcampDayPlan } from '../types/bootcampTypes';

export const BOOTCAMP_DAYS_DATA: BootcampDayPlan[] = [
  {
    day: 1,
    title: "Number Systems & High-Yield Algebra",
    subtitle: "Real Numbers · Polynomials · Linear Equations",
    chapters: ["Real Numbers", "Polynomials", "Pair of Linear Equations in Two Variables"],
    targetMarks: 16,
    durationMins: 60,
    themeAccent: "#796AEF",
    questionsCount: 6,
    pyqProofTitle: "The Contradiction & Zeroes Repeating Blueprint",
    pyqProofEvidence: [
      {
        year: "CBSE 2023",
        questionExcerpt: "Prove that √5 is an irrational number.",
        blueprintPattern: "Standard contradiction proof template (Repeats in 2019, 2020, 2023, 2024)",
        marksWeightage: 3,
      },
      {
        year: "CBSE 2020",
        questionExcerpt: "Find k for which (k-1)x + 3y = 2 has infinitely many solutions.",
        blueprintPattern: "Consistency conditions: a1/a2 = b1/b2 = c1/c2",
        marksWeightage: 3,
      },
    ],
    conceptKeyPoints: [
      "Let √5 = a/b where a, b are co-prime integers (Crucial step-marking)",
      "Zeroes relationships: α + β = -b/a and α·β = c/a",
      "Linear consistency: Infinite (coincident), No solution (parallel)",
    ],
  },
  {
    day: 2,
    title: "Quadratic Equations & Arithmetic Progressions",
    subtitle: "Word Problems on Speed · Discriminant · AP Series",
    chapters: ["Quadratic Equations", "Arithmetic Progressions"],
    targetMarks: 14,
    durationMins: 60,
    themeAccent: "#10B981",
    questionsCount: 6,
    pyqProofTitle: "The Train Speed & Sn Summation Blueprint",
    pyqProofEvidence: [
      {
        year: "CBSE 2023",
        questionExcerpt: "A motor boat whose speed is 18 km/h in still water takes 1 hour more to go 24 km upstream.",
        blueprintPattern: "Speed-Distance-Time rational quadratic equation (Repeated in 2018, 2020, 2023)",
        marksWeightage: 4,
      },
      {
        year: "CBSE 2019",
        questionExcerpt: "If the sum of first n terms of an AP is 3n² + 5n, find its 25th term.",
        blueprintPattern: "Formula an = Sn - S(n-1) derivation (Guaranteed 3-marker)",
        marksWeightage: 3,
      },
    ],
    conceptKeyPoints: [
      "Discriminant D = b² - 4ac: Real & equal roots when D = 0",
      "Speed word problems: Reject negative speed with explicit reasoning",
      "AP nth term: an = a + (n-1)d and Sn = n/2 [2a + (n-1)d]",
    ],
  },
  {
    day: 3,
    title: "Geometry Masterclass (Diagram Day)",
    subtitle: "Thales BPT Theorem · Circle Tangents · Similar Triangles",
    chapters: ["Triangles", "Circles"],
    targetMarks: 15,
    durationMins: 60,
    themeAccent: "#3B82F6",
    questionsCount: 6,
    pyqProofTitle: "The 2 Guaranteed 5-Marker Theorem Proofs",
    pyqProofEvidence: [
      {
        year: "CBSE 2024",
        questionExcerpt: "State and prove Basic Proportionality Theorem (Thales Theorem).",
        blueprintPattern: "Theorem 6.1 BPT proof with Given, To Prove, Construction (100% repeating)",
        marksWeightage: 5,
      },
      {
        year: "CBSE 2022",
        questionExcerpt: "Prove that lengths of tangents drawn from an external point to a circle are equal.",
        blueprintPattern: "Theorem 10.2 proof with RHS congruence (Guaranteed 5-marker)",
        marksWeightage: 5,
      },
    ],
    conceptKeyPoints: [
      "BPT Theorem: Draw diagram with pencil/scale; write Given, To Prove, Construction",
      "Circles Theorem 10.2: △OAP ≅ △OBP by RHS congruence",
      "Circumscribing quadrilateral: AB + CD = AD + BC property",
    ],
  },
  {
    day: 4,
    title: "Coordinate Geometry & Trigonometry",
    subtitle: "Section Formula · Trig Identities · Heights & Distances",
    chapters: ["Coordinate Geometry", "Introduction to Trigonometry", "Some Applications of Trigonometry"],
    targetMarks: 18,
    durationMins: 60,
    themeAccent: "#F59E0B",
    questionsCount: 6,
    pyqProofTitle: "The Trig Identities & Double Elevation Blueprint",
    pyqProofEvidence: [
      {
        year: "CBSE 2023",
        questionExcerpt: "Prove that: (sin A + csc A)² + (cos A + sec A)² = 7 + tan² A + cot² A",
        blueprintPattern: "Standard Pythagorean trig identity expansion (Appears every 2 years)",
        marksWeightage: 4,
      },
      {
        year: "CBSE 2020",
        questionExcerpt: "Angle of elevation of top of building from foot of tower is 30°...",
        blueprintPattern: "Two-triangle right angled trigonometry with tan 30° and tan 60°",
        marksWeightage: 4,
      },
    ],
    conceptKeyPoints: [
      "Section formula: Point on y-axis has x = 0; ratio k:1",
      "Trig identities: sin²θ + cos²θ = 1; 1 + tan²θ = sec²θ",
      "Heights & Distances: Draw horizontal line of sight for angle of depression",
    ],
  },
  {
    day: 5,
    title: "Mensuration, Statistics & 70+ Mock",
    subtitle: "Surface Areas · Median Missing Frequency · Grand Mock",
    chapters: ["Areas Related to Circles", "Surface Areas and Volumes", "Statistics", "Probability"],
    targetMarks: 21,
    durationMins: 60,
    themeAccent: "#EC4899",
    questionsCount: 6,
    pyqProofTitle: "The Missing Frequency & Toy Combination Blueprint",
    pyqProofEvidence: [
      {
        year: "CBSE 2023",
        questionExcerpt: "The median of the distribution is 28.5. Find missing frequencies x and y (N = 60).",
        blueprintPattern: "Median formula L + [(N/2 - cf)/f] × h (99% guaranteed in Section D)",
        marksWeightage: 5,
      },
      {
        year: "CBSE 2020",
        questionExcerpt: "A toy is in the form of a cone mounted on a hemisphere of same radius...",
        blueprintPattern: "Total Surface Area = CSA of cone + CSA of hemisphere (Base is hidden)",
        marksWeightage: 4,
      },
    ],
    conceptKeyPoints: [
      "Surface area of combined solids: Do NOT add flat touching bases",
      "Statistics Median: Always calculate cumulative frequency (cf) column first",
      "Always write correct units (cm² for Area, cm³ for Volume)",
    ],
  },
];

/**
 * Dynamic Day Plan Loader (reads from Admin Masterclass store if present, falls back to BOOTCAMP_DAYS_DATA)
 */
export function getDayPlan(day: number): BootcampDayPlan {
  if (typeof window !== "undefined") {
    try {
      const cached = localStorage.getItem("eduract_admin_masterclass_v1");
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const plan = parsed.find((p: BootcampDayPlan) => p.day === day);
          if (plan) return plan;
        }
      }
    } catch {
      // Safe fallback
    }
  }
  return BOOTCAMP_DAYS_DATA.find((d) => d.day === day) || BOOTCAMP_DAYS_DATA[0];
}

export function getAllDayPlans(): BootcampDayPlan[] {
  if (typeof window !== "undefined") {
    try {
      const cached = localStorage.getItem("eduract_admin_masterclass_v1");
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Safe fallback
    }
  }
  return BOOTCAMP_DAYS_DATA;
}
