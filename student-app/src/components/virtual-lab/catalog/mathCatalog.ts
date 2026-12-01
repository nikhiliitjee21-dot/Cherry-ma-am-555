import { LabExperiment } from "../labTypes";

export const MATH_EXPERIMENTS: LabExperiment[] = [
  {
    id: "trig-unit-circle",
    title: "Trigonometric Unit Circle & Wave Generator",
    hindiTitle: "त्रिकोणमितीय इकाई वृत्त और वेव",
    subject: "mathematics",
    grades: ["Class 10", "Class 11", "Class 12"],
    category: "Trigonometry & Functions",
    icon: "📐",
    description: "Rotate angle point θ around the unit circle to see live Sine, Cosine, and Tangent geometric lengths alongside continuous wave generation.",
    conceptFormula: "\\sin^2\\theta + \\cos^2\\theta = 1, \\quad P(x, y) = (\\cos\\theta, \\sin\\theta), \\quad \\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}",
    color: "from-rose-500/20 to-pink-600/10",
    accentColor: "#e11d48",
    defaultParams: {
      thetaDeg: 45,
      frequency: 1,
      showTangent: 1,
    },
    paramConfigs: [
      { key: "thetaDeg", label: "Angle (θ in Degrees)", min: 0, max: 360, step: 1, unit: "°", description: "Angle measured counter-clockwise from positive X-axis." },
      { key: "frequency", label: "Wave Multiplier (k)", min: 1, max: 4, step: 1, unit: "x", description: "Frequency harmonic factor for sine wave." },
      { key: "showTangent", label: "Show Tangent Line (1:Yes, 0:No)", min: 0, max: 1, step: 1, unit: "flag", description: "Display geometric tangent extension line." },
    ],
    explanation: "On a unit circle of radius r = 1, the x-coordinate of point P is cos(θ) and the y-coordinate is sin(θ). As θ rotates, the height traces a continuous sinusoidal wave.",
    aim: "To demonstrate the geometric foundation of trigonometric functions (sin, cos, tan) on a unit circle and plot their periodic continuous waves.",
    apparatus: ["Coordinate Plane Display", "Unit Circle (r = 1)", "Rotating Radius Vector (OP)", "Angle Protractor", "Real-time Wave Buffer"],
    procedure: [
      { stepNumber: 1, title: "Rotate Angle Vector", instruction: "Drag the angle point P or slide θ from 0° to 360° across all four quadrants." },
      { stepNumber: 2, title: "Observe Coordinate Projections", instruction: "Observe blue horizontal segment (cos θ) and green vertical segment (sin θ)." },
      { stepNumber: 3, title: "Check ASTC Quadrant Signs", instruction: "Verify Q1 (All +), Q2 (Sin +), Q3 (Tan +), Q4 (Cos +)." },
      { stepNumber: 4, title: "Track Continuous Wave", instruction: "See how the height of P transfers seamlessly onto the dynamic time-domain sine wave." }
    ],
    precautions: [
      "Angles in standard position are measured counter-clockwise from positive x-axis.",
      "Notice that tan(90°) and tan(270°) diverge to ±infinity (vertical asymptotes)."
    ],
    vivaQuestions: [
      { question: "What are the coordinates of point P on a unit circle?", answer: "P(x, y) = (cos θ, sin θ) where x = cos θ and y = sin θ.", formula: "x^2 + y^2 = 1 \\implies \\cos^2\\theta + \\sin^2\\theta = 1" },
      { question: "State the ASTC rule for trigonometry signs in quadrants.", answer: "Quadrant I: All positive; Quadrant II: Sin & Csc positive; Quadrant III: Tan & Cot positive; Quadrant IV: Cos & Sec positive ('All Silver Tea Cups')." },
      { question: "What is the period of sin(x) and cos(x)?", answer: "The fundamental period is 2π radians or 360°, after which values repeat identically." }
    ]
  },
  {
    id: "rational-number-line",
    title: "Interactive Number Line: Integers & Rational Numbers",
    hindiTitle: "संख्या रेखा: पूर्णांक एवं परिमेय संख्या निरूपण",
    subject: "mathematics",
    grades: ["Class 6", "Class 7", "Class 8"],
    category: "Number Systems",
    icon: "📏",
    description: "Interactive visual number line demonstrating positive/negative integers, fractions, directional jump vectors for addition/subtraction, and absolute distance from zero.",
    conceptFormula: "a + (-b) = a - b, \\quad |x| = \\text{Distance from Origin (0)}",
    color: "from-purple-500/20 to-pink-600/10",
    accentColor: "#8b5cf6",
    defaultParams: {
      startValue: 2,
      jumpStep: -5,
      showFractions: 1,
      operationMode: 1,
    },
    paramConfigs: [
      { key: "startValue", label: "Starting Position (A)", min: -8, max: 8, step: 1, unit: "num", description: "Initial integer point on the number line." },
      { key: "jumpStep", label: "Jump Offset (B)", min: -8, max: 8, step: 1, unit: "num", description: "Value added to or subtracted from starting position." },
      { key: "showFractions", label: "Show Fractions (1:Yes, 0:No)", min: 0, max: 1, step: 1, unit: "flag", description: "Display half and quarter fractional subdivision ticks." },
      { key: "operationMode", label: "Operation (1:A+B, 2:A-B, 3:|A-B|)", min: 1, max: 3, step: 1, unit: "op", description: "Mathematical operation between position vectors." },
    ],
    explanation: "Numbers to the right of 0 are positive; numbers to the left are negative. Adding a positive integer moves to the right, while adding a negative integer moves to the left.",
    aim: "To demonstrate integer and rational number arithmetic using directional vector jumps on a real number line.",
    apparatus: ["Graduated Number Line", "Origin Anchor (0)", "Color-coded Vector Arrows", "Fractional Grid Overlay"],
    procedure: [
      { stepNumber: 1, title: "Locate Starting Point A", instruction: "Place initial marker at integer position A on the line." },
      { stepNumber: 2, title: "Execute Jump B", instruction: "If B > 0, draw an arc jumping B units to the RIGHT. If B < 0, draw arc jumping |B| units to the LEFT." },
      { stepNumber: 3, title: "Read Landing Coordinate", instruction: "The final landing point represents the algebraic sum A + B." },
      { stepNumber: 4, title: "Toggle Half-Ticks", instruction: "Enable fraction mode to visualize rational numbers between consecutive integers." }
    ],
    precautions: [
      "Always measure direction relative to zero or starting point (Right = +, Left = -).",
      "Subtracting a negative number is equivalent to adding its positive counterpart: a - (-b) = a + b."
    ],
    vivaQuestions: [
      { question: "What is the additive inverse of a rational number a/b?", answer: "The additive inverse is -a/b, such that (a/b) + (-a/b) = 0." },
      { question: "What does the absolute value |x| represent geometrically?", answer: "The non-negative distance of the point x from the origin (0) along the number line." },
      { question: "How many rational numbers exist between any two integers?", answer: "Infinitely many rational numbers (Density Property of Rational Numbers)." }
    ]
  },
  {
    id: "quadratic-parabola",
    title: "Quadratic Functions & Parabola Geometry",
    hindiTitle: "द्विघात फलन एवं परवलय (Parabola) ज्यामिति",
    subject: "mathematics",
    grades: ["Class 9", "Class 10", "Class 11"],
    category: "Algebra & Coordinate Geometry",
    icon: "📈",
    description: "Explore the parabola y = ax² + bx + c in Cartesian coordinates. Investigate vertex coordinates, axis of symmetry, focus, directrix, and how discriminant D = b² - 4ac governs real/equal/complex roots.",
    conceptFormula: "y = ax^2 + bx + c, \\quad D = b^2 - 4ac, \\quad (h, k) = \\left(-\\frac{b}{2a}, -\\frac{D}{4a}\\right)",
    color: "from-indigo-500/20 to-pink-600/10",
    accentColor: "#6366f1",
    defaultParams: {
      coeffA: 1,
      coeffB: -2,
      coeffC: -3,
    },
    paramConfigs: [
      { key: "coeffA", label: "Leading Coeff (a)", min: -3, max: 3, step: 0.25, unit: "coeff", description: "Curvature & vertical orientation (a>0 opens UP, a<0 opens DOWN)." },
      { key: "coeffB", label: "Linear Coeff (b)", min: -6, max: 6, step: 0.5, unit: "coeff", description: "Shifts vertex horizontally and alters tangent slope at y-intercept." },
      { key: "coeffC", label: "Constant Term (c)", min: -6, max: 6, step: 0.5, unit: "coeff", description: "y-intercept coordinate where curve intersects vertical axis (0, c)." },
    ],
    explanation: "A quadratic function produces a symmetric U-shaped curve called a parabola. The vertex represents the absolute extreme point (minimum when a > 0, maximum when a < 0). The discriminant D determines real roots.",
    aim: "To demonstrate the geometric and algebraic properties of quadratic functions y = ax² + bx + c, vertex coordinates, and discriminant root classifications on the Cartesian plane.",
    apparatus: ["Cartesian Coordinate Grid", "Dynamic Parabola Plotter", "Vertex & Axis Indicator", "Discriminant Root Analyzer"],
    procedure: [
      { stepNumber: 1, title: "Vary Coefficient 'a'", instruction: "Toggle 'a' between positive and negative values. Observe inversion of concavity (open upward vs downward)." },
      { stepNumber: 2, title: "Locate Vertex (h, k)", instruction: "Read the minimum/maximum turning point coordinates computed as (-b/2a, -D/4a)." },
      { stepNumber: 3, title: "Analyze Discriminant D", instruction: "Check D = b² - 4ac: note 2 distinct x-intercepts when D > 0, 1 tangent root when D = 0, and zero real roots when D < 0." },
      { stepNumber: 4, title: "Shift Constant 'c'", instruction: "Adjust 'c' to translate the entire parabolic curve strictly along the vertical y-axis without altering curvature." }
    ],
    precautions: [
      "If a = 0, the equation reduces to a straight line y = bx + c and ceases to be quadratic.",
      "The axis of symmetry is always the vertical line x = -b / (2a) passing directly through the vertex."
    ],
    vivaQuestions: [
      { question: "What is the physical meaning of the vertex of a parabola?", answer: "The vertex is the extreme turning point of the curve, representing the global minimum value if a > 0 or the global maximum value if a < 0.", formula: "x_v = -\\frac{b}{2a}, \\quad y_v = c - \\frac{b^2}{4a}" },
      { question: "How does the discriminant D determine the nature of roots geometrically?", answer: "D > 0 means the parabola intersects the x-axis at two distinct points; D = 0 means it touches the x-axis tangentially at one point; D < 0 means it never intersects the x-axis." },
      { question: "Why do projectile trajectories follow parabolic arcs?", answer: "Because under uniform gravitational acceleration g, vertical displacement is quadratic with time: y(t) = v_{0y}t - 0.5gt², while horizontal velocity is constant: x(t) = v_{0x}t." }
    ]
  },
  {
    id: "pythagoras-theorem",
    title: "Pythagoras Theorem & Geometric Proof",
    hindiTitle: "पाइथागोरस प्रमेय (बोधायन प्रमेय) एवं ज्यामितीय प्रमाण",
    subject: "mathematics",
    grades: ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10"],
    category: "Geometry & Trigonometry",
    icon: "📐",
    description: "Visually prove that the area of the square constructed on the hypotenuse equals the sum of areas of squares on base and perpendicular legs (a² + b² = c²) with unit grid tiles.",
    conceptFormula: "a^2 + b^2 = c^2, \\quad c = \\sqrt{a^2 + b^2}, \\quad \\text{Area}(A) + \\text{Area}(B) = \\text{Area}(C)",
    color: "from-blue-500/20 to-emerald-600/10",
    accentColor: "#3b82f6",
    defaultParams: {
      sideA: 6,
      sideB: 8,
      dissectProof: 1,
    },
    paramConfigs: [
      { key: "sideA", label: "Base Leg (a)", min: 3, max: 12, step: 1, unit: "units", description: "Horizontal base leg length of the right triangle." },
      { key: "sideB", label: "Perpendicular Leg (b)", min: 3, max: 12, step: 1, unit: "units", description: "Vertical altitude leg length of the right triangle." },
      { key: "dissectProof", label: "Proof Mode (1:Tiles, 2:Flow)", min: 1, max: 2, step: 1, unit: "mode", description: "1 = Discrete square grid unit tiles, 2 = Continuous area conservation flow." },
    ],
    explanation: "In any right-angled Euclidean triangle, the square of the hypotenuse is equal to the sum of the squares of the other two sides. This geometric identity underpins all Cartesian distance metrics and trigonometry.",
    aim: "To demonstrate and visually verify Pythagoras theorem (a² + b² = c²) using geometric square constructions and unit tile counting.",
    apparatus: ["Right-Angled Triangle Canvas", "Square Construction Overlay (a², b², c²)", "Unit Grid Tile Counter", "Dynamic Pythagorean Triplet Engine"],
    procedure: [
      { stepNumber: 1, title: "Construct Right Triangle", instruction: "Set base leg 'a' and perpendicular leg 'b' at 90° right angle." },
      { stepNumber: 2, title: "Inspect Base Square a²", instruction: "Count unit squares on base leg: Area = a × a." },
      { stepNumber: 3, title: "Inspect Altitude Square b²", instruction: "Count unit squares on vertical leg: Area = b × b." },
      { stepNumber: 4, title: "Verify Hypotenuse Square c²", instruction: "Confirm that Area(c²) = a² + b² by comparing total unit tile counts and computing c = √(a² + b²)." }
    ],
    precautions: [
      "The Pythagorean theorem is strictly valid ONLY for right-angled triangles (angle = 90°) in flat Euclidean space.",
      "Ensure hypotenuse is always identified as the longest side directly opposite the 90° right angle."
    ],
    vivaQuestions: [
      { question: "State Pythagoras Theorem in words.", answer: "In a right-angled triangle, the area of the square whose side is the hypotenuse is equal to the sum of the areas of the squares on the other two legs.", formula: "a^2 + b^2 = c^2" },
      { question: "What is a Pythagorean Triplet?", answer: "A set of three positive integers (a, b, c) that satisfy the condition a² + b² = c² (e.g., 3-4-5, 5-12-13, 6-8-10, 8-15-17)." },
      { question: "What is the historical Indian origin of this theorem?", answer: "Baudhayana formulated this rule centuries before Pythagoras in the Baudhayana Sulba Sutras (circa 800 BCE) for constructing geometric Vedic altars." }
    ]
  },
  {
    id: "normal-distribution",
    title: "Normal (Gaussian) Distribution & 68-95-99.7 Rule",
    hindiTitle: "प्रसामान्य (गॉसियन) बंटन एवं 68-95-99.7 नियम",
    subject: "mathematics",
    grades: ["Class 10", "Class 11", "Class 12"],
    category: "Probability & Statistics",
    icon: "📊",
    description: "Interactive continuous probability density function (PDF) Bell Curve. Control mean μ, standard deviation σ, and visualize the empirical 68-95-99.7% confidence intervals with live sample generation.",
    conceptFormula: "f(x) = \\frac{1}{\\sigma \\sqrt{2\\pi}} e^{-\\frac{(x - \\mu)^2}{2\\sigma^2}}, \\quad z = \\frac{x - \\mu}{\\sigma}, \\quad \\int_{-\\infty}^\\infty f(x) dx = 1",
    color: "from-cyan-500/20 to-indigo-600/10",
    accentColor: "#0284c7",
    defaultParams: {
      mean: 0,
      stdDev: 1.5,
      sampleSize: 400,
      shadeInterval: 1,
    },
    paramConfigs: [
      { key: "mean", label: "Mean Center (μ)", min: -10, max: 10, step: 1, unit: "μ", description: "Arithmetic average / center axis of symmetry of the bell curve." },
      { key: "stdDev", label: "Std Deviation (σ)", min: 0.5, max: 4.0, step: 0.25, unit: "σ", description: "Spread measure: smaller σ creates tall narrow peak; larger σ flattens curve." },
      { key: "sampleSize", label: "Sample Points (N)", min: 100, max: 1000, step: 100, unit: "pts", description: "Number of random stochastic data points drawn from N(μ, σ²)." },
      { key: "shadeInterval", label: "Shade Interval (1:1σ, 2:2σ, 3:3σ)", min: 1, max: 3, step: 1, unit: "rule", description: "1 = μ±1σ (68.3%), 2 = μ±2σ (95.4%), 3 = μ±3σ (99.7%)." },
    ],
    explanation: "The normal distribution is a continuous symmetric probability distribution shaped like a bell curve. It is the foundation of inferential statistics and the Central Limit Theorem.",
    aim: "To demonstrate the Gaussian normal distribution curve, effect of mean μ and standard deviation σ, and the empirical 68-95-99.7% rule.",
    apparatus: ["Gaussian Probability Density Function Generator", "Cartesian Curve Canvas", "Standard Deviation Interval Shader", "Stochastic Data Scatter Overlay"],
    procedure: [
      { stepNumber: 1, title: "Adjust Mean (μ)", instruction: "Shift μ left and right. Observe horizontal translation of the bell curve without altering its shape." },
      { stepNumber: 2, title: "Adjust Standard Deviation (σ)", instruction: "Increase σ and notice how the curve widens and flattens while preserving a total integral area of 1.0." },
      { stepNumber: 3, title: "Verify 1σ Confidence Interval", instruction: "Set interval to 1σ and observe that 68.27% of all data points fall within [μ - σ, μ + σ]." },
      { stepNumber: 4, title: "Verify 2σ and 3σ Intervals", instruction: "Expand to 2σ (95.45%) and 3σ (99.73%) to confirm the empirical three-sigma statistical rule." }
    ],
    precautions: [
      "Total area under the normal curve is mathematically strictly equal to 1 (100% total probability).",
      "Standard deviation σ must always be strictly positive (σ > 0); standard normal distribution has μ = 0 and σ = 1."
    ],
    vivaQuestions: [
      { question: "State the Empirical 68-95-99.7 Rule for a normal distribution.", answer: "Approximately 68.27% of data lies within 1 standard deviation of the mean (μ ± σ), 95.45% lies within 2 standard deviations (μ ± 2σ), and 99.73% lies within 3 standard deviations (μ ± 3σ)." },
      { question: "What is a Z-score and how is it calculated?", answer: "A Z-score measures how many standard deviations an observation x is from the population mean μ: Z = (x - μ) / σ.", formula: "Z = \\frac{x - \\mu}{\\sigma}" },
      { question: "What is the Central Limit Theorem?", answer: "The Central Limit Theorem states that the distribution of sample means approximates a normal distribution as sample size increases, regardless of the underlying population distribution." }
    ]
  },
];
