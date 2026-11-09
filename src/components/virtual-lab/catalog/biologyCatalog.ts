import { LabExperiment } from "../labTypes";

export const BIOLOGY_EXPERIMENTS: LabExperiment[] = [
  {
    id: "cell-microscope",
    title: "Virtual Cell Microscope: Plant vs Animal",
    hindiTitle: "कोशिका संरचना एवं सूक्ष्मदर्शी",
    subject: "biology",
    grades: ["Class 6", "Class 7", "Class 8", "Class 9", "Class 11"],
    category: "Cell Biology & Cytology",
    icon: "🔬",
    description: "Zoom through onion peel and human cheek epithelial cells up to 1000x magnification. Adjust fine focus, staining dye, and explore organelles.",
    conceptFormula: "\\text{Total Magnification} = \\text{Eyepiece (10x)} \\times \\text{Objective (4x / 10x / 40x / 100x)}",
    color: "from-teal-500/20 to-emerald-600/10",
    accentColor: "#0d9488",
    defaultParams: {
      magnification: 100, // 40x, 100x, 400x, 1000x
      sampleType: 1, // 1: Onion Peel (Plant), 2: Human Cheek (Animal), 3: Leaf Stomata
      focusDial: 50, // 0 to 100 (50 is crystal clear optimum focus)
      stainDye: 1, // 1: Methylene Blue, 2: Safranin Red, 3: Iodine Solution
    },
    paramConfigs: [
      { key: "magnification", label: "Total Magnification (40x - 1000x)", min: 40, max: 1000, step: 20, unit: "x", description: "Objective turret zoom power." },
      { key: "sampleType", label: "Slide Sample (1:Onion, 2:Cheek, 3:Stomata)", min: 1, max: 3, step: 1, unit: "sample", description: "Choose between plant cell, animal cell, or epidermal guard cells." },
      { key: "focusDial", label: "Fine Focus Knob (Target: 50)", min: 0, max: 100, step: 1, unit: "%", description: "Adjust objective distance for crystal clear focal sharpness." },
      { key: "stainDye", label: "Staining Dye (1:Blue, 2:Safranin, 3:Iodine)", min: 1, max: 3, step: 1, unit: "dye", description: "Chemical stain used to highlight nuclei and cell walls." },
    ],
    explanation: "Plant cells possess a rigid cellulose cell wall, large central vacuole, and plastids/chloroplasts. Animal cells lack cell walls, possessing flexible membranes and central nuclei.",
    aim: "To prepare temporary stained mounts of onion epidermal peel and human cheek cells to study their distinct microscopic structures.",
    apparatus: ["Compound Light Microscope", "Glass Slides & Coverslips", "Onion Bulb", "Sterile Toothpick", "Methylene Blue / Safranin Stain", "Glycerine", "Forceps & Needle"],
    procedure: [
      { stepNumber: 1, title: "Peel Onion Epidermis", instruction: "Peel a thin transparent membrane from the inner surface of an onion scale leaf." },
      { stepNumber: 2, title: "Stain the Mount", instruction: "Place peel in water on a slide, add 1 drop of Safranin/Methylene blue for 2 minutes." },
      { stepNumber: 3, title: "Apply Coverslip", instruction: "Add a drop of glycerine and gently lower coverslip with needle at 45° to avoid air bubbles." },
      { stepNumber: 4, title: "Focus under Microscope", instruction: "Observe under low power (10x), then switch to high power (40x/100x) and sharpen with fine focus knob." }
    ],
    precautions: [
      "Avoid folding of the onion peel or cell overlapping on the slide.",
      "Glycerine prevents dehydration and drying out of the biological specimen.",
      "Wipe off excess stain with blotting paper before placing on the microscope stage."
    ],
    vivaQuestions: [
      { question: "Why do plant cells have cell walls while animal cells do not?", answer: "Cell walls made of cellulose provide structural rigidity, mechanical support, and protection against osmotic bursting in plants that lack skeletons." },
      { question: "What is the function of the nucleus in a eukaryotic cell?", answer: "The nucleus houses the genetic material (DNA/chromosomes) and acts as the control center for cellular metabolism and reproduction." },
      { question: "Why is glycerine used when mounting slides?", answer: "Glycerine prevents the specimen from drying out (desiccation) and matches optical refractive indices for clear imaging." }
    ]
  },
  {
    id: "photosynthesis-light",
    title: "Thylakoid Membrane: Z-Scheme & ATP Synthesis",
    hindiTitle: "प्रकाश संश्लेषण प्रकाश अभिक्रिया: Z-स्कीम एवं ATP संश्लेषण",
    subject: "biology",
    grades: ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10", "Class 11"],
    category: "Plant Physiology",
    icon: "🌿",
    description: "Light photons excite chlorophyll electrons in PS II (P680) and PS I (P700), pumping protons into thylakoid lumen to drive ATP synthase rotor.",
    conceptFormula: "2\\text{H}_2\\text{O} + 2\\text{NADP}^+ + 3\\text{ADP} + 3\\text{P}_i \\xrightarrow{\\text{Light}} \\text{O}_2 + 2\\text{NADPH} + 2\\text{H}^+ + 3\\text{ATP}",
    color: "from-green-500/20 to-teal-600/10",
    accentColor: "#059669",
    defaultParams: {
      lightIntensity: 75,
      co2Concentration: 400,
      temperature: 25,
      waterSupply: 90,
    },
    paramConfigs: [
      { key: "lightIntensity", label: "Light Intensity (Photons)", min: 20, max: 100, step: 10, unit: "μmol/m²s", description: "Sunlight photon flux incident on Chloroplast thylakoid." },
      { key: "co2Concentration", label: "CO₂ Availability", min: 200, max: 800, step: 50, unit: "ppm", description: "Atmospheric CO₂ concentration for Calvin cycle sink." },
      { key: "temperature", label: "Enzyme Temperature", min: 10, max: 45, step: 5, unit: "°C", description: "Optimum temperature for ATP synthase and RuBisCO enzymes." },
      { key: "waterSupply", label: "Water Availability", min: 20, max: 100, step: 10, unit: "%", description: "Water for photolysis at Oxygen Evolving Complex (OEC)." },
    ],
    explanation: "Non-cyclic photophosphorylation transfers electrons from water via PS II and PS I to NADP⁺. The accumulated proton gradient (ΔpH) drives ATP synthase rotary motor to generate ATP.",
    aim: "To study the biochemical mechanism of light reaction, water photolysis, and chemiosmotic ATP generation in chloroplast thylakoid membranes.",
    apparatus: ["Chloroplast Isolation Fraction", "Spectrophotometer", "DCPIP Redox Dye (Hill Reagent)", "High Intensity LED Light Source", "Thermostatic Water Bath"],
    procedure: [
      { stepNumber: 1, title: "Illuminate Chloroplast Suspension", instruction: "Expose thylakoid membrane extract to varying light intensities (20 to 100 μmol/m²s)." },
      { stepNumber: 2, title: "Monitor DCPIP Decolorization", instruction: "Measure rate of blue DCPIP reduction to colorless DCPIPH₂ representing electron transfer rate." },
      { stepNumber: 3, title: "Track Oxygen Evolution", instruction: "Use Clark-type oxygen electrode to measure rate of O₂ gas evolution from water photolysis." },
      { stepNumber: 4, title: "Analyze Proton Pump Rate", instruction: "Observe lumen acidification (ΔpH = 2.4) driving ATP synthase catalytic headpiece rotation." }
    ],
    precautions: [
      "Keep isolated chloroplasts on ice in isotonic buffer before illumination.",
      "Maintain temperature below 35°C to prevent denaturation of photosynthetic complexes."
    ],
    vivaQuestions: [
      { question: "Where does the oxygen released during photosynthesis come from?", answer: "Oxygen comes exclusively from the photolysis of WATER (H₂O) at the Oxygen Evolving Complex of PS II, not from CO₂." },
      { question: "What is the Chemiosmotic Hypothesis of ATP synthesis?", answer: "Proposed by Peter Mitchell: Proton accumulation inside thylakoid lumen creates an electrochemical proton gradient (ΔpH), which releases energy as protons pass through CF₀-CF₁ ATP synthase.", formula: "\\text{ADP} + \\text{P}_i \\xrightarrow{\\Delta \\mu_{\\text{H}^+}} \\text{ATP}" },
      { question: "What are the primary absorption peaks of PS II and PS I?", answer: "Photosystem II absorbs peak light at 680 nm (P680); Photosystem I absorbs peak light at 700 nm (P700)." }
    ]
  },
  {
    id: "human-heart-circulation",
    title: "Human Heart & Double Blood Circulation",
    hindiTitle: "मानव हृदय एवं दोहरा रक्त परिसंचरण",
    subject: "biology",
    grades: ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10", "Class 11"],
    category: "Human Physiology & Circulation",
    icon: "🫀",
    description: "Interactive 4-chamber human heart with synchronized atrial/ventricular pumping, tricuspid/bicuspid valve leaflets, pulmonary and systemic double loops, and live ECG monitor.",
    conceptFormula: "\\text{Cardiac Output} = \\text{Stroke Volume} \\times \\text{Heart Rate} = 70\\text{ mL} \\times \\text{HR}, \\quad \\text{BP} = \\frac{120}{80} \\text{ mmHg}",
    color: "from-rose-500/20 to-red-600/10",
    accentColor: "#ef4444",
    defaultParams: {
      heartRate: 72,
      exerciseLevel: 1,
      vascularResistance: 100,
    },
    paramConfigs: [
      { key: "heartRate", label: "Heart Rate (BPM)", min: 50, max: 160, step: 2, unit: "BPM", description: "Beats per minute regulated by SA node." },
      { key: "exerciseLevel", label: "Activity (1:Rest, 2:Jog, 3:Sprint)", min: 1, max: 3, step: 1, unit: "level", description: "Physical exercise exertion level." },
      { key: "vascularResistance", label: "Vascular Resistance", min: 80, max: 140, step: 5, unit: "%", description: "Peripheral resistance affecting systolic/diastolic blood pressure." },
    ],
    explanation: "The human heart possesses four chambers: right atrium/ventricle for deoxygenated blood to the lungs (pulmonary circuit), and left atrium/ventricle for oxygenated blood to body organs (systemic circuit).",
    aim: "To demonstrate the structure of the human heart, double circulation pathways, cardiac cycle phases (systole & diastole), and heart rate regulation.",
    apparatus: ["Anatomical 4-Chamber Heart Model", "Pulmonary & Systemic Loop Manifold", "ECG Cardiac Monitor", "Sphygmomanometer Pressure Gauge"],
    procedure: [
      { stepNumber: 1, title: "Trace Deoxygenated Path", instruction: "Observe Vena Cava -> Right Atrium -> Tricuspid Valve -> Right Ventricle -> Pulmonary Artery to Lungs." },
      { stepNumber: 2, title: "Trace Oxygenated Path", instruction: "Observe Pulmonary Vein -> Left Atrium -> Bicuspid Valve -> Left Ventricle -> Aorta to Body Tissues." },
      { stepNumber: 3, title: "Adjust Heart Rate (BPM)", instruction: "Increase heart rate and observe synchronized rhythm of atrial/ventricular contraction and valve snap." },
      { stepNumber: 4, title: "Inspect ECG Waveform", instruction: "Correlate P-wave (atrial depolarization), QRS complex (ventricular depolarization), and T-wave." }
    ],
    precautions: [
      "Remember that Pulmonary Artery carries deoxygenated blood and Pulmonary Vein carries oxygenated blood.",
      "Left ventricular myocardial wall is significantly thicker than the right due to high systemic pressure demands."
    ],
    vivaQuestions: [
      { question: "Why is human circulation described as 'Double Circulation'?", answer: "Because blood passes through the heart twice during each complete circuit of the body: once via Pulmonary loop and once via Systemic loop." },
      { question: "Which node is the natural pacemaker of the heart?", answer: "The Sinoatrial (SA) node located in the upper right wall of the right atrium, which spontaneously generates electrical action potentials." },
      { question: "What causes the 'LUB-DUB' heart sounds?", answer: "LUB is caused by closure of Atrioventricular (Tricuspid & Bicuspid) valves during ventricular systole; DUB is caused by closure of Semilunar valves at onset of diastole." }
    ]
  },
  {
    id: "osmosis-plasmolysis",
    title: "Osmosis, Turgor Pressure & Plasmolysis",
    hindiTitle: "परासरण, स्फीति दाब एवं जीवद्रव्यकुंचन (Plasmolysis)",
    subject: "biology",
    grades: ["Class 8", "Class 9", "Class 10", "Class 11"],
    category: "Cell Biology & Transport",
    icon: "🔬",
    description: "Investigate selective permeability, endosmosis, exosmosis, and plasmolysis. Compare plant cells (with rigid cellulose wall) against animal red blood cells (RBCs) across varying salinity.",
    conceptFormula: "\\Psi_w = \\Psi_s + \\Psi_p, \\quad \\text{Net Water Flow: High } \\Psi_w \\to \\text{Low } \\Psi_w",
    color: "from-emerald-500/20 to-teal-600/10",
    accentColor: "#10b981",
    defaultParams: {
      soluteConcentration: 0.9,
      cellType: 1,
      elapsedTime: 5,
    },
    paramConfigs: [
      { key: "soluteConcentration", label: "External Solute (NaCl %)", min: 0, max: 10, step: 0.5, unit: "%", description: "Salinity of beaker solution (0%=Hypotonic, 0.9%=Isotonic, >2%=Hypertonic)." },
      { key: "cellType", label: "Cell Model (1:Plant, 2:Animal RBC)", min: 1, max: 2, step: 1, unit: "type", description: "1 = Onion Peel Plant Cell (rigid wall), 2 = Animal RBC (no cell wall)." },
      { key: "elapsedTime", label: "Incubation Time (mins)", min: 1, max: 20, step: 1, unit: "min", description: "Exposure duration to osmotic environment." },
    ],
    explanation: "Osmosis is the spontaneous net movement of water molecules through a semi-permeable membrane from a region of higher water potential (dilute) to lower water potential (concentrated).",
    aim: "To demonstrate osmosis, turgidity, flaccidity, and plasmolysis in plant and animal cells under hypotonic, isotonic, and hypertonic solutions.",
    apparatus: ["Compound Optical Microscope", "Onion Peel / Rheo Leaf Epidermal Mount", "Red Blood Cell Suspension", "Sodium Chloride (NaCl) Solutions (0%, 0.9%, 5%, 10%)"],
    procedure: [
      { stepNumber: 1, title: "Mount Cell in Hypotonic Medium", instruction: "Set NaCl to 0% (pure water). Observe endosmosis: plant cell swells to turgidity; RBC swells and hemolyses (bursts)." },
      { stepNumber: 2, title: "Mount Cell in Isotonic Medium", instruction: "Set NaCl to 0.9% physiological saline. Observe dynamic equilibrium with no net volume change." },
      { stepNumber: 3, title: "Mount Cell in Hypertonic Medium", instruction: "Set NaCl to 5-10%. Observe exosmosis: plant cell undergoes plasmolysis as protoplast shrinks away from cell wall; RBC crenates." },
      { stepNumber: 4, title: "Test Deplasmolysis", instruction: "Return salt concentration back to 0% to witness deplasmolysis as water re-enters the plant vacuole." }
    ],
    precautions: [
      "Ensure slides are kept moist during microscope observation to prevent uncalibrated evaporation.",
      "Notice that plant cell does not burst in pure water because rigid cellulose wall exerts opposing Wall Pressure (Turgor Pressure)."
    ],
    vivaQuestions: [
      { question: "What is Plasmolysis?", answer: "The shrinkage of the protoplast away from the cellulose cell wall of a plant cell when placed in a hypertonic solution due to exosmosis of water from the central vacuole." },
      { question: "Why do red blood cells burst in pure water while plant cells do not?", answer: "RBCs lack a rigid cell wall, so excessive endosmotic water intake ruptures the fragile plasma membrane (lysis); plant cells have a rigid cellulose wall that withstands high turgor pressure." },
      { question: "What is the relation between Water Potential (Ψw), Solute Potential (Ψs), and Pressure Potential (Ψp)?", answer: "Water potential is the sum of solute potential (always negative) and pressure potential.", formula: "\\Psi_w = \\Psi_s + \\Psi_p" }
    ]
  },
];
