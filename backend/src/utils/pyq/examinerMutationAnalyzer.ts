/**
 * examinerMutationAnalyzer.ts
 * Engine for Tool 4: Examiner's Evolution & Mutation Radar.
 * Analyzes chronological question mutation, top 5 paper setter twist patterns,
 * and synthesizes 10 Next-Gen expected board questions.
 */

import { ExaminerMutationReport, ConceptMutationItem, ExaminerTwistPattern, NextGenExpectedQuestion } from "../../types/examinerMutationTypes";

export function buildExaminerMutationPrompt(
  subject: string,
  grade: string,
  board: string,
  pyqTextContent?: string
): string {
  return `You are a Senior CBSE Board Exam Paper Setter and Chief Curriculum Strategist.
Your objective is to analyze the chronological year-by-year question trend from past 10-year board papers (PYQs) to decode the "Examiner's Evolution & Mutation Pattern".

Subject: ${subject}
Grade: ${grade}
Board: ${board}

${pyqTextContent ? `REFERENCE PYQ TEXT:\n"""\n${pyqTextContent.slice(0, 10000)}\n"""` : ""}

Generate a deep-dive strategic report in strict JSON format conforming to this TypeScript schema:
{
  "subject": "${subject}",
  "grade": "${grade}",
  "board": "${board}",
  "academicYear": "2025-2026",
  "yearsSpan": "2015-2025 (10-Year Evolution Horizon)",
  "executivePaperSetterInsight": "Over the last decade, CBSE has shifted from 'Direct Calculation Recall' to 'Competency & Crossover Problem Solving'. The examiner rarely creates new math; they disguise standard NCERT formulas beneath real-world narratives, stealth unit traps, and multi-chapter crossovers.",
  "topConceptMutations": [
    {
      "id": "mut-1",
      "conceptName": "Quadratic Word Problems (Speed-Time-Distance)",
      "chapterName": "Quadratic Equations",
      "recurrenceScore": "10/10 Years Guaranteed",
      "pastEraFormat": {
        "years": "2015 - 2019",
        "styleTitle": "Direct Textbook Phrasing",
        "sampleQuestion": "A train travels 360 km at a uniform speed. If the speed had been 5 km/h more, it would have taken 1 hour less for the same journey. Find the speed of the train."
      },
      "recentEraFormat": {
        "years": "2020 - 2023",
        "styleTitle": "Real-World Contextual Framing",
        "sampleQuestion": "An aeroplane left 30 minutes later than its scheduled time and in order to reach its destination 1500 km away in time, it had to increase its speed by 250 km/h from its usual speed. Find its usual speed."
      },
      "latestMutationFormat": {
        "years": "2024 - 2026+",
        "styleTitle": "Competency Case-Study & Parametric Twist",
        "sampleQuestion": "A commercial drone delivers medical supplies across two valley stations separated by 120 km. Due to heavy headwind, its outward speed decreases by v km/h, increasing journey time by 24 minutes. If the total energy consumption depends on the roots of the resulting equation being real, formulate the quadratic model and determine the operational bounds."
      },
      "mutationMechanism": "The examiner shifted from textbook trains to delayed aeroplanes and now to drones/case studies, converting hours to minutes (24 mins = 2/5 hr) and combining with discriminant conditions.",
      "defenseStrategy": "Always isolate: Slower Speed = More Time. Write: Time(slow) - Time(fast) = Delta_T in hours immediately."
    }
  ],
  "topTwistPatterns": [
    {
      "id": "twist-1",
      "twistNumber": 1,
      "patternName": "Multi-Chapter Concept Crossover",
      "categoryTag": "Cross-Chapter Fusion",
      "frequencyInRecentBoards": "Present in ~40% of Section D (5M) & Section E Case-Studies",
      "howExaminerTwistsNCERT": "Blends concepts from two unrelated chapters (e.g., terms of an AP become roots of a Quadratic Equation, or Coordinate Geometry midpoints are tested via Probability).",
      "classicExampleSnippet": "If the roots of the quadratic equation are consecutive terms of an AP whose common difference is 3...",
      "neutralizationCheatCode": "Split the problem into two distinct sequential stages: Stage 1 creates the equation from Chapter A, Stage 2 solves using Chapter B."
    }
  ],
  "nextGenExpectedQuestions": [
    {
      "id": "ngen-1",
      "questionNumber": 1,
      "chapterName": "Quadratic Equations",
      "category": "Algebra",
      "marks": "5M Long Answer",
      "title": "Next-Gen Drone Delivery Speed-Delay Quadratic Problem",
      "questionText": "...",
      "twistPatternApplied": "Stealth Unit Conversion + Real-World Applied Case Study",
      "solutionSteps": [
        {
          "stepNumber": 1,
          "stepTitle": "...",
          "stepDetail": "...",
          "mathExpression": "..."
        }
      ],
      "finalAnswer": "...",
      "examinerTrapWarning": "..."
    }
  ]
}

Ensure all 5 Concept Mutations, 5 Twist Patterns, and 10 Next-Gen Questions are fully detailed with step-by-step math.
Return ONLY clean, raw JSON without markdown markers or backticks.`;
}

