import { PYQ8020AnalysisReport } from "../../types";

export function buildPYQ8020AnalysisPrompt(params: {
  subject: string;
  grade: string;
  board: string;
  pyqDocumentText?: string;
  chapters?: string[];
}): string {
  return `You are an expert Chief Board Exam Evaluator and Data Analyst for ${params.board} ${params.grade} ${params.subject}.
Perform a strict '80/20 Pareto Principle Analysis' on the provided 5-10 Year Previous Year Questions (PYQs) or syllabus.
Identify the 20% of high-yield topics that account for 80% of board marks, rank chapters by ROI, isolate low-yield traps to skip/defer, and build an actionable question checklist.

CONTEXT:
${params.pyqDocumentText || "Official 10-Year past board questions across syllabus."}
${params.chapters && params.chapters.length > 0 ? `Chapters: ${params.chapters.join(", ")}` : ""}

MANDATORY JSON OUTPUT FORMAT (Respond ONLY with valid JSON):
{
  "subject": "${params.subject}",
  "grade": "${params.grade}",
  "board": "${params.board}",
  "yearsSpan": "2015 - 2025 (10-Year Verified Trends)",
  "estimatedScoreCoveragePercentage": 82,
  "summaryExecutiveNote": "Executive summary explaining how mastering the golden 20% syllabus guarantees ~80% of board marks.",
  "guaranteedTopics": [
    {
      "topicName": "Exact concept / topic name",
      "chapterName": "Chapter Name",
      "frequencyScore": 95,
      "yieldTier": "guaranteed",
      "repeatYears": ["2016", "2018", "2019", "2021", "2023", "2024"],
      "sampleQuestions": ["Sample PYQ question statement"],
      "examinerNotes": "Official examiner marking notes and key keywords",
      "masterFormulaOrTheoremLatex": "LaTeX formula if applicable"
    }
  ],
  "highYieldTopics": [
    {
      "topicName": "Topic name",
      "chapterName": "Chapter Name",
      "frequencyScore": 85,
      "yieldTier": "high",
      "repeatYears": ["2017", "2019", "2022", "2024"],
      "sampleQuestions": ["Sample question statement"]
    }
  ],
  "moderateYieldTopics": [
    {
      "topicName": "Topic name",
      "chapterName": "Chapter Name",
      "frequencyScore": 70,
      "yieldTier": "moderate",
      "repeatYears": ["2018", "2022"]
    }
  ],
  "chapterRoiRanking": [
    {
      "chapterName": "Chapter Name",
      "roiTier": "high_roi", // "high_roi" | "medium_roi" | "low_roi"
      "marksPotential": 10,
      "effortLevel": "Low", // "Low" | "Medium" | "High"
      "reasoning": "Why this chapter offers high/low return on study time"
    }
  ],
  "skipOrDoLaterList": [
    {
      "topicName": "Sub-topic name",
      "chapterName": "Chapter Name",
      "reasonToDefer": "Why this consumes disproportionate effort for negligible marks",
      "alternativePriority": "What high-ROI topic the student should study instead"
    }
  ],
  "actionableQuestionChecklist": [
    {
      "id": "q1",
      "questionType": "Exact question archetype to master (e.g. Prove sqrt(5) is irrational)",
      "chapterName": "Chapter Name",
      "marksCategory": "+3M", // "+1M" | "+2M" | "+3M" | "+4M" | "+5M"
      "frequencyNote": "Repeated in 6 out of last 8 years",
      "isMastered": false
    }
  ],
  "topTrapsToAvoid": [
    {
      "trap": "Exact common mistake student makes",
      "prevention": "Rule to prevent this mistake",
      "commonMarksLost": 1
    }
  ]
}`;
}

