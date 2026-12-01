import { AISimulationSpec } from "../labTypes";

export const PHYSICS_THERMODYNAMICS_FLUIDS_PRESETS: Record<string, AISimulationSpec> = {
  "ideal gas law": {
    id: "sim-ideal-gas-piston",
    topic: "Ideal Gas Law & Piston Thermodynamics",
    title: "Kinetic Gas Theory: Piston Chamber & P-V State Equation",
    hindiTitle: "आदर्श गैस नियम: पिस्टन कक्ष एवं P-V अवस्था समीकरण",
    subject: "physics",
    grade: "Class 11",
    category: "Thermodynamics",
    conceptFormula: "P V = n R T, \\quad P = \\frac{1}{3} \\frac{N m}{V} v_{\\text{rms}}^2, \\quad v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}",
    secondaryFormulas: [
      { label: "Boyle's Law (Isothermal)", formula: "P_1 V_1 = P_2 V_2 \\quad (T = \\text{const})" },
      { label: "Average Translational Kinetic Energy", formula: "\\bar{E}_k = \\frac{3}{2} k_B T" }
    ],
    simulationType: "thermodynamics_gas",
    description: "Gas particles colliding with container walls inside an interactive cylinder piston, demonstrating pressure, temperature, and volume relationships.",
    parameters: [
      { key: "temperature", label: "Temperature (T)", min: 100, max: 600, step: 25, defaultValue: 300, unit: "K", description: "Absolute thermodynamic temperature in Kelvin.", symbol: "T" },
      { key: "chamberVolume", label: "Chamber Volume (V)", min: 2, max: 10, step: 0.5, defaultValue: 5, unit: "L", description: "Volume controlled by the movable top piston.", symbol: "V" },
      { key: "moleCount", label: "Gas Amount (n)", min: 0.5, max: 3.0, step: 0.5, defaultValue: 1.0, unit: "mol", description: "Quantity of gas molecules enclosed.", symbol: "n" },
      { key: "gasType", label: "Gas Molecule (1:He, 2:N₂, 3:CO₂)", min: 1, max: 3, step: 1, defaultValue: 1, unit: "type", description: "Molar mass of chosen gas species.", symbol: "M" },
    ],
    liveOutputs: [
      { key: "calcPressure", label: "Enclosed Pressure (P)", formulaStr: "(n \\times 8.314 \\times T) / V", unit: "kPa", description: "Collisional force per unit area on chamber walls." },
      { key: "rmsVelocity", label: "RMS Molecular Speed (v_rms)", formulaStr: "\\sqrt{(3 \\times 8.314 \\times T) / (M / 1000)}", unit: "m/s", description: "Root mean square speed of gas particles." },
      { key: "totalThermalEnergy", label: "Internal Energy (U)", formulaStr: "1.5 \\times n \\times 8.314 \\times T", unit: "J", description: "Total thermal kinetic energy of the ideal gas." }
    ],
    cherryObservation: {
      hinglishGuide: "Beta dhyan se dekho! Piston ko niche push karne par (Volume V kam hone par), gas molecules container ki walls par zyada frequently collide karte hain, jisse Pressure (P) spike ho jaata hai (Boyle's Law: P ∝ 1/V)! Aur Temperature T badhane se particles ki speed v_rms ∝ √T tezi se badh jaati hai!",
      keyRuleLaw: "Boyle's Law, Charles's Law & Kinetic Molecular Theory",
      examTrap: "Temperature must ALWAYS be plugged into formulas in KELVIN (K = °C + 273.15). Using Celsius in PV = nRT is the #1 reason for negative exam marks!",
      whatToObserve: [
        "Temperature T badhane se particle dots fast ho jaate hain aur color warmer ho jata hai.",
        "Volume V kam karne se pressure gauge needle right deflect hoti hai.",
        "Lighter gas (Helium, M=4) same temperature par heavy gas (CO₂, M=44) se bohot fast move karti hai."
      ],
      proTip: "Real gases obey ideal gas law PV = nRT at HIGH temperature and LOW pressure where intermolecular attractions become negligible!"
    },
    visualTheme: {
      primaryColor: "#ef4444",
      accentColor: "#dc2626",
      bgTheme: "slate"
    }
  },

  "archimedes buoyancy": {
    id: "sim-archimedes-buoyancy",
    topic: "Archimedes' Buoyancy & Floatation",
    title: "Archimedes' Principle: Buoyant Upthrust & Apparent Weight",
    hindiTitle: "आर्किमिडीज का सिद्धांत: उत्प्लावन बल और आभासी भार",
    subject: "physics",
    grade: "Class 7",
    category: "Fluid Mechanics & Density",
    conceptFormula: "F_b = \\rho_{\\text{fluid}} \\cdot V_{\\text{disp}} \\cdot g, \\quad W_{\\text{apparent}} = W_{\\text{air}} - F_b",
    secondaryFormulas: [
      { label: "Weight of Object in Air", formula: "W_{\\text{air}} = \\rho_{\\text{object}} \\cdot V \\cdot g" },
      { label: "Law of Floatation", formula: "\\rho_{\\text{object}} < \\rho_{\\text{fluid}} \\implies \\text{Floats}" }
    ],
    simulationType: "buoyancy_archimedes",
    description: "Lower a solid cylinder into a beaker of liquid. Measure buoyant upthrust force, displaced fluid volume in the overflow cylinder, and apparent weight loss on the spring balance.",
    parameters: [
      { key: "immersionDepth", label: "Immersion Depth (h)", min: 0, max: 100, step: 10, defaultValue: 60, unit: "%", description: "Percentage of cylinder submerged in the liquid beaker.", symbol: "h" },
      { key: "objectMaterial", label: "Object (1:Al, 2:Wood, 3:Iron)", min: 1, max: 3, step: 1, defaultValue: 1, unit: "mat", description: "Density of solid: Wood=0.6, Aluminum=2.7, Iron=7.8 g/cm³.", symbol: "Mat" },
      { key: "liquidType", label: "Liquid (1:Water, 2:Salt Brine, 3:Oil)", min: 1, max: 3, step: 1, defaultValue: 1, unit: "liquid", description: "Density of liquid: Oil=0.8, Water=1.0, Saline Brine=1.2 g/cm³.", symbol: "Liq" },
      { key: "objectVolume", label: "Object Volume (V)", min: 50, max: 200, step: 25, defaultValue: 100, unit: "cm³", description: "Total geometric volume of the submerged solid cylinder.", symbol: "V" },
    ],
    liveOutputs: [
      { key: "buoyantForce", label: "Buoyant Force (F_b)", formulaStr: "\\rho_{\\text{liq}} \\times V_{\\text{disp}} \\times 0.0098", unit: "N", description: "Upward buoyant force exerted by the liquid." },
      { key: "apparentWeight", label: "Scale Reading (W_app)", formulaStr: "Math.max(0, W_{\\text{air}} - F_b)", unit: "N", description: "Weight of object recorded on the spring scale." },
      { key: "displacedWater", label: "Displaced Volume (V_disp)", formulaStr: "V \\times (h / 100)", unit: "mL", description: "Volume of overflow liquid collected in measuring beaker." }
    ],
    cherryObservation: {
      hinglishGuide: "Arrey waah! Jab object ko paani me dubo-te hain, toh spring balance par uska weight kam ho jata hai! Aisa isliye hota hai kyunki paani uspar upar ki taraf ek Upthrust (Buoyant force F_b) lagata hai! Ye buoyant force exactly overflow beaker me gire paani ke weight ke barabar hota hai!",
      keyRuleLaw: "Archimedes' Principle & Law of Floatation",
      examTrap: "Ship vs Needle Paradox: Iron needle paani me doob jaati hai kyunki uski density paani se zyada hai, lekin lakho kilo ka Steel Ship paani par tairta hai kyunki ship ka hollow structure itna zyada paani displace karta hai ki buoyant force uske pure weight ko balance kar deta hai!",
      whatToObserve: [
        "Submerge depth badhane se displaced water volume badhta hai aur buoyant force badhta hai.",
        "Saline (salt) water me buoyant force fresh water se zyada hota hai kyunki salt water ki density zyada hoti hai.",
        "Wood paani me naturally float karta hai kyunki density < 1.0 g/cm³ hoti hai."
      ],
      proTip: "Archimedes discovered this principle while sitting in a bathtub, and ran through the streets shouting 'Eureka!' ('I found it!')."
    },
    visualTheme: {
      primaryColor: "#0284c7",
      accentColor: "#06b6d4",
      bgTheme: "slate"
    }
  },

  "photoelectric effect experiment": {
    id: "sim-photoelectric-effect",
    topic: "Einstein's Photoelectric Effect",
    title: "Einstein's Photoelectric Effect & Stopping Potential",
    hindiTitle: "आइंस्टीन का प्रकाश-विद्युत प्रभाव एवं निरोधी विभव (Stopping Potential)",
    subject: "physics",
    grade: "Class 12",
    category: "Modern Physics & Quantum Mechanics",
    conceptFormula: "K_{\\max} = h\\nu - \\Phi_0 = e V_0, \\quad E = \\frac{hc}{\\lambda}, \\quad \\nu_0 = \\frac{\\Phi_0}{h}",
    secondaryFormulas: [
      { label: "Einstein's Photoelectric Equation", formula: "h\\nu = \\Phi_0 + \\frac{1}{2}m v_{\\max}^2" },
      { label: "Stopping Potential", formula: "V_0 = \\frac{h}{e}\\nu - \\frac{\\Phi_0}{e}" }
    ],
    simulationType: "photoelectric_effect",
    description: "Shine monochromatic light onto a photosensitive emitter metal plate in an evacuated vacuum quartz tube. Vary photon wavelength λ, intensity, and retarding stopping voltage V to verify Einstein's Nobel prize-winning quantum theory.",
    parameters: [
      { key: "wavelength", label: "Light Wavelength (λ)", min: 200, max: 750, step: 10, defaultValue: 380, unit: "nm", description: "Wavelength of incident photon beam: UV (<400nm), Violet (400nm) to Red (700nm).", symbol: "λ" },
      { key: "intensity", label: "Light Intensity (Flux)", min: 10, max: 100, step: 10, defaultValue: 60, unit: "%", description: "Number of photons striking the metal per second (affects saturation current, NOT electron energy).", symbol: "I" },
      { key: "stoppingVoltage", label: "Applied Voltage (V)", min: -4.0, max: 4.0, step: 0.2, defaultValue: 0.0, unit: "V", description: "Retarding/accelerating potential between emitter and collector plate.", symbol: "V" },
      { key: "targetMetal", label: "Target Metal (1:Cs, 2:Na, 3:Zn, 4:Cu)", min: 1, max: 4, step: 1, defaultValue: 2, unit: "metal", description: "1: Cesium (Φ₀=2.14eV), 2: Sodium (Φ₀=2.75eV), 3: Zinc (Φ₀=4.31eV), 4: Copper (Φ₀=4.70eV).", symbol: "Metal" }
    ],
    liveOutputs: [
      { key: "photonEnergy", label: "Photon Energy (hν)", formulaStr: "(1240 / lambda).toFixed(2)", unit: "eV", description: "Energy carried by each quantum packet of light." },
      { key: "workFunction", label: "Work Function (Φ₀)", formulaStr: "phi0.toFixed(2)", unit: "eV", description: "Minimum energy required to liberate an electron from metal surface." },
      { key: "maxKE", label: "Max Kinetic Energy (K_max)", formulaStr: "Math.max(0, E - phi0).toFixed(2)", unit: "eV", description: "Maximum kinetic energy of ejected photoelectrons." },
      { key: "stoppingPot", label: "Stopping Potential (V₀)", formulaStr: "Math.max(0, (E - phi0) / 1.0).toFixed(2)", unit: "V", description: "Retarding voltage needed to stop fastest electrons (Photocurrent drops to zero)." }
    ],
    cherryObservation: {
      hinglishGuide: "Albert Einstein ko 1921 ka Nobel Prize isi Photoelectric Effect ke liye mila tha! Jab photon metal par girta hai, toh agar uski energy metal ke Work Function (Φ₀) se zyada ho tabhi electron bahar niklega! Light ki INTENSITY badhane se sirf electrons ki SANKHYA (current) badhti hai, unki speed nahi! Electrons ki SPEED badhane ke liye light ki FREQUENCY badhani (wavelength kam karni) padti hai!",
      keyRuleLaw: "Einstein's Quantum Photoelectric Equation",
      examTrap: "Common Mistake: Students sochte hain ki intensity badhane se electron zyada tez bhagenge. Bilkul galat! Intensity badhane se sirf photo-current badhta hai. Kinetic energy SIRF photon ki wavelength/frequency par depend karti hai!",
      whatToObserve: [
        "Sodium par Red light (650nm, E=1.9eV) daalne par ek bhi electron nahi nikalta kyunki E < Φ₀ (2.75eV).",
        "Jaise hi wavelength UV ya Violet (380nm, E=3.26eV) karte hain, electrons tezi se anode ki taraf bhagne lagte hain!",
        "Stopping voltage ko negative karne par dekho kis voltage par current zero ho jaata hai (V₀ = K_max/e)."
      ],
      proTip: "Aaj ke saare digital cameras ke CCD sensors, solar cells aur night vision devices isi quantum photoelectric effect par chalte hain!"
    },
    visualTheme: {
      primaryColor: "#a855f7",
      accentColor: "#06b6d4",
      bgTheme: "slate"
    }
  },

  "bernoulli fluid principle": {
    id: "sim-bernoulli-fluid",
    topic: "Bernoulli's Principle & Venturi Flow",
    title: "Bernoulli's Fluid Principle: Venturi Flow & Pressure Differential",
    hindiTitle: "बर्नोली का द्रव सिद्धान्त: वेंचुरी नली एवं दाब-वेग सम्बन्ध",
    subject: "physics",
    grade: "Class 11",
    category: "Fluid Mechanics",
    conceptFormula: "P_1 + \\frac{1}{2}\\rho v_1^2 + \\rho g h_1 = P_2 + \\frac{1}{2}\\rho v_2^2 + \\rho g h_2 = \\text{Constant}",
    secondaryFormulas: [
      { label: "Equation of Continuity", formula: "A_1 v_1 = A_2 v_2 \\implies v_2 = v_1 \\left(\\frac{A_1}{A_2}\\right)" },
      { label: "Venturi Pressure Drop", formula: "\\Delta P = P_1 - P_2 = \\frac{1}{2}\\rho (v_2^2 - v_1^2)" },
      { label: "Manometer Height Difference", formula: "h = \\frac{\\Delta P}{\\rho g}" }
    ],
    simulationType: "bernoulli_fluid",
    description: "Observe streamline fluid flow through a converging-diverging Venturi tube. Where the pipe narrows (throat), fluid velocity accelerates and pressure drops drastically, proven by vertical manometer tube liquid columns.",
    parameters: [
      { key: "inletVelocity", label: "Inlet Fluid Speed (v₁)", min: 1, max: 8, step: 0.5, defaultValue: 3, unit: "m/s", description: "Speed of fluid entering the wide section of the pipe.", symbol: "v₁" },
      { key: "throatConstriction", label: "Throat Diameter Ratio (d₂/d₁)", min: 30, max: 85, step: 5, defaultValue: 50, unit: "%", description: "Degree of pipe narrowing at the central constriction.", symbol: "d₂/d₁" },
      { key: "fluidDensity", label: "Fluid Density (ρ)", min: 800, max: 13600, step: 200, defaultValue: 1000, unit: "kg/m³", description: "Density of moving liquid (1000 for Water, 13600 for Mercury).", symbol: "ρ" },
      { key: "inletPressure", label: "Inlet Static Pressure (P₁)", min: 100, max: 250, step: 10, defaultValue: 160, unit: "kPa", description: "Pressure measured in the wide section of the tube.", symbol: "P₁" }
    ],
    liveOutputs: [
      { key: "throatVelocity", label: "Throat Velocity (v₂)", formulaStr: "(v1 / ratioSq).toFixed(2)", unit: "m/s", description: "Accelerated velocity through narrow throat by continuity." },
      { key: "throatPressure", label: "Throat Pressure (P₂)", formulaStr: "Math.max(5, p1 - deltaP).toFixed(1)", unit: "kPa", description: "Reduced static pressure in the fast-moving narrow constriction." },
      { key: "pressureDiff", label: "Differential Pressure (ΔP)", formulaStr: "(deltaP).toFixed(1)", unit: "kPa", description: "Bernoulli pressure drop between inlet and throat." },
      { key: "manometerDrop", label: "Manometer Liquid Diff (Δh)", formulaStr: "(deltaP * 1000 / (rho * 9.8)).toFixed(2)", unit: "m", description: "Height difference seen in vertical glass indicator columns." }
    ],
    cherryObservation: {
      hinglishGuide: "Common sense bolta hai ki patli jagah par pressure badhna chahiye, LEKIN Science me theek ulta hota hai! Bernoulli's Principle ke mutabik: Jahan fluid ki SPEED tez hoti hai, wahan uska PRESSURE KAM ho jata hai! Venturi tube ke patle gale (throat) me continuity (A₁v₁ = A₂v₂) ki wajah se fluid bohot fast daudta hai, isliye wahan vertical manometer me paani ka level niche gir jata hai!",
      keyRuleLaw: "Bernoulli's Theorem & Law of Conservation of Mechanical Energy for Fluids",
      examTrap: "Exam Pitfall: Dynamic pressure (½ρv²) badhta hai, isliye static pressure (P) ghirta hai taaki Total Pressure constant rahe! Aeroplane wings (aerofoil) ke upar hawa tez chalti hai, isliye upar low pressure create hota hai aur aeroplane ko UPWARD LIFT milti hai!",
      whatToObserve: [
        "Inlet Speed (v₁) badhao: Throat me particles kitni tezi se shoot karte hain aur throat manometer column kitna neeche drop hota hai.",
        "Throat constriction (d₂/d₁) ko chota karo (more narrow): Velocity shoot-up hoti hai aur pressure drop ΔP bohot bada ho jata hai.",
        "Paani ke streamlines throat ke paas dense (crowded) ho jaate hain jo high velocity ko signify karte hain."
      ],
      proTip: "Perfume atomizer sprayers, carburetors, aur cricket ball ka swing - sabhi Bernoulli's Principle par kaam karte hain!"
    },
    visualTheme: {
      primaryColor: "#38bdf8",
      accentColor: "#0284c7",
      bgTheme: "dark"
    }
  },

  "carnot heat engine": {
    id: "sim-carnot-engine",
    topic: "Carnot Heat Engine",
    title: "Carnot Heat Engine: Reversible Thermodynamic Cycle",
    hindiTitle: "कार्नो ऊष्मा इंजन: उत्क्रमणीय ऊष्मागतिक चक्र एवं दक्षता",
    subject: "physics",
    grade: "Class 11",
    category: "Thermodynamics",
    conceptFormula: "\\eta = 1 - \\frac{T_C}{T_H} = \\frac{W}{Q_H}",
    secondaryFormulas: [
      { label: "Maximum Carnot Efficiency", formula: "\\eta = 1 - \\frac{T_C}{T_H}" },
      { label: "Net Work Output per Cycle", formula: "W = Q_H - Q_C = Q_H \\left(1 - \\frac{T_C}{T_H}\\right)" },
      { label: "Clausius Entropy Equality", formula: "\\oint \\frac{dQ}{T} = 0" }
    ],
    simulationType: "thermodynamics_gas",
    description: "Operate a theoretical reversible heat engine between a hot source T_H and cold sink T_C. Trace isothermal and adiabatic paths on the indicator diagram, calculate maximum thermodynamic efficiency, and inspect mechanical work.",
    parameters: [
      { key: "tempT", label: "Source Temperature (T_H)", min: 300, max: 1000, step: 25, defaultValue: 600, unit: "K", description: "Hot reservoir thermal energy source.", symbol: "T_H" },
      { key: "pistonVolumeV", label: "Cold Sink (T_C)", min: 100, max: 450, step: 25, defaultValue: 300, unit: "K", description: "Low temperature exhaust reservoir.", symbol: "T_C" },
      { key: "molesN", label: "Working Gas (n)", min: 1, max: 5, step: 1, defaultValue: 2, unit: "mol", description: "Moles of ideal working fluid.", symbol: "n" }
    ],
    liveOutputs: [
      { key: "carnotEfficiency", label: "Carnot Efficiency (η)", formulaStr: "((1 - params.pistonVolumeV / params.tempT) * 100).toFixed(1)", unit: "%", description: "Maximum thermodynamic efficiency limit." },
      { key: "workOutput", label: "Net Work (W)", formulaStr: "(params.molesN * 8.314 * (params.tempT - params.pistonVolumeV) * 0.7).toFixed(1)", unit: "J", description: "Useful mechanical work extracted per cycle." }
    ],
    cherryObservation: {
      hinglishGuide: "Dhyan se dekho beta! Carnot Engine universe ka sabse ideal aur maximum efficient reversible engine hai. Efficiency (η = 1 - T_C / T_H) badhane ke liye ya toh Source (T_H) ko bohot garam karo, ya Sink (T_C) ko bohot thanda! 100% efficiency tabhi possible hai jab T_C = 0 K (Absolute Zero) ho, jo practical universe me impossible hai!",
      keyRuleLaw: "Second Law of Thermodynamics & Carnot's Theorem",
      examTrap: "NEET/JEE Alert: Carnot efficiency working substance (gas) ke nature par bilkul depend nahi karti! Chahe Monoatomic ho, Diatomic ho, ya real steam—efficiency sirf aur sirf T_H aur T_C ke absolute temperatures par depend karti hai!",
      whatToObserve: [
        "Source Temp (T_H) badhane se indicator diagram ka enclosed area aur efficiency badhti hai.",
        "Sink Temp (T_C) reduce karne se efficiency sharply increase hoti hai.",
        "Dono temperatures barabar (T_H = T_C) hone par efficiency 0% ho jaati hai kyunki heat flow band ho jata hai."
      ],
      proTip: "Modern thermal power plants and car engines operate on modified cycles like Rankine and Otto cycles, always striving to get closer to the theoretical Carnot limit!"
    },
    visualTheme: {
      primaryColor: "#f59e0b",
      accentColor: "#ef4444",
      bgTheme: "dark"
    }
  },
};
