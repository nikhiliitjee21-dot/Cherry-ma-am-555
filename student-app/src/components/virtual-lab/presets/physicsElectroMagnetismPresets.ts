import { AISimulationSpec } from "../labTypes";

export const PHYSICS_ELECTROMAGNETISM_PRESETS: Record<string, AISimulationSpec> = {
  "capacitor charging": {
    id: "sim-capacitor-rc",
    topic: "Capacitor Charging & RC Transient Response",
    title: "RC Circuit: Capacitor Charging & Time Constant (τ)",
    hindiTitle: "RC परिपथ: संधारित्र आवेशन एवं समय नियतांक",
    subject: "physics",
    grade: "Class 12",
    category: "Current Electricity & Magnetism",
    conceptFormula: "V_C(t) = V_0 \\left(1 - e^{-t / RC}\\right), \\quad I(t) = \\frac{V_0}{R} e^{-t / RC}, \\quad \\tau = R \\times C",
    secondaryFormulas: [
      { label: "Stored Electrostatic Energy", formula: "U = \\frac{1}{2} C V_C^2" },
      { label: "Voltage at 1 Time Constant (t = τ)", formula: "V_C(\\tau) = 0.632 \\times V_0 \\text{ (63.2% Charged)}" },
      { label: "Voltage at 5 Time Constants (t = 5τ)", formula: "V_C(5\\tau) \\approx 0.993 \\times V_0 \\text{ (Fully Charged)}" }
    ],
    simulationType: "circuits_charging",
    description: "Transient charging of a capacitor through a resistor when connected to a DC voltage source, demonstrating electric field growth and exponential saturation.",
    parameters: [
      { key: "supplyVoltage", label: "DC Voltage (V₀)", min: 5, max: 24, step: 1, defaultValue: 12, unit: "V", description: "Direct Current source voltage.", symbol: "V₀" },
      { key: "resistance", label: "Resistance (R)", min: 1, max: 20, step: 1, defaultValue: 5, unit: "kΩ", description: "Series resistance in kilo-ohms.", symbol: "R" },
      { key: "capacitance", label: "Capacitance (C)", min: 10, max: 200, step: 10, defaultValue: 100, unit: "μF", description: "Parallel plate capacitor value in microfarads.", symbol: "C" },
      { key: "switchMode", label: "Circuit Switch (1:Charge, 0:Discharge)", min: 0, max: 1, step: 1, defaultValue: 1, unit: "state", description: "Toggle between charging and discharging modes.", symbol: "SW" },
    ],
    liveOutputs: [
      { key: "timeConstant", label: "Time Constant (τ = RC)", formulaStr: "R \\times C", unit: "ms", description: "Time taken to reach 63.2% of full supply voltage." },
      { key: "instantVoltage", label: "Capacitor Voltage (V_c)", formulaStr: "V_0 \\times (1 - e^{-t/\\tau})", unit: "V", description: "Current instantaneous voltage across capacitor plates." },
      { key: "storedEnergy", label: "Stored Energy (U)", formulaStr: "0.5 \\times C \\times V_c^2", unit: "mJ", description: "Electric field energy stored in dielectric." }
    ],
    cherryObservation: {
      hinglishGuide: "Dekho beta! Jab switch ON hota hai (t = 0 par), capacitor bilkul empty hota hai aur short circuit ki tarah act karta hai (Maximum Current I = V/R). Jaise-jaise charge accumulate hota hai, plates ke beech electric field badhti hai aur current exponentially zero ho jaata hai!",
      keyRuleLaw: "Kirchhoff's Voltage Law & Exponential RC Transient Theory",
      examTrap: "Frequently Asked Question: t = 0 par capacitor acts as a SHORT CIRCUIT (zero resistance), and at steady state (t = ∞) it acts as an OPEN CIRCUIT (infinite resistance)!",
      whatToObserve: [
        "t = τ (Time Constant) par voltage exactly 63.2% of V₀ reach karta hai.",
        "R ya C badhane se time constant τ badhta hai aur charging slow ho jaati hai.",
        "Plates par opposite charges (+Q and -Q) accumulate hote hain aur beech me uniform electric field banti hai."
      ],
      proTip: "5τ ke baad capacitor 99.3% charge ho jata hai, jise practical electronics me fully charged maana jata hai!"
    },
    visualTheme: {
      primaryColor: "#f59e0b",
      accentColor: "#d97706",
      bgTheme: "dark"
    },
    customVisualConfig: {
      graphType: "exponential",
      showVectors: true
    }
  },

  "bar magnet field": {
    id: "sim-bar-magnet",
    topic: "Bar Magnet Magnetic Field Lines",
    title: "Bar Magnet: Field Lines & Compass Deflection",
    hindiTitle: "दंड चुंबक: चुंबकीय क्षेत्र रेखाएं और दिक्-सूचक",
    subject: "physics",
    grade: "Class 7",
    category: "Magnetism & Field Lines",
    conceptFormula: "\\vec{B} = \\frac{\\mu_0}{4\\pi} \\frac{2\\vec{M}}{r^3} \\quad (\\text{Magnetic Dipole Field})",
    secondaryFormulas: [
      { label: "Magnetic Moment", formula: "M = m \\times 2l" },
      { label: "Field on Equatorial Line", formula: "B_{\\text{eq}} = \\frac{\\mu_0}{4\\pi} \\frac{M}{r^3}" }
    ],
    simulationType: "magnetism_field",
    description: "Magnetic field lines around a bar magnet loop continuously from North to South outside the magnet, deflecting a magnetic compass needle along the local tangent.",
    parameters: [
      { key: "magnetStrength", label: "Magnet Strength (B₀)", min: 20, max: 100, step: 10, defaultValue: 70, unit: "%", description: "Magnetic dipole strength of the permanent bar magnet.", symbol: "B₀" },
      { key: "compassDistance", label: "Compass Distance (r)", min: 50, max: 180, step: 10, defaultValue: 100, unit: "px", description: "Distance of the magnetic compass from magnet center.", symbol: "r" },
      { key: "compassAngle", label: "Compass Orbit Angle (θ)", min: 0, max: 360, step: 15, defaultValue: 45, unit: "deg", description: "Position angle of the test compass around magnet.", symbol: "θ" },
      { key: "showFilings", label: "Iron Filings Density", min: 0, max: 100, step: 20, defaultValue: 60, unit: "%", description: "Scatter density of iron filings revealing flux pattern.", symbol: "N" },
    ],
    liveOutputs: [
      { key: "fieldIntensity", label: "Field Strength (B)", formulaStr: "(B_0 / r^3) \\times 10^4", unit: "mT", description: "Local magnetic flux density at compass location." },
      { key: "needleAngle", label: "Compass Deflection (φ)", formulaStr: "\\theta + 45^\\circ", unit: "°", description: "Deflection angle of the magnetic compass needle." },
      { key: "activePole", label: "Nearest Pole", formulaStr: "r < 0 ? 'North (N)' : 'South (S)'", unit: "pole", description: "Dominant magnetic pole influencing the compass." }
    ],
    cherryObservation: {
      hinglishGuide: "Dhyan se dekho beta! Bar magnet ke North pole (Red) se magnetic field lines nikal kar bahar se South pole (Blue) me enter karti hain! Compass ki needle hamesha local magnetic field line ki tangent direction me ghoom jati hai! Magnet ke paas field bohot strong hoti hai!",
      keyRuleLaw: "Properties of Magnetic Field Lines & Dipole Field Theory",
      examTrap: "Board Exam Trap: Do magnetic field lines kabhi bhi ek dusre ko intersect nahi kar sakti! Kyunki agar wo cross karengi toh cross point par compass needle do directions dikhayegi, jo physically namumkin hai!",
      whatToObserve: [
        "Poles ke paas field lines sabse dense (paas-paas) hoti hain, jahan magnetic force maximum hota hai.",
        "Compass ko magnet ke charo taraf ghumane par needle smoothly rotate hoti hai.",
        "Magnet ke andar field lines South se North travel karti hain (Closed Loops)."
      ],
      proTip: "Earth itself acts like a huge bar magnet with its magnetic South pole near geographical North!"
    },
    visualTheme: {
      primaryColor: "#ef4444",
      accentColor: "#3b82f6",
      bgTheme: "slate"
    }
  },

  "electromagnet coil": {
    id: "sim-electromagnet-coil",
    topic: "Electromagnet Coiled Nail & Paperclip Attractor",
    title: "Electromagnet: Coiled Nail & Paperclip Attractor",
    hindiTitle: "विद्युत चुंबक: लोहे की कील, कुंडली और पेपरक्लिप",
    subject: "physics",
    grade: "Class 7",
    category: "Magnetic Effects of Electric Current",
    conceptFormula: "B = \\mu_0 \\cdot \\mu_r \\cdot n \\cdot I, \\quad n = \\frac{N}{L}",
    secondaryFormulas: [
      { label: "Coil Current (Ohm's Law)", formula: "I = \\frac{V}{R}" },
      { label: "Paperclip Attraction Force", formula: "F \\propto B^2 \\propto (N \\cdot I)^2" }
    ],
    simulationType: "electromagnet",
    description: "Insulated copper wire wound around a soft iron nail connected to a DC cell. When current flows, the nail becomes a temporary magnet that lifts iron paperclips.",
    parameters: [
      { key: "coilTurns", label: "Coil Turns (N)", min: 10, max: 100, step: 10, defaultValue: 40, unit: "turns", description: "Number of insulated copper wire loops around nail.", symbol: "N" },
      { key: "batteryVoltage", label: "Battery Voltage (V)", min: 1.5, max: 12.0, step: 1.5, defaultValue: 6.0, unit: "V", description: "DC battery potential difference powering the coil.", symbol: "V" },
      { key: "switchState", label: "Switch State (1:ON, 0:OFF)", min: 0, max: 1, step: 1, defaultValue: 1, unit: "state", description: "Close or open the electric circuit key.", symbol: "SW" },
      { key: "coreType", label: "Core Material (1:Iron, 0:Plastic)", min: 0, max: 1, step: 1, defaultValue: 1, unit: "core", description: "Ferromagnetic soft iron nail vs non-magnetic plastic rod.", symbol: "Core" },
    ],
    liveOutputs: [
      { key: "coilCurrent", label: "Current (I)", formulaStr: "V / 2.5", unit: "A", description: "Electric current flowing through the copper wire coil." },
      { key: "magneticStrength", label: "Magnetic Strength (B)", formulaStr: "N \\times I \\times core", unit: "a.u.", description: "Induced magnetic field strength at the nail tip." },
      { key: "clipsLifted", label: "Paperclips Lifted", formulaStr: "Math.floor(B / 15)", unit: "clips", description: "Number of iron paperclips attracted and held by the nail tip." }
    ],
    cherryObservation: {
      hinglishGuide: "Wah beta! Jaise hi switch ON karte hain, current flow hota hai aur iron nail instantly magnet ban kar paperclips ko chipka leti hai! Coil ke turns (N) badhane se ya battery voltage (V) badhane se electromagnet ki taaqat badhti hai aur zyada paperclips chipak jaate hain! Switch OFF karte hi clips gir jaati hain!",
      keyRuleLaw: "Oersted's Principle & Solenoid Electromagnetism",
      examTrap: "Common Mistake: Soft iron core is used instead of steel because soft iron loses its magnetism instantly when current is turned off, whereas steel becomes a permanent magnet!",
      whatToObserve: [
        "Turns (N) double karne se magnetic field lagbhag double ho jaati hai.",
        "Switch OFF karne par electromagnet zero ho jata hai (Temporary Magnetism).",
        "Plastic rod use karne par attraction bohot kam ho jata hai kyunki relative permeability μ_r = 1 hoti hai."
      ],
      proTip: "Electric cranes in junkyards and scrap factories use giant electromagnets to lift heavy iron cars and release them simply by cutting off current!"
    },
    visualTheme: {
      primaryColor: "#f59e0b",
      accentColor: "#ef4444",
      bgTheme: "slate"
    }
  },

  "faraday electromagnetic induction": {
    id: "sim-faraday-induction",
    topic: "Faraday's Law of Electromagnetic Induction",
    title: "Faraday's Law & Electromagnetic Induction",
    hindiTitle: "फैराडे का विद्युत चुम्बकीय प्रेरण नियम एवं लेन्ज़ का नियम",
    subject: "physics",
    grade: "Class 12",
    category: "Electromagnetism",
    conceptFormula: "\\mathcal{E} = -N \\frac{d\\Phi_B}{dt}, \\quad \\Phi_B = B \\cdot A \\cos\\theta, \\quad I = \\frac{\\mathcal{E}}{R}",
    secondaryFormulas: [
      { label: "Magnetic Flux", formula: "\\Phi_B = \\vec{B} \\cdot \\vec{A} = B A \\cos\\theta" },
      { label: "Lenz's Law (Negative Sign)", formula: "\\text{Induced current opposes the change in magnetic flux producing it.}" }
    ],
    simulationType: "faraday_induction",
    description: "Move a cylindrical bar magnet through a multi-turn solenoid coil. Observe magnetic field lines, induced EMF voltage on a center-zero galvanometer, Lenz's law opposing force, and light bulb luminescence.",
    parameters: [
      { key: "magnetPos", label: "Magnet Position (X)", min: -100, max: 100, step: 5, defaultValue: -60, unit: "mm", description: "Position of bar magnet relative to solenoid coil center (0 = inside coil).", symbol: "x" },
      { key: "coilTurns", label: "Number of Coil Turns (N)", min: 1, max: 4, step: 1, defaultValue: 3, unit: "turns", description: "Number of solenoid loop turns (proportional to induced EMF).", symbol: "N" },
      { key: "magnetSpeed", label: "Oscillation Speed (v)", min: 0, max: 5, step: 0.5, defaultValue: 2, unit: "m/s", description: "Speed of magnet motion (faster motion induces higher dΦ/dt voltage).", symbol: "v" },
      { key: "magnetPolarity", label: "Polarity (1:N-S, -1:S-N)", min: -1, max: 1, step: 2, defaultValue: 1, unit: "dir", description: "Magnet orientation: +1 = North pole entering first, -1 = South pole entering first.", symbol: "Pole" }
    ],
    liveOutputs: [
      { key: "magneticFlux", label: "Magnetic Flux (Φ_B)", formulaStr: "flux.toFixed(3)", unit: "Wb", description: "Amount of magnetic field lines threading through the coil area." },
      { key: "inducedEMF", label: "Induced EMF (ℰ)", formulaStr: "(-turns * dFlux_dt).toFixed(2)", unit: "V", description: "Electromotive force induced across coil terminals (Lenz's law)." },
      { key: "galvanoDeflect", label: "Galvanometer Deflection", formulaStr: "deflection.toFixed(1)", unit: "deg", description: "Needle angle on center-zero microammeter (left/right)." },
      { key: "bulbBrightness", label: "Bulb Luminosity", formulaStr: "Math.min(100, (EMF * EMF * 8)).toFixed(0)", unit: "%", description: "Electrical power dissipated in the load bulb." }
    ],
    cherryObservation: {
      hinglishGuide: "Jab bhi kisi coil ke paas magnet ko MOVE karte hain, tab coil me se guzarne wali Magnetic Flux (Φ_B) badalti hai! Faraday ke niyam ke anusaar, flux badalne ki speed (dΦ/dt) jitni tez hogi, utna hi zyada INDUCED VOLTAGE (EMF) paida hoga! Lenz ke niyam ke anusar yeh induced current hamesha magnet ki motion ka VIRODH (oppose) karta hai!",
      keyRuleLaw: "Faraday-Neumann-Lenz Law of Electromagnetic Induction",
      examTrap: "Agar magnet coil ke andar stationary (ruka hua) hai chahe kitna bhi powerful ho, tab dΦ/dt = 0 hota hai aur koi bhi EMF ya current produce nahi hota!",
      whatToObserve: [
        "Magnet ko coil ke andar tezi se ghusane par galvanometer needle ek taraf deflect hoti hai, aur bahar nikalne par theek ulti taraf!",
        "Coil ke turns (N) 1 se 4 badhane par induced voltage N guna badh jaata hai.",
        "North pole ki jagah South pole aage karne par current ka direction turant reverse ho jaata hai."
      ],
      proTip: "Duniya ke saare hydro-electric power plants, wind turbines aur thermal generators isi Faraday ke siddhant par kaam karke bijli banate hain!"
    },
    visualTheme: {
      primaryColor: "#ef4444",
      accentColor: "#3b82f6",
      bgTheme: "slate"
    }
  },

  "hall effect magnetism": {
    id: "sim-hall-effect",
    topic: "Hall Effect & Magnetism",
    title: "Hall Effect: Lorentz Force & Charge Carrier Deflection",
    hindiTitle: "हॉल प्रभाव: लॉरेंट्ज़ बल एवं आवेश वाहक विक्षेपण",
    subject: "physics",
    grade: "Class 12",
    category: "Electromagnetism",
    conceptFormula: "V_H = \\frac{I B}{n q d}, \\quad \\vec{F}_B = q(\\vec{v}_d \\times \\vec{B})",
    secondaryFormulas: [
      { label: "Hall Coefficient", formula: "R_H = \\frac{1}{n q}" },
      { label: "Lorentz Balancing Electric Field", formula: "E_H = v_d B" },
      { label: "Drift Velocity", formula: "v_d = \\frac{I}{n q A}" }
    ],
    simulationType: "magnetism_field",
    description: "Pass a current through a conducting or semiconductor slab perpendicular to an external magnetic field B. Observe charge carriers deflected by Lorentz force to opposite lateral edges, establishing transverse Hall voltage V_H.",
    parameters: [
      { key: "magnetStrength", label: "Magnetic Field (B)", min: 10, max: 100, step: 5, defaultValue: 60, unit: "mT", description: "Perpendicular magnetic flux density.", symbol: "B" },
      { key: "needleDeflection", label: "Probe Position / Current (I)", min: -90, max: 90, step: 10, defaultValue: 40, unit: "mA", description: "Longitudinal drift current.", symbol: "I" }
    ],
    liveOutputs: [
      { key: "hallVoltage", label: "Transverse Hall Voltage (V_H)", formulaStr: "(params.magnetStrength * 0.12 * Math.abs(params.needleDeflection) * 0.05).toFixed(2)", unit: "mV", description: "Potential difference across opposing faces." },
      { key: "carrierType", label: "Charge Carrier Type", formulaStr: "params.needleDeflection >= 0 ? 'Electrons (-e)' : 'Holes (+e)'", unit: "type", description: "Sign of Hall coefficient reveals majority carrier." }
    ],
    cherryObservation: {
      hinglishGuide: "Wah! Hall Effect physics ka ek bohot hi shaandar experiment hai! Jab magnetic field lagate hain, toh moving charge carriers par perpendicular Lorentz Force (F = q * v * B) lagta hai. Iski wajah se charges conductor ke ek kinare par jama hone lagte hain, jisse dono edges ke beech ek transverse potential difference develop ho jata hai—isi ko Hall Voltage kehte hain!",
      keyRuleLaw: "Lorentz Force Law & Hall Effect",
      examTrap: "Board / JEE Alert: Hall Effect se hum kisi bhi material ke charge carriers ka sign (Electron vs Hole) aur carrier density 'n' accurately determine kar sakte hain!",
      whatToObserve: [
        "Magnetic Field B badhane se Hall voltage V_H linearly proportional tarike se badhta hai.",
        "Current I reverse karne se Hall voltage ki polarity switch ho jaati hai.",
        "Semiconductors me carrier density 'n' metals ke mukable bohot kam hoti hai, isliye semiconductors me Hall voltage metals se hazaron guna zyada detect hota hai!"
      ],
      proTip: "Smartphones me digital compass aur cars me wheel speed ABS sensors me Hall sensors hi use hote hain!"
    },
    visualTheme: {
      primaryColor: "#38bdf8",
      accentColor: "#ec4899",
      bgTheme: "slate"
    }
  },

  "wheatstone bridge": {
    id: "sim-wheatstone-bridge",
    topic: "Wheatstone Bridge & Galvanometer",
    title: "Wheatstone Bridge: Null Deflection & Unknown Resistance",
    hindiTitle: "व्हीटस्टोन सेतु: शून्य विक्षेप एवं अज्ञात प्रतिरोध मापन",
    subject: "physics",
    grade: "Class 12",
    category: "Current Electricity",
    conceptFormula: "\\frac{P}{Q} = \\frac{R}{S}, \\quad I_g = 0",
    secondaryFormulas: [
      { label: "Unknown Resistance S", formula: "S = \\frac{Q}{P} \\cdot R" },
      { label: "Galvanometer Current", formula: "I_g = \\frac{V_{BD}}{R_g}" },
      { label: "Bridge Sensitivity", formula: "\\Sigma = \\frac{\\theta}{\\Delta R / R}" }
    ],
    simulationType: "circuits_charging",
    description: "Balance four resistor arms in a closed bridge network. Adjust variable resistance box R until the sensitive central galvanometer shows zero needle deflection (Null Point Ig = 0).",
    parameters: [
      { key: "batteryVoltage", label: "DC Supply EMF (E)", min: 2, max: 12, step: 1, defaultValue: 6, unit: "V", description: "Bridge source potential.", symbol: "E" },
      { key: "resistanceR", label: "Variable Arm Resistance (R)", min: 10, max: 200, step: 5, defaultValue: 50, unit: "Ω", description: "Standard resistance box arm.", symbol: "R" },
      { key: "capacitanceC", label: "Ratio Arm Ratio (P/Q)", min: 10, max: 100, step: 10, defaultValue: 50, unit: "Ω", description: "Fixed ratio arm pair.", symbol: "P" },
      { key: "switchState", label: "Galvanometer Key Closed", min: 0, max: 1, step: 1, defaultValue: 1, unit: "state", description: "Key K2 in detector branch.", symbol: "K" }
    ],
    liveOutputs: [
      { key: "galvanometerReading", label: "Galvanometer Current (Ig)", formulaStr: "((params.resistanceR - 50) * 0.15).toFixed(2)", unit: "mA", description: "Deflection reading. Null point when Ig = 0.00." },
      { key: "balanceStatus", label: "Bridge Balance State", formulaStr: "Math.abs(params.resistanceR - 50) < 3 ? 'BALANCED (Null Point)' : 'UNBALANCED'", unit: "status", description: "Condition when P/Q = R/S." }
    ],
    cherryObservation: {
      hinglishGuide: "Arrey beta dhyan se dekho! Wheatstone Bridge me jab charo arms ka ratio barabar ho jata hai (P/Q = R/S), tab nodes B aur D same potential par aa jaate hain (V_B = V_D). Isliye central galvanometer me se koi current nahi behta (Ig = 0)! Is null deflection method ka sabse bada advantage ye hai ki galvanometer ka internal resistance measurement ko 1% bhi affect nahi karta!",
      keyRuleLaw: "Wheatstone Bridge Principle & Kirchhoff's Loop Rule",
      examTrap: "Board Exam Golden Rule: Battery aur Galvanometer ki positions swap (interchange) karne par bhi bridge ki balance condition par koi asar nahi padta—P/Q = R/S valid hi rehta hai!",
      whatToObserve: [
        "Variable arm R ko 50 Ω par set karo: Dekho needle theek 0 mark par aakar rukti hai (Balanced)!",
        "R < 50 Ω par needle left deflect hoti hai, R > 50 Ω par right deflect hoti hai.",
        "EMF badhane se null point nahi badalta, sirf off-balance hone par needle ka deflection zyada tezi se hota hai (High Sensitivity)."
      ],
      proTip: "Meter Bridge aur Post Office Box dono Wheatstone Bridge ke practical forms hain jo exact resistance measure karne ke liye use hote hain!"
    },
    visualTheme: {
      primaryColor: "#38bdf8",
      accentColor: "#10b981",
      bgTheme: "dark"
    }
  },
};