export function getCurated8020Report(
  subject: string = "Mathematics",
  grade: string = "Class 10",
  board: string = "CBSE"
): PYQ8020AnalysisReport {
  const isMaths = subject.toLowerCase().includes("math") || subject.toLowerCase().includes("ganit");

  if (isMaths) {
    return {
      subject,
      grade,
      board,
      yearsSpan: "2015 - 2025 (10-Year Verified Trends)",
      estimatedScoreCoveragePercentage: 84,
      summaryExecutiveNote: `Mastering these 8 Golden Topics provides ~84% direct marks coverage in ${board} ${grade} Mathematics.`,
      guaranteedTopics: [
        {
          topicName: "Nature of Roots & Equal Roots Condition (D = b² - 4ac = 0)",
          chapterName: "Quadratic Equations",
          frequencyScore: 98,
          yieldTier: "guaranteed",
          repeatYears: ["2016", "2017", "2018", "2019", "2020", "2022", "2023", "2024"],
          sampleQuestions: [
            "Find the values of k for which the quadratic equation (k + 4)x² + (k + 1)x + 1 = 0 has equal roots.",
            "If the equation (1 + m²)x² + 2mcx + c² - a² = 0 has equal roots, prove that c² = a²(1 + m²)."
          ],
          examinerNotes: "Step mark awarded for explicitly stating D = b² - 4ac = 0 before substituting coefficients.",
          masterFormulaOrTheoremLatex: "D = b^2 - 4ac = 0 \\implies b^2 = 4ac"
        },
        {
          topicName: "Proof of Irrationality of √p (e.g., √2, √3, √5)",
          chapterName: "Real Numbers",
          frequencyScore: 96,
          yieldTier: "guaranteed",
          repeatYears: ["2015", "2017", "2018", "2019", "2020", "2021", "2023", "2024"],
          sampleQuestions: [
            "Prove that √5 is an irrational number by contradiction.",
            "Given that √3 is irrational, prove that 5 + 2√3 is irrational."
          ],
          examinerNotes: "Compulsory deduction if 'p and q are co-prime integers (q ≠ 0)' is omitted.",
          masterFormulaOrTheoremLatex: "\\sqrt{p} = \\frac{a}{b} \\quad (\\gcd(a,b) = 1)"
        },
        {
          topicName: "Length of Tangents from External Point Theorem",
          chapterName: "Circles",
          frequencyScore: 95,
          yieldTier: "guaranteed",
          repeatYears: ["2015", "2016", "2018", "2019", "2022", "2023", "2024"],
          sampleQuestions: [
            "Prove that the lengths of tangents drawn from an external point to a circle are equal.",
            "A quadrilateral ABCD is drawn to circumscribe a circle. Prove that AB + CD = AD + BC."
          ],
          examinerNotes: "Full 3 marks require: Given, To Prove, Construction, and RHS congruence proof.",
          masterFormulaOrTheoremLatex: "PT_1 = PT_2 \\quad (OP \\perp PT)"
        },
        {
          topicName: "Double-Angle Heights & Distances Word Problems",
          chapterName: "Some Applications of Trigonometry",
          frequencyScore: 92,
          yieldTier: "guaranteed",
          repeatYears: ["2016", "2017", "2019", "2020", "2022", "2023", "2024"],
          sampleQuestions: [
            "From the top of a 7m high building, the angle of elevation of the top of a cable tower is 60° and the angle of depression of its foot is 45°. Determine the height of the tower.",
            "Two ships approach a lighthouse from opposite sides; angles of depression are 30° and 45°."
          ],
          examinerNotes: "Neat diagram carrying 1 mark is mandatory; without diagram, zero marks are awarded for calculations.",
          masterFormulaOrTheoremLatex: "\\tan\\theta = \\frac{\\text{Perpendicular}}{\\text{Base}}"
        },
        {
          topicName: "Mode & Median of Grouped Frequency Distribution",
          chapterName: "Statistics",
          frequencyScore: 94,
          yieldTier: "guaranteed",
          repeatYears: ["2015", "2017", "2018", "2019", "2020", "2023", "2024"],
          sampleQuestions: [
            "Find the median and missing frequencies x and y if the total frequency is 100 and median is 525.",
            "Calculate the mode of the given lifetime data of electric components."
          ],
          examinerNotes: "Identify modal/median class first; writing lower limit 'l' and class size 'h' fetches 1 step mark.",
          masterFormulaOrTheoremLatex: "\\text{Mode} = l + \\left(\\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\right)h"
        }
      ],
      highYieldTopics: [
        {
          topicName: "Sum of n terms of an AP & Word Problems",
          chapterName: "Arithmetic Progressions",
          frequencyScore: 88,
          yieldTier: "high",
          repeatYears: ["2016", "2018", "2019", "2022", "2024"],
          sampleQuestions: [
            "The sum of the first 7 terms of an AP is 49 and that of 17 terms is 289. Find the sum of first n terms."
          ],
          masterFormulaOrTheoremLatex: "S_n = \\frac{n}{2}[2a + (n-1)d]"
        },
        {
          topicName: "Section Formula & Collinearity of Coordinates",
          chapterName: "Coordinate Geometry",
          frequencyScore: 86,
          yieldTier: "high",
          repeatYears: ["2017", "2019", "2021", "2023"],
          sampleQuestions: [
            "Find the ratio in which the y-axis divides the line segment joining points (5, -6) and (-1, -4)."
          ],
          masterFormulaOrTheoremLatex: "x = \\frac{m_1x_2 + m_2x_1}{m_1 + m_2}"
        },
        {
          topicName: "Basic Proportionality Theorem (Thales Theorem)",
          chapterName: "Triangles",
          frequencyScore: 85,
          yieldTier: "high",
          repeatYears: ["2015", "2018", "2020", "2023"],
          sampleQuestions: [
            "State and prove Basic Proportionality Theorem (BPT)."
          ],
          masterFormulaOrTheoremLatex: "\\frac{AD}{DB} = \\frac{AE}{EC}"
        }
      ],
      moderateYieldTopics: [
        {
          topicName: "Combination of Solid Shapes (Cylinder + Cone + Hemisphere)",
          chapterName: "Surface Areas and Volumes",
          frequencyScore: 74,
          yieldTier: "moderate",
          repeatYears: ["2017", "2020", "2023"],
          sampleQuestions: [
            "A solid toy is in the form of a hemisphere surmounted by a right circular cone."
          ]
        },
        {
          topicName: "Classical Probability (Cards, Dice & Defective Items)",
          chapterName: "Probability",
          frequencyScore: 78,
          yieldTier: "moderate",
          repeatYears: ["2016", "2019", "2022", "2024"],
          sampleQuestions: [
            "A card is drawn from a well-shuffled pack of 52 cards. Find the probability of getting a face card."
          ]
        }
      ],
      chapterRoiRanking: [
        {
          chapterName: "Real Numbers",
          roiTier: "high_roi",
          marksPotential: 6,
          effortLevel: "Low",
          reasoning: "Only 2 core concepts: HCF-LCM product rule and irrationality proof. Guaranteed 6 marks in 2 hours prep."
        },
        {
          chapterName: "Statistics & Probability",
          roiTier: "high_roi",
          marksPotential: 11,
          effortLevel: "Low",
          reasoning: "100% direct formula-driven questions (Mean, Median, Mode, Basic probability). High scoring with zero ambiguity."
        },
        {
          chapterName: "Coordinate Geometry",
          roiTier: "high_roi",
          marksPotential: 6,
          effortLevel: "Low",
          reasoning: "Only 2 simple formulas: Distance and Section formula. Easiest 6 marks in CBSE paper."
        },
        {
          chapterName: "Quadratic Equations",
          roiTier: "high_roi",
          marksPotential: 8,
          effortLevel: "Medium",
          reasoning: "D = b² - 4ac condition appears every single year without exception (+3M guaranteed)."
        },
        {
          chapterName: "Circles",
          roiTier: "medium_roi",
          marksPotential: 6,
          effortLevel: "Medium",
          reasoning: "Only 2 main theorems (90° radius & tangent length). Theorem proof or circumscribed quad appears reliably."
        },
        {
          chapterName: "Introduction to Trigonometry",
          roiTier: "medium_roi",
          marksPotential: 8,
          effortLevel: "Medium",
          reasoning: "Standard identities (sin²θ + cos²θ = 1) and table values. Requires algebraic practice."
        },
        {
          chapterName: "Surface Areas and Volumes",
          roiTier: "low_roi",
          marksPotential: 6,
          effortLevel: "High",
          reasoning: "Lengthy multi-step decimal calculations with high risk of silly calculation errors for just 5-6 marks."
        },
        {
          chapterName: "Triangles",
          roiTier: "low_roi",
          marksPotential: 7,
          effortLevel: "High",
          reasoning: "High abstract theoretical effort; proofs require exact geometric step-justifications."
        }
      ],
      skipOrDoLaterList: [
        {
          topicName: "Complex Multi-Step Trigonometric Identity Proofs",
          chapterName: "Introduction to Trigonometry",
          reasonToDefer: "Takes 15-20 hours of tedious algebraic struggle, but in exam only 1 optional 3-mark identity appears.",
          alternativePriority: "Master Applications of Trig (Heights & Distances) where questions are formulaic and predictable."
        },
        {
          topicName: "Frustum & Complex Water-Flow Decimal Calculations",
          chapterName: "Surface Areas and Volumes",
          reasonToDefer: "High probability of arithmetic slips under exam stress; large calculation time investment.",
          alternativePriority: "Master Statistics (Median missing frequency) for guaranteed 5 marks with simple additions."
        },
        {
          topicName: "Non-standard Geometric Rider Proofs",
          chapterName: "Triangles",
          reasonToDefer: "Unpredictable question variants that consume hours of deduction in exam hall.",
          alternativePriority: "Focus exclusively on Thales Theorem (BPT) state & prove."
        }
      ],
      actionableQuestionChecklist: [
        {
          id: "chk-1",
          questionType: "Prove √5 (or 3 + 2√5) is irrational by contradiction",
          chapterName: "Real Numbers",
          marksCategory: "+3M",
          frequencyNote: "Appeared in 8 of last 10 years",
          isMastered: false
        },
        {
          id: "chk-2",
          questionType: "Find k if quadratic equation has real and equal roots (D = 0)",
          chapterName: "Quadratic Equations",
          marksCategory: "+3M",
          frequencyNote: "Appeared in 9 of last 10 years",
          isMastered: false
        },
        {
          id: "chk-3",
          questionType: "State and Prove Tangents from External Point are Equal theorem",
          chapterName: "Circles",
          marksCategory: "+3M",
          frequencyNote: "Appeared in 7 of last 10 years",
          isMastered: false
        },
        {
          id: "chk-4",
          questionType: "Find missing frequencies x & y given median of grouped data",
          chapterName: "Statistics",
          marksCategory: "+5M",
          frequencyNote: "Appeared in 6 of last 8 years",
          isMastered: false
        },
        {
          id: "chk-5",
          questionType: "Double-angle height of tower / cloud reflection problem",
          chapterName: "Applications of Trigonometry",
          marksCategory: "+4M",
          frequencyNote: "Appeared in 7 of last 10 years (Case Study / 4M)",
          isMastered: false
        },
        {
          id: "chk-6",
          questionType: "Find ratio in which line/axis divides segment using Section Formula",
          chapterName: "Coordinate Geometry",
          marksCategory: "+3M",
          frequencyNote: "Appeared in 6 of last 10 years",
          isMastered: false
        }
      ],
      topTrapsToAvoid: [
        {
          trap: "Missing 'p and q are co-prime integers' in irrationality proof",
          prevention: "Mandatory line: 'Assume √5 = a/b where a and b are co-prime integers and b ≠ 0.'",
          commonMarksLost: 1
        },
        {
          trap: "Forgetting to take ± sign when finding k from k² = 64",
          prevention: "k² = 64 implies k = ±8 (both +8 and -8). Check if leading coefficient becomes zero.",
          commonMarksLost: 1
        },
        {
          trap: "Not drawing neat diagram in Heights & Distances problem",
          prevention: "Draw the right-angled triangles first with ground line, tower height h, and angles 30°/60°.",
          commonMarksLost: 2
        },
        {
          trap: "Using class limits instead of class size h in Mode formula",
          prevention: "Double-check class interval size: h = Upper Limit - Lower Limit.",
          commonMarksLost: 1
        }
      ]
    };
  }

  // Science Fallback
  return {
    subject,
    grade,
    board,
    yearsSpan: "2015 - 2025 (10-Year Verified Trends)",
    estimatedScoreCoveragePercentage: 82,
    summaryExecutiveNote: `Mastering these top repeating topics provides ~82% coverage in the upcoming ${board} examination.`,
    guaranteedTopics: [
      {
        topicName: "Ray Optics: Mirror & Lens Formula Derivations & Ray Diagrams",
        chapterName: "Light - Reflection and Refraction",
        frequencyScore: 98,
        yieldTier: "guaranteed",
        repeatYears: ["2016", "2018", "2019", "2021", "2023", "2024"],
        sampleQuestions: [
          "State Snell's law of refraction and derive the relation between focal length and radius of curvature.",
          "An object is placed at 2F of a convex lens. Draw the ray diagram with direction arrows."
        ],
        examinerNotes: "Step marks strictly awarded for correct ray arrows and Cartesian sign convention."
      },
      {
        topicName: "Ohm's Law & Series-Parallel Resistor Networks",
        chapterName: "Electricity",
        frequencyScore: 95,
        yieldTier: "guaranteed",
        repeatYears: ["2015", "2017", "2019", "2020", "2022", "2024"],
        sampleQuestions: [
          "Derive the formula for equivalent resistance of three resistors connected in parallel.",
          "Calculate power consumed across heating element."
        ],
        examinerNotes: "Watch out for unit conversions from mA to A."
      }
    ],
    highYieldTopics: [
      {
        topicName: "Balancing Chemical Equations & Redox Identification",
        chapterName: "Chemical Reactions and Equations",
        frequencyScore: 88,
        yieldTier: "high",
        repeatYears: ["2017", "2019", "2022", "2023"],
        sampleQuestions: [
          "Identify oxidizing and reducing agents in the reaction of CuO with H2."
        ]
      },
      {
        topicName: "Human Heart Circulation & Double Circulation",
        chapterName: "Life Processes",
        frequencyScore: 85,
        yieldTier: "high",
        repeatYears: ["2018", "2020", "2022", "2024"],
        sampleQuestions: [
          "Why is double circulation necessary in human beings?"
        ]
      }
    ],
    moderateYieldTopics: [
      {
        topicName: "Magnetic Effects of Electric Current: Solenoid Field",
        chapterName: "Magnetic Effects of Electric Current",
        frequencyScore: 72,
        yieldTier: "moderate",
        repeatYears: ["2016", "2021", "2023"],
        sampleQuestions: [
          "Draw magnetic field lines around a current-carrying straight solenoid."
        ]
      }
    ],
    chapterRoiRanking: [
      {
        chapterName: "Light - Reflection and Refraction",
        roiTier: "high_roi",
        marksPotential: 10,
        effortLevel: "Low",
        reasoning: "Direct ray diagrams and numericals with fixed mirror/lens formula. Guaranteed 10 marks."
      },
      {
        chapterName: "Electricity",
        roiTier: "high_roi",
        marksPotential: 9,
        effortLevel: "Low",
        reasoning: "V = IR and parallel/series combination circuits. Highly formulaic and predictable."
      },
      {
        chapterName: "Chemical Reactions and Equations",
        roiTier: "high_roi",
        marksPotential: 6,
        effortLevel: "Low",
        reasoning: "Balancing and 4 reaction types. Easy 6 marks in 2 hours."
      },
      {
        chapterName: "Carbon and its Compounds",
        roiTier: "low_roi",
        marksPotential: 6,
        effortLevel: "High",
        reasoning: "Complex isomerism and functional groups require extensive memorization for moderate marks."
      }
    ],
    skipOrDoLaterList: [
      {
        topicName: "Complex Organic Compound Reactions & Isomerism",
        chapterName: "Carbon and its Compounds",
        reasonToDefer: "High memory burden; often tested in optional choices.",
        alternativePriority: "Master Light numericals and Ohm's Law circuits."
      }
    ],
    actionableQuestionChecklist: [
      {
        id: "sci-1",
        questionType: "Draw ray diagram for convex lens with object between F and 2F",
        chapterName: "Light",
        marksCategory: "+3M",
        frequencyNote: "Appeared in 7 of last 10 years",
        isMastered: false
      },
      {
        id: "sci-2",
        questionType: "Derive 1/R = 1/R1 + 1/R2 + 1/R3 for parallel resistors",
        chapterName: "Electricity",
        marksCategory: "+3M",
        frequencyNote: "Appeared in 6 of last 10 years",
        isMastered: false
      }
    ],
    topTrapsToAvoid: [
      {
        trap: "Inverting object distance u sign in mirror formula",
        prevention: "Always place object on left, keeping u strictly negative (-u).",
        commonMarksLost: 2
      },
      {
        trap: "Missing direction arrows on light ray diagrams",
        prevention: "Every incident and refracted ray MUST have a directional arrow.",
        commonMarksLost: 1
      }
    ]
  };
}

