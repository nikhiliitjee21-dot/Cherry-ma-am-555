import { AISimulationSpec } from "../labTypes";

export const BIOLOGY_PRESETS: Record<string, AISimulationSpec> = {
  "photosynthesis light phase": {
    id: "sim-photosynthesis-light",
    topic: "Photosynthesis Light Phase",
    title: "Thylakoid Membrane: Z-Scheme & ATP Photophosphorylation",
    hindiTitle: "प्रकाश संश्लेषण प्रकाश अभिक्रिया: Z-स्कीम एवं ATP संश्लेषण",
    subject: "biology",
    grade: "Class 11",
    category: "Plant Physiology",
    conceptFormula: "2\\text{H}_2\\text{O} + 2\\text{NADP}^+ + 3\\text{ADP} + 3\\text{P}_i \\xrightarrow{\\text{Light}} \\text{O}_2 + 2\\text{NADPH} + 2\\text{H}^+ + 3\\text{ATP}",
    secondaryFormulas: [
      { label: "Water Photolysis (PS II)", formula: "2\\text{H}_2\\text{O} \\to \\text{O}_2 + 4\\text{H}^+ + 4e^-" },
      { label: "Chemiosmotic Proton Motive Force", formula: "\\Delta p = \\Delta \\psi - \\frac{2.3RT}{F} \\Delta \\text{pH}" }
    ],
    simulationType: "cellular_flow",
    description: "Light photons excite chlorophyll electrons in Photosystem II (P680) and Photosystem I (P700), pumping protons into the thylakoid lumen to drive the ATP synthase rotor.",
    parameters: [
      { key: "lightIntensity", label: "Light Intensity (Photons)", min: 20, max: 100, step: 10, defaultValue: 75, unit: "μmol/m²s", description: "Sunlight flux incident on Chloroplast thylakoid.", symbol: "I" },
      { key: "co2Concentration", label: "CO₂ Availability", min: 200, max: 800, step: 50, defaultValue: 400, unit: "ppm", description: "Atmospheric CO₂ concentration for Calvin cycle sink.", symbol: "[CO₂]" },
      { key: "temperature", label: "Enzyme Temperature", min: 10, max: 45, step: 5, defaultValue: 25, unit: "°C", description: "Optimum temperature for ATP synthase and RuBisCO.", symbol: "T" },
      { key: "waterSupply", label: "Water Availability", min: 20, max: 100, step: 10, defaultValue: 90, unit: "%", description: "Water for photolysis at Oxygen Evolving Complex (OEC).", symbol: "H₂O" },
    ],
    liveOutputs: [
      { key: "atpProduction", label: "ATP Synthase Rate", formulaStr: "0.85 \\times I \\times (T / 25)", unit: "nmol/s", description: "Rate of ATP generation via proton turbine rotation." },
      { key: "oxygenEvolution", label: "O₂ Gas Evolution", formulaStr: "0.5 \\times I \\times (H_2O / 100)", unit: "mL/min", description: "Byproduct oxygen released from photolysis." },
      { key: "protonGradient", label: "Lumen Proton Gradient (ΔpH)", formulaStr: "2.4 \\times (I / 100)", unit: "pH units", description: "High H⁺ concentration built inside the thylakoid lumen." }
    ],
    cherryObservation: {
      hinglishGuide: "Observe karo beta! Thylakoid membrane me photons jab PS II (P680) par girte hain, toh water split hota hai (Photolysis) aur Oxygen gas release hoti hai. Protons (H⁺) lumen ke andar ikattha hokar high gradient banate hain, jo ATP Synthase ke rotor ko ghumakar energy banata hai!",
      keyRuleLaw: "Peter Mitchell's Chemiosmotic Hypothesis & Non-Cyclic Photophosphorylation",
      examTrap: "NEET/Board Trap: Oxygen gas (O₂) comes from WATER (H₂O) photolysis at PS II, NOT from CO₂! This was proven by Ruben & Kamen using oxygen-18 tracer isotope!",
      whatToObserve: [
        "Light intensity badhane se electron transfer chain (ETC) tez chalti hai.",
        "ATP Synthase rotor ghoomta hai jab protons stroma me wapas flow karte hain.",
        "Temperature 40°C se upar jane par enzymes denature hone lagte hain aur rate gir jati hai."
      ],
      proTip: "Both ATP and NADPH are called Assimilatory Power of light reaction, which are consumed in dark reaction (Calvin cycle)!"
    },
    visualTheme: {
      primaryColor: "#10b981",
      accentColor: "#059669",
      bgTheme: "lab"
    }
  },

  "human heart circulation": {
    id: "sim-heart-circulation",
    topic: "Human Heart & Double Circulation",
    title: "Human Heart & Double Blood Circulation",
    hindiTitle: "मानव हृदय एवं दोहरा रक्त परिसंचरण",
    subject: "biology",
    grade: "Class 10",
    category: "Human Physiology & Circulation",
    conceptFormula: "\\text{Cardiac Output} = \\text{Stroke Volume} \\times \\text{Heart Rate} = 70\\text{ mL} \\times \\text{HR}, \\quad \\text{BP} = \\frac{120}{80} \\text{ mmHg}",
    secondaryFormulas: [
      { label: "Cardiac Output Formula", formula: "CO = SV \\times HR = 0.070 \\times HR \\text{ L/min}" },
      { label: "Mean Arterial Pressure (MAP)", formula: "MAP = \\text{Diastolic} + \\frac{1}{3}(\\text{Systolic} - \\text{Diastolic})" },
      { label: "Blood Flow Rate (Poiseuille)", formula: "Q = \\frac{\\Delta P \\pi r^4}{8 \\eta L}" }
    ],
    simulationType: "heart_circulation",
    description: "Interactive 4-chamber human heart with synchronized atrial/ventricular pumping, tricuspid/bicuspid valve leaflets, pulmonary and systemic double loops, and live ECG monitor.",
    parameters: [
      { key: "heartRate", label: "Heart Rate (BPM)", min: 50, max: 160, step: 2, defaultValue: 72, unit: "BPM", description: "Beats per minute regulated by the SA (Sinoatrial) Pacemaker node.", symbol: "HR" },
      { key: "exerciseLevel", label: "Activity (1:Rest, 2:Jog, 3:Sprint)", min: 1, max: 3, step: 1, defaultValue: 1, unit: "level", description: "Physical exertion state demanding higher cardiac output.", symbol: "Act" },
      { key: "vascularResistance", label: "Vascular Resistance", min: 80, max: 140, step: 5, defaultValue: 100, unit: "%", description: "Arterial systemic peripheral resistance affecting Blood Pressure.", symbol: "TPR" }
    ],
    liveOutputs: [
      { key: "cardiacOutput", label: "Cardiac Output (CO)", formulaStr: "(70 * HR) / 1000", unit: "L/min", description: "Total volume of oxygenated blood pumped per minute." },
      { key: "bloodPressure", label: "Blood Pressure (BP)", formulaStr: "120/80 scaled", unit: "mmHg", description: "Arterial pressure during Systole / Diastole." },
      { key: "cyclePhase", label: "Cardiac Cycle Phase", formulaStr: "Systole / Diastole", unit: "", description: "Current stage: Ventricular Pumping vs Chamber Filling." },
      { key: "oxygenSaturation", label: "Arterial O₂ Saturation", formulaStr: "98 - 99", unit: "%", description: "Oxygen saturation in systemic arterial blood." }
    ],
    cherryObservation: {
      hinglishGuide: "Human heart 4-chambered hota hai jisme pure oxygenated blood aur deoxygenated blood kabhi mix nahi hote! Isko DOUBLE CIRCULATION bolte hain: 1. Pulmonary Loop (Right Ventricle se Lungs tak aur back to Left Atrium) aur 2. Systemic Loop (Left Ventricle se poori body tissues tak aur back to Right Atrium)! SA Node hamare dil ka natural pacemaker hai!",
      keyRuleLaw: "Double Circulation & Cardiac Cycle Mechanics",
      examTrap: "Board Exam Trap: Pulmonary Artery deoxygenated blood carry karti hai (heart se lungs), jabki Pulmonary Vein oxygenated blood carry karti hai (lungs se heart)! Ye dono arteries aur veins ke standard rule ka exception hain!",
      whatToObserve: [
        "Heart Rate badhane par chambers ki rhythmic contraction tezi se animate hoti hai.",
        "Tricuspid aur Bicuspid (Mitral) valves ventricles ke contract hone par band hokar 'LUB' sound banate hain.",
        "Semilunar valves aorta aur pulmonary trunk ke base par band hone par 'DUB' sound banate hain."
      ],
      proTip: "Normal resting blood pressure 120/80 mmHg hota hai, jisme 120 mmHg Systolic pressure (ventricle contraction) aur 80 mmHg Diastolic pressure (chamber relaxation) hota hai!"
    },
    visualTheme: {
      primaryColor: "#ef4444",
      accentColor: "#3b82f6",
      bgTheme: "slate"
    }
  },

  "osmosis and plasmolysis": {
    id: "sim-osmosis-plasmolysis",
    topic: "Osmosis, Turgidity & Plasmolysis",
    title: "Osmosis, Turgor Pressure & Plasmolysis",
    hindiTitle: "परासरण, स्फीति दाब एवं जीवद्रव्यकुंचन (Plasmolysis)",
    subject: "biology",
    grade: "Class 9",
    category: "Cell Biology & Transport",
    conceptFormula: "\\Psi_w = \\Psi_s + \\Psi_p, \\quad \\text{Net Water Flow: High } \\Psi_w \\to \\text{Low } \\Psi_w",
    secondaryFormulas: [
      { label: "Water Potential Equation", formula: "\\Psi_w = \\Psi_s + \\Psi_p" },
      { label: "Solute Potential (Van 't Hoff)", formula: "\\Psi_s = -i C R T" },
      { label: "Turgor Pressure Condition", formula: "\\text{Turgid: } \\Psi_p > 0, \\quad \\text{Flaccid: } \\Psi_p = 0" }
    ],
    simulationType: "osmosis_cells",
    description: "Investigate selective permeability, endosmosis, exosmosis, and plasmolysis. Compare plant cells (with rigid cellulose wall) against animal red blood cells (RBCs) across varying salinity.",
    parameters: [
      { key: "soluteConcentration", label: "External Solute (NaCl %)", min: 0, max: 10, step: 0.5, defaultValue: 0.9, unit: "%", description: "Saline concentration of surrounding beaker solution (0%=Pure water, 0.9%=Isotonic, >2%=Hypertonic).", symbol: "C" },
      { key: "cellType", label: "Cell Model (1:Plant, 2:Animal RBC)", min: 1, max: 2, step: 1, defaultValue: 1, unit: "type", description: "1 = Onion Peel Plant Cell (with wall), 2 = Animal Red Blood Cell (no wall).", symbol: "Type" },
      { key: "elapsedTime", label: "Incubation Time (mins)", min: 1, max: 20, step: 1, defaultValue: 5, unit: "min", description: "Duration cell has been exposed to the surrounding osmotic solution.", symbol: "t" }
    ],
    liveOutputs: [
      { key: "solutionTonicity", label: "Solution Tonicity", formulaStr: "Hypotonic / Isotonic / Hypertonic", unit: "", description: "Relative osmotic pressure compared to intracellular cytoplasm (0.9%)." },
      { key: "cellState", label: "Cell State & Morphology", formulaStr: "Turgid / Flaccid / Plasmolyzed / Lysed", unit: "", description: "Physical shape, membrane integrity, and vacuole volume." },
      { key: "turgorPressure", label: "Turgor Pressure (Ψₚ)", formulaStr: "Pressure on wall", unit: "kPa", description: "Hydrostatic pressure exerted by protoplast against cellulose cell wall." },
      { key: "waterFluxDir", label: "Net Water Movement", formulaStr: "Inflow / Outflow / Equil", unit: "", description: "Direction of osmosis across the semipermeable plasma membrane." }
    ],
    cherryObservation: {
      hinglishGuide: "Osmosis semi-permeable membrane ke through water molecules ka movement hai high water potential (dilute) se low water potential (concentrated) ki taraf! Hypotonic solution (pure water) me plant cell pani soak karke TURGID ho jaata hai, aur rigid cell wall use phatne (burst) se bachati hai! Lekin Hypertonic solution (namak ka paani) me exosmosis ki wajah se cytoplasm shrink hokar cell wall se alag ho jata hai - isko PLASMOLYSIS kehte hain!",
      keyRuleLaw: "Laws of Osmosis & Water Potential (Ψ_w = Ψ_s + Ψ_p)",
      examTrap: "Crucial Difference: Animal cells (jaise RBC) me cell wall nahi hoti! Isliye hypotonic solution me RBC swell hokar BURST (Hemolysis/Lysis) ho jaata hai, jabki plant cell me turgor pressure cell wall ko counterbalance karta hai!",
      whatToObserve: [
        "Solute % ko 0% (Hypotonic) karne par water cell ke andar rush karta hai (Endosmosis).",
        "Solute % ko 5-10% (Hypertonic) karne par vacuole shrink hota hai aur plasma membrane contract hoti hai (Plasmolysis).",
        "0.9% NaCl standard isotonic physiological saline hota hai jahan cell normal rahta hai."
      ],
      proTip: "Achar (Pickles) aur Jam me high salt/sugar daalna ek biological preservative hai kyunki bacteria hypertonic environment me plasmolysis se mar jaate hain!"
    },
    visualTheme: {
      primaryColor: "#10b981",
      accentColor: "#06b6d4",
      bgTheme: "slate"
    }
  },

  "dna replication fork": {
    id: "sim-dna-replication",
    topic: "DNA Replication Fork & Molecular Synthesis",
    title: "DNA Replication Fork: Semi-Conservative Molecular Synthesis",
    hindiTitle: "डीएनए प्रतिकृति: द्विशाख एवं अर्ध-संरक्षी आणविक संश्लेषण",
    subject: "biology",
    grade: "Class 12",
    category: "Molecular Biology & Genetics",
    conceptFormula: "\\text{DNA (Parental)} \\xrightarrow{\\text{Helicase + Polymerase}} 2 \\times \\text{DNA (1 Old Strand + 1 New Strand)}",
    secondaryFormulas: [
      { label: "Semi-Conservative Rule", formula: "\\text{Meselson-Stahl Experiment: 50\\% Heavy } ^{15}\\text{N} + 50\\% \\text{Light } ^{14}\\text{N}" },
      { label: "Chargaff's Rule", formula: "\\text{A} = \\text{T} \\quad (2 \\text{ H-bonds}), \\quad \\text{G} \\equiv \\text{C} \\quad (3 \\text{ H-bonds})" },
      { label: "Directionality", formula: "\\text{Synthesis occurs strictly } 5' \\to 3'" }
    ],
    simulationType: "dna_replication",
    description: "Watch DNA Helicase unzip the parental double helix into a Y-shaped replication fork. DNA Polymerase III continuously synthesizes the leading strand while synthesizing the lagging strand discontinuously via Okazaki fragments.",
    parameters: [
      { key: "helicaseSpeed", label: "Helicase Unwinding Rate", min: 10, max: 100, step: 10, defaultValue: 50, unit: "bp/s", description: "Rate at which DNA Helicase breaks hydrogen bonds to unzip the double helix.", symbol: "Helicase" },
      { key: "polymeraseRate", label: "DNA Polymerase III Speed", min: 20, max: 100, step: 10, defaultValue: 60, unit: "nt/s", description: "Catalytic polymerization speed adding complementary dNTPs.", symbol: "Polymerase" },
      { key: "topoisomeraseRelief", label: "Topoisomerase Supercoil Relief", min: 20, max: 100, step: 10, defaultValue: 80, unit: "%", description: "Relieves torsional strain ahead of the advancing replication fork.", symbol: "Gyrase" }
    ],
    liveOutputs: [
      { key: "leadingBasePairs", label: "Leading Strand Replicated", formulaStr: "Math.floor(simTime * 35)", unit: "bp", description: "Continuously synthesized daughter strand moving into fork." },
      { key: "okazakiFragments", label: "Okazaki Fragments Formed", formulaStr: "Math.floor(simTime * 0.8)", unit: "fragments", description: "Discontinuous lagging strand segments joined by DNA Ligase." },
      { key: "forkProgress", label: "Fork Advance Position", formulaStr: "(simTime * 2.5).toFixed(1)", unit: "nm", description: "Physical displacement of the active replication bubble." }
    ],
    cherryObservation: {
      hinglishGuide: "DNA replication semi-conservative hoti hai - matlab har naye bane DNA molecule me EK strand purani parental hoti hai aur EK strand bilkul nayi hoti hai! DNA Polymerase enzyme ki ek strict condition hoti hai: ye nayi strand sirf aur sirf 5' se 3' direction me hi bana sakta hai! Isliye 3'->5' template par continuous 'Leading Strand' banti hai, jabki 5'->3' template par tukdon me 'Lagging Strand' (Okazaki fragments) banti hai!",
      keyRuleLaw: "Meselson & Stahl Semi-Conservative Replication & Chargaff's Equivalence Rule",
      examTrap: "NEET Trap Alert: DNA Polymerase replication akele start nahi kar sakta! Use shuruat karne ke liye RNA Primer (jo Primase enzyme banata hai) aur ek free 3'-OH group ki zaroorat hoti hai!",
      whatToObserve: [
        "Unwinding Fork: Helicase enzyme double helix ke H-bonds ko break karte hue aage badhta hai.",
        "Color-coded nitrogenous bases: Adenine (Green) binds Thymine (Red) with 2 bonds; Guanine (Blue) binds Cytosine (Yellow) with 3 bonds.",
        "Lagging strand par discontinuous Okazaki fragments bante hain jinhe baad me DNA Ligase 'molecular glue' se seal karta hai."
      ],
      proTip: "PCR (Polymerase Chain Reaction) me isi biology principle ko Taq Polymerase aur thermocycler se in-vitro use kiya jata hai!"
    },
    visualTheme: {
      primaryColor: "#10b981",
      accentColor: "#6366f1",
      bgTheme: "slate"
    }
  },
};
