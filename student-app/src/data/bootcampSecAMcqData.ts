/**
 * Master Section A 20-MCQ & Assertion-Reasoning Board Drill Data
 * EDURACT 5-Day Maths Bootcamp (Section A - 20 Marks Guaranteed)
 * 
 * CBSE Class 10 Mathematics Standard (Code 041) Blueprint:
 * - Total 20 Questions (1 Mark each = 20 Marks).
 * - Q1 to Q18: Multiple Choice Questions (with tricky distractors & trap warnings).
 * - Q19 & Q20: Assertion-Reasoning Questions with standard CBSE 4-option rubric.
 */
import { BootcampSecADrill, BootcampSecAMcqQuestion } from "../types/bootcampTypes";

const AR_STANDARD_OPTIONS = [
  { label: "A" as const, text: "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A)." },
  { label: "B" as const, text: "Both Assertion (A) and Reason (R) are true, but Reason (R) is NOT the correct explanation of Assertion (A)." },
  { label: "C" as const, text: "Assertion (A) is true, but Reason (R) is false." },
  { label: "D" as const, text: "Assertion (A) is false, but Reason (R) is true." },
];

export const BOOTCAMP_SEC_A_DRILLS: BootcampSecADrill[] = [
  // ================= DAY 1: NUMBER SYSTEMS & POLYNOMIALS (20 MARKS DRILL) =================
  {
    day: 1,
    title: "Day 1 Section A Board Drill: Real Numbers & Polynomials",
    chapterFocus: "Real Numbers & Polynomials",
    totalQuestions: 20,
    questions: [
      {
        id: "d1-q1",
        day: 1,
        qNumber: 1,
        type: "mcq",
        chapter: "Real Numbers",
        questionText: "If two positive integers $a$ and $b$ are written as $a = x^3 y^2$ and $b = x y^3$, where $x, y$ are prime numbers, then $\\text{HCF}(a, b)$ is:",
        options: [
          { label: "A", text: "x y" },
          { label: "B", text: "x y^2" },
          { label: "C", text: "x^3 y^3" },
          { label: "D", text: "x^2 y^2" },
        ],
        correctOption: "B",
        sillyTrapWarning: "Students confuse HCF (smallest powers of common primes: $x^1 y^2$) with LCM ($x^3 y^3$). Always remember: HCF takes the lowest exponent!",
        explanation: "$\\text{HCF}(a, b) = x^{\\min(3, 1)} \\cdot y^{\\min(2, 3)} = x^1 y^2 = x y^2$.",
        timeTargetSeconds: 45,
      },
      {
        id: "d1-q2",
        day: 1,
        qNumber: 2,
        type: "mcq",
        chapter: "Real Numbers",
        questionText: "If $\\text{LCM}(a, 18) = 36$ and $\\text{HCF}(a, 18) = 2$, then the value of $a$ is:",
        options: [
          { label: "A", text: "2" },
          { label: "B", text: "3" },
          { label: "C", text: "4" },
          { label: "D", text: "1" },
        ],
        correctOption: "C",
        sillyTrapWarning: "Students multiply $36 \\times 2 = 72$ but forget to divide by the second number (18), or miscalculate $72 / 18$.",
        explanation: "Product of two numbers $= \\text{HCF} \\times \\text{LCM}$. So $a \\times 18 = 2 \\times 36 = 72 \\implies a = 72 / 18 = 4$.",
        timeTargetSeconds: 45,
      },
      {
        id: "d1-q3",
        day: 1,
        qNumber: 3,
        type: "mcq",
        chapter: "Real Numbers",
        questionText: "The largest number which divides 70 and 125, leaving remainders 5 and 8 respectively, is:",
        options: [
          { label: "A", text: "13" },
          { label: "B", text: "65" },
          { label: "C", text: "875" },
          { label: "D", text: "1750" },
        ],
        correctOption: "A",
        sillyTrapWarning: "Students directly take HCF(70, 125) without first subtracting the remainders (70 - 5 = 65, 125 - 8 = 117).",
        explanation: "Required number is $\\text{HCF}(70 - 5, 125 - 8) = \\text{HCF}(65, 117) = 13$ since $65 = 13 \\times 5$ and $117 = 13 \\times 9$.",
        timeTargetSeconds: 60,
      },
      {
        id: "d1-q4",
        day: 1,
        qNumber: 4,
        type: "mcq",
        chapter: "Polynomials",
        questionText: "If one zero of the quadratic polynomial $x^2 + 3x + k$ is 2, then the value of $k$ is:",
        options: [
          { label: "A", text: "10" },
          { label: "B", text: "-10" },
          { label: "C", text: "-7" },
          { label: "D", text: "-2" },
        ],
        correctOption: "B",
        sillyTrapWarning: "Sign mistake! $2^2 + 3(2) + k = 0 \\implies 4 + 6 + k = 0 \\implies k = -10$, but students forget the minus sign and choose +10.",
        explanation: "Substitute $x = 2$: $P(2) = 2^2 + 3(2) + k = 0 \\implies 4 + 6 + k = 0 \\implies 10 + k = 0 \\implies k = -10$.",
        timeTargetSeconds: 45,
      },
      {
        id: "d1-q5",
        day: 1,
        qNumber: 5,
        type: "mcq",
        chapter: "Polynomials",
        questionText: "A quadratic polynomial whose zeroes are $-3$ and $4$ is:",
        options: [
          { label: "A", text: "x^2 - x + 12" },
          { label: "B", text: "x^2 + x + 12" },
          { label: "C", text: "x^2 - x - 12" },
          { label: "D", text: "2x^2 + 2x - 24" },
        ],
        correctOption: "C",
        sillyTrapWarning: "Formula is $x^2 - (\\alpha + \\beta)x + \\alpha\\beta$. Sum $= -3 + 4 = 1$, so the term is $- (1)x = -x$. Product $= (-3)(4) = -12$.",
        explanation: "$P(x) = k[x^2 - (\\alpha + \\beta)x + \\alpha\\beta] = x^2 - (1)x + (-12) = x^2 - x - 12$.",
        timeTargetSeconds: 45,
      },
      {
        id: "d1-q6",
        day: 1,
        qNumber: 6,
        type: "mcq",
        chapter: "Polynomials",
        questionText: "If $\\alpha$ and $\\beta$ are the zeroes of the polynomial $f(x) = px^2 - 2x + 3p$ and $\\alpha + \\beta = \\alpha\\beta$, then the value of $p$ is:",
        options: [
          { label: "A", text: "-2/3" },
          { label: "B", text: "2/3" },
          { label: "C", text: "1/3" },
          { label: "D", text: "-1/3" },
        ],
        correctOption: "B",
        sillyTrapWarning: "$\\alpha + \\beta = -(-2)/p = 2/p$, $\\alpha\\beta = 3p/p = 3$. Equating gives $2/p = 3 \\implies p = 2/3$.",
        explanation: "Sum $= -b/a = -(-2)/p = 2/p$. Product $= c/a = 3p/p = 3$. Given $\\alpha + \\beta = \\alpha\\beta \\implies 2/p = 3 \\implies p = 2/3$.",
        timeTargetSeconds: 60,
      },
      {
        id: "d1-q7",
        day: 1,
        qNumber: 7,
        type: "mcq",
        chapter: "Real Numbers",
        questionText: "The exponent of 2 in the prime factorisation of 144 is:",
        options: [
          { label: "A", text: "2" },
          { label: "B", text: "3" },
          { label: "C", text: "4" },
          { label: "D", text: "6" },
        ],
        correctOption: "C",
        sillyTrapWarning: "$144 = 16 \\times 9 = 2^4 \\times 3^2$. The exponent of 2 is 4, not 2 or 6.",
        explanation: "$144 = 2 \\times 72 = 2^2 \\times 36 = 2^3 \\times 18 = 2^4 \\times 9 = 2^4 \\times 3^2$. Exponent of 2 is 4.",
        timeTargetSeconds: 30,
      },
      {
        id: "d1-q8",
        day: 1,
        qNumber: 8,
        type: "mcq",
        chapter: "Polynomials",
        questionText: "The graph of $y = p(x)$ intersects the x-axis at 3 points and touches the x-axis at 2 points. The number of zeroes of $p(x)$ is:",
        options: [
          { label: "A", text: "3" },
          { label: "B", text: "2" },
          { label: "C", text: "5" },
          { label: "D", text: "1" },
        ],
        correctOption: "C",
        sillyTrapWarning: "Students only count intersection points (3) and forget that touching the x-axis also corresponds to real zeroes. Total $= 3 + 2 = 5$.",
        explanation: "Every point where graph intersects or touches the x-axis corresponds to a zero. Total zeroes $= 3 + 2 = 5$.",
        timeTargetSeconds: 30,
      },
      {
        id: "d1-q9",
        day: 1,
        qNumber: 9,
        type: "mcq",
        chapter: "Real Numbers",
        questionText: "If $n$ is any natural number, then $6^n - 5^n$ always ends with the digit:",
        options: [
          { label: "A", text: "1" },
          { label: "B", text: "3" },
          { label: "C", text: "5" },
          { label: "D", text: "7" },
        ],
        correctOption: "A",
        sillyTrapWarning: "$6^n$ always ends with 6 for any natural number $n$, and $5^n$ always ends with 5. $6 - 5 = 1$.",
        explanation: "Unit digit of $6^n$ is 6 for all $n \\in \\mathbb{N}$. Unit digit of $5^n$ is 5. Therefore, unit digit of $6^n - 5^n$ is $6 - 5 = 1$.",
        timeTargetSeconds: 30,
      },
      {
        id: "d1-q10",
        day: 1,
        qNumber: 10,
        type: "mcq",
        chapter: "Polynomials",
        questionText: "If $\\alpha, \\beta$ are the zeroes of $2x^2 + 5x - 10$, then the value of $\\frac{1}{\\alpha} + \\frac{1}{\\beta}$ is:",
        options: [
          { label: "A", text: "1/2" },
          { label: "B", text: "-1/2" },
          { label: "C", text: "5/2" },
          { label: "D", text: "-5/2" },
        ],
        correctOption: "A",
        sillyTrapWarning: "$\\frac{1}{\\alpha} + \\frac{1}{\\beta} = \\frac{\\alpha + \\beta}{\\alpha\\beta}$. Sum $= -5/2$, Product $= -10/2 = -5$. Ratio $= (-5/2) / (-5) = +1/2$. Watch negative signs!",
        explanation: "$\\frac{1}{\\alpha} + \\frac{1}{\\beta} = \\frac{\\alpha + \\beta}{\\alpha\\beta} = \\frac{-5/2}{-5} = \\frac{5}{10} = \\frac{1}{2}$.",
        timeTargetSeconds: 60,
      },
      {
        id: "d1-q11",
        day: 1,
        qNumber: 11,
        type: "mcq",
        chapter: "Real Numbers",
        questionText: "If two positive integers $p$ and $q$ are expressed as $p = a b^2$ and $q = a^3 b$, where $a, b$ are prime numbers, then $\\text{LCM}(p, q)$ is:",
        options: [
          { label: "A", text: "a b" },
          { label: "B", text: "a^2 b^2" },
          { label: "C", text: "a^3 b^2" },
          { label: "D", text: "a^3 b^3" },
        ],
        correctOption: "C",
        sillyTrapWarning: "LCM takes highest exponents of each prime: $a^{\\max(1, 3)} b^{\\max(2, 1)} = a^3 b^2$.",
        explanation: "$\\text{LCM}(p, q) = a^3 b^2$ because we take the greatest power of each prime factor involved.",
        timeTargetSeconds: 40,
      },
      {
        id: "d1-q12",
        day: 1,
        qNumber: 12,
        type: "mcq",
        chapter: "Polynomials",
        questionText: "The number of quadratic polynomials having zeroes $-2$ and $5$ is:",
        options: [
          { label: "A", text: "1" },
          { label: "B", text: "2" },
          { label: "C", text: "3" },
          { label: "D", text: "more than 3" },
        ],
        correctOption: "D",
        sillyTrapWarning: "Most students choose 1, forgetting the arbitrary non-zero constant $k$ in $k(x^2 - 3x - 10)$! There are infinitely many polynomials (more than 3).",
        explanation: "A quadratic polynomial is of form $k(x - \\alpha)(x - \\beta)$ where $k \\in \\mathbb{R}, k \\neq 0$. Since $k$ can take infinitely many values, there are more than 3.",
        timeTargetSeconds: 30,
      },
      {
        id: "d1-q13",
        day: 1,
        qNumber: 13,
        type: "mcq",
        chapter: "Real Numbers",
        questionText: "The total number of factors of a prime number is:",
        options: [
          { label: "A", text: "1" },
          { label: "B", text: "2" },
          { label: "C", text: "0" },
          { label: "D", text: "3" },
        ],
        correctOption: "B",
        sillyTrapWarning: "A prime number has exactly 2 factors: 1 and itself.",
        explanation: "By definition, a prime number is divisible only by 1 and the number itself, so it has exactly 2 factors.",
        timeTargetSeconds: 20,
      },
      {
        id: "d1-q14",
        day: 1,
        qNumber: 14,
        type: "mcq",
        chapter: "Polynomials",
        questionText: "If one zero of the polynomial $3x^2 + 8x + k$ is the reciprocal of the other, then the value of $k$ is:",
        options: [
          { label: "A", text: "3" },
          { label: "B", text: "-3" },
          { label: "C", text: "1/3" },
          { label: "D", text: "-1/3" },
        ],
        correctOption: "A",
        sillyTrapWarning: "When zeroes are reciprocals, product of zeroes $\\alpha \\times (1/\\alpha) = 1 \\implies c/a = 1 \\implies k/3 = 1 \\implies k = 3$.",
        explanation: "Product of zeroes $\\alpha \\cdot (1/\\alpha) = 1$. Also product $= c/a = k/3$. Thus $k/3 = 1 \\implies k = 3$.",
        timeTargetSeconds: 45,
      },
      {
        id: "d1-q15",
        day: 1,
        qNumber: 15,
        type: "mcq",
        chapter: "Real Numbers",
        questionText: "Which of the following is NOT an irrational number?",
        options: [
          { label: "A", text: "2 - \\sqrt{3}" },
          { label: "B", text: "(\\sqrt{2} + \\sqrt{3})^2" },
          { label: "C", text: "(2 + \\sqrt{3})(2 - \\sqrt{3})" },
          { label: "D", text: "2\\sqrt{7} / 7" },
        ],
        correctOption: "C",
        sillyTrapWarning: "$(2 + \\sqrt{3})(2 - \\sqrt{3}) = 2^2 - (\\sqrt{3})^2 = 4 - 3 = 1$, which is rational! Always simplify difference of squares before deciding.",
        explanation: "$(2 + \\sqrt{3})(2 - \\sqrt{3}) = 4 - 3 = 1 = 1/1$, which is a rational number.",
        timeTargetSeconds: 45,
      },
      {
        id: "d1-q16",
        day: 1,
        qNumber: 16,
        type: "mcq",
        chapter: "Polynomials",
        questionText: "If $\\alpha$ and $\\beta$ are zeroes of $x^2 - p(x + 1) - c$, then $(\\alpha + 1)(\\beta + 1)$ equals:",
        options: [
          { label: "A", text: "c" },
          { label: "B", text: "c - 1" },
          { label: "C", text: "1 - c" },
          { label: "D", text: "p - c" },
        ],
        correctOption: "C",
        sillyTrapWarning: "Expand the polynomial first: $x^2 - px - (p + c)$. Then expand: $(\\alpha+1)(\\beta+1) = \\alpha\\beta + (\\alpha+\\beta) + 1 = -(p+c) + p + 1 = 1 - c$.",
        explanation: "$f(x) = x^2 - px - (p + c)$. Here $\\alpha + \\beta = p$ and $\\alpha\\beta = -(p + c)$. $(\\alpha + 1)(\\beta + 1) = \\alpha\\beta + \\alpha + \\beta + 1 = -(p + c) + p + 1 = 1 - c$.",
        timeTargetSeconds: 60,
      },
      {
        id: "d1-q17",
        day: 1,
        qNumber: 17,
        type: "mcq",
        chapter: "Real Numbers",
        questionText: "If $\\text{HCF}(26, 169) = 13$, then $\\text{LCM}(26, 169)$ is:",
        options: [
          { label: "A", text: "26" },
          { label: "B", text: "52" },
          { label: "C", text: "338" },
          { label: "D", text: "13" },
        ],
        correctOption: "C",
        sillyTrapWarning: "$\\text{LCM} = (26 \\times 169) / 13 = 2 \\times 169 = 338$. Do not multiply fully; simplify first!",
        explanation: "$\\text{LCM} = (a \\times b) / \\text{HCF} = (26 \\times 169) / 13 = 2 \\times 169 = 338$.",
        timeTargetSeconds: 40,
      },
      {
        id: "d1-q18",
        day: 1,
        qNumber: 18,
        type: "mcq",
        chapter: "Polynomials",
        questionText: "If the sum of zeroes of the quadratic polynomial $3x^2 - kx + 6$ is 3, then the value of $k$ is:",
        options: [
          { label: "A", text: "3" },
          { label: "B", text: "6" },
          { label: "C", text: "9" },
          { label: "D", text: "-9" },
        ],
        correctOption: "C",
        sillyTrapWarning: "Sum $= -b/a = -(-k)/3 = k/3$. $k/3 = 3 \\implies k = 9$. Beware of sign confusion!",
        explanation: "Sum of zeroes $= -b/a = k/3 = 3 \\implies k = 9$.",
        timeTargetSeconds: 30,
      },
      // Q19: Assertion-Reasoning
      {
        id: "d1-q19",
        day: 1,
        qNumber: 19,
        type: "assertion_reason",
        chapter: "Real Numbers",
        questionText: "Direction: In question 19, a statement of Assertion (A) is followed by a statement of Reason (R). Choose the correct option.",
        assertionText: "Assertion (A): The HCF of two numbers is 5 and their product is 150, then their LCM is 30.",
        reasonText: "Reason (R): For any two positive integers $a$ and $b$, $\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b$.",
        options: AR_STANDARD_OPTIONS,
        correctOption: "A",
        sillyTrapWarning: "Check both statements independently first: $\\text{LCM} = 150 / 5 = 30$ (True). Reason is the exact formula used to verify Assertion, so option is A!",
        explanation: "Assertion is true because $\\text{LCM} = (a \\times b) / \\text{HCF} = 150 / 5 = 30$. Reason gives the exact formula connecting HCF and LCM of two integers. Hence, (A) is correct.",
        timeTargetSeconds: 60,
      },
      // Q20: Assertion-Reasoning
      {
        id: "d1-q20",
        day: 1,
        qNumber: 20,
        type: "assertion_reason",
        chapter: "Polynomials",
        questionText: "Direction: In question 20, a statement of Assertion (A) is followed by a statement of Reason (R). Choose the correct option.",
        assertionText: "Assertion (A): If the zeroes of a quadratic polynomial $a x^2 + b x + c$ are both positive, then $a, b$ and $c$ all have the same sign.",
        reasonText: "Reason (R): If $\\alpha, \\beta > 0$, then sum $\\alpha + \\beta = -b/a > 0 \\implies b/a < 0$, which means $a$ and $b$ must have opposite signs.",
        options: AR_STANDARD_OPTIONS,
        correctOption: "D",
        sillyTrapWarning: "Assertion is FALSE because if zeroes are positive, sum is positive so $-b/a > 0 \\implies b/a < 0$, meaning $a$ and $b$ must have OPPOSITE signs! Reason is true.",
        explanation: "If both zeroes $\\alpha, \\beta$ are positive, $\\alpha + \\beta = -b/a > 0 \\implies b/a < 0$. Thus $a$ and $b$ have opposite signs. Assertion is false and Reason is true, so option (D) is correct.",
        timeTargetSeconds: 75,
      },
    ],
  },
];

/**
 * Returns Section A 20-MCQ Board Drill for the requested day
 */
export function getSecADrillForDay(day: number): BootcampSecADrill {
  const defaultDrill = BOOTCAMP_SEC_A_DRILLS.find((d) => d.day === day) || BOOTCAMP_SEC_A_DRILLS[0];
  if (typeof window !== "undefined") {
    try {
      const cached = localStorage.getItem("eduract_admin_sec_a_mcqs_v1");
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const dayQuestions = parsed
            .filter((q: BootcampSecAMcqQuestion) => q.day === day)
            .sort((a: BootcampSecAMcqQuestion, b: BootcampSecAMcqQuestion) => (a.qNumber || 0) - (b.qNumber || 0));
          if (dayQuestions.length > 0) {
            return {
              ...defaultDrill,
              totalQuestions: dayQuestions.length,
              questions: dayQuestions,
            };
          }
        }
      }
    } catch {
      // Safe fallback to bundled drills
    }
  }
  return defaultDrill;
}
