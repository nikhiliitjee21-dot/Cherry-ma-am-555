import { AISimulationSpec } from "../labTypes";

export const MATH_PRESETS: Record<string, AISimulationSpec> = {
  "rational number line": {
    id: "sim-number-line",
    topic: "Rational Numbers on Number Line",
    title: "Interactive Number Line: Integers & Rational Numbers",
    hindiTitle: "संख्या रेखा: पूर्णांक एवं परिमेय संख्या निरूपण",
    subject: "mathematics",
    grade: "Class 7",
    category: "Number Systems",
    conceptFormula: "a + (-b) = a - b, \\quad |x| = \\text{Distance from Origin (0)}",
    secondaryFormulas: [
      { label: "Rational Representation", formula: "q = \\frac{p}{q}, \\quad q \\ne 0" },
      { label: "Additive Inverse", formula: "a + (-a) = 0" }
    ],
    simulationType: "number_line",
    description: "Interactive visual number line demonstrating positive/negative integers, fractions, directional jump vectors for addition/subtraction, and absolute distance from zero.",
    parameters: [
      { key: "startValue", label: "Starting Position (A)", min: -8, max: 8, step: 1, defaultValue: 2, unit: "num", description: "Initial integer point on the number line.", symbol: "A" },
      { key: "jumpStep", label: "Jump Offset (B)", min: -8, max: 8, step: 1, defaultValue: -5, unit: "num", description: "Value added to or subtracted from starting position.", symbol: "B" },
      { key: "showFractions", label: "Show Fractions (1:Yes, 0:No)", min: 0, max: 1, step: 1, defaultValue: 1, unit: "flag", description: "Display half and quarter fractional subdivision ticks.", symbol: "Frac" },
      { key: "operationMode", label: "Operation (1:A+B, 2:A-B, 3:|A-B|)", min: 1, max: 3, step: 1, defaultValue: 1, unit: "op", description: "Mathematical operation between position vectors.", symbol: "Op" },
    ],
    liveOutputs: [
      { key: "finalPosition", label: "Resulting Position", formulaStr: "op === 2 ? A - B : op === 3 ? Math.abs(A - B) : A + B", unit: "point", description: "Landing coordinate on the number line." },
      { key: "distanceFromZero", label: "Absolute Value |Result|", formulaStr: "Math.abs(result)", unit: "units", description: "Direct distance from origin (0) without sign." },
      { key: "jumpDirection", label: "Movement Vector", formulaStr: "B >= 0 ? 'Right (+)' : 'Left (-)'", unit: "dir", description: "Direction of movement along the number line." }
    ],
    cherryObservation: {
      hinglishGuide: "Dekho beta! Zero (0) ke right side par positive numbers (+1, +2, +3...) hote hain aur left side par negative numbers (-1, -2, -3...) hote hain! Jab hum positive number add karte hain, toh RIGHT taraf chalte hain; aur jab negative number add karte hain, toh LEFT taraf chalte hain!",
      keyRuleLaw: "Properties of Integers and Number Line Geometry",
      examTrap: "Double Negative Rule: Subtracting a negative number is the same as adding a positive number: 2 - (-5) = 2 + 5 = 7 (Moving 5 steps to the RIGHT)!",
      whatToObserve: [
        "Positive step right movement deta hai, Negative step left movement deta hai.",
        "Origin (0) se kisi bhi point ki direct geometric distance uska absolute value |x| hoti hai.",
        "Fraction ticks show karte hain ki kisi bhi do integers ke beech anant (infinite) rational numbers hote hain!"
      ],
      proTip: "Ancient Indian mathematicians Brahmagupta and Aryabhata gave the world zero and foundational rules for negative numbers ('Debts' vs 'Fortunes')!"
    },
    visualTheme: {
      primaryColor: "#8b5cf6",
      accentColor: "#ec4899",
      bgTheme: "slate"
    }
  },

  "quadratic parabola functions": {
    id: "sim-quadratic-parabola",
    topic: "Quadratic Equations & Graphs",
    title: "Quadratic Functions & Parabola Geometry",
    hindiTitle: "द्विघात फलन एवं परवलय (Parabola) ज्यामिति",
    subject: "mathematics",
    grade: "Class 10",
    category: "Coordinate Geometry & Algebra",
    conceptFormula: "y = ax^2 + bx + c, \\quad D = b^2 - 4ac, \\quad x_v = -\\frac{b}{2a}, \\quad y_v = -\\frac{D}{4a}",
    secondaryFormulas: [
      { label: "Roots Formula (Quadratic)", formula: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}" },
      { label: "Axis of Symmetry", formula: "x = -\\frac{b}{2a}" }
    ],
    simulationType: "quadratic_parabola",
    description: "Interactive Cartesian graphing tool for quadratic polynomials y = ax² + bx + c. Real-time vertex calculation, axis of symmetry, focus, directrix, and discriminant D roots classification.",
    parameters: [
      { key: "coeffA", label: "Leading Coeff (a)", min: -3, max: 3, step: 0.25, defaultValue: 1, unit: "coeff", description: "Curvature & direction: a > 0 opens UP (concave up), a < 0 opens DOWN.", symbol: "a" },
      { key: "coeffB", label: "Linear Coeff (b)", min: -6, max: 6, step: 0.5, defaultValue: -2, unit: "coeff", description: "Horizontal shift and slope at y-intercept.", symbol: "b" },
      { key: "coeffC", label: "Constant Term (c)", min: -6, max: 6, step: 0.5, defaultValue: -3, unit: "coeff", description: "y-intercept value where parabola crosses the y-axis (0, c).", symbol: "c" }
    ],
    liveOutputs: [
      { key: "discriminant", label: "Discriminant (D)", formulaStr: "b^2 - 4ac", unit: "", description: "D > 0: 2 Real Roots, D = 0: 1 Equal Root, D < 0: Complex/No Real Roots." },
      { key: "vertexCoords", label: "Vertex (h, k)", formulaStr: "(-b/2a, -D/4a)", unit: "pt", description: "Minimum (a>0) or Maximum (a<0) turning point coordinate." },
      { key: "axisSymmetry", label: "Axis of Symmetry", formulaStr: "x = -b / (2a)", unit: "line", description: "Vertical mirror axis dividing the parabola into symmetric halves." },
      { key: "rootsNature", label: "Nature of Roots", formulaStr: "D > 0 ? '2 Real Distinct' : D === 0 ? '1 Real Equal' : 'Imaginary'", unit: "", description: "Intersection points with the x-axis." }
    ],
    cherryObservation: {
      hinglishGuide: "Parabola ek U-shaped curve hota hai! Leading coefficient 'a' decide karta hai ki muh UPAR khulega (agar a > 0 ho) ya NEECHE khulega (agar a < 0 ho)! Discriminant D = b² - 4ac decide karta hai ki graph x-axis ko kitni baar kaatega: D > 0 par 2 baar, D = 0 par theek 1 baar (touch karega), aur D < 0 par bilkul nahi kaatega!",
      keyRuleLaw: "Quadratic Formula & Parabola Geometry",
      examTrap: "Common Mistake: Agar a = 0 ho jaye toh yeh quadratic nahi balke ek straight linear line y = bx + c ban jaati hai! Parabola ka turning point hamesha x = -b/(2a) par hota hai.",
      whatToObserve: [
        "'a' ko positive se negative badalkar dekho: parabola turant flip ho jaata hai.",
        "'c' ko badalna parabola ko vertical direction me upar/neeche shift karta hai.",
        "D < 0 hone par parabola poora ka poora x-axis ke upar ya neeche float karta hai bina x-axis ko chhue."
      ],
      proTip: "Telescope mirrors, car headlights aur satellite dishes sab parabolic shape ke hote hain kyunki parallel light rays focus par aakar milti hain!"
    },
    visualTheme: {
      primaryColor: "#6366f1",
      accentColor: "#ec4899",
      bgTheme: "slate"
    }
  },

  "pythagoras theorem geometry": {
    id: "sim-pythagoras-theorem",
    topic: "Pythagoras Theorem & Geometry",
    title: "Pythagoras Theorem & Visual Dissection",
    hindiTitle: "पाइथागोरस प्रमेय (बोधायन प्रमेय) एवं ज्यामितीय प्रमाण",
    subject: "mathematics",
    grade: "Class 7",
    category: "Geometry & Trigonometry",
    conceptFormula: "a^2 + b^2 = c^2, \\quad c = \\sqrt{a^2 + b^2}, \\quad \\text{Area}_A + \\text{Area}_B = \\text{Area}_C",
    secondaryFormulas: [
      { label: "Hypotenuse Length", formula: "c = \\sqrt{a^2 + b^2}" },
      { label: "Baudhayana Shulba Sutra", formula: "\\text{दीर्घचतुरश्रस्याक्ष्णया रज्जुः पार्श्वमानीं तिर्यङ्मानीं च...}" }
    ],
    simulationType: "pythagoras_geometry",
    description: "Dynamic geometric demonstration of Pythagoras theorem. Right triangle with sides a and b generates squares a² and b² whose combined area precisely equals hypotenuse square c² with visual unit grid tiles.",
    parameters: [
      { key: "sideA", label: "Base Side (a)", min: 3, max: 12, step: 1, defaultValue: 6, unit: "units", description: "Horizontal base leg length of the right triangle.", symbol: "a" },
      { key: "sideB", label: "Perpendicular Side (b)", min: 3, max: 12, step: 1, defaultValue: 8, unit: "units", description: "Vertical altitude leg length of the right triangle.", symbol: "b" },
      { key: "dissectProof", label: "Visual Mode (1:Tiles, 2:Proof Flow)", min: 1, max: 2, step: 1, defaultValue: 1, unit: "mode", description: "1 = Unit square tiles grid, 2 = Continuous area conservation flow.", symbol: "Mode" }
    ],
    liveOutputs: [
      { key: "hypotenuseC", label: "Hypotenuse (c)", formulaStr: "Math.sqrt(a*a + b*b).toFixed(2)", unit: "units", description: "Longest side opposite the 90° right angle." },
      { key: "areaA", label: "Square on Base (a²)", formulaStr: "a * a", unit: "sq units", description: "Area of square constructed on base leg." },
      { key: "areaB", label: "Square on Height (b²)", formulaStr: "b * b", unit: "sq units", description: "Area of square constructed on altitude leg." },
      { key: "sumAreas", label: "Combined Area (a² + b²)", formulaStr: "a*a + b*b", unit: "sq units", description: "Total area equal to square on hypotenuse c²." }
    ],
    cherryObservation: {
      hinglishGuide: "Right-angled triangle me 90 degree ke samne wali sabse lambi side ko HYPOTENUSE (कण) bolte hain! Base par bane square ka area (a²) aur Perpendicular par bane square ka area (b²) milkar Hypotenuse par bane square ke area (c²) ke barabar hota hai: a² + b² = c²!",
      keyRuleLaw: "Pythagorean Theorem & Indian Sulba Sutras",
      examTrap: "Yeh theorem SIRF aur SIRF Right-Angled Triangle (jahan ek angle theek 90° ho) par lagu hota hai! Kisi acute ya obtuse triangle me direct a² + b² = c² nahi lagta.",
      whatToObserve: [
        "Base 6 aur Height 8 hone par Hypotenuse exact 10 nikalta hai (Pythagorean Triplet 6, 8, 10).",
        "Square a² ke 36 blocks aur Square b² ke 64 blocks theek milkar c² ke 100 blocks banate hain!",
        "Sides ko change karke Pythagorean triplets (3-4-5, 5-12-13, 6-8-10) discover karein."
      ],
      proTip: "Ancient India me Maharshi Baudhayana ne Shulba Sutras me Pythagoras se sadiyon pehle yahi niyam vedic yajna vediyon ke nirmaan ke liye likha tha!"
    },
    visualTheme: {
      primaryColor: "#3b82f6",
      accentColor: "#10b981",
      bgTheme: "slate"
    }
  },

  "normal gaussian distribution": {
    id: "sim-normal-distribution",
    topic: "Normal Distribution & Statistics",
    title: "Normal (Gaussian) Distribution & 68-95-99.7 Rule",
    hindiTitle: "प्रसामान्य (गॉसियन) बंटन एवं 68-95-99.7 नियम",
    subject: "mathematics",
    grade: "Class 11",
    category: "Probability & Statistics",
    conceptFormula: "f(x) = \\frac{1}{\\sigma \\sqrt{2\\pi}} e^{-\\frac{(x - \\mu)^2}{2\\sigma^2}}, \\quad z = \\frac{x - \\mu}{\\sigma}",
    secondaryFormulas: [
      { label: "Empirical Rule (68-95-99.7)", formula: "P(\\mu - \\sigma \\le X \\le \\mu + \\sigma) \\approx 68.27\\%" },
      { label: "Total Probability Area", formula: "\\int_{-\\infty}^{\\infty} f(x) dx = 1" }
    ],
    simulationType: "normal_distribution",
    description: "Interactive continuous probability density function (PDF) Bell Curve. Control mean μ, standard deviation σ, and visualize the empirical 68-95-99.7% confidence intervals with live sample generation.",
    parameters: [
      { key: "mean", label: "Mean Center (μ)", min: -10, max: 10, step: 1, defaultValue: 0, unit: "μ", description: "Arithmetic average / center axis of symmetry of the bell curve.", symbol: "μ" },
      { key: "stdDev", label: "Std Deviation (σ)", min: 0.5, max: 4.0, step: 0.25, defaultValue: 1.5, unit: "σ", description: "Spread / dispersion measure: smaller σ makes peak tall and narrow, larger σ flattens curve.", symbol: "σ" },
      { key: "sampleSize", label: "Sample Points (N)", min: 100, max: 1000, step: 100, defaultValue: 400, unit: "pts", description: "Number of random stochastic data points drawn from N(μ, σ²).", symbol: "N" },
      { key: "shadeInterval", label: "Shade Interval (1:1σ, 2:2σ, 3:3σ)", min: 1, max: 3, step: 1, defaultValue: 1, unit: "rule", description: "1 = μ±1σ (68.3%), 2 = μ±2σ (95.4%), 3 = μ±3σ (99.7%).", symbol: "kσ" }
    ],
    liveOutputs: [
      { key: "peakHeight", label: "Peak Amplitude f(μ)", formulaStr: "1 / (sigma * Math.sqrt(2 * Math.PI))", unit: "", description: "Maximum height of Gaussian bell curve at x = μ." },
      { key: "coveredArea", label: "Confidence Interval %", formulaStr: "interval === 1 ? '68.27%' : interval === 2 ? '95.45%' : '99.73%'", unit: "%", description: "Empirical percentage of normal population within the shaded region." },
      { key: "leftBound", label: "Lower Bound (μ - kσ)", formulaStr: "mu - k * sigma", unit: "", description: "Left cutoff coordinate of shaded confidence interval." },
      { key: "rightBound", label: "Upper Bound (μ + kσ)", formulaStr: "mu + k * sigma", unit: "", description: "Right cutoff coordinate of shaded confidence interval." }
    ],
    cherryObservation: {
      hinglishGuide: "Duniya ke zyadaatar natural data - jaise students ke test marks, logon ki height, blood pressure - sabhi is BELL CURVE (Ghanti jaisa aakar) ko follow karte hain! Beech me MEAN (μ) hota hai jahan sabse zyada log hote hain. Standard deviation (σ) curve ki phailawat (spread) batata hai: μ ke aas paas ±1σ me 68% data hota hai, ±2σ me 95% data hota hai, aur ±3σ me lagbhag poora 99.7% data aa jaata hai!",
      keyRuleLaw: "Central Limit Theorem & Gaussian PDF",
      examTrap: "Total area under the normal curve hamesha strictly equal to 1 (ya 100%) hota hai, chahe μ ya σ kuch bhi ho!",
      whatToObserve: [
        "Jab Standard Deviation σ badhate hain, curve chipta (flat) ho jata hai lekin total area 1 hi rehta hai.",
        "Mean μ ko change karne par curve bina shape badle left ya right shift hota hai.",
        "Shade interval 1σ se 2σ aur 3σ toggle karke dekho kaise 68.3% -> 95.4% -> 99.7% area cover hota hai."
      ],
      proTip: "Carl Friedrich Gauss ne is curve ko develop kiya tha, isliye ise Gaussian Distribution bhi kehte hain!"
    },
    visualTheme: {
      primaryColor: "#0284c7",
      accentColor: "#8b5cf6",
      bgTheme: "slate"
    }
  },
};
