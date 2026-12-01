import { LabExperiment } from "../labTypes";

export const PHYSICS_MECHANICS_EXPERIMENTS: LabExperiment[] = [
  {
    id: "pendulum-motion",
    title: "Simple Harmonic Pendulum & Energy Exchange",
    hindiTitle: "सरल लोलक और ऊर्जा संरक्षण",
    subject: "physics",
    grades: ["Class 6", "Class 7", "Class 8", "Class 9", "Class 11"],
    category: "Mechanics & Oscillations",
    icon: "⏱️",
    description: "Adjust length and gravity to see real-time time-period oscillation curves, Kinetic vs Potential Energy bars, and phase space.",
    conceptFormula: "T = 2\\pi \\sqrt{\\frac{L}{g}}, \\quad E_{\\text{total}} = \\text{KE} + \\text{PE} = \\text{constant}",
    color: "from-indigo-500/20 to-violet-600/10",
    accentColor: "#4f46e5",
    defaultParams: {
      length: 100, // cm
      gravity: 9.8, // m/s² (Earth)
      angle: 20, // initial amplitude degrees
    },
    paramConfigs: [
      { key: "length", label: "String Length (L)", min: 40, max: 200, step: 5, unit: "cm", description: "Effective length from suspension point to center of mass of bob." },
      { key: "gravity", label: "Gravitational Acceleration (g)", min: 1.6, max: 25, step: 0.2, unit: "m/s²", description: "Planetary gravity: Moon=1.62, Mars=3.7, Earth=9.8, Jupiter=24.8." },
      { key: "angle", label: "Initial Amplitude (θ₀)", min: 5, max: 45, step: 1, unit: "°", description: "Initial release angle from equilibrium vertical." },
    ],
    explanation: "The period of a simple pendulum depends only on string length L and acceleration due to gravity g. Total mechanical energy is conserved, transforming between KE and PE.",
    aim: "To measure the time period of oscillation for different lengths (L) and calculate acceleration due to gravity (g = 4π²L / T²).",
    apparatus: ["Rigid Stand with Clamp", "Metallic Bob with Hook", "Inextensible Thread", "Vernier Calipers / Meter Scale", "Stopwatch"],
    procedure: [
      { stepNumber: 1, title: "Set Pendulum Length", instruction: "Tie thread to stand so distance from point of suspension to bob center is L = 100 cm." },
      { stepNumber: 2, title: "Displace by Small Angle", instruction: "Displace bob sideways by small angle (< 20°) and release gently without push." },
      { stepNumber: 3, title: "Time 20 Oscillations", instruction: "Start stopwatch as bob passes mean position. Record time taken for 20 complete oscillations." },
      { stepNumber: 4, title: "Calculate Period T", instruction: "Divide time by 20 to get period T. Repeat for L = 80, 100, 120, 140 cm." }
    ],
    precautions: [
      "Keep amplitude angle small (< 20°) so that sin(θ) ≈ θ holds true.",
      "Oscillations must be strictly planar and non-elliptical.",
      "Use inextensible thread with negligible mass."
    ],
    vivaQuestions: [
      { question: "Why does the time period not depend on the mass of the bob?", answer: "Because both gravitational force and inertial mass are proportional to mass, cancelling out in the equation of motion d²θ/dt² + (g/L)θ = 0." },
      { question: "What is a Seconds Pendulum?", answer: "A pendulum whose time period of complete oscillation is exactly 2.0 seconds (taking 1 second for each half-swing). Its length on Earth is ~99.4 cm." },
      { question: "Where is the kinetic energy maximum during a swing?", answer: "At the lowest mean position (equilibrium), where velocity is maximum and height/potential energy is zero." }
    ]
  },
  {
    id: "newtons-cradle",
    title: "Newton's Cradle: Momentum & Energy Conservation",
    hindiTitle: "न्यूटन का पालना: संवेग एवं गतिज ऊर्जा संरक्षण",
    subject: "physics",
    grades: ["Class 9", "Class 11"],
    category: "Mechanics & Collisions",
    icon: "🎱",
    description: "Demonstration of elastic collisions in a chain of metallic spheres, transferring momentum and energy instantly from one end to the other.",
    conceptFormula: "m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2, \\quad \\frac{1}{2}m_1 u_1^2 + \\frac{1}{2}m_2 u_2^2 = \\frac{1}{2}m_1 v_1^2 + \\frac{1}{2}m_2 v_2^2",
    color: "from-sky-500/20 to-cyan-600/10",
    accentColor: "#0284c7",
    defaultParams: {
      liftedBalls: 1,
      releaseAngle: 35,
      ballMass: 100,
      elasticity: 0.98,
    },
    paramConfigs: [
      { key: "liftedBalls", label: "Balls Lifted (Count)", min: 1, max: 3, step: 1, unit: "balls", description: "Number of metallic balls released from the left side." },
      { key: "releaseAngle", label: "Release Angle (θ)", min: 15, max: 60, step: 5, unit: "deg", description: "Initial release angle displacement." },
      { key: "ballMass", label: "Sphere Mass (m)", min: 50, max: 200, step: 10, unit: "g", description: "Mass of each identical steel ball." },
      { key: "elasticity", label: "Restitution (e)", min: 0.5, max: 1.0, step: 0.05, unit: "ratio", description: "Elasticity coefficient (1.0 = zero energy dissipation)." },
    ],
    explanation: "When N balls are lifted and released, exactly N balls fly out from the opposite end with equal velocity to simultaneously conserve linear momentum (P) and kinetic energy (KE).",
    aim: "To demonstrate the simultaneous conservation of momentum and kinetic energy during 1D elastic collisions in a multi-body cradle system.",
    apparatus: ["Newton's Cradle Frame (5 hardened steel spheres)", "Bifilar Nylon Suspensions", "Protractor Arc Scale", "High-speed Photo-gate Timer"],
    procedure: [
      { stepNumber: 1, title: "Align Suspended Spheres", instruction: "Ensure all 5 steel spheres touch in a straight horizontal line at equilibrium." },
      { stepNumber: 2, title: "Release 1 Ball", instruction: "Displace 1 ball by angle 35° and release. Observe that exactly 1 ball ejects on right side." },
      { stepNumber: 3, title: "Release 2 Balls", instruction: "Displace 2 balls together and release. Notice exactly 2 balls eject from right side." },
      { stepNumber: 4, title: "Measure Impact Speed", instruction: "Calculate velocity at impact v = √(2gL(1 - cos θ)) and verify energy conservation." }
    ],
    precautions: [
      "Ensure spheres are suspended bifilarly so motion remains in a single vertical plane.",
      "Release balls smoothly without imparting any initial lateral spin."
    ],
    vivaQuestions: [
      { question: "Why don't 2 balls colliding eject 1 ball at double speed?", answer: "Because if 1 ball ejected at 2v, KE would be 1/2 m(2v)² = 2mv² (twice the initial energy), violating the Law of Conservation of Energy." },
      { question: "What is coefficient of restitution (e) for a perfectly elastic collision?", answer: "e = 1.0, meaning relative velocity of separation equals relative velocity of approach.", formula: "e = \\frac{v_2 - v_1}{u_1 - u_2} = 1.0" },
      { question: "Why are high-carbon steel balls used in Newton's Cradle?", answer: "Hardened steel minimizes internal viscoelastic damping and plastic deformation during high impact contact." }
    ]
  },
  {
    id: "ideal-gas-piston",
    title: "Kinetic Gas Theory: Piston Chamber & P-V Equation",
    hindiTitle: "आदर्श गैस नियम: पिस्टन कक्ष एवं P-V अवस्था समीकरण",
    subject: "physics",
    grades: ["Class 11"],
    category: "Thermodynamics",
    icon: "💨",
    description: "Gas particles colliding with container walls inside an interactive cylinder piston, demonstrating pressure, temperature, and volume relationships.",
    conceptFormula: "P V = n R T, \\quad P = \\frac{1}{3} \\frac{N m}{V} v_{\\text{rms}}^2, \\quad v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}",
    color: "from-red-500/20 to-orange-600/10",
    accentColor: "#dc2626",
    defaultParams: {
      temperature: 300,
      chamberVolume: 5,
      moleCount: 1.0,
      gasType: 1,
    },
    paramConfigs: [
      { key: "temperature", label: "Temperature (T)", min: 100, max: 600, step: 25, unit: "K", description: "Absolute thermodynamic temperature in Kelvin." },
      { key: "chamberVolume", label: "Chamber Volume (V)", min: 2, max: 10, step: 0.5, unit: "L", description: "Volume controlled by movable top piston." },
      { key: "moleCount", label: "Gas Amount (n)", min: 0.5, max: 3.0, step: 0.5, unit: "mol", description: "Quantity of gas molecules enclosed." },
      { key: "gasType", label: "Gas Molecule (1:He, 2:N₂, 3:CO₂)", min: 1, max: 3, step: 1, unit: "type", description: "Molar mass of chosen gas species (4, 28, 44 g/mol)." },
    ],
    explanation: "Gas pressure originates from elastic particle collisions against container walls. Decreasing volume increases collision frequency (Boyle's Law), while raising temperature increases average molecular kinetic energy.",
    aim: "To verify the Ideal Gas Law (PV = nRT) and Boyle's isothermal relationship (P ∝ 1/V) in an enclosed cylinder with a movable piston.",
    apparatus: ["Cylinder Piston Chamber with Calibrated Volume Scale", "Bourdon Pressure Gauge", "Digital Thermostat Heater & Thermometer", "Enclosed Pure Helium / Nitrogen Gas"],
    procedure: [
      { stepNumber: 1, title: "Set Initial State", instruction: "Enclose 1.0 mol of gas at T = 300 K and V = 5.0 L. Record baseline pressure P = 498.8 kPa." },
      { stepNumber: 2, title: "Compress Piston (Isothermal)", instruction: "Push piston down to V = 2.5 L keeping T constant. Observe pressure double to ~997 kPa (Boyle's Law)." },
      { stepNumber: 3, title: "Heat the Chamber (Isochoric)", instruction: "Fix piston at V = 5.0 L and raise temperature to T = 600 K. Observe pressure double with temperature." },
      { stepNumber: 4, title: "Compare Gas Species Speeds", instruction: "Switch between Helium (M=4) and CO₂ (M=44) to observe root-mean-square velocity variation (v_rms ∝ 1/√M)." }
    ],
    precautions: [
      "Always convert temperatures to absolute Kelvin scale (K = °C + 273.15).",
      "Compress piston slowly to allow heat dissipation for true isothermal conditions."
    ],
    vivaQuestions: [
      { question: "State Boyle's Law.", answer: "At constant temperature, the pressure of a given mass of an ideal gas is inversely proportional to its volume.", formula: "P \\propto \\frac{1}{V} \\implies P V = \\text{constant}" },
      { question: "What is Root Mean Square velocity (v_rms)?", answer: "The square root of the mean of squares of velocities of all gas molecules, directly proportional to square root of absolute temperature.", formula: "v_{\\text{rms}} = \\sqrt{\\frac{3 R T}{M}}" },
      { question: "Under what conditions do real gases behave like ideal gases?", answer: "At HIGH temperatures and LOW pressures, where intermolecular attractive forces and molecular volume become negligible." }
    ]
  },
  {
    id: "projectile-motion",
    title: "Projectile Kinematics: Parabolic Trajectory & Flight",
    hindiTitle: "प्रक्षेप्य गति: परवलयाकार प्रक्षेप-पथ एवं परास",
    subject: "physics",
    grades: ["Class 11"],
    category: "Kinematics",
    icon: "🎯",
    description: "Launch a projectile at various speeds and angles under gravity, displaying real-time parabolic flight path, velocity vectors, apex height, and horizontal range.",
    conceptFormula: "R = \\frac{u^2 \\sin 2\\theta}{g}, \\quad H = \\frac{u^2 \\sin^2\\theta}{2g}, \\quad T = \\frac{2u \\sin\\theta}{g}",
    color: "from-purple-500/20 to-indigo-600/10",
    accentColor: "#7c3aed",
    defaultParams: {
      initialSpeed: 30,
      launchAngle: 45,
      gravity: 9.8,
      airDrag: 0,
    },
    paramConfigs: [
      { key: "initialSpeed", label: "Launch Speed (u)", min: 10, max: 60, step: 2, unit: "m/s", description: "Initial muzzle velocity of projectile." },
      { key: "launchAngle", label: "Launch Angle (θ)", min: 15, max: 80, step: 5, unit: "deg", description: "Angle of elevation above horizontal ground." },
      { key: "gravity", label: "Gravity (g)", min: 1.6, max: 24.8, step: 0.2, unit: "m/s²", description: "Planetary gravity: Moon 1.6, Mars 3.7, Earth 9.8, Jupiter 24.8." },
      { key: "airDrag", label: "Air Resistance (Toggle)", min: 0, max: 1, step: 1, unit: "state", description: "Toggle aerodynamic air resistance drag." },
    ],
    explanation: "Two-dimensional projectile motion decomposes into uniform horizontal motion (v_x = u cos θ) and uniformly accelerated vertical motion (v_y = u sin θ - gt), producing a parabolic trajectory.",
    aim: "To demonstrate 2D projectile kinematics, verify the parabolic trajectory equation, and show maximum range occurs at launch angle θ = 45°.",
    apparatus: ["Spring-loaded Projectile Launcher", "Angle Protractor Base", "Steel Ball Projectile", "Impact Sand Trap / Electronic Target Sensor Pad", "Photo-gate Muzzle Velocity Sensor"],
    procedure: [
      { stepNumber: 1, title: "Set Launch Angle to 45°", instruction: "Set launcher elevation angle θ = 45° and initial speed u = 30 m/s." },
      { stepNumber: 2, title: "Fire Projectile & Record Landing", instruction: "Launch projectile and measure landing horizontal range R on the ground sensor pad." },
      { stepNumber: 3, title: "Test Complementary Angles", instruction: "Launch at 30° and 60°. Observe that complementary angles (θ and 90°-θ) yield identical horizontal ranges." },
      { stepNumber: 4, title: "Analyze Gravity Effect", instruction: "Switch planetary gravity to Moon (1.6 m/s²) and note that Range increases ~6x." }
    ],
    precautions: [
      "Ensure launcher base is level with ground surface before firing.",
      "Clear the flight path of obstacles and wear safety goggles."
    ],
    vivaQuestions: [
      { question: "Why is the trajectory of a projectile parabolic?", answer: "Eliminating time t between x = (u cos θ)t and y = (u sin θ)t - 1/2 gt² yields y = x tan θ - (g x²) / (2 u² cos² θ), which is a quadratic equation in x.", formula: "y = x\\tan\\theta - \\frac{g x^2}{2 u^2 \\cos^2\\theta}" },
      { question: "What is the velocity and acceleration at the highest point (apex)?", answer: "At the peak, vertical velocity v_y = 0, horizontal velocity v_x = u cos θ, and acceleration is strictly g downward.", formula: "v_{\\text{apex}} = u \\cos\\theta, \\quad a = -g\\hat{j}" },
      { question: "Why do complementary launch angles (e.g. 30° and 60°) produce the same range?", answer: "Because sin(2(90°-θ)) = sin(180°-2θ) = sin(2θ), keeping the range formula value identical.", formula: "R(\\theta) = R(90^\\circ - \\theta)" }
    ]
  },
  {
    id: "friction-surfaces",
    title: "Friction Bench: Surface Roughness & Resistance",
    hindiTitle: "घर्षण बल: सतह की प्रकृति एवं गति प्रतिरोध",
    subject: "physics",
    grades: ["Class 6", "Class 8", "Class 9", "Class 11"],
    category: "Mechanics & Forces",
    icon: "🛹",
    description: "Pull a weighted block across glass, polished wood, sandpaper, and oiled tracks to quantify static/kinetic friction and normal force.",
    conceptFormula: "f_k = \\mu_k \\cdot N, \\quad N = m \\cdot g, \\quad F_{\\text{net}} = F - f_k",
    color: "from-emerald-500/20 to-amber-600/10",
    accentColor: "#10b981",
    defaultParams: {
      surfaceType: 2,
      blockMass: 400,
      pullForce: 3.5,
      motionType: 1,
    },
    paramConfigs: [
      { key: "surfaceType", label: "Surface (1:Glass, 2:Wood, 3:Sandpaper, 4:Oil)", min: 1, max: 4, step: 1, unit: "surface", description: "Texture and material of the horizontal test bench." },
      { key: "blockMass", label: "Block Mass (m)", min: 100, max: 1000, step: 100, unit: "g", description: "Mass of the wooden test block placed on the track." },
      { key: "pullForce", label: "Applied Pull Force (F)", min: 0, max: 12, step: 0.5, unit: "N", description: "Tension force exerted by pulling spring dynamometer." },
      { key: "motionType", label: "Mode (1:Sliding, 0:Rolling)", min: 0, max: 1, step: 1, unit: "mode", description: "Flat sliding contact vs rolling ball bearings." },
    ],
    explanation: "Friction arises from microscopic interlocking irregularities between contact surfaces. Frictional force is directly proportional to normal force and independent of apparent contact area.",
    aim: "To measure the frictional resistance for different contact surfaces and verify that rolling friction is significantly less than sliding friction.",
    apparatus: ["Horizontal Friction Track", "Wooden Block with Hook", "Spring Balance (0-10 N)", "Surfaces: Glass, Wood, Sandpaper", "Lubricating Oil", "Cylindrical Rollers"],
    procedure: [
      { stepNumber: 1, title: "Weigh the Block", instruction: "Record mass m of block and place horizontally on the wooden track." },
      { stepNumber: 2, title: "Pull with Spring Balance", instruction: "Pull horizontally and note maximum reading just before block starts moving (Limiting Static Friction)." },
      { stepNumber: 3, title: "Measure Kinetic Friction", instruction: "Keep block sliding at uniform speed and note the steady balance reading." },
      { stepNumber: 4, title: "Compare with Sandpaper & Rollers", instruction: "Test on sandpaper track (high friction) and on cylindrical rollers (very low rolling friction)." }
    ],
    precautions: [
      "The pull force must be applied strictly horizontal to the test track.",
      "Ensure surfaces are dry and clean before testing each material condition."
    ],
    vivaQuestions: [
      { question: "Why is rolling friction smaller than sliding friction?", answer: "Because during rolling, the area of contact at any instant is minute and surfaces do not have time to deeply interlock microscopically." },
      { question: "How does friction depend on surface area of contact?", answer: "Friction is independent of apparent surface area; it depends only on the normal force (N) and the nature of the contact surfaces (μ)." },
      { question: "Why are lubricants applied to moving parts of machines?", answer: "Lubricants form a thin liquid film that fills microscopic surface irregularities, replacing solid-solid friction with much lower fluid friction." }
    ]
  },
  {
    id: "archimedes-buoyancy",
    title: "Archimedes' Principle: Buoyant Upthrust & Apparent Weight",
    hindiTitle: "आर्किमिडीज का सिद्धांत: उत्प्लावन बल और आभासी भार",
    subject: "physics",
    grades: ["Class 6", "Class 7", "Class 8", "Class 9", "Class 11"],
    category: "Fluid Mechanics & Density",
    icon: "⚖️",
    description: "Lower a solid cylinder into a beaker of liquid. Measure buoyant upthrust force, displaced fluid volume in the overflow cylinder, and apparent weight loss.",
    conceptFormula: "F_b = \\rho_{\\text{fluid}} \\cdot V_{\\text{disp}} \\cdot g, \\quad W_{\\text{apparent}} = W_{\\text{air}} - F_b",
    color: "from-sky-500/20 to-cyan-600/10",
    accentColor: "#0284c7",
    defaultParams: {
      immersionDepth: 60,
      objectMaterial: 1,
      liquidType: 1,
      objectVolume: 100,
    },
    paramConfigs: [
      { key: "immersionDepth", label: "Immersion Depth (h)", min: 0, max: 100, step: 10, unit: "%", description: "Percentage of cylinder submerged in the liquid beaker." },
      { key: "objectMaterial", label: "Object (1:Al, 2:Wood, 3:Iron)", min: 1, max: 3, step: 1, unit: "mat", description: "Density of solid: Wood=0.6, Aluminum=2.7, Iron=7.8 g/cm³." },
      { key: "liquidType", label: "Liquid (1:Water, 2:Salt Brine, 3:Oil)", min: 1, max: 3, step: 1, unit: "liquid", description: "Density of liquid: Oil=0.8, Water=1.0, Saline Brine=1.2 g/cm³." },
      { key: "objectVolume", label: "Object Volume (V)", min: 50, max: 200, step: 25, unit: "cm³", description: "Total geometric volume of the submerged solid cylinder." },
    ],
    explanation: "When an object is wholly or partially immersed in a fluid, it experiences an upward buoyant force equal to the weight of fluid displaced by it.",
    aim: "To verify Archimedes' Principle by comparing apparent loss of weight of a solid in liquid with weight of displaced liquid.",
    apparatus: ["Overflow Can (Eureka Can)", "Measuring Cylinder (100 mL)", "Spring Balance (0-250 g / 0-5 N)", "Solid Metal Cylinder", "Thread", "Water & Salt Solution"],
    procedure: [
      { stepNumber: 1, title: "Weigh in Air", instruction: "Suspend the metal cylinder from the spring balance and record its weight in air (W₁)." },
      { stepNumber: 2, title: "Fill Eureka Can", instruction: "Fill eureka can with water until water overflows from spout; wait until dripping stops." },
      { stepNumber: 3, title: "Immerse Solid", instruction: "Gently lower cylinder into water while collecting displaced water in clean measuring cylinder." },
      { stepNumber: 4, title: "Compare Weight Loss & Overflow", instruction: "Note apparent weight (W₂). Verify that Loss in Weight (W₁ - W₂) equals the weight of overflow water." }
    ],
    precautions: [
      "Do not let the suspended solid touch the bottom or sides of the eureka can.",
      "Ensure no water drops cling to the outside spout before starting immersion."
    ],
    vivaQuestions: [
      { question: "State Archimedes' Principle.", answer: "When a body is immersed fully or partially in a fluid, it experiences an upward buoyant force equal to the weight of the fluid displaced by the body." },
      { question: "Why does an iron nail sink in water while a massive steel ship floats?", answer: "An iron nail displaces less weight of water than its own weight; a hollow steel ship has a large submerged volume that displaces water weighing equal to the entire ship." },
      { question: "Why is buoyant force greater in salty sea water than in fresh river water?", answer: "Salt water has higher density (ρ ≈ 1.03 g/cm³) than fresh water (1.00 g/cm³), and buoyant force F_b = ρ V g increases with fluid density." }
    ]
  },
];
