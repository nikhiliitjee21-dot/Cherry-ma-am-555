import { AISimulationSpec } from "../labTypes";

export const CHEMISTRY_PRESETS: Record<string, AISimulationSpec> = {
  "bohr atomic model": {
    id: "sim-bohr-atomic-model",
    topic: "Bohr's Atomic Model & Shells",
    title: "Bohr's Atomic Model & Electron Shells",
    hindiTitle: "बोहर का परमाणु मॉडल एवं इलेक्ट्रॉनिक विन्यास",
    subject: "chemistry",
    grade: "Class 9",
    category: "Atomic Structure",
    conceptFormula: "2n^2 \\quad (K=2, L=8, M=18), \\quad r_n = 0.529 \\frac{n^2}{Z} \\text{ Å}, \\quad E_n = -13.6 \\frac{Z^2}{n^2} \\text{ eV}",
    secondaryFormulas: [
      { label: "Bohr Quantization of Angular Momentum", formula: "m v r = n \\frac{h}{2\\pi}" },
      { label: "Photon Emission/Absorption Energy", formula: "\\Delta E = E_2 - E_1 = h\\nu = \\frac{hc}{\\lambda}" },
      { label: "Bohr Orbit Radius Formula", formula: "r_n = 0.529 \\frac{n^2}{Z} \\text{ Å}" }
    ],
    simulationType: "bohr_atomic_shells",
    description: "Explore atomic orbitals (K, L, M, N), electron configuration (2n² rule), and photon excitation/emission spectra across elements from Hydrogen (Z=1) to Calcium (Z=20).",
    parameters: [
      { key: "atomicNumber", label: "Atomic Number (Z)", min: 1, max: 20, step: 1, defaultValue: 6, unit: "Z", description: "Select element: 1=H, 2=He, 6=C, 8=O, 11=Na, 17=Cl, 20=Ca.", symbol: "Z" },
      { key: "excitationLevel", label: "Energy Excitation (n)", min: 1, max: 4, step: 1, defaultValue: 1, unit: "n", description: "Promote outer electron to higher energy quantum shell (n=1 to n=4).", symbol: "n" },
      { key: "orbitSpeed", label: "Orbit Speed Rate", min: 0.5, max: 2.5, step: 0.5, defaultValue: 1.0, unit: "x", description: "Animation speed multiplier for orbiting electrons.", symbol: "ω" }
    ],
    liveOutputs: [
      { key: "elementName", label: "Element & Symbol", formulaStr: "Element(Z)", unit: "", description: "Chemical name and IUPAC symbol of selected element." },
      { key: "electronConfig", label: "Shell Config (K,L,M,N)", formulaStr: "Shells", unit: "e⁻", description: "Electron distribution in K, L, M, N energy levels." },
      { key: "valenceElectrons", label: "Valence Electrons", formulaStr: "Outer e⁻", unit: "e⁻", description: "Number of electrons in the outermost valence shell." },
      { key: "groundEnergy", label: "Bohr Energy Level (Eₙ)", formulaStr: "-13.6 * Z² / n²", unit: "eV", description: "Quantum energy of the outermost active shell." }
    ],
    cherryObservation: {
      hinglishGuide: "Bohr's Postulate ke anusaar electrons fixed stationary circular orbits me ghoomte hain bina energy radiate kiye! Maximum capacity 2n² rule follow karti hai: K shell (n=1) = 2 electrons, L shell (n=2) = 8 electrons, M shell (n=3) = 8/18 electrons! Jab electron bahar n=3 se n=2 me drop hota hai, tab photon emit hota hai!",
      keyRuleLaw: "Bohr's Quantum Postulates & Bohr-Bury Scheme (2n² rule)",
      examTrap: "Common Mistake: Outer shell me kabhi bhi 8 se zyada electrons nahi ho sakte (Octet Rule), chahe uski total theoretical capacity 18 ya 32 ho (jaise Calcium Z=20 me 2, 8, 8, 2 hota hai, na ki 2, 8, 10)!",
      whatToObserve: [
        "Z badhane se new electrons successive K, L, M, N shells me fill hote hain.",
        "Excitation level badhane par electron higher orbit par jump karta hai absorbing energy.",
        "De-excitation par colored photon wave packet outward radiate hota hai."
      ],
      proTip: "Atomic radius rₙ ∝ n²/Z hota hai, isliye shell number badhane se orbit ka size tezi se expand hota hai!"
    },
    visualTheme: {
      primaryColor: "#06b6d4",
      accentColor: "#a855f7",
      bgTheme: "slate"
    }
  },

  "chemical reaction kinetics": {
    id: "sim-reaction-kinetics",
    topic: "Chemical Kinetics & Collision Theory",
    title: "Chemical Reaction Kinetics & Collision Theory",
    hindiTitle: "रासायनिक अभिक्रिया दर एवं संघट्ट सिद्धांत",
    subject: "chemistry",
    grade: "Class 12",
    category: "Chemical Kinetics",
    conceptFormula: "k = A e^{-\\frac{E_a}{RT}}, \\quad \\text{Rate} = k [A]^m [B]^n, \\quad t_{1/2} = \\frac{0.693}{k}",
    secondaryFormulas: [
      { label: "Arrhenius Rate Equation", formula: "k = A \\exp\\left(-\\frac{E_a}{RT}\\right)" },
      { label: "First Order Integrated Rate Law", formula: "\\ln[A]_t = \\ln[A]_0 - k t" },
      { label: "Activation Energy with Catalyst", formula: "E_a' < E_a \\implies k_{\\text{cat}} \\gg k_{\\text{uncat}}" }
    ],
    simulationType: "chemical_kinetics",
    description: "Witness molecular collision dynamics in real-time. Adjust temperature (T), reactant concentration, and catalyst to see effective collisions, activation energy barrier, and product formation.",
    parameters: [
      { key: "temperature", label: "Temperature (T)", min: 273, max: 423, step: 10, defaultValue: 300, unit: "K", description: "Absolute temperature of the reaction vessel (0°C to 150°C).", symbol: "T" },
      { key: "concentration", label: "Reactant Conc. [A]", min: 0.5, max: 3.0, step: 0.25, defaultValue: 1.5, unit: "M", description: "Initial molar concentration of reactant molecules.", symbol: "[A]" },
      { key: "catalyst", label: "Catalyst (1:Present, 0:None)", min: 0, max: 1, step: 1, defaultValue: 0, unit: "state", description: "Add positive catalyst to lower activation energy barrier Ea.", symbol: "Cat" },
      { key: "activationEnergy", label: "Base Activation Energy (Eₐ)", min: 30, max: 90, step: 5, defaultValue: 55, unit: "kJ/mol", description: "Minimum energy threshold required for productive chemical reaction.", symbol: "Eₐ" }
    ],
    liveOutputs: [
      { key: "rateConstant", label: "Rate Constant (k)", formulaStr: "A * exp(-Ea / RT)", unit: "s⁻¹", description: "Specific reaction velocity constant from Arrhenius law." },
      { key: "reactionVelocity", label: "Reaction Rate (R)", formulaStr: "k * [A]", unit: "M/s", description: "Speed of disappearance of reactants / appearance of products." },
      { key: "effectiveFraction", label: "Effective Collisions", formulaStr: "exp(-Ea / RT) * 100", unit: "%", description: "Percentage of total collisions possessing energy >= Ea." },
      { key: "halfLife", label: "Half-Life Period (t½)", formulaStr: "0.693 / k", unit: "s", description: "Time taken for reactant concentration to reduce to 50%." }
    ],
    cherryObservation: {
      hinglishGuide: "Arrhenius Equation k = A e^(-Ea/RT) kehti hai ki temperature badhane par molecules ki kinetic energy badhti hai aur effective collisions tezi se badhte hain! Catalyst add karne se reaction ka alternative path banta hai with LOWER Activation Energy (Ea), jisse reaction bina temperature badhaye 10-100 guna tez ho jaati hai!",
      keyRuleLaw: "Collision Theory of Chemical Reactions & Arrhenius Law",
      examTrap: "Exam Trap: Catalyst reaction ki Activation Energy (Ea) ko kam karta hai aur rate of forward and backward reactions dono ko equally badhata hai, lekin Equilibrium Constant (K_eq) aur Gibbs Free Energy (ΔG) ko bilkul change nahi karta!",
      whatToObserve: [
        "Temperature slider badhane se molecules tezi se bounce karte hain aur collision frequency badhti hai.",
        "Catalyst ON karne par reaction barrier chhota ho jata hai aur reaction rate spike hota hai.",
        "Concentration badhane se number of particles per unit volume badh jaate hain."
      ],
      proTip: "Rule of Thumb: For most chemical reactions, temperature me har 10°C (10 K) rise karne par reaction rate lagbhag DOUBLE ho jaata hai (Temperature Coefficient ≈ 2)!"
    },
    visualTheme: {
      primaryColor: "#f97316",
      accentColor: "#ef4444",
      bgTheme: "dark"
    }
  },

  "water electrolysis hofmann": {
    id: "sim-water-electrolysis",
    topic: "Electrolysis of Water & Faraday's Law",
    title: "Electrolysis of Water & Hofmann Voltameter",
    hindiTitle: "जल का विद्युत अपघटन (Hofmann Voltameter) एवं 2:1 गैस अनुपात",
    subject: "chemistry",
    grade: "Class 10",
    category: "Electrochemistry & Chemical Reactions",
    conceptFormula: "2\\text{H}_2\\text{O}(l) \\xrightarrow{\\text{Electricity}} 2\\text{H}_2(g) \\uparrow + \\text{O}_2(g) \\uparrow, \\quad V_{\\text{H}_2} : V_{\\text{O}_2} = 2 : 1",
    secondaryFormulas: [
      { label: "Cathode (Reduction)", formula: "4\\text{H}^+(aq) + 4e^- \\to 2\\text{H}_2(g)" },
      { label: "Anode (Oxidation)", formula: "2\\text{H}_2\\text{O}(l) \\to \\text{O}_2(g) + 4\\text{H}^+(aq) + 4e^-" },
      { label: "Faraday's Law of Electrolysis", formula: "m = Z I t = \\frac{M}{z F} I t" }
    ],
    simulationType: "water_electrolysis",
    description: "Decompose acidified water into hydrogen and oxygen gas using a Hofmann voltameter. Measure 2:1 gas volumetric ratio at cathode vs anode, observe effervescence bubbles, and conduct pop sound / glowing splint tests.",
    parameters: [
      { key: "cellVoltage", label: "DC Voltage (V)", min: 3, max: 18, step: 1.5, defaultValue: 12, unit: "V", description: "Direct current power supply potential driving electrolytic decomposition.", symbol: "V" },
      { key: "acidConcentration", label: "Acid Drops (H₂SO₄)", min: 1, max: 10, step: 1, defaultValue: 5, unit: "drops", description: "Dilute sulfuric acid catalyst to provide mobile H+ and SO4(2-) electrolyte ions.", symbol: "H+" },
      { key: "electrolysisTime", label: "Elapsed Time (t)", min: 10, max: 120, step: 10, defaultValue: 40, unit: "s", description: "Duration of continuous electric current flow.", symbol: "t" },
      { key: "testSplint", label: "Gas Spark Test (1:Off, 2:Cathode Pop, 3:Anode Rekindle)", min: 1, max: 3, step: 1, defaultValue: 1, unit: "test", description: "1: Off, 2: Hydrogen Pop Sound test at cathode, 3: Oxygen Glowing Splint rekindling at anode.", symbol: "Flame" }
    ],
    liveOutputs: [
      { key: "h2Volume", label: "Cathode Hydrogen Volume (H₂)", formulaStr: "(2 * volumeUnit).toFixed(1)", unit: "mL", description: "Hydrogen gas collected above negative cathode electrode." },
      { key: "o2Volume", label: "Anode Oxygen Volume (O₂)", formulaStr: "volumeUnit.toFixed(1)", unit: "mL", description: "Oxygen gas collected above positive anode electrode." },
      { key: "gasRatio", label: "Volume Ratio (H₂ : O₂)", formulaStr: "'2 : 1'", unit: "ratio", description: "Direct experimental proof of water chemical formula H₂O." },
      { key: "cellCurrent", label: "Electrolytic Current (I)", formulaStr: "current.toFixed(2)", unit: "A", description: "Faraday current passing through the acidified solution." }
    ],
    cherryObservation: {
      hinglishGuide: "Water (H₂O) me do hydrogen atoms aur ek oxygen atom hota hai! Isliye jab hum acidified water me se current pass karte hain, toh Cathode (Negative electrode) par HYDROGEN gas banti hai aur Anode (Positive electrode) par OXYGEN gas banti hai! Sabse khaas baat: Cathode par ikatthi hui Hydrogen ka volume Anode par ikatthi hui Oxygen ke volume ka THEEK DUGNA (2 : 1) hota hai!",
      keyRuleLaw: "Faraday's Electrolysis & Avogadro's Gas Law",
      examTrap: "Common Mistake: Pure distilled water electricity ka bad conductor hota hai! Isliye thoda dilute H₂SO₄ ya salt milana zaroori hota hai taaki mobile ions current carry kar sakein.",
      whatToObserve: [
        "Cathode tube me gas ka level Anode tube ke mukable do guna tezi se badhta hai (Ratio hamesha 2:1 rehta hai).",
        "Test Splint 2 select karke Cathode gas ke paas jalte hue matchstick lao - 'POP' sound ke sath burst hoga (Hydrogen test).",
        "Test Splint 3 select karke Anode gas ke paas bujhta hua glowing splint lao - wo turant bhadak kar jal uthega (Oxygen supports combustion)!"
      ],
      proTip: "Green Hydrogen economy me renewable solar/wind power se isi tarah clean water electrolysis karke zero-carbon fuel banaya ja raha hai!"
    },
    visualTheme: {
      primaryColor: "#0ea5e9",
      accentColor: "#10b981",
      bgTheme: "slate"
    }
  },

  "enzyme kinetics michaelis-menten": {
    id: "sim-enzyme-kinetics",
    topic: "Enzyme Kinetics Michaelis-Menten",
    title: "Enzyme Kinetics: Michaelis-Menten Mechanism & V_max",
    hindiTitle: "एंजाइम गतिकी: माइकेलिस-मेन्टेन क्रियाविधि एवं V_max",
    subject: "chemistry",
    grade: "Class 12",
    category: "Biochemistry & Chemical Kinetics",
    conceptFormula: "v = \\frac{V_{\\text{max}} [S]}{K_m + [S]}",
    secondaryFormulas: [
      { label: "Lineweaver-Burk Double Reciprocal", formula: "\\frac{1}{v} = \\frac{K_m}{V_{\\text{max}}} \\frac{1}{[S]} + \\frac{1}{V_{\\text{max}}}" },
      { label: "Catalytic Efficiency", formula: "\\text{Efficiency} = \\frac{k_{\\text{cat}}}{K_m}" },
      { label: "Turnover Number", formula: "k_{\\text{cat}} = \\frac{V_{\\text{max}}}{[E]_0}" }
    ],
    simulationType: "chemical_kinetics",
    description: "Investigate biological catalysis rates. Adjust substrate concentration [S], temperature, and enzyme levels to observe hyperbolic saturation and calculate Michaelis constant K_m.",
    parameters: [
      { key: "tempK", label: "Reaction Temperature (T)", min: 280, max: 350, step: 5, defaultValue: 310, unit: "K", description: "Incubation temperature (310 K = 37°C body temperature).", symbol: "T" },
      { key: "concA", label: "Substrate Concentration [S]", min: 0.1, max: 5.0, step: 0.2, defaultValue: 2.0, unit: "mM", description: "Substrate molecule concentration.", symbol: "[S]" },
      { key: "activationEnergy", label: "Inhibitor / Km Sensitivity", min: 15, max: 80, step: 5, defaultValue: 35, unit: "kJ/mol", description: "Affinity barrier parameter.", symbol: "Km" },
      { key: "hasCatalyst", label: "Enzyme Cofactor Activated", min: 0, max: 1, step: 1, defaultValue: 1, unit: "bool", description: "Enables active site catalytic boost.", symbol: "Co" }
    ],
    liveOutputs: [
      { key: "reactionRate", label: "Initial Velocity (v₀)", formulaStr: "(params.concA * 45 / (1.5 + params.concA)).toFixed(1)", unit: "μmol/min", description: "Rate of product formation." },
      { key: "saturationPct", label: "Active Site Saturation", formulaStr: "((params.concA / (1.5 + params.concA)) * 100).toFixed(0)", unit: "%", description: "Fraction of enzyme molecules bound to substrate." }
    ],
    cherryObservation: {
      hinglishGuide: "Wah beta! Enzymes hamare sharir ke super-fast biological catalysts hain! Low substrate [S] par rate directly proportional hoti hai (First Order). Lekin jaise hi substrate bohot zyada badhate hain, saare active sites saturate ho jaate hain aur rate ek flat plateau (V_max) par pahunch jaati hai (Zero Order)! Km wo substrate concentration hai jahan reaction rate theek V_max / 2 hoti hai!",
      keyRuleLaw: "Michaelis-Menten Equation & Enzyme Substrate Complex Kinetics",
      examTrap: "NEET Exam Alert: Competitive inhibitors Km ko badha dete hain lekin V_max wahi rehta hai! Non-competitive inhibitors V_max ko kam kar dete hain jabki Km unchanged rehta hai!",
      whatToObserve: [
        "Substrate [S] badhane se rate shuru me tezi se badhti hai fir V_max par saturate ho jaati hai.",
        "Temperature 40°C (313 K) se upar karne par rate girne lagti hai kyunki enzyme protein denature ho jata hai!",
        "Km chhota hone ka matlab enzyme ka substrate ke liye affinity bohot high hai."
      ],
      proTip: "Human body me Carbonic Anhydrase enzyme ek second me 10 lakh CO₂ molecules ko convert kar deta hai—one of the fastest enzymes known!"
    },
    visualTheme: {
      primaryColor: "#10b981",
      accentColor: "#38bdf8",
      bgTheme: "slate"
    }
  },
};
