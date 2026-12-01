import { AISimulationSpec } from "../labTypes";

export const PHYSICS_MECHANICS_PRESETS: Record<string, AISimulationSpec> = {
  "newton's cradle": {
    id: "sim-newtons-cradle",
    topic: "Newton's Cradle & Momentum Conservation",
    title: "Newton's Cradle: Momentum & Kinetic Energy Conservation",
    hindiTitle: "न्यूटन का पालना: संवेग एवं गतिज ऊर्जा संरक्षण",
    subject: "physics",
    grade: "Class 11",
    category: "Mechanics & Collisions",
    conceptFormula: "m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2, \\quad \\frac{1}{2}m_1 u_1^2 + \\frac{1}{2}m_2 u_2^2 = \\frac{1}{2}m_1 v_1^2 + \\frac{1}{2}m_2 v_2^2",
    secondaryFormulas: [
      { label: "Coefficient of Restitution", formula: "e = \\frac{v_2 - v_1}{u_1 - u_2} = 1.00 \\text{ (Perfect Elastic)}" },
      { label: "Total Kinetic Energy", formula: "K_{\\text{total}} = \\sum \\frac{1}{2} m v_i^2" }
    ],
    simulationType: "particle_collision",
    description: "Demonstration of elastic collisions in a chain of metallic spheres, transferring momentum and energy instantly from one end to the other.",
    parameters: [
      { key: "liftedBalls", label: "Balls Lifted (Count)", min: 1, max: 3, step: 1, defaultValue: 1, unit: "balls", description: "Number of metallic balls released from the left side.", symbol: "N" },
      { key: "releaseAngle", label: "Release Angle (θ)", min: 15, max: 60, step: 5, defaultValue: 35, unit: "deg", description: "Initial release angle displacement.", symbol: "θ" },
      { key: "ballMass", label: "Sphere Mass (m)", min: 50, max: 200, step: 10, defaultValue: 100, unit: "g", description: "Mass of each identical steel ball.", symbol: "m" },
      { key: "elasticity", label: "Restitution (e)", min: 0.5, max: 1.0, step: 0.05, defaultValue: 0.98, unit: "ratio", description: "Elasticity coefficient (1.0 = zero energy dissipation).", symbol: "e" },
    ],
    liveOutputs: [
      { key: "initialVelocity", label: "Impact Velocity (v)", formulaStr: "\\sqrt{2 \\times 9.8 \\times L \\times (1 - \\cos\\theta)}", unit: "m/s", description: "Speed of colliding ball at the bottom lowest point." },
      { key: "totalMomentum", label: "Total Momentum (P)", formulaStr: "N \\times m \\times v", unit: "kg·m/s", description: "Conserved linear momentum across the collision." },
      { key: "kineticEnergy", label: "Kinetic Energy (KE)", formulaStr: "0.5 \\times N \\times m \\times v^2", unit: "J", description: "Mechanical energy transferring through the center chain." }
    ],
    cherryObservation: {
      hinglishGuide: "Waah beta! Dekho jitni balls hum left se chhodte hain (N = 2), theek utni hi balls right side se swing karti hain! Aisa isliye hota hai kyunki Momentum aur Kinetic Energy dono ko ek sath satisfy hona padta hai. Agar 1 ball double speed se nikalti toh KE match nahi karti!",
      keyRuleLaw: "Law of Conservation of Linear Momentum & Elastic Collision",
      examTrap: "Exam Trap: Why doesn't 1 ball fly out with twice the speed when 2 balls hit? Because KE = 1/2 m (2v)² = 2mv² (Double the input KE), violating the First Law of Thermodynamics!",
      whatToObserve: [
        "Jitni balls input me impact karengi, utni hi balls output me fly karengi.",
        "Middle balls stationary rehti hain aur impulse transfer media ka kaam karti hain.",
        "Angle θ badhane se impact velocity aur kinetic energy badhti hai."
      ],
      proTip: "High carbon chrome steel spheres are used in real cradles to keep elasticity e > 0.98 for long sustained cycles!"
    },
    visualTheme: {
      primaryColor: "#38bdf8",
      accentColor: "#0284c7",
      bgTheme: "slate"
    }
  },

  "projectile motion": {
    id: "sim-projectile-motion",
    topic: "Projectile Motion & 2D Kinematics",
    title: "Projectile Kinematics: Parabolic Trajectory & Flight Dynamics",
    hindiTitle: "प्रक्षेप्य गति: परवलयाकार प्रक्षेप-पथ एवं परास",
    subject: "physics",
    grade: "Class 11",
    category: "Kinematics",
    conceptFormula: "R = \\frac{u^2 \\sin 2\\theta}{g}, \\quad H = \\frac{u^2 \\sin^2\\theta}{2g}, \\quad T = \\frac{2u \\sin\\theta}{g}",
    secondaryFormulas: [
      { label: "Equation of Parabolic Path", formula: "y = x \\tan\\theta - \\frac{g x^2}{2 u^2 \\cos^2\\theta}" },
      { label: "Maximum Range Angle", formula: "\\theta_{\\text{max}} = 45^\\circ \\implies R_{\\text{max}} = \\frac{u^2}{g}" }
    ],
    simulationType: "projectile_kinetics",
    description: "Launch a projectile at various speeds and launch angles under gravity, displaying real-time parabolic flight path, velocity vectors (v_x, v_y), apex height, and range.",
    parameters: [
      { key: "initialSpeed", label: "Launch Speed (u)", min: 10, max: 60, step: 2, defaultValue: 30, unit: "m/s", description: "Initial muzzle velocity of projectile.", symbol: "u" },
      { key: "launchAngle", label: "Launch Angle (θ)", min: 15, max: 80, step: 5, defaultValue: 45, unit: "deg", description: "Angle of elevation above horizontal ground.", symbol: "θ" },
      { key: "gravity", label: "Gravity (g)", min: 1.6, max: 24.8, step: 0.2, defaultValue: 9.8, unit: "m/s²", description: "Gravitational acceleration (Earth 9.8, Moon 1.6, Mars 3.7, Jupiter 24.8).", symbol: "g" },
      { key: "airDrag", label: "Air Resistance (Toggle)", min: 0, max: 1, step: 1, defaultValue: 0, unit: "state", description: "Enable aerodynamic quadratic air drag.", symbol: "C_d" },
    ],
    liveOutputs: [
      { key: "horizontalRange", label: "Horizontal Range (R)", formulaStr: "(u^2 \\times \\sin(2\\theta)) / g", unit: "m", description: "Total distance traveled along the x-axis." },
      { key: "maxHeight", label: "Maximum Height (H_max)", formulaStr: "(u^2 \\times \\sin^2\\theta) / (2 \\times g)", unit: "m", description: "Peak vertical elevation at the trajectory vertex." },
      { key: "timeOfFlight", label: "Time of Flight (T)", formulaStr: "(2 \\times u \\times \\sin\\theta) / g", unit: "s", description: "Total duration from launch to ground impact." }
    ],
    cherryObservation: {
      hinglishGuide: "Great observation beta! Angle θ = 45° par Range maximum (R_max) hoti hai kyunki sin(2 × 45°) = sin(90°) = 1! Aur complementary angles par (jaise 30° aur 60°) Range bilkul EXACT SAME hoti hai, bas 60° par ball zyada upar (Higher H) jaati hai!",
      keyRuleLaw: "Galileo's Two-Dimensional Kinematic Independence Principle",
      examTrap: "Crucial Fact: Highest point (apex) par vertical velocity v_y = 0 hoti hai, lekin horizontal velocity v_x = u cos(θ) aur acceleration a = g downward hamesha non-zero rehte hain!",
      whatToObserve: [
        "Horizontal velocity component v_x constant rehta hai (no air resistance case).",
        "30° and 60° launch angles yield identical landing distance (R).",
        "Moon par gravity g = 1.6 m/s² hone se range lagbhag 6 guna (6x) badh jaati hai!"
      ],
      proTip: "In sports like javelin or shotput, athletes launch at ~38°-42° instead of 45° because release height is above ground level!"
    },
    visualTheme: {
      primaryColor: "#8b5cf6",
      accentColor: "#7c3aed",
      bgTheme: "dark"
    }
  },

  "friction surfaces": {
    id: "sim-friction-surfaces",
    topic: "Friction on Different Surfaces",
    title: "Friction Bench: Surface Roughness & Resistance",
    hindiTitle: "घर्षण बल: सतह की प्रकृति एवं गति प्रतिरोध",
    subject: "physics",
    grade: "Class 8",
    category: "Mechanics & Forces",
    conceptFormula: "f_k = \\mu_k \\cdot N, \\quad N = m \\cdot g, \\quad F_{\\text{net}} = F - f_k = m \\cdot a",
    secondaryFormulas: [
      { label: "Limiting Static Friction", formula: "f_s^{\\text{max}} = \\mu_s \\cdot N" },
      { label: "Rolling vs Sliding Friction", formula: "f_{\\text{rolling}} \\ll f_{\\text{sliding}}" }
    ],
    simulationType: "friction_mechanics",
    description: "Slide a test block over various horizontal surfaces (Smooth Glass, Polished Wood, Coarse Sandpaper, Lubricated Oil) to compare frictional resistance forces.",
    parameters: [
      { key: "surfaceType", label: "Surface (1:Glass, 2:Wood, 3:Sandpaper, 4:Oil)", min: 1, max: 4, step: 1, defaultValue: 2, unit: "surface", description: "Texture and material of the horizontal test bench.", symbol: "Surface" },
      { key: "blockMass", label: "Block Mass (m)", min: 100, max: 1000, step: 100, defaultValue: 400, unit: "g", description: "Mass of the wooden test block placed on the track.", symbol: "m" },
      { key: "pullForce", label: "Applied Pull Force (F)", min: 0, max: 12, step: 0.5, defaultValue: 3.5, unit: "N", description: "Tension force exerted by pulling spring dynamometer.", symbol: "F" },
      { key: "motionType", label: "Mode (1:Sliding, 0:Rolling)", min: 0, max: 1, step: 1, defaultValue: 1, unit: "mode", description: "Flat sliding contact vs rolling ball bearings.", symbol: "Mode" },
    ],
    liveOutputs: [
      { key: "frictionForce", label: "Friction Force (f)", formulaStr: "\\mu \\times (m / 1000) \\times 9.8", unit: "N", description: "Opposing frictional force resisting motion." },
      { key: "normalForce", label: "Normal Reaction (N)", formulaStr: "(m / 1000) \\times 9.8", unit: "N", description: "Perpendicular contact force exerted by surface." },
      { key: "acceleration", label: "Block Acceleration (a)", formulaStr: "Math.max(0, (F - f) / (m / 1000))", unit: "m/s²", description: "Forward acceleration of the block across the bench." }
    ],
    cherryObservation: {
      hinglishGuide: "Observe karo beta! Sandpaper par interlocking bohot zyada hoti hai isliye friction force (f) maximum hota hai! Jab hum surface par oil ya lubricant lagate hain, toh irregularities fill ho jaati hain aur friction drastically kam ho jaata hai! Rolling mode select karne par friction aur bhi kam ho jata hai!",
      keyRuleLaw: "Amontons' Laws of Friction & Interlocking Microscopic Irregularities",
      examTrap: "Common Mistake: Friction does NOT depend on the contact area! Chahe block ko flat rakho ya side par khada karo, friction force exactly same rehta hai kyunki Normal force aur friction coefficient μ same hain!",
      whatToObserve: [
        "Mass (m) badhane se normal force N badhta hai aur friction force bhi badhta hai.",
        "Applied force jab limiting friction se zyada hota hai, tabhi block accelerate karta hai.",
        "Rolling friction is much smaller than sliding friction, which is why wheels and ball bearings were invented!"
      ],
      proTip: "Shoe soles and vehicle tyres have deep treads specifically designed to INCREASE friction with the ground and prevent slipping!"
    },
    visualTheme: {
      primaryColor: "#10b981",
      accentColor: "#f59e0b",
      bgTheme: "slate"
    }
  },

  "vector addition": {
    id: "sim-vector-addition",
    topic: "Vector Addition & Resolution",
    title: "Interactive Vector Addition Lab: Head-to-Tail Method",
    hindiTitle: "सदिश योग: शीर्ष-से-पूंछ एवं समान्तर चतुर्भुज विधि",
    subject: "physics",
    grade: "Class 11",
    category: "Vectors & Kinematics",
    conceptFormula: "\\vec{R} = \\vec{A} + \\vec{B}, \\quad R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}",
    secondaryFormulas: [
      { label: "Angle of Resultant", formula: "\\tan\\alpha = \\frac{B\\sin\\theta}{A + B\\cos\\theta}" },
      { label: "Horizontal Component", formula: "R_x = A_x + B_x = A\\cos\\theta_A + B\\cos\\theta_B" },
      { label: "Vertical Component", formula: "R_y = A_y + B_y = A\\sin\\theta_A + B\\sin\\theta_B" }
    ],
    simulationType: "vector_addition",
    description: "Interactively add vectors using the Head-to-Tail Triangle and Parallelogram laws. Adjust vector lengths and direction angles to watch the resultant vector vectorially update in real time.",
    parameters: [
      { key: "vectorAMag", label: "Magnitude of Vector A (|A|)", min: 10, max: 100, step: 5, defaultValue: 50, unit: "units", description: "Length of primary vector A.", symbol: "|A|" },
      { key: "vectorAAngle", label: "Angle of Vector A (θ_A)", min: 0, max: 360, step: 5, defaultValue: 0, unit: "deg", description: "Counter-clockwise angle of Vector A from positive X-axis.", symbol: "θ_A" },
      { key: "vectorBMag", label: "Magnitude of Vector B (|B|)", min: 10, max: 100, step: 5, defaultValue: 45, unit: "units", description: "Length of secondary vector B.", symbol: "|B|" },
      { key: "vectorBAngle", label: "Angle of Vector B (θ_B)", min: 0, max: 360, step: 5, defaultValue: 60, unit: "deg", description: "Counter-clockwise angle of Vector B from positive X-axis.", symbol: "θ_B" }
    ],
    liveOutputs: [
      { key: "resultantMag", label: "Resultant Magnitude (|R|)", formulaStr: "Math.sqrt(Rx*Rx + Ry*Ry).toFixed(1)", unit: "units", description: "True geometric magnitude of resultant vector R = A + B." },
      { key: "resultantAngle", label: "Resultant Direction (θ_R)", formulaStr: "((Math.atan2(Ry, Rx) * 180 / Math.PI + 360) % 360).toFixed(1)", unit: "deg", description: "Direction angle of R measured from positive X-axis." },
      { key: "dotProduct", label: "Scalar Dot Product (A · B)", formulaStr: "(Ax*Bx + Ay*By).toFixed(1)", unit: "units²", description: "Dot product representing projections of vectors." }
    ],
    cherryObservation: {
      hinglishGuide: "Arrey beta dhyan se dekho! Vectors ko regular numbers ki tarah seedha (50 + 45 = 95) add nahi karte! Agar dono vectors same direction me hain (θ = 0°), toh resultant MAXIMUM (A + B = 95) hota hai. Par agar opposite direction me hain (θ = 180°), toh resultant MINIMUM (|A - B| = 5) ho jata hai! Head-to-tail method me Vector B ki tail ko Vector A ke head par rakho!",
      keyRuleLaw: "Triangle Law & Parallelogram Law of Vector Addition",
      examTrap: "NEET / JEE Trap: Jab do equal vectors ke beech ka angle θ = 120° hota hai, toh unka resultant exactly unhi ke magnitude ke barabar hota hai (|R| = |A| = |B|)! Isse exam me instant direct solve karo!",
      whatToObserve: [
        "Angle θ_B badlao: dekho kaise Resultant arrow dynamically rotate aur expand/shrink hota hai.",
        "Jab angle 90° hota hai, Pythagoras theorem lagti hai: R = √(A² + B²).",
        "Green/cyan colored Vector A aur rose-colored Vector B ka combined effect golden/emerald resultant arrow dikhata hai."
      ],
      proTip: "Physics me Displacement, Velocity, Force aur Momentum sabhi vectors hain aur isi mathematical law ko follow karte hain!"
    },
    visualTheme: {
      primaryColor: "#38bdf8",
      accentColor: "#f43f5e",
      bgTheme: "dark"
    }
  },

  "kepler's planetary laws": {
    id: "sim-kepler-orbit",
    topic: "Kepler's Laws & Planetary Orbits",
    title: "Kepler's Planetary Laws: Elliptical Orbits & Equal Areas",
    hindiTitle: "केप्लर के ग्रहीय नियम: दीर्घवृत्ताकार कक्षा एवं कक्षीय चाल",
    subject: "physics",
    grade: "Class 11",
    category: "Gravitation & Astrophysics",
    conceptFormula: "T^2 = \\frac{4\\pi^2}{G M} a^3, \\quad \\frac{dA}{dt} = \\frac{L}{2m} = \\text{Constant}",
    secondaryFormulas: [
      { label: "1st Law (Law of Orbits)", formula: "r(\\theta) = \\frac{a(1 - e^2)}{1 + e\\cos\\theta}" },
      { label: "2nd Law (Law of Areas)", formula: "\\Delta A = \\frac{1}{2} r^2 \\Delta\\theta" },
      { label: "Conservation of Angular Momentum", formula: "r_p v_p = r_a v_a" }
    ],
    simulationType: "kepler_orbit",
    description: "Simulate planetary motion around a massive central star according to Kepler's Three Laws. Verify elliptical path, swept area invariance, and T² ∝ a³ harmonic law.",
    parameters: [
      { key: "semiMajorAxis", label: "Semi-Major Axis (a)", min: 1, max: 5, step: 0.5, defaultValue: 2.5, unit: "AU", description: "Average distance of planet from central star.", symbol: "a" },
      { key: "eccentricity", label: "Orbital Eccentricity (e)", min: 0, max: 0.8, step: 0.05, defaultValue: 0.45, unit: "ratio", description: "0 = perfect circle, higher = stretched ellipse.", symbol: "e" },
      { key: "starMass", label: "Central Star Mass (M)", min: 0.5, max: 3.0, step: 0.25, defaultValue: 1.0, unit: "M☉", description: "Mass of the central gravitational attractor.", symbol: "M" }
    ],
    liveOutputs: [
      { key: "orbitalPeriod", label: "Orbital Period (T)", formulaStr: "Math.sqrt(Math.pow(a, 3) / starMass).toFixed(2)", unit: "Years", description: "Time taken for 1 complete revolution (Kepler's 3rd Law)." },
      { key: "perihelionSpeed", label: "Max Speed at Perihelion (v_max)", formulaStr: "(29.8 * Math.sqrt((1+e)/(1-e)) / Math.sqrt(a)).toFixed(1)", unit: "km/s", description: "Fastest speed when closest to the star." },
      { key: "aphelionSpeed", label: "Min Speed at Aphelion (v_min)", formulaStr: "(29.8 * Math.sqrt((1-e)/(1+e)) / Math.sqrt(a)).toFixed(1)", unit: "km/s", description: "Slowest speed when farthest from the star." }
    ],
    cherryObservation: {
      hinglishGuide: "Kepler ke 3 niyam gravitation ki jaan hain! 1st Law: Har planet circular nahi, balki Elliptical orbit me ghumta hai jiske ek focus par Sun hota hai! 2nd Law: Planet Sun ke jitna paas (Perihelion) aata hai, uski speed utni hi tez ho jati hai taaki equal time me equal area sweep kar sake! 3rd Law: Planet Sun se jitna door hoga, uska saal (T) utna hi lamba hoga (T² ∝ a³)!",
      keyRuleLaw: "Kepler's Three Laws of Planetary Motion & Newton's Law of Universal Gravitation",
      examTrap: "JEE Trap: Areal velocity (dA/dt) constant isliye rehti hai kyunki Gravitational force hamesha Sun ke center ki taraf act karta hai (Central Force), jisse planet par Torque τ = 0 hota hai aur Angular Momentum L conserve rehta hai!",
      whatToObserve: [
        "Eccentricity 'e' ko 0 karo: Orbit bilkul circular ho jayegi aur planet ki speed uniform ho jayegi.",
        "Eccentricity 'e' badhao: Dekho jab planet Sun ke paas se guzarta hai toh kitni tezi se accelerate karta hai!",
        "Shaded sweep sectors har equal interval me equal surface area demonstrate karte hain."
      ],
      proTip: "Halley's Comet bohot high eccentricity (e = 0.967) follow karta hai, isliye 76 saal me se sirf kuch mahine Sun ke paas dikhta hai!"
    },
    visualTheme: {
      primaryColor: "#f59e0b",
      accentColor: "#38bdf8",
      bgTheme: "dark"
    }
  },

  "simple pendulum shm": {
    id: "sim-pendulum-shm",
    topic: "Simple Pendulum & Harmonic Motion",
    title: "Simple Harmonic Motion: Simple Pendulum Lab",
    hindiTitle: "सरल लोलक: सरल आवर्त गति एवं ऊर्जा संरक्षण",
    subject: "physics",
    grade: "Class 11",
    category: "Oscillations & SHM",
    conceptFormula: "T = 2\\pi \\sqrt{\\frac{L}{g}}, \\quad \\theta(t) = \\theta_0 \\cos\\left(\\sqrt{\\frac{g}{L}} t\\right)",
    secondaryFormulas: [
      { label: "Restoring Force", formula: "F_{\\text{restoring}} = -m g \\sin\\theta \\approx -m g \\left(\\frac{x}{L}\\right)" },
      { label: "Total Energy Conservation", formula: "E = K + U = \\frac{1}{2} m v^2 + m g L(1 - \\cos\\theta) = \\text{Constant}" },
      { label: "Maximum Speed at Mean Position", formula: "v_{\\text{max}} = \\sqrt{2 g L (1 - \\cos\\theta_0)}" }
    ],
    simulationType: "pendulum_shm",
    description: "Investigate simple harmonic oscillations of a pendulum bob. Verify how time period depends strictly on string length L and gravity g, completely independent of bob mass m.",
    parameters: [
      { key: "pendulumLength", label: "Pendulum Length (L)", min: 0.5, max: 3.0, step: 0.25, defaultValue: 1.5, unit: "m", description: "Length of the suspension cord.", symbol: "L" },
      { key: "initialAngle", label: "Initial Amplitude (θ₀)", min: 5, max: 45, step: 5, defaultValue: 20, unit: "deg", description: "Release angle from vertical.", symbol: "θ₀" },
      { key: "gravityAcc", label: "Gravitational Acceleration (g)", min: 1.6, max: 24.8, step: 0.5, defaultValue: 9.8, unit: "m/s²", description: "Gravity field (9.8 Earth, 1.6 Moon, 24.8 Jupiter).", symbol: "g" },
      { key: "bobMass", label: "Bob Mass (m)", min: 0.1, max: 2.0, step: 0.1, defaultValue: 0.5, unit: "kg", description: "Mass of the suspended spherical bob.", symbol: "m" }
    ],
    liveOutputs: [
      { key: "timePeriod", label: "Time Period (T)", formulaStr: "(2 * Math.PI * Math.sqrt(L / g)).toFixed(2)", unit: "s", description: "Time taken for one full to-and-fro cycle." },
      { key: "frequency", label: "Oscillation Frequency (f)", formulaStr: "(1 / (2 * Math.PI * Math.sqrt(L / g))).toFixed(2)", unit: "Hz", description: "Number of oscillations completed per second." },
      { key: "maxSpeed", label: "Max Speed at Center (v_max)", formulaStr: "Math.sqrt(2 * g * L * (1 - Math.cos(theta0Rad))).toFixed(2)", unit: "m/s", description: "Peak kinetic velocity passing through lowest mean point." }
    ],
    cherryObservation: {
      hinglishGuide: "Arrey beta dhyan se dekho! Pendulum ka time period (T) sirf aur sirf do cheezon par depend karta hai: Length (L) aur Gravity (g)! Bob ka Mass chahe 10 gram ho ya 10 kilogram, time period par 1% bhi farq nahi padta! Mean position (center) par Kinetic Energy maximum aur Potential Energy zero hoti hai, jabki extreme points par Kinetic zero aur Potential maximum ho jati hai!",
      keyRuleLaw: "Simple Harmonic Motion & Conservation of Mechanical Energy",
      examTrap: "Viva / Board Trap: Agar pendulum clock ko garmiyon me dekhein, toh thermal expansion ki wajah se string length L badh jaati hai, jisse Time Period T badh jata hai aur clock SLOW chalne lagti hai (loses time)!",
      whatToObserve: [
        "Length 'L' 4 times karne par Time Period theek DUGNA (2x) ho jata hai (T ∝ √L).",
        "Gravity 'g' ko 1.6 (Moon) par set karo: Pendulum bohot slow motion me swing karega.",
        "Center par velocity vector green arrow maximum hota hai aur extremes par flip karta hai."
      ],
      proTip: "Seconds Pendulum ki length Earth par theek 0.994 meter (approx 1 meter) hoti hai jiska time period theek 2 seconds hota hai!"
    },
    visualTheme: {
      primaryColor: "#38bdf8",
      accentColor: "#10b981",
      bgTheme: "dark"
    }
  },
};