export function getCuratedExaminerMutationReport(
  subject = "Mathematics",
  grade = "Class 10",
  board = "CBSE"
): ExaminerMutationReport {
  const normSubject = subject.toLowerCase();

  if (normSubject.includes("sci")) {
    return getCuratedScienceMutationReport(grade, board);
  }

  return getCuratedMathsMutationReport(grade, board);
}

function getCuratedMathsMutationReport(grade: string, board: string): ExaminerMutationReport {
  const topConceptMutations: ConceptMutationItem[] = [
    {
      id: "mut-1",
      conceptName: "Speed-Time-Distance Word Problems",
      chapterName: "Quadratic Equations",
      recurrenceScore: "10/10 Years Guaranteed",
      pastEraFormat: {
        years: "2015 - 2019",
        styleTitle: "Direct Textbook Train Phrasing",
        sampleQuestion: "A train travels 360 km at a uniform speed. If the speed had been 5 km/h more, it would have taken 1 hour less for the same journey. Find the speed of the train."
      },
      recentEraFormat: {
        years: "2020 - 2023",
        styleTitle: "Time Delay & Unit Conversion Trap",
        sampleQuestion: "An aeroplane left 30 minutes later than its scheduled time. In order to reach destination 1500 km away on time, it increased speed by 250 km/h. Determine usual speed."
      },
      latestMutationFormat: {
        years: "2024 - 2026+",
        styleTitle: "Disguised Case-Study & Headwind Vector Context",
        sampleQuestion: "A green-energy electric ferry operates on a 36 km river circuit. The speed of the river stream is 3 km/h. The ferry's battery allows a round trip of 36 km upstream and return downstream in 4 hours 48 minutes. Calculate the speed of the ferry in still water."
      },
      mutationMechanism: "The examiner mutated direct hour differences (1 hour) into fractional minutes (4 hrs 48 mins = 4.8 hrs = 24/5 hrs) and integrated river stream physics (upstream x-y, downstream x+y).",
      defenseStrategy: "Never solve in minutes. Convert time into improper fraction hours immediately: 48/60 = 4/5, total = 24/5 hours. Slower journey takes more time."
    },
    {
      id: "mut-2",
      conceptName: "Dual Angles of Elevation & Depression",
      chapterName: "Some Applications of Trigonometry",
      recurrenceScore: "10/10 Years Guaranteed",
      pastEraFormat: {
        years: "2015 - 2019",
        styleTitle: "Single Tower Ground Shadow",
        sampleQuestion: "The shadow of a tower standing on level ground is found to be 40 m longer when the Sun's altitude is 30° than when it is 60°. Find the height of the tower."
      },
      recentEraFormat: {
        years: "2020 - 2023",
        styleTitle: "Top of Building to Tower Observation",
        sampleQuestion: "From the top of a 7 m high building, the angle of elevation of the top of a cable tower is 60° and the angle of depression of its foot is 45°. Determine height of tower."
      },
      latestMutationFormat: {
        years: "2024 - 2026+",
        styleTitle: "Moving Drone / Airplane with Constant Velocity",
        sampleQuestion: "A surveillance drone flies horizontally at a constant altitude of 1500√3 m. At an instant, the angle of elevation of the drone from an observer on the ground is 60°. After a flight of 15 seconds, the angle of elevation reduces to 30°. Find the speed of the drone in km/h."
      },
      mutationMechanism: "Static shadows are replaced by time-dynamic moving observers. Students must find the horizontal segment difference Δx, then divide by time t to find speed, then convert m/s to km/h.",
      defenseStrategy: "Draw two right triangles sharing the SAME constant height H. Horizontal shift = d₂ - d₁. Speed = distance/time, then multiply by 18/5 for km/h."
    },
    {
      id: "mut-3",
      conceptName: "Combined Surface Area of Solids",
      chapterName: "Surface Areas and Volumes",
      recurrenceScore: "9/10 Years Guaranteed",
      pastEraFormat: {
        years: "2015 - 2019",
        styleTitle: "Toy with Cone on Hemisphere",
        sampleQuestion: "A toy is in the form of a cone of radius 3.5 cm mounted on a hemisphere of same radius. Total height is 15.5 cm. Find total surface area of toy."
      },
      recentEraFormat: {
        years: "2020 - 2023",
        styleTitle: "Conical Cavity Scooped Out from Cylinder",
        sampleQuestion: "From a solid cylinder whose height is 2.4 cm and diameter 1.4 cm, a conical cavity of same height and diameter is hollowed out. Find total surface area of remaining solid."
      },
      latestMutationFormat: {
        years: "2024 - 2026+",
        styleTitle: "Multi-Cavity & Water Displacement Case Study",
        sampleQuestion: "An architectural pillar consists of a cylindrical block surmounted by a hemisphere, with two identical conical depressions drilled into the opposite base. Determine the total exposed surface area and the cost of electroplating if 10% area overlap occurs."
      },
      mutationMechanism: "Examiner traps students by asking for 'Surface Area remaining after hollowing out'. Unprepared students subtract surface area, whereas scooping out ADDS internal exposed surface area!",
      defenseStrategy: "Golden Rule: Scooping a cavity INCREASES surface area (adds CSA of cone), but DECREASES volume. Never subtract surface areas of exposed faces!"
    },
    {
      id: "mut-4",
      conceptName: "Arithmetic Progressions Sum & Real-World Grid",
      chapterName: "Arithmetic Progressions",
      recurrenceScore: "9/10 Years Guaranteed",
      pastEraFormat: {
        years: "2015 - 2019",
        styleTitle: "Direct Sum Formula & nth Term",
        sampleQuestion: "If the sum of first 7 terms of an AP is 49 and that of 17 terms is 289, find the sum of first n terms."
      },
      recentEraFormat: {
        years: "2020 - 2023",
        styleTitle: "Production of Factory over Years",
        sampleQuestion: "A manufacturer of TV sets produced 600 sets in the third year and 700 sets in the seventh year. Assuming uniform annual increase, find total production in first 7 years."
      },
      latestMutationFormat: {
        years: "2024 - 2026+",
        styleTitle: "Spiral Geometry & Solar Panel Grid Case Study",
        sampleQuestion: "A spiral is made up of successive semicircles with centers alternately at A and B, starting with radius 0.5 cm, 1.0 cm, 1.5 cm... (i) Find total length of spiral of 13 consecutive semicircles. (ii) If each meter of wire costs Rs 85 and budget is restricted, find max spirals possible."
      },
      mutationMechanism: "The AP is disguised inside geometric figures (circumferences of semicircles πr₁, πr₂...) where common difference d = 0.5π.",
      defenseStrategy: "Factor out constants like π immediately: L = π(r₁ + r₂ + ... + r₁₃). The bracket is an ordinary AP with a = 0.5 and d = 0.5."
    },
    {
      id: "mut-5",
      conceptName: "Tangents from External Point & Circumscribed Polygons",
      chapterName: "Circles",
      recurrenceScore: "9/10 Years Guaranteed",
      pastEraFormat: {
        years: "2015 - 2019",
        styleTitle: "Direct Theorem 10.2 Proof",
        sampleQuestion: "Prove that the lengths of tangents drawn from an external point to a circle are equal."
      },
      recentEraFormat: {
        years: "2020 - 2023",
        styleTitle: "Circumscribing Quadrilateral",
        sampleQuestion: "A quadrilateral ABCD is drawn to circumscribe a circle. Prove that AB + CD = AD + BC."
      },
      latestMutationFormat: {
        years: "2024 - 2026+",
        styleTitle: "Right-Angled Triangle with Incircle & Tangent Intercepts",
        sampleQuestion: "In a right triangle ABC, right-angled at B, a circle with center O and radius r is inscribed. If AB = 8 cm and BC = 6 cm, find the radius r of the inscribed circle. Hence prove that r = (a + b - c)/2."
      },
      mutationMechanism: "Examiner combines Theorem 10.2 with Pythagoras Theorem and Area of Triangle (ar(ΔABC) = ar(ΔOAB) + ar(ΔOBC) + ar(ΔOCA) = r(s)).",
      defenseStrategy: "Use inradius formula for right triangle: r = (Perpendicular + Base - Hypotenuse) / 2 = (8 + 6 - 10)/2 = 2 cm."
    }
  ];

  const topTwistPatterns: ExaminerTwistPattern[] = [
    {
      id: "twist-1",
      twistNumber: 1,
      patternName: "Multi-Chapter Concept Crossover",
      categoryTag: "Cross-Domain Fusion",
      frequencyInRecentBoards: "Present in ~45% of 5-Mark and Case-Study questions",
      howExaminerTwistsNCERT: "Merges two separate chapters into one problem (e.g. roots of a quadratic equation are consecutive terms of an AP, or coordinate geometry coordinates determine area of circle).",
      classicExampleSnippet: "The roots of the equation x² - px + q = 0 are two consecutive integers which also satisfy the AP condition...",
      neutralizationCheatCode: "Partition the question into Stage 1 and Stage 2. Use Chapter 1 rules to generate variables, then plug into Chapter 2 standard formulas."
    },
    {
      id: "twist-2",
      twistNumber: 2,
      patternName: "Disguised / Buried Data in Real-World Paragraphs",
      categoryTag: "Case-Study Comprehension",
      frequencyInRecentBoards: "Guaranteed in Section E (all three Case Studies)",
      howExaminerTwistsNCERT: "Drowns a straightforward mathematical relation inside a 150-word story about agriculture, architecture, or sports to cause cognitive overload.",
      classicExampleSnippet: "A farmer is building an automated sprinkler irrigation system in an elliptical field where the central pipe...",
      neutralizationCheatCode: "Ignore the story! Scan directly for numbers, geometric keywords (cylinder, angle, ratio), and the question sub-parts (i), (ii), (iii)."
    },
    {
      id: "twist-3",
      twistNumber: 3,
      patternName: "Stealth Unit Conversions & Dimensional Mismatches",
      categoryTag: "Calculation Trap",
      frequencyInRecentBoards: "Present in ~60% of Mensuration and Physics/Math speed problems",
      howExaminerTwistsNCERT: "Gives speed in km/h, time in minutes, dimensions in cm, and liquid volume in liters to trigger arithmetic errors.",
      classicExampleSnippet: "Water flows through a cylindrical pipe of internal diameter 2 cm at 0.7 m/s into a tank 40 cm wide...",
      neutralizationCheatCode: "Write a mandatory Unit Check Box before starting calculation. Convert EVERYTHING into meters and seconds first!"
    },
    {
      id: "twist-4",
      twistNumber: 4,
      patternName: "Parametric Variables Instead of Numeric Coefficients",
      categoryTag: "Symbolic Proof",
      frequencyInRecentBoards: "Present in ~30% of Trigonometry & Coordinate Geometry questions",
      howExaminerTwistsNCERT: "Replaces numbers (2, 3, 5) with letters (a, b, m, n, p, q) so students cannot check options or make easy approximations.",
      classicExampleSnippet: "If x = a sec θ + b tan θ and y = a tan θ + b sec θ, prove that x² - y² = a² - b².",
      neutralizationCheatCode: "Treat parameters (a, b) as constant tags. Apply standard identity substitution and expand squares cleanly."
    },
    {
      id: "twist-5",
      twistNumber: 5,
      patternName: "Dynamic / Moving Observer Angle Inversion",
      categoryTag: "Trigonometric Dynamic Vector",
      frequencyInRecentBoards: "Present in ~40% of Heights and Distances questions",
      howExaminerTwistsNCERT: "Instead of a static tower, an aeroplane or ship is moving at constant velocity. The angle changes after 't seconds'.",
      classicExampleSnippet: "An aeroplane flying at constant height h is observed from ground with angle 60°. After 10s, angle is 30°...",
      neutralizationCheatCode: "Horizontal distance traveled in t seconds = d₂ - d₁ = h(cot 30° - cot 60°). Speed = (d₂ - d₁) / t."
    }
  ];

  const nextGenExpectedQuestions: NextGenExpectedQuestion[] = [
    {
      id: "ngen-1",
      questionNumber: 1,
      chapterName: "Quadratic Equations",
      category: "Algebra",
      marks: "5M Long Answer",
      title: "Electric Drone Delivery Headwind Speed Problem",
      questionText: "A medical drone flies a distance of 120 km between a hospital and a remote clinic. On the outward journey against a headwind, its average speed is reduced by 10 km/h compared to its return journey with the wind. If the outward journey takes 1 hour more than the return journey: (i) Formulate the quadratic equation. (ii) Calculate the speed of the drone on both journeys. (iii) If the battery permits a maximum flight time of 6 hours total, will the round-trip be completed safely?",
      twistPatternApplied: "Stealth Unit Conversion + Real-World Applied Case Study",
      solutionSteps: [
        {
          stepNumber: 1,
          stepTitle: "Variable Assignment & Time Equations",
          stepDetail: "Let return speed with wind = x km/h. Then outward speed against headwind = (x - 10) km/h. Distance = 120 km. Outward time T₁ = 120/(x - 10), Return time T₂ = 120/x. T₁ - T₂ = 1.",
          mathExpression: "\\frac{120}{x - 10} - \\frac{120}{x} = 1"
        },
        {
          stepNumber: 2,
          stepTitle: "Clearing Fractions & Standard Form",
          stepDetail: "120[x - (x - 10)] = x(x - 10) => 1200 = x² - 10x => x² - 10x - 1200 = 0.",
          mathExpression: "x^2 - 10x - 1200 = 0"
        },
        {
          stepNumber: 3,
          stepTitle: "Solving Quadratic & Speeds",
          stepDetail: "(x - 40)(x + 30) = 0 => x = 40 km/h (Return speed). Outward speed = 40 - 10 = 30 km/h.",
          mathExpression: "x = 40\\text{ km/h (Return)}, \\quad x - 10 = 30\\text{ km/h (Outward)}"
        },
        {
          stepNumber: 4,
          stepTitle: "Safety Check Verification",
          stepDetail: "Total time = 120/30 + 120/40 = 4 + 3 = 7 hours. Since 7 hours > 6 hours max battery capacity, the round-trip cannot be completed safely without recharging.",
          mathExpression: "T_{\\text{total}} = 7\\text{ hours} > 6\\text{ hours} \\implies \\text{Unsafe without recharge}"
        }
      ],
      finalAnswer: "Return speed = 40 km/h, Outward speed = 30 km/h. Round trip takes 7 hours (unsafe with 6h battery).",
      examinerTrapWarning: "Students often subtract 120/x - 120/(x-10), causing a negative root confusion, and miss answering part (iii)."
    },
    {
      id: "ngen-2",
      questionNumber: 2,
      chapterName: "Some Applications of Trigonometry",
      category: "Trigonometry",
      marks: "5M Long Answer",
      title: "Moving Jet Altitude & Speed Calculation",
      questionText: "The angle of elevation of a jet fighter from point A on ground is 60°. After a flight of 15 seconds horizontally at a constant altitude of 1500√3 m, the angle of elevation changes to 30°. (i) Draw an accurate schematic diagram. (ii) Find the horizontal distance traveled in 15 seconds. (iii) Determine the speed of the jet fighter in km/h.",
      twistPatternApplied: "Dynamic Moving Observer Vector + Unit Conversion m/s to km/h",
      solutionSteps: [
        {
          stepNumber: 1,
          stepTitle: "Trigonometric Formulations for Distances",
          stepDetail: "Let initial ground position be C, final be D. Height h = 1500√3 m. In ΔPAC: tan 60° = h / AC => √3 = 1500√3 / AC => AC = 1500 m. In ΔQAD: tan 30° = h / AD => 1/√3 = 1500√3 / AD => AD = 4500 m.",
          mathExpression: "AC = 1500\\text{ m}, \\quad AD = 4500\\text{ m}"
        },
        {
          stepNumber: 2,
          stepTitle: "Horizontal Distance & Speed Evaluation",
          stepDetail: "Distance CD = AD - AC = 4500 - 1500 = 3000 m. Time = 15 seconds. Speed in m/s = 3000 / 15 = 200 m/s.",
          mathExpression: "v = \\frac{3000}{15} = 200\\text{ m/s}"
        },
        {
          stepNumber: 3,
          stepTitle: "Unit Conversion to km/h",
          stepDetail: "Speed in km/h = 200 × (18 / 5) = 40 × 18 = 720 km/h.",
          mathExpression: "v = 200 \\times \\frac{18}{5} = 720\\text{ km/h}"
        }
      ],
      finalAnswer: "Distance traveled = 3000 m. Speed = 720 km/h.",
      examinerTrapWarning: "Leaving the speed as 200 m/s when the question explicitly requires km/h causes an automatic 1 mark deduction."
    },
    {
      id: "ngen-3",
      questionNumber: 3,
      chapterName: "Surface Areas and Volumes",
      category: "Mensuration",
      marks: "5M Long Answer",
      title: "Cylindrical Tank Water Flow Rate & Time Required",
      questionText: "Water is flowing at the rate of 2.52 km/h through a cylindrical pipe into a cylindrical tank, the radius of whose base is 40 cm. If the increase in the level of water in the tank in half an hour is 3.15 m, find the internal diameter of the pipe.",
      twistPatternApplied: "Stealth Unit Conversions (km/h, cm, m, half-hour) + Rate of Flow",
      solutionSteps: [
        {
          stepNumber: 1,
          stepTitle: "Unit Standardization & Flow Length",
          stepDetail: "Time t = 0.5 h. Speed of water = 2.52 km/h = 2520 m/h. Length of water column in 0.5 hr = 2520 × 0.5 = 1260 m. Let radius of pipe = r meters.",
          mathExpression: "H_{\\text{pipe}} = 1260\\text{ m}"
        },
        {
          stepNumber: 2,
          stepTitle: "Equating Volumes of Water",
          stepDetail: "Volume through pipe = π r² (1260). Volume in tank = π R² H. Tank radius R = 40 cm = 0.4 m. Height rise H = 3.15 m. π r² (1260) = π (0.4)² (3.15).",
          mathExpression: "r^2 \\times 1260 = 0.16 \\times 3.15 = 0.504"
        },
        {
          stepNumber: 3,
          stepTitle: "Solving for Radius & Diameter",
          stepDetail: "r² = 0.504 / 1260 = 504 / 1260000 = 4 / 10000 => r = 2 / 100 m = 2 cm. Diameter = 2r = 4 cm.",
          mathExpression: "r = 2\\text{ cm} \\implies \\text{Diameter} = 4\\text{ cm}"
        }
      ],
      finalAnswer: "Internal diameter of the pipe = 4 cm.",
      examinerTrapWarning: "Stopping after finding radius r = 2 cm without doubling to find diameter."
    },
    {
      id: "ngen-4",
      questionNumber: 4,
      chapterName: "Arithmetic Progressions",
      category: "Algebra",
      marks: "4M Case-Study",
      title: "Solar Rooftop Panel Installation AP Model",
      questionText: "An environmental agency installs solar panels in trapezoidal roof configurations. The bottom row has 45 panels, each subsequent row has 2 panels fewer than the preceding row. (i) How many rows are there if the total number of panels installed is 400? (ii) Find the number of panels in the topmost row. (iii) Explain the physical significance if the quadratic equation yields two positive values for n.",
      twistPatternApplied: "Disguised Real-World Case Study + Dual Roots Interpretation",
      solutionSteps: [
        {
          stepNumber: 1,
          stepTitle: "Formulating Sum Equation",
          stepDetail: "a = 45, d = -2, Sₙ = 400. Sₙ = (n/2)[2(45) + (n - 1)(-2)] = 400 => n[90 - 2n + 2] = 800 => n[92 - 2n] = 800 => 2n² - 92n + 800 = 0 => n² - 46n + 400 = 0.",
          mathExpression: "n^2 - 46n + 400 = 0"
        },
        {
          stepNumber: 2,
          stepTitle: "Solving for n & Physical Interpretation",
          stepDetail: "(n - 16)(n - 25) = 0 => n = 16 or n = 25. For n = 25: a₂₅ = 45 + 24(-2) = 45 - 48 = -3 panels (impossible, panel count cannot be negative). Hence n = 16.",
          mathExpression: "n = 16 \\quad (n = 25 \\text{ rejected as terms become negative})"
        },
        {
          stepNumber: 3,
          stepTitle: "Panels in Topmost Row",
          stepDetail: "For n = 16: a₁₆ = 45 + 15(-2) = 45 - 30 = 15 panels.",
          mathExpression: "a_{16} = 15\\text{ panels}"
        }
      ],
      finalAnswer: "16 rows; 15 panels in the topmost row (n = 25 rejected because panel count cannot be negative).",
      examinerTrapWarning: "Failing to explain why n = 25 is rejected; writing both 16 and 25 causes a 1 mark deduction."
    },
    {
      id: "ngen-5",
      questionNumber: 5,
      chapterName: "Introduction to Trigonometry",
      category: "Trigonometry",
      marks: "4M Proof",
      title: "Parametric Trigonometric Elimination Identity",
      questionText: "If sec θ + tan θ = p, prove that: (i) sec θ - tan θ = 1/p. (ii) Hence determine the values of sec θ and tan θ in terms of p. (iii) Prove that sin θ = (p² - 1) / (p² + 1).",
      twistPatternApplied: "Parametric Variables + Multi-Step Proof Chain",
      solutionSteps: [
        {
          stepNumber: 1,
          stepTitle: "Reciprocal Conjugate Property",
          stepDetail: "We know sec² θ - tan² θ = 1 => (sec θ + tan θ)(sec θ - tan θ) = 1. Since sec θ + tan θ = p, sec θ - tan θ = 1/p.",
          mathExpression: "\\sec\\theta - \\tan\\theta = \\frac{1}{p}"
        },
        {
          stepNumber: 2,
          stepTitle: "Adding & Subtracting to Isolate Ratios",
          stepDetail: "Adding: 2 sec θ = p + 1/p = (p² + 1)/p => sec θ = (p² + 1)/(2p). Subtracting: 2 tan θ = p - 1/p = (p² - 1)/p => tan θ = (p² - 1)/(2p).",
          mathExpression: "\\sec\\theta = \\frac{p^2 + 1}{2p}, \\quad \\tan\\theta = \\frac{p^2 - 1}{2p}"
        },
        {
          stepNumber: 3,
          stepTitle: "Evaluating sin θ Ratio",
          stepDetail: "sin θ = tan θ / sec θ = [(p² - 1)/(2p)] / [(p² + 1)/(2p)] = (p² - 1)/(p² + 1).",
          mathExpression: "\\sin\\theta = \\frac{p^2 - 1}{p^2 + 1}"
        }
      ],
      finalAnswer: "Proved sin θ = (p² - 1) / (p² + 1).",
      examinerTrapWarning: "Trying to convert sec θ into 1/cos θ in step 1 creates a long, painful quadratic equation instead of the 1-step conjugate shortcut."
    },
    {
      id: "ngen-6",
      questionNumber: 6,
      chapterName: "Circles",
      category: "Geometry",
      marks: "4M Proof",
      title: "Incircle Inradius Formula for Right-Angled Triangle",
      questionText: "A circle is inscribed in a right-angled triangle ABC right angled at C. If the lengths of the sides are a, b, c (where c is hypotenuse) and r is the radius of the incircle: (i) Prove that r = (a + b - c) / 2. (ii) If a = 6 cm and b = 8 cm, calculate the area of the inscribed circle (take π = 3.14).",
      twistPatternApplied: "Algebraic Proof with Geometry Tangent Contacts",
      solutionSteps: [
        {
          stepNumber: 1,
          stepTitle: "Tangent Length Decomposition from Contact Points",
          stepDetail: "Let incircle touch BC at D, CA at E, AB at F. Quadrilateral OECD is a square with CD = CE = r. Then BD = a - r, AE = b - r. By Theorem 10.2, BF = BD = a - r and AF = AE = b - r.",
          mathExpression: "c = AB = AF + BF = (b - r) + (a - r) = a + b - 2r"
        },
        {
          stepNumber: 2,
          stepTitle: "Deducing Inradius Expression",
          stepDetail: "2r = a + b - c => r = (a + b - c) / 2.",
          mathExpression: "r = \\frac{a + b - c}{2}"
        },
        {
          stepNumber: 3,
          stepTitle: "Numerical Evaluation for 6-8-10 Triangle",
          stepDetail: "Hypotenuse c = √(6² + 8²) = 10 cm. r = (6 + 8 - 10)/2 = 4/2 = 2 cm. Area = π r² = 3.14 × (2)² = 12.56 cm².",
          mathExpression: "\\text{Area} = 12.56\\text{ cm}^2"
        }
      ],
      finalAnswer: "Proved r = (a + b - c)/2. Inradius r = 2 cm, Area = 12.56 cm².",
      examinerTrapWarning: "Forgetting to prove quadrilateral OECD is a square (all angles 90° and adjacent sides r)."
    },
    {
      id: "ngen-7",
      questionNumber: 7,
      chapterName: "Coordinate Geometry",
      category: "Coordinate Geometry",
      marks: "3M Computation",
      title: "Trisection & Ratio Division by Linear Line Equation",
      questionText: "Find the ratio in which the line 2x + y - 4 = 0 divides the line segment joining the points A(2, -2) and B(3, 7). Hence find the coordinates of the point of intersection.",
      twistPatternApplied: "Multi-Chapter Crossover (Coordinate Section Formula + Linear Equation)",
      solutionSteps: [
        {
          stepNumber: 1,
          stepTitle: "Section Formula in Ratio k : 1",
          stepDetail: "Let line divide AB at P in ratio k : 1. Coordinates of P = ([3k + 2]/(k + 1), [7k - 2]/(k + 1)).",
          mathExpression: "P\\left(\\frac{3k + 2}{k + 1}, \\frac{7k - 2}{k + 1}\\right)"
        },
        {
          stepNumber: 2,
          stepTitle: "Substituting P into Line Equation",
          stepDetail: "Since P lies on 2x + y - 4 = 0: 2[(3k + 2)/(k + 1)] + [(7k - 2)/(k + 1)] - 4 = 0 => 2(3k + 2) + (7k - 2) - 4(k + 1) = 0 => 6k + 4 + 7k - 2 - 4k - 4 = 0 => 9k - 2 = 0 => k = 2/9.",
          mathExpression: "k = \\frac{2}{9} \\implies \\text{Ratio is } 2 : 9"
        },
        {
          stepNumber: 3,
          stepTitle: "Determining Intersection Coordinates",
          stepDetail: "Substitute k = 2/9: x = [3(2/9) + 2] / [2/9 + 1] = [6/9 + 18/9] / [11/9] = 24/11. y = [7(2/9) - 2] / [11/9] = [14/9 - 18/9] / [11/9] = -4/11.",
          mathExpression: "P\\left(\\frac{24}{11}, -\\frac{4}{11}\\right)"
        }
      ],
      finalAnswer: "Ratio = 2 : 9; Coordinates of point of intersection = (24/11, -4/11).",
      examinerTrapWarning: "Using m:n instead of k:1 creates two variables and wastes 5 minutes of exam time."
    },
    {
      id: "ngen-8",
      questionNumber: 8,
      chapterName: "Statistics",
      category: "Statistics & Probability",
      marks: "5M Long Answer",
      title: "Cumulative Less-Than Conversion & Median Frequency Solving",
      questionText: "A life insurance agent found the following data for distribution of ages of 100 policy holders: Below 20: 2; Below 25: 6; Below 30: 24; Below 35: 45; Below 40: 78; Below 45: 89; Below 50: 92; Below 55: 98; Below 60: 100. (i) Convert into regular class intervals with frequency distribution. (ii) Calculate median age. (iii) If policies are only given to persons aged between 21 and 49, what percentage of policyholders meet this criteria?",
      twistPatternApplied: "Disguised Cumulative Frequency Table + Sub-Percentage Filter",
      solutionSteps: [
        {
          stepNumber: 1,
          stepTitle: "Converting to Standard Class Intervals",
          stepDetail: "Frequencies: [15-20: 2], [20-25: 4], [25-30: 18], [30-35: 21], [35-40: 33], [40-45: 11], [45-50: 3], [50-55: 6], [55-60: 2]. Total N = 100.",
          mathExpression: "N = 100 \\implies N/2 = 50"
        },
        {
          stepNumber: 2,
          stepTitle: "Locating Median Class & Applying Formula",
          stepDetail: "N/2 = 50 lies in cf 78, so median class is 35 - 40. Lower limit l = 35, cf preceding = 45, f = 33, h = 5. Median = 35 + [(50 - 45)/33] × 5 = 35 + 25/33 = 35 + 0.76 = 35.76 years.",
          mathExpression: "\\text{Median} = 35.76\\text{ years}"
        },
        {
          stepNumber: 3,
          stepTitle: "Policyholders aged 21 to 49",
          stepDetail: "Between 20 and 50: 92 - 2 = 90 policyholders. 90/100 = 90%.",
          mathExpression: "\\text{Percentage} = 90\\%"
        }
      ],
      finalAnswer: "Median age = 35.76 years. 90% of policyholders qualify.",
      examinerTrapWarning: "Treating the 'below' table numbers as normal frequencies f instead of cumulative frequencies cf."
    },
    {
      id: "ngen-9",
      questionNumber: 9,
      chapterName: "Probability",
      category: "Statistics & Probability",
      marks: "3M Computation",
      title: "Algebraic Probability with Colored Marbles & Quadratic Constraint",
      questionText: "A jar contains 24 marbles, some are green and others are blue. If a marble is drawn at random from the jar, the probability that it is green is 2/3. (i) Find the number of blue marbles. (ii) If x more blue marbles are added to the jar, the probability of drawing a blue marble becomes 1/2. Find the value of x.",
      twistPatternApplied: "Two-Stage Probability with Algebraic Modification",
      solutionSteps: [
        {
          stepNumber: 1,
          stepTitle: "Determining Original Marble Counts",
          stepDetail: "Total marbles = 24. P(Green) = 2/3 => Green = 24 × (2/3) = 16. Blue marbles = 24 - 16 = 8.",
          mathExpression: "\\text{Green} = 16, \\quad \\text{Blue} = 8"
        },
        {
          stepNumber: 2,
          stepTitle: "Setting Up Equation with x Added Blue Marbles",
          stepDetail: "New blue count = 8 + x. New total marbles = 24 + x. New P(Blue) = (8 + x) / (24 + x) = 1/2.",
          mathExpression: "\\frac{8 + x}{24 + x} = \\frac{1}{2}"
        },
        {
          stepNumber: 3,
          stepTitle: "Solving for x",
          stepDetail: "2(8 + x) = 24 + x => 16 + 2x = 24 + x => x = 8.",
          mathExpression: "x = 8\\text{ blue marbles}"
        }
      ],
      finalAnswer: "Original blue marbles = 8. Newly added blue marbles x = 8.",
      examinerTrapWarning: "Adding x only to numerator (blue) and forgetting to add x to the total denominator (24 + x)."
    },
    {
      id: "ngen-10",
      questionNumber: 10,
      chapterName: "Real Numbers",
      category: "Number Systems",
      marks: "3M Proof",
      title: "Composite Product Factorization & Coprime Contradiction",
      questionText: "(i) Prove that 5 - 2√3 is an irrational number, given that √3 is irrational. (ii) Explain why 7 × 11 × 13 × 15 + 15 is a composite number without performing full multiplication.",
      twistPatternApplied: "Dual Sub-concept Theorem Fusion in Single 3-Mark Question",
      solutionSteps: [
        {
          stepNumber: 1,
          stepTitle: "Contradiction Proof for 5 - 2√3",
          stepDetail: "Let 5 - 2√3 = a/b where a, b are coprime integers (b ≠ 0). 2√3 = 5 - a/b = (5b - a)/b => √3 = (5b - a)/(2b). Since a and b are integers, (5b - a)/(2b) is rational, which implies √3 is rational. This contradicts the given fact that √3 is irrational.",
          mathExpression: "5 - 2\\sqrt{3} \\text{ is irrational}"
        },
        {
          stepNumber: 2,
          stepTitle: "Composite Number Factor Extraction",
          stepDetail: "7 × 11 × 13 × 15 + 15 = 15(7 × 11 × 13 + 1) = 15(1001 + 1) = 15(1002) = 3 × 5 × 1002. Since the number has factors other than 1 and itself (namely 3, 5, 15), by the Fundamental Theorem of Arithmetic it is composite.",
          mathExpression: "15(1002) \\implies \\text{Has factors other than 1 and itself, hence composite}"
        }
      ],
      finalAnswer: "Proved 5 - 2√3 is irrational. Number has factors 3, 5, 1002, hence composite.",
      examinerTrapWarning: "Attempting to prove √3 is irrational from scratch; the question specifically states 'given that √3 is irrational'."
    }
  ];

  return {
    subject: "Mathematics",
    grade,
    board,
    academicYear: "2025-2026",
    yearsSpan: "2015-2025 (10-Year Evolution Horizon)",
    executivePaperSetterInsight: "Over the last decade, CBSE has transitioned completely from direct textbook recall to competency-based problem solving. The examiner rarely invents new formulas — instead, they disguise standard NCERT formulas beneath real-world case narratives, stealth unit conversion traps, and multi-chapter crossovers.",
    topConceptMutations,
    topTwistPatterns,
    nextGenExpectedQuestions
  };
}

function getCuratedScienceMutationReport(grade: string, board: string): ExaminerMutationReport {
  return {
    subject: "Science",
    grade,
    board,
    academicYear: "2025-2026",
    yearsSpan: "2015-2025 (10-Year Evolution Horizon)",
    executivePaperSetterInsight: "In Class 10 Science, questions have mutated from direct definition recall to multi-step experimental assertions, circuit heating unit crossovers, and comparative ray optics.",
    topConceptMutations: [],
    topTwistPatterns: [],
    nextGenExpectedQuestions: []
  };
}
