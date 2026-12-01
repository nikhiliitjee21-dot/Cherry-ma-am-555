import { LabExperiment } from "../labTypes";

export const PHYSICS_ELECTROMAGNETISM_EXPERIMENTS: LabExperiment[] = [
  {
    id: "ohms-law",
    title: "Ohm's Law & Circuit Bench",
    hindiTitle: "ओम का नियम और विद्युत परिपथ",
    subject: "physics",
    grades: ["Class 6", "Class 8", "Class 9", "Class 10", "Class 11", "Class 12"],
    category: "Current Electricity",
    icon: "⚡",
    description: "Vary voltage and resistance to observe live current flow, electron drift velocity, bulb filament glow, and V-I linear characteristic slope.",
    conceptFormula: "V = I \\times R \\implies I = \\frac{V}{R}, \\quad P = V \\times I = I^2 R",
    color: "from-amber-500/20 to-yellow-600/10",
    accentColor: "#d97706",
    defaultParams: {
      voltage: 12,
      resistance: 6,
      switchState: 1, // 1 = Closed/ON, 0 = Open/OFF
    },
    paramConfigs: [
      { key: "voltage", label: "Potential Difference (V)", min: 1, max: 30, step: 1, unit: "V", description: "DC Power Supply or Battery Voltage." },
      { key: "resistance", label: "Load Resistance (R)", min: 1, max: 25, step: 0.5, unit: "Ω", description: "Rheostat or Fixed Resistor in circuit." },
      { key: "switchState", label: "Circuit Switch (1:ON, 0:OFF)", min: 0, max: 1, step: 1, unit: "state", description: "Toggle plug key to close/open electric loop." },
    ],
    explanation: "At constant temperature, the electric current (I) flowing through a metallic conductor is directly proportional to the potential difference (V) applied across its ends.",
    aim: "To verify Ohm's Law (V = IR) and determine the resistance of a given wire from the slope of the V-I characteristic curve.",
    apparatus: ["DC Battery / Eliminator (0-30V)", "Rheostat / Resistor", "DC Voltmeter", "DC Ammeter", "Key Switch", "Connecting Wires", "Load Lamp"],
    procedure: [
      { stepNumber: 1, title: "Connect Circuit in Series", instruction: "Connect battery, ammeter, resistor, and key switch in series. Connect voltmeter in parallel across resistor." },
      { stepNumber: 2, title: "Close Circuit Key", instruction: "Insert plug key to allow current to flow through the circuit." },
      { stepNumber: 3, title: "Vary Potential (V)", instruction: "Increase voltage slider in steps of 2V and note corresponding Ammeter reading (I)." },
      { stepNumber: 4, title: "Plot V-I Graph", instruction: "Plot potential difference (V) on Y-axis against current (I) on X-axis. The straight line slope represents R = ΔV / ΔI." }
    ],
    precautions: [
      "Ammeter must always be connected in series with low internal resistance.",
      "Voltmeter must always be connected in parallel across the load with high internal resistance.",
      "Do not pass current for a prolonged time to prevent Joule heating effect from altering resistance."
    ],
    vivaQuestions: [
      { question: "State Ohm's Law precisely.", answer: "The current flowing through a conductor is directly proportional to the potential difference across its terminals, provided physical conditions (like temperature) remain constant.", formula: "V \\propto I \\implies V = IR" },
      { question: "What does the slope of a V vs I graph represent?", answer: "The slope (ΔV / ΔI) gives the electric resistance (R) of the conductor in Ohms (Ω)." },
      { question: "What is an Ohmic vs Non-Ohmic conductor?", answer: "Ohmic conductors (e.g. Copper, Nichrome) obey Ohm's Law with a linear V-I curve; Non-Ohmic conductors (e.g. Diodes, Filament Lamps) have non-linear curves due to temperature/semiconductor effects." }
    ]
  },
  {
    id: "capacitor-rc",
    title: "RC Circuit: Capacitor Charging & Time Constant (τ)",
    hindiTitle: "RC परिपथ: संधारित्र आवेशन एवं समय नियतांक",
    subject: "physics",
    grades: ["Class 12"],
    category: "Current Electricity",
    icon: "⚡",
    description: "Transient charging of a capacitor through a resistor connected to DC supply, demonstrating exponential potential growth and time constant τ = RC.",
    conceptFormula: "V_C(t) = V_0 \\left(1 - e^{-t / RC}\\right), \\quad I(t) = \\frac{V_0}{R} e^{-t / RC}, \\quad \\tau = R \\times C",
    color: "from-amber-500/20 to-orange-600/10",
    accentColor: "#d97706",
    defaultParams: {
      supplyVoltage: 12,
      resistance: 5,
      capacitance: 100,
      switchMode: 1,
    },
    paramConfigs: [
      { key: "supplyVoltage", label: "DC Voltage (V₀)", min: 5, max: 24, step: 1, unit: "V", description: "Direct Current power supply voltage." },
      { key: "resistance", label: "Resistance (R)", min: 1, max: 20, step: 1, unit: "kΩ", description: "Series charging resistance in kilo-ohms." },
      { key: "capacitance", label: "Capacitance (C)", min: 10, max: 200, step: 10, unit: "μF", description: "Capacitor value in microfarads." },
      { key: "switchMode", label: "Circuit Switch (1:Charge, 0:Discharge)", min: 0, max: 1, step: 1, unit: "mode", description: "Toggle charging from DC source or discharging through load." },
    ],
    explanation: "At t = 0, capacitor is uncharged and behaves as short circuit (I_max = V₀/R). As charge builds, voltage rises exponentially to V₀ and current decays to zero at steady state.",
    aim: "To study the charging and discharging characteristics of an RC circuit and determine the experimental time constant τ = RC.",
    apparatus: ["DC Regulated Power Supply (0-20V)", "Electrolytic Capacitors (100 μF, 470 μF)", "Carbon Resistors (10 kΩ, 47 kΩ)", "Digital Storage Oscilloscope / Voltmeter", "Single Pole Double Throw (SPDT) Switch"],
    procedure: [
      { stepNumber: 1, title: "Assemble RC Loop", instruction: "Connect DC power supply, series resistor R, capacitor C, and SPDT switch in charging configuration." },
      { stepNumber: 2, title: "Start Timer at Switch ON", instruction: "Flip switch to Charge mode and log voltage Vc across capacitor every 2 seconds." },
      { stepNumber: 3, title: "Measure Time Constant τ", instruction: "Find time taken for Vc to reach 63.2% of supply voltage V₀ (Vc = 0.632 V₀)." },
      { stepNumber: 4, title: "Plot Vc vs Time Curve", instruction: "Plot charging and discharging graphs and compute τ = R × C from slope." }
    ],
    precautions: [
      "Observe polarity strictly for electrolytic capacitors (+ to positive rail).",
      "Ensure capacitor is completely discharged before starting a new trial."
    ],
    vivaQuestions: [
      { question: "What is the physical meaning of time constant (τ) of an RC circuit?", answer: "The time required for capacitor voltage to charge up to 63.2% of supply voltage or discharge down to 36.8% of its initial value.", formula: "\\tau = R \\times C" },
      { question: "How does an uncharged capacitor behave at instantaneous switch ON (t = 0)?", answer: "It acts as a SHORT CIRCUIT with zero internal resistance, drawing maximum surge current I₀ = V₀ / R." },
      { question: "What is the steady state current in a DC capacitor branch?", answer: "Zero current (I = 0). At steady state, capacitor behaves as an OPEN CIRCUIT." }
    ]
  },
  {
    id: "bar-magnet-field",
    title: "Bar Magnet: Field Lines & Compass Deflection",
    hindiTitle: "दंड चुंबक: चुंबकीय क्षेत्र रेखाएं और दिक्-सूचक",
    subject: "physics",
    grades: ["Class 6", "Class 7", "Class 8", "Class 10"],
    category: "Magnetism & Field Lines",
    icon: "🧲",
    description: "Map continuous magnetic field lines emerging from North and entering South pole. Orbit a magnetic compass to observe needle deflection along flux tangents.",
    conceptFormula: "\\vec{B} = \\frac{\\mu_0}{4\\pi} \\frac{2\\vec{M}}{r^3}, \\quad \\text{North (N)} \\to \\text{South (S)}",
    color: "from-red-500/20 to-blue-600/10",
    accentColor: "#ef4444",
    defaultParams: {
      magnetStrength: 70,
      compassDistance: 100,
      compassAngle: 45,
      showFilings: 60,
    },
    paramConfigs: [
      { key: "magnetStrength", label: "Magnet Strength (B₀)", min: 20, max: 100, step: 10, unit: "%", description: "Magnetic dipole strength of the permanent bar magnet." },
      { key: "compassDistance", label: "Compass Distance (r)", min: 50, max: 180, step: 10, unit: "px", description: "Distance of the magnetic compass from magnet center." },
      { key: "compassAngle", label: "Compass Orbit Angle (θ)", min: 0, max: 360, step: 15, unit: "deg", description: "Position angle of the test compass around magnet." },
      { key: "showFilings", label: "Iron Filings Density", min: 0, max: 100, step: 20, unit: "%", description: "Scatter density of iron filings revealing flux pattern." },
    ],
    explanation: "Magnetic field lines form continuous closed loops originating from the North pole and terminating at the South pole outside the magnet. The tangent at any point indicates field direction.",
    aim: "To trace magnetic field lines around a bar magnet using iron filings and a magnetic compass.",
    apparatus: ["Bar Magnet", "Magnetic Compass", "Iron Filings Sprinkler", "Drawing Board", "White Sheet", "Brass Pins"],
    procedure: [
      { stepNumber: 1, title: "Fix Bar Magnet", instruction: "Place and trace the outline of the bar magnet on white paper fixed on drawing board." },
      { stepNumber: 2, title: "Position Compass at North Pole", instruction: "Place compass near North pole and mark dots at the two needle tips." },
      { stepNumber: 3, title: "Move Compass Stepwise", instruction: "Shift compass so that South tip sits on the second dot, mark new North dot, and repeat until South pole is reached." },
      { stepNumber: 4, title: "Join Dots into Curves", instruction: "Connect marked dots into smooth continuous curves with directional arrows from North to South." }
    ],
    precautions: [
      "Keep extraneous ferromagnetic articles away from the plotting compass.",
      "Gently tap the cardboard when using iron filings to allow natural orientation along lines of force."
    ],
    vivaQuestions: [
      { question: "Why do two magnetic field lines never intersect?", answer: "If they intersected, a compass placed at the intersection point would point in two different directions simultaneously, which is physically impossible." },
      { question: "Where is the magnetic field of a bar magnet strongest?", answer: "Near the magnetic poles (North and South), where the field lines are most crowded and dense." },
      { question: "What direction do field lines travel inside the bar magnet?", answer: "Inside the magnet, field lines travel from South pole to North pole, forming continuous closed loops." }
    ]
  },
  {
    id: "electromagnet-coil",
    title: "Electromagnet: Coiled Nail & Paperclip Attractor",
    hindiTitle: "विद्युत चुंबक: लोहे की कील, कुंडली और पेपरक्लिप",
    subject: "physics",
    grades: ["Class 6", "Class 7", "Class 8", "Class 10"],
    category: "Magnetic Effects of Electric Current",
    icon: "🔩",
    description: "Wind insulated copper wire around a soft iron nail connected to a DC battery. Toggle switch to observe temporary magnetism lifting iron paperclips.",
    conceptFormula: "B = \\mu_0 \\cdot \\mu_r \\cdot n \\cdot I, \\quad I = \\frac{V}{R}",
    color: "from-amber-500/20 to-red-600/10",
    accentColor: "#f59e0b",
    defaultParams: {
      coilTurns: 40,
      batteryVoltage: 6.0,
      switchState: 1,
      coreType: 1,
    },
    paramConfigs: [
      { key: "coilTurns", label: "Coil Turns (N)", min: 10, max: 100, step: 10, unit: "turns", description: "Number of insulated copper wire loops around nail." },
      { key: "batteryVoltage", label: "Battery Voltage (V)", min: 1.5, max: 12.0, step: 1.5, unit: "V", description: "DC battery potential difference powering the coil." },
      { key: "switchState", label: "Switch State (1:ON, 0:OFF)", min: 0, max: 1, step: 1, unit: "state", description: "Close or open the electric circuit key." },
      { key: "coreType", label: "Core Material (1:Iron, 0:Plastic)", min: 0, max: 1, step: 1, unit: "core", description: "Ferromagnetic soft iron nail vs non-magnetic plastic rod." },
    ],
    explanation: "Electric current flowing through the coiled wire induces a magnetic field. The soft iron core concentrates magnetic flux, becoming a powerful temporary magnet that attracts paperclips.",
    aim: "To construct an electromagnet and investigate how coil turns and electric current affect its magnetic attraction strength.",
    apparatus: ["Large Soft Iron Nail (~8-10 cm)", "Insulated Copper Wire (1-2 m)", "DC Dry Cells / Battery Holder", "Plug Key Switch", "Steel Paperclips", "Ammeter"],
    procedure: [
      { stepNumber: 1, title: "Wind Insulated Wire", instruction: "Wind copper wire tightly around the iron nail in uniform loops leaving 15 cm free wire at both ends." },
      { stepNumber: 2, title: "Connect Circuit", instruction: "Connect free ends to battery and switch. Scrape insulation from wire tips for clean electrical contact." },
      { stepNumber: 3, title: "Close Switch", instruction: "Press the switch ON and bring nail tip near steel paperclips to record how many are lifted." },
      { stepNumber: 4, title: "Vary Turns & Voltage", instruction: "Increase coil turns N and battery voltage V, then observe that magnetic strength increases proportionally." }
    ],
    precautions: [
      "Do not keep switch ON continuously for prolonged periods as the wire heats up and depletes the cell.",
      "Use insulated wire so current flows through loops without short-circuiting across turns."
    ],
    vivaQuestions: [
      { question: "Why is soft iron preferred over steel as the core of an electromagnet?", answer: "Soft iron has high permeability and low retentivity; it magnetizes strongly when current flows and loses magnetism instantly when current is switched off." },
      { question: "Name two ways to increase the strength of an electromagnet.", answer: "1. Increasing the number of turns (N) of the coil, and 2. Increasing the current (I) flowing through it." },
      { question: "Give two everyday applications of electromagnets.", answer: "Electric bells, scrap-metal sorting magnetic cranes, Maglev trains, and MRI scanners." }
    ]
  },
  {
    id: "faraday-induction",
    title: "Faraday's Law & Electromagnetic Induction",
    hindiTitle: "फैराडे का विद्युत चुम्बकीय प्रेरण नियम एवं लेन्ज़ का नियम",
    subject: "physics",
    grades: ["Class 10", "Class 11", "Class 12"],
    category: "Electromagnetism",
    icon: "🧲",
    description: "Move a bar magnet through a multi-turn solenoid coil to generate electricity. Visualize magnetic flux lines, induced EMF on a center-zero galvanometer, Lenz's law, and incandescent bulb glow.",
    conceptFormula: "\\mathcal{E} = -N \\frac{d\\Phi_B}{dt}, \\quad \\Phi_B = B A \\cos\\theta, \\quad I = \\frac{\\mathcal{E}}{R}",
    color: "from-red-500/20 to-blue-600/10",
    accentColor: "#ef4444",
    defaultParams: {
      magnetPos: -60,
      coilTurns: 3,
      magnetSpeed: 2,
      magnetPolarity: 1,
    },
    paramConfigs: [
      { key: "magnetPos", label: "Magnet Position (X)", min: -100, max: 100, step: 5, unit: "mm", description: "Position of bar magnet along central axis relative to coil center." },
      { key: "coilTurns", label: "Coil Turns (N)", min: 1, max: 4, step: 1, unit: "turns", description: "Number of helical copper loops in the pickup solenoid." },
      { key: "magnetSpeed", label: "Oscillation Speed (v)", min: 0, max: 5, step: 0.5, unit: "m/s", description: "Speed of magnet translation driving the rate of flux change dΦ/dt." },
      { key: "magnetPolarity", label: "Magnet Polarity (1:N-S, -1:S-N)", min: -1, max: 1, step: 2, unit: "dir", description: "+1 = North pole enters first, -1 = South pole enters first." },
    ],
    explanation: "Whenever magnetic flux threading a closed conducting loop changes, an electromotive force (EMF) is induced. By Lenz's law, the induced current creates an opposing magnetic field resisting the magnet's motion.",
    aim: "To demonstrate Faraday's law of electromagnetic induction, induced EMF dependence on coil turns and magnet speed, and Lenz's law directionality.",
    apparatus: ["Cylindrical Bar Magnet", "Multi-turn Copper Solenoid", "Center-Zero Sensitive Galvanometer", "Miniature Incandescent Load Bulb"],
    procedure: [
      { stepNumber: 1, title: "Approach North Pole", instruction: "Move North pole into coil: observe galvanometer needle deflect to the right and bulb illuminate." },
      { stepNumber: 2, title: "Hold Magnet Stationary", instruction: "Stop magnet inside coil: observe dΦ/dt = 0, needle drops back to exactly zero center." },
      { stepNumber: 3, title: "Withdraw Magnet", instruction: "Pull magnet back out: needle deflects in the opposite direction (Lenz's Law opposing flux decrease)." },
      { stepNumber: 4, title: "Vary Number of Turns (N)", instruction: "Increase turns from 1 to 4: verify induced EMF is directly proportional to loop count N." }
    ],
    precautions: [
      "No EMF is induced if the magnet is stationary relative to the coil, regardless of field strength.",
      "Lenz's law is a direct consequence of the Law of Conservation of Energy."
    ],
    vivaQuestions: [
      { question: "State Faraday's First and Second Laws of Electromagnetic Induction.", answer: "First Law: Whenever magnetic flux linked with a circuit changes, an EMF is induced. Second Law: The magnitude of induced EMF is directly proportional to the time rate of change of magnetic flux.", formula: "\\mathcal{E} = -N \\frac{d\\Phi}{dt}" },
      { question: "What does the negative sign in Faraday's formula signify?", answer: "The negative sign represents Lenz's Law: the polarity of the induced EMF is such that it produces a current whose magnetic field opposes the change in flux producing it." },
      { question: "What factors increase the induced EMF in a generator coil?", answer: "Increasing the number of turns N, using a stronger magnetic field B, increasing the coil cross-sectional area A, and rotating the coil at higher angular speed ω." }
    ]
  },
  {
    id: "photoelectric-effect",
    title: "Einstein's Photoelectric Effect & Stopping Potential",
    hindiTitle: "आइंस्टीन का प्रकाश-विद्युत प्रभाव एवं निरोधी विभव (Stopping Potential)",
    subject: "physics",
    grades: ["Class 11", "Class 12"],
    category: "Modern Physics & Quantum Mechanics",
    icon: "⚡",
    description: "Shine monochromatic light onto a metal plate in a vacuum quartz phototube. Adjust wavelength λ, intensity, and retarding potential V to measure threshold frequency and stopping potential V₀.",
    conceptFormula: "K_{\\max} = h\\nu - \\Phi_0 = e V_0, \\quad E = \\frac{hc}{\\lambda}, \\quad \\nu_0 = \\frac{\\Phi_0}{h}",
    color: "from-purple-500/20 to-cyan-600/10",
    accentColor: "#a855f7",
    defaultParams: {
      wavelength: 380,
      intensity: 60,
      stoppingVoltage: 0.0,
      targetMetal: 2,
    },
    paramConfigs: [
      { key: "wavelength", label: "Wavelength (λ)", min: 200, max: 750, step: 10, unit: "nm", description: "Wavelength of incident photon beam (UV to visible spectrum)." },
      { key: "intensity", label: "Intensity (Flux)", min: 10, max: 100, step: 10, unit: "%", description: "Photon emission rate per second (governs photocurrent saturation level)." },
      { key: "stoppingVoltage", label: "Applied Voltage (V)", min: -4.0, max: 4.0, step: 0.2, unit: "V", description: "Retarding/accelerating potential difference between emitter and collector." },
      { key: "targetMetal", label: "Target Metal (1:Cs, 2:Na, 3:Zn, 4:Cu)", min: 1, max: 4, step: 1, unit: "metal", description: "Target cathode material work function Φ₀: Cs(2.14eV), Na(2.75eV), Zn(4.31eV), Cu(4.70eV)." },
    ],
    explanation: "Photoelectric emission occurs instantaneously when photons with energy greater than the metal's work function (hν > Φ₀) strike its surface. Increasing intensity increases electron count, while photon frequency alone dictates maximum kinetic energy.",
    aim: "To demonstrate Einstein's photoelectric effect, determine threshold frequency ν₀ and work function Φ₀, and measure stopping potential V₀.",
    apparatus: ["Evacuated Quartz Phototube", "Monochromatic Tunable Light Source", "Emitter Cathode & Collector Anode", "Variable DC Retarding Power Supply & Microammeter"],
    procedure: [
      { stepNumber: 1, title: "Select Target Metal", instruction: "Choose Sodium (Na, Φ₀ = 2.75 eV) or Cesium (Cs, Φ₀ = 2.14 eV)." },
      { stepNumber: 2, title: "Test Threshold Wavelength", instruction: "Shine Red light (650 nm, E = 1.91 eV): note zero photocurrent because photon energy E < Φ₀." },
      { stepNumber: 3, title: "Excite Photoelectrons with UV/Violet", instruction: "Decrease wavelength below 450 nm: observe instantaneous ejection of photoelectrons crossing to anode." },
      { stepNumber: 4, title: "Measure Stopping Potential V₀", instruction: "Apply negative retarding voltage until photocurrent drops precisely to zero: V₀ = (hν - Φ₀)/e." }
    ],
    precautions: [
      "Light intensity changes only the photocurrent (number of electrons), NEVER the stopping potential or kinetic energy.",
      "Emission is instantaneous (< 10⁻⁹ s), proving the particulate/quantum nature of light over classical wave theory."
    ],
    vivaQuestions: [
      { question: "What is Work Function (Φ₀)?", answer: "The minimum energy required by an electron to escape the surface of a metal without any kinetic energy.", formula: "\\Phi_0 = h\\nu_0 = \\frac{hc}{\\lambda_0}" },
      { question: "Why could classical wave theory not explain the photoelectric effect?", answer: "Wave theory predicted that high enough intensity would eventually emit electrons and that there should be a measurable time lag, which contradicts quantum observations." },
      { question: "What is Stopping Potential (V₀)?", answer: "The minimum negative retarding potential applied to the collector anode at which the fastest photoelectrons are turned back and the photocurrent becomes zero.", formula: "e V_0 = K_{\\max} = h\\nu - \\Phi_0" }
    ]
  },
];
