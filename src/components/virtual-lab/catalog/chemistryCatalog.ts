import { LabExperiment } from "../labTypes";

export const CHEMISTRY_EXPERIMENTS: LabExperiment[] = [
  {
    id: "acid-base-ph",
    title: "pH Scale & Acid-Base Titration",
    hindiTitle: "अम्ल-क्षार उदासीनीकरण और pH स्केल",
    subject: "chemistry",
    grades: ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10", "Class 11", "Class 12"],
    category: "Chemical Reactions",
    icon: "🧪",
    description: "Dispense titrant drops from a calibrated burette into an acid analyte. Observe live universal indicator color shift and pH titration curve.",
    conceptFormula: "\\text{pH} = -\\log_{10}[\\text{H}^+], \\quad N_1 V_1 = N_2 V_2 \\quad (\\text{Equivalence at } \\text{pH}=7)",
    color: "from-emerald-500/20 to-teal-600/10",
    accentColor: "#059669",
    defaultParams: {
      titrantVolume: 0, // mL of 0.1M NaOH added (0 to 50 mL)
      indicatorType: 1, // 1: Phenolphthalein, 2: Methyl Orange, 3: Universal Indicator
      dripRate: 0, // 0: Stopped, 1: Slow Drip, 2: Fast
    },
    paramConfigs: [
      { key: "titrantVolume", label: "0.1M NaOH Added (Burette Volume)", min: 0, max: 50, step: 0.5, unit: "mL", description: "Volume of basic titrant dispensed into 25 mL of 0.1M HCl." },
      { key: "indicatorType", label: "Indicator (1:Phenol, 2:Methyl, 3:Universal)", min: 1, max: 3, step: 1, unit: "type", description: "Select pH chemical indicator for visual endpoint color transition." },
      { key: "dripRate", label: "Burette Valve Flow Rate", min: 0, max: 3, step: 1, unit: "drops/s", description: "Control live continuous dripping of NaOH from burette tip." },
    ],
    explanation: "At the equivalence point (25 mL of 0.1M NaOH added to 25 mL 0.1M HCl), exact neutralization occurs. A single drop swings pH from 3 to 11, causing instant indicator color transition.",
    aim: "To determine the strength and endpoint of a strong acid (HCl) by titrating against standard sodium hydroxide (NaOH) solution using indicators.",
    apparatus: ["Burette (50 mL with stopcock)", "Conical Flask (250 mL)", "Pipette (25 mL)", "Standard 0.1M NaOH Solution", "0.1M HCl Solution", "Phenolphthalein / Universal Indicator", "White Tile"],
    procedure: [
      { stepNumber: 1, title: "Fill Burette", instruction: "Rinse and fill the burette with standard 0.1 M NaOH up to the 0.0 mL mark." },
      { stepNumber: 2, title: "Pipette Out Acid", instruction: "Pipette exactly 25.0 mL of 0.1 M HCl into the conical flask placed on a white tile." },
      { stepNumber: 3, title: "Add Indicator Drops", instruction: "Add 2-3 drops of Phenolphthalein (colorless in acid) or Universal Indicator." },
      { stepNumber: 4, title: "Titrate to Endpoint", instruction: "Open burette stopcock dropwise while swirling. Stop when permanent light pink color persists for 30 seconds." }
    ],
    precautions: [
      "Remove air bubble from burette nozzle before noting initial reading.",
      "Always read the lower meniscus for colorless transparent solutions.",
      "Swirl the conical flask continuously while dispensing titrant drop by drop."
    ],
    vivaQuestions: [
      { question: "What is the pH of pure water at 25°C?", answer: "pH = 7.0 (Neutral), where [H⁺] = [OH⁻] = 1.0 × 10⁻⁷ M.", formula: "K_w = [\\text{H}^+][\\text{OH}^-] = 10^{-14}" },
      { question: "Why is phenolphthalein suitable for strong acid vs strong base titration?", answer: "Its color change interval (pH 8.2 to 10.0, colorless to pink) coincides cleanly with the steep vertical equivalence pH jump." },
      { question: "What is the difference between endpoint and equivalence point?", answer: "Equivalence point is the theoretical point where moles of acid equal moles of base; Endpoint is the experimental point signaled by indicator color change." }
    ]
  },
  {
    id: "bohr-atomic-model",
    title: "Bohr's Atomic Model & Electron Shells",
    hindiTitle: "बोहर का परमाणु मॉडल एवं इलेक्ट्रॉनिक विन्यास",
    subject: "chemistry",
    grades: ["Class 8", "Class 9", "Class 10", "Class 11"],
    category: "Atomic Structure",
    icon: "⚛️",
    description: "Explore atomic orbitals (K, L, M, N), electron configuration (2n² rule), and photon excitation/emission spectra across elements from Hydrogen (Z=1) to Calcium (Z=20).",
    conceptFormula: "2n^2 \\quad (K=2, L=8, M=18), \\quad r_n = 0.529 \\frac{n^2}{Z} \\text{ Å}, \\quad E_n = -13.6 \\frac{Z^2}{n^2} \\text{ eV}",
    color: "from-cyan-500/20 to-blue-600/10",
    accentColor: "#06b6d4",
    defaultParams: {
      atomicNumber: 6,
      excitationLevel: 1,
      orbitSpeed: 1.0,
    },
    paramConfigs: [
      { key: "atomicNumber", label: "Atomic Number (Z)", min: 1, max: 20, step: 1, unit: "Z", description: "Element selection: 1=H, 2=He, 6=C, 8=O, 11=Na, 17=Cl, 20=Ca." },
      { key: "excitationLevel", label: "Energy Excitation (n)", min: 1, max: 4, step: 1, unit: "n", description: "Promote outer electron to higher energy quantum shell (n=1 to n=4)." },
      { key: "orbitSpeed", label: "Orbit Speed Rate", min: 0.5, max: 2.5, step: 0.5, unit: "x", description: "Animation speed multiplier for orbiting electrons." },
    ],
    explanation: "Electrons revolve around the dense central nucleus in discrete stationary non-radiating circular orbits. Shell filling obeys the Bohr-Bury 2n² rule, with an octet rule limiting outer valence shells to 8 electrons.",
    aim: "To demonstrate the Bohr model of atom, atomic orbitals K, L, M, N, electronic configuration of the first 20 elements, and quantum transitions.",
    apparatus: ["Bohr Orbit Simulator", "Nucleus Charge Indicator (+Ze)", "Multi-shell Electron Emitter", "Emission Spectrometer Model"],
    procedure: [
      { stepNumber: 1, title: "Select Element by Z", instruction: "Adjust Atomic Number Z from 1 (Hydrogen) to 20 (Calcium) and observe shell filling." },
      { stepNumber: 2, title: "Count Shell Distribution", instruction: "Verify electron distribution: K shell (up to 2), L shell (up to 8), M shell (up to 8/18)." },
      { stepNumber: 3, title: "Promote Valence Electron", instruction: "Increase excitation level n and observe quantum jump to higher orbital with photon absorption." },
      { stepNumber: 4, title: "Observe Emission Wave", instruction: "Observe photon emission when electron de-excites back to ground state." }
    ],
    precautions: [
      "Maximum capacity of any shell is 2n², but outermost valence shell cannot exceed 8 electrons (Octet Rule).",
      "Electrons in stationary orbits do not radiate electromagnetic energy until a quantum transition occurs."
    ],
    vivaQuestions: [
      { question: "State the Bohr-Bury rule for maximum electrons in a shell.", answer: "The maximum number of electrons in orbit n is given by 2n² (K=2, L=8, M=18, N=32).", formula: "N_{\\max} = 2n^2" },
      { question: "What is the condition for quantization of angular momentum in Bohr atom?", answer: "Angular momentum must be an integral multiple of h / (2π).", formula: "m v r = \\frac{n h}{2\\pi}" },
      { question: "Why does Calcium (Z=20) have configuration 2, 8, 8, 2 instead of 2, 8, 10?", answer: "Because the outermost shell cannot hold more than 8 electrons, so the 4s orbital fills before 3d completes (Aufbau & Octet rule)." }
    ]
  },
  {
    id: "reaction-kinetics",
    title: "Chemical Kinetics & Collision Theory",
    hindiTitle: "रासायनिक अभिक्रिया दर एवं संघट्ट सिद्धांत",
    subject: "chemistry",
    grades: ["Class 10", "Class 11", "Class 12"],
    category: "Chemical Kinetics",
    icon: "💥",
    description: "Witness molecular collision dynamics in real-time. Adjust temperature, reactant concentration, and catalyst to see effective collisions, activation energy barrier, and product formation.",
    conceptFormula: "k = A e^{-\\frac{E_a}{RT}}, \\quad \\text{Rate} = k [A]^m [B]^n, \\quad t_{1/2} = \\frac{0.693}{k}",
    color: "from-amber-500/20 to-orange-600/10",
    accentColor: "#f97316",
    defaultParams: {
      temperature: 300,
      concentration: 1.5,
      catalyst: 0,
      activationEnergy: 55,
    },
    paramConfigs: [
      { key: "temperature", label: "Temperature (T)", min: 273, max: 423, step: 10, unit: "K", description: "Absolute temperature of reaction vessel." },
      { key: "concentration", label: "Reactant Conc. [A]", min: 0.5, max: 3.0, step: 0.25, unit: "M", description: "Initial concentration of reacting molecules." },
      { key: "catalyst", label: "Catalyst (1:Present, 0:None)", min: 0, max: 1, step: 1, unit: "state", description: "Add positive catalyst to lower activation energy barrier Ea." },
      { key: "activationEnergy", label: "Activation Energy (Eₐ)", min: 30, max: 90, step: 5, unit: "kJ/mol", description: "Energy threshold required for fruitful collisions." },
    ],
    explanation: "According to Collision Theory, for a reaction to occur, reactant molecules must collide with sufficient kinetic energy (≥ Activation Energy Ea) and proper steric orientation.",
    aim: "To study the effect of concentration, temperature, and catalyst on the rate of a chemical reaction using collision theory.",
    apparatus: ["Reaction Chamber Visualizer", "Thermostatic Heat Bath", "Concentration Dispenser", "Catalyst Addition Well", "Potential Energy Diagram"],
    procedure: [
      { stepNumber: 1, title: "Set Baseline Temperature", instruction: "Maintain chamber at T = 300 K (room temperature) and note collision frequency." },
      { stepNumber: 2, title: "Increase Temperature", instruction: "Raise temperature to 350-400 K and note how particle velocity and effective collision fraction increase." },
      { stepNumber: 3, title: "Introduce Catalyst", instruction: "Switch catalyst ON to lower activation energy Ea and observe immediate surge in product formation." },
      { stepNumber: 4, title: "Vary Concentration", instruction: "Increase reactant molarity to see higher collision density per unit volume." }
    ],
    precautions: [
      "Ensure temperature is converted to Kelvin (K = °C + 273.15) for all Arrhenius calculations.",
      "Catalyst lowers Ea for both forward and reverse paths equally without changing ΔH or equilibrium position."
    ],
    vivaQuestions: [
      { question: "What is Activation Energy (Ea)?", answer: "The minimum excess energy above ground state that reactant molecules must acquire to form the activated transition complex.", formula: "E_a = E_{\\text{threshold}} - E_{\\text{reactants}}" },
      { question: "What is the temperature coefficient of a reaction?", answer: "The ratio of rate constants at two temperatures differing by 10°C, typically equal to ~2 to 3.", formula: "\\text{Temp. Coeff.} = \\frac{k_{T+10}}{k_T} \\approx 2" },
      { question: "Does a catalyst affect the enthalpy change (ΔH) of a reaction?", answer: "No, a catalyst only provides an alternate pathway with lower activation energy; it does not change initial and final enthalpy states." }
    ]
  },
  {
    id: "water-electrolysis",
    title: "Electrolysis of Water & Hofmann Voltameter",
    hindiTitle: "जल का विद्युत अपघटन (Hofmann Voltameter) एवं 2:1 गैस अनुपात",
    subject: "chemistry",
    grades: ["Class 6", "Class 9", "Class 10", "Class 11"],
    category: "Electrochemistry & Chemical Reactions",
    icon: "🧪",
    description: "Decompose acidified water into hydrogen and oxygen using a Hofmann voltameter. Measure the strict 2:1 volume ratio, observe cathode/anode effervescence, and conduct hydrogen pop sound and oxygen glowing splint tests.",
    conceptFormula: "2\\text{H}_2\\text{O}(l) \\xrightarrow{\\text{DC Electricity}} 2\\text{H}_2(g) \\uparrow + \\text{O}_2(g) \\uparrow, \\quad V_{\\text{H}_2} : V_{\\text{O}_2} = 2 : 1",
    color: "from-sky-500/20 to-emerald-600/10",
    accentColor: "#0ea5e9",
    defaultParams: {
      cellVoltage: 12,
      acidConcentration: 5,
      electrolysisTime: 40,
      testSplint: 1,
    },
    paramConfigs: [
      { key: "cellVoltage", label: "DC Voltage (V)", min: 3, max: 18, step: 1.5, unit: "V", description: "Direct current potential difference applied across platinum electrodes." },
      { key: "acidConcentration", label: "Acid Catalyst (drops)", min: 1, max: 10, step: 1, unit: "drops", description: "Dilute sulfuric acid drops added to provide electrolyte ions for electrical conduction." },
      { key: "electrolysisTime", label: "Elapsed Time (s)", min: 10, max: 120, step: 10, unit: "s", description: "Duration of electrolysis driving cumulative gas production." },
      { key: "testSplint", label: "Gas Spark Test (1:Off, 2:Cathode Pop, 3:Anode Rekindle)", min: 1, max: 3, step: 1, unit: "test", description: "1: Normal operation, 2: Hydrogen Pop sound test at cathode, 3: Oxygen rekindle test at anode." },
    ],
    explanation: "Water decomposes into dihydrogen gas at the negative cathode and dioxygen gas at the positive anode. Avogadro's law confirms the 2:1 volume ratio matches the stoichiometry of H₂O.",
    aim: "To demonstrate electrolytic decomposition of water, verify the 2:1 stoichiometric volume ratio of H₂ to O₂, and confirm gas identities through diagnostic flame tests.",
    apparatus: ["Hofmann Voltameter with Platinum Electrodes", "Regulated DC Power Supply (12V)", "Dilute Sulfuric Acid Electrolyte", "Ignition Matchstick & Glowing Wood Splint"],
    procedure: [
      { stepNumber: 1, title: "Fill Hofmann Voltameter", instruction: "Fill inverted graduated glass tubes with acidified water (dilute H₂SO₄)." },
      { stepNumber: 2, title: "Apply DC Electric Current", instruction: "Switch on 12V DC power: observe continuous bubble effervescence at both platinum electrodes." },
      { stepNumber: 3, title: "Measure Gas Volume Ratio", instruction: "Read graduated columns: notice Hydrogen accumulates at cathode at exactly twice the volume rate of Oxygen at anode (2:1 ratio)." },
      { stepNumber: 4, title: "Perform Identification Tests", instruction: "Test cathode gas with flame for squeaky 'POP' sound (H₂); test anode gas with glowing splint to observe reignition (O₂ supports combustion)." }
    ],
    precautions: [
      "Pure water is an insulator; acid or ionic salt must be added to provide charge carriers (H⁺, SO₄²⁻).",
      "Hydrogen is flammable; perform flame pop tests strictly in small micro-quantities."
    ],
    vivaQuestions: [
      { question: "Why is the volume of gas collected at one electrode double that at the other?", answer: "Because water molecules contain two atoms of hydrogen for every one atom of oxygen: 2H₂O → 2H₂ + O₂. By Avogadro's law, equal volumes of gases contain equal numbers of molecules at constant temperature and pressure." },
      { question: "Why is dilute sulfuric acid added to water during electrolysis?", answer: "Pure distilled water has very low electrical conductivity due to minimal self-ionization. Acid provides abundant H⁺ and SO₄²⁻ ions to conduct current." },
      { question: "Write the half-cell reactions at cathode and anode.", answer: "Cathode (Reduction): 4H⁺ + 4e⁻ → 2H₂ (g). Anode (Oxidation): 2H₂O → O₂ (g) + 4H⁺ + 4e⁻." }
    ]
  },
];
