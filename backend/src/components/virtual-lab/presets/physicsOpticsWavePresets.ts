import { AISimulationSpec } from "../labTypes";

export const PHYSICS_OPTICS_WAVE_PRESETS: Record<string, AISimulationSpec> = {
  "double slit interference": {
    id: "sim-double-slit",
    topic: "Double Slit Interference",
    title: "Young's Double Slit Wave Interference",
    hindiTitle: "यंग का द्वि-स्लिट प्रकाश व्यतिकरण",
    subject: "physics",
    grade: "Class 12",
    category: "Wave Optics",
    conceptFormula: "\\beta = \\frac{\\lambda D}{d}, \\quad I = 4I_0 \\cos^2\\left(\\frac{\\pi d \\sin\\theta}{\\lambda}\\right)",
    secondaryFormulas: [
      { label: "Bright Fringe Position (Constructive)", formula: "y_n = n \\frac{\\lambda D}{d}" },
      { label: "Dark Fringe Position (Destructive)", formula: "y_n = \\left(n - \\frac{1}{2}\\right) \\frac{\\lambda D}{d}" },
      { label: "Angular Fringe Width", formula: "\\theta_0 = \\frac{\\lambda}{d}" }
    ],
    simulationType: "wave_interference",
    description: "Coherent monochromatic light waves passing through two close slits (S₁, S₂) overlap on the screen to form alternating bright and dark interference fringes.",
    parameters: [
      { key: "wavelength", label: "Wavelength (λ)", min: 400, max: 700, step: 20, defaultValue: 532, unit: "nm", description: "Wavelength of the monochromatic laser source (Violet to Red).", symbol: "λ" },
      { key: "slitDistance", label: "Slit Separation (d)", min: 0.1, max: 0.8, step: 0.05, defaultValue: 0.25, unit: "mm", description: "Distance between the two narrow slits S₁ and S₂.", symbol: "d" },
      { key: "screenDistance", label: "Screen Distance (D)", min: 0.5, max: 2.0, step: 0.1, defaultValue: 1.2, unit: "m", description: "Distance from the double-slit plane to the observation screen.", symbol: "D" },
      { key: "sourceIntensity", label: "Laser Intensity (I₀)", min: 20, max: 100, step: 10, defaultValue: 80, unit: "%", description: "Base intensity of the incoming coherent laser beam.", symbol: "I₀" },
    ],
    liveOutputs: [
      { key: "fringeWidth", label: "Fringe Width (β)", formulaStr: "(\\lambda \\times D) / d", unit: "mm", description: "Separation between two consecutive bright or dark fringes." },
      { key: "maxIntensity", label: "Central Maxima Intensity (I_max)", formulaStr: "4 \\times I_0", unit: "a.u.", description: "Peak intensity at central bright fringe y = 0." },
      { key: "angularWidth", label: "Angular Width (θ₀)", formulaStr: "(\\lambda / d) \\times 1000", unit: "mrad", description: "Angular spread of the central interference fringe." }
    ],
    cherryObservation: {
      hinglishGuide: "Arrey beta dhyan se dekho! Slit distance (d) ko jab hum kam karte hain, toh screen par fringe width (β) badh jaati hai kyunki β aur d inversely proportional hain (β ∝ 1/d). Wavelength (λ) badhane par (jaise Green se Red laser) fringes aur choudi (wider) ho jaati hain!",
      keyRuleLaw: "Huygens' Principle & Principle of Wave Superposition",
      examTrap: "Board Exam Trap: 90% students bhool jaate hain ki agar pure apparatus ko paani (water, n = 1.33) me duba diya jaye, toh wavelength λ' = λ/n kam ho jaati hai aur fringe width β bhi 1.33 times shrink ho jaati hai!",
      whatToObserve: [
        "Slit distance 'd' badhane se fringes paas-paas (narrow) aa jaati hain.",
        "Laser Wavelength 'λ' badhane se fringes phailti hain (Red has maximum fringe width).",
        "Screen Distance 'D' badhane se pattern expand hota hai."
      ],
      proTip: "Central fringe (y=0) par path difference Δx = 0 hota hai, isliye central maxima hamesha bright hota hai!"
    },
    visualTheme: {
      primaryColor: "#22c55e",
      accentColor: "#10b981",
      bgTheme: "dark"
    },
    customVisualConfig: {
      graphType: "intensity",
      showVectors: true
    }
  },

  "doppler effect": {
    id: "sim-doppler-effect",
    topic: "Doppler Effect in Sound Waves",
    title: "Doppler Effect: Moving Sound Source & Wavefront Compression",
    hindiTitle: "डॉप्लर प्रभाव: गतिशील ध्वनि स्रोत एवं तरंगदैर्घ्य संकुचन",
    subject: "physics",
    grade: "Class 11",
    category: "Waves & Acoustics",
    conceptFormula: "f' = f_0 \\left( \\frac{v \\pm v_o}{v \\mp v_s} \\right)",
    secondaryFormulas: [
      { label: "Apparent Wavelength Ahead (Compression)", formula: "\\lambda' = \\frac{v - v_s}{f_0}" },
      { label: "Mach Number & Sonic Cone", formula: "M = \\frac{v_s}{v} \\quad (M > 1 \\implies \\text{Sonic Shockwave})" }
    ],
    simulationType: "wave_interference",
    description: "Apparent change in frequency of a sound wave for an observer moving relative to its source, showing compressed circular wavefronts ahead and elongated wavefronts behind.",
    parameters: [
      { key: "sourceSpeed", label: "Source Velocity (v_s)", min: 0, max: 300, step: 20, defaultValue: 120, unit: "m/s", description: "Speed of the siren/vehicle moving to the right.", symbol: "v_s" },
      { key: "soundSpeed", label: "Speed of Sound (v)", min: 300, max: 360, step: 10, defaultValue: 340, unit: "m/s", description: "Speed of sound in air at current temperature.", symbol: "v" },
      { key: "sourceFrequency", label: "Source Pitch (f₀)", min: 200, max: 1000, step: 50, defaultValue: 440, unit: "Hz", description: "Natural frequency of the siren (A4 note = 440Hz).", symbol: "f₀" },
      { key: "observerSpeed", label: "Observer Velocity (v_o)", min: -50, max: 50, step: 10, defaultValue: 0, unit: "m/s", description: "Velocity of the listener towards/away from source.", symbol: "v_o" },
    ],
    liveOutputs: [
      { key: "apparentFreqAhead", label: "Observed Pitch Ahead (f'_ahead)", formulaStr: "f_0 \\times (v / (v - v_s))", unit: "Hz", description: "Higher frequency heard by observer in front of moving source." },
      { key: "apparentFreqBehind", label: "Observed Pitch Behind (f'_behind)", formulaStr: "f_0 \\times (v / (v + v_s))", unit: "Hz", description: "Lower pitch heard by observer left behind." },
      { key: "machRatio", label: "Mach Ratio (v_s / v)", formulaStr: "v_s / v", unit: "Mach", description: "Ratio of source speed to sound speed." }
    ],
    cherryObservation: {
      hinglishGuide: "Notice kiya beta? Jab ambulance hamari taraf aati hai toh siren ki pitch high (teekhi) sunayi deti hai kyunki wave fronts aage ki taraf compress ho jaate hain (λ kam ho jata hai). Jaise hi wo hume cross karti hai, pitch instantly drop ho jaati hai!",
      keyRuleLaw: "Doppler's Principle for Mechanical & Electromagnetic Waves",
      examTrap: "Crucial Rule: Medium velocity (wind) alters effective sound speed, but Doppler shift occurs only if there is RELATIVE MOTION between source and listener!",
      whatToObserve: [
        "Source aage badhta hai toh circular waves aage dense aur peeche sparse ho jaati hain.",
        "Jab v_s = v (Mach 1), saari waves ek single barrier par stack ho jaati hain (Sound Barrier).",
        "Jab v_s > v (Supersonic), Mach Cone aur Sonic Boom banta hai!"
      ],
      proTip: "Doppler effect is used by police radar guns to catch speeding cars and by astronomers to measure expanding universe redshift!"
    },
    visualTheme: {
      primaryColor: "#ec4899",
      accentColor: "#db2777",
      bgTheme: "navy"
    }
  },

  "rutherford gold foil": {
    id: "sim-rutherford-scattering",
    topic: "Rutherford Alpha Particle Scattering",
    title: "Rutherford Gold Foil Experiment: Discovery of Atomic Nucleus",
    hindiTitle: "रदरफोर्ड स्वर्ण पत्र प्रयोग: परमाणु नाभिक की खोज",
    subject: "physics",
    grade: "Class 12",
    category: "Atomic Physics",
    conceptFormula: "N(\\theta) \\propto \\frac{1}{\\sin^4(\\theta / 2)}, \\quad r_0 = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2 Z e^2}{K}",
    secondaryFormulas: [
      { label: "Impact Parameter (b)", formula: "b = \\frac{1}{4\\pi\\varepsilon_0} \\frac{Z e^2 \\cot(\\theta/2)}{K}" },
      { label: "Distance of Closest Approach", formula: "r_0 = \\frac{4 k Z e^2}{m v^2}" }
    ],
    simulationType: "particle_collision",
    description: "Alpha particles (He²⁺) fired at thin gold foil; most pass straight through, while a tiny fraction deflect at large angles, proving atom is mostly empty space with a dense positive nucleus.",
    parameters: [
      { key: "alphaEnergy", label: "Alpha Kinetic Energy (K)", min: 3, max: 10, step: 0.5, defaultValue: 5.5, unit: "MeV", description: "Kinetic energy of alpha particles from Bismuth-214 source.", symbol: "K" },
      { key: "atomicNumber", label: "Target Nucleus (Gold Z)", min: 29, max: 92, step: 10, defaultValue: 79, unit: "Z", description: "Atomic number of the foil target (Gold = 79, Silver = 47, Copper = 29).", symbol: "Z" },
      { key: "beamIntensity", label: "Alpha Beam Flux", min: 20, max: 100, step: 10, defaultValue: 60, unit: "%", description: "Particle count rate per second.", symbol: "Flux" },
      { key: "foilThickness", label: "Foil Layers", min: 1, max: 5, step: 1, defaultValue: 1, unit: "layers", description: "Atomic layer thickness of the metal foil.", symbol: "t" },
    ],
    liveOutputs: [
      { key: "closestApproach", label: "Distance of Closest Approach (r₀)", formulaStr: "(2 \\times 79 \\times 1.44) / K", unit: "fm", description: "Upper bound of nuclear radius in femtometers (10⁻¹⁵ m)." },
      { key: "largeAngleFraction", label: "Large Deflection Rate (>90°)", formulaStr: "1 / 8000", unit: "ratio", description: "Approximately 1 in 8000 particles rebounds back." }
    ],
    cherryObservation: {
      hinglishGuide: "Dekho beta! Almost 99.9% alpha particles seedhe nikal jaate hain bina kisi deviation ke, jisse pata chala ki atom ka maximum space EMPTY hai! Aur jo 1 in 8000 particle 180° par rebound hota hai, usse prove hua ki saara positive charge aur mass ek tiny center 'Nucleus' me concentrated hai!",
      keyRuleLaw: "Coulomb's Inverse-Square Law & Nuclear Scattering Theory",
      examTrap: "Exam Question: Why was GOLD used? Because gold is the most malleable metal, allowing Rutherford to make an ultra-thin foil just ~1000 atoms thick (100 nm)!",
      whatToObserve: [
        "Head-on collision (b = 0) par alpha particle 180° rebound hota hai.",
        "Impact parameter 'b' badhane se deflection angle 'θ' chota ho jata hai.",
        "Atomic number Z badhane se electrostatic repulsion badhta hai aur distance of closest approach r₀ badh jata hai."
      ],
      proTip: "Rutherford famously said: 'It was as if you fired a 15-inch artillery shell at a tissue paper and it came back and hit you!'"
    },
    visualTheme: {
      primaryColor: "#eab308",
      accentColor: "#ca8a04",
      bgTheme: "dark"
    }
  },

  "prism dispersion": {
    id: "sim-prism-dispersion",
    topic: "Prism Dispersion & Rainbow Spectrum",
    title: "Glass Prism: Dispersion & Rainbow Spectrum",
    hindiTitle: "कांच का प्रिज्म: प्रकाश का विक्षेपण और 7 रंग",
    subject: "physics",
    grade: "Class 7",
    category: "Light & Optics",
    conceptFormula: "\\delta = i + e - A, \\quad \\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin(A/2)}",
    secondaryFormulas: [
      { label: "Cauchy's Dispersion Equation", formula: "\\mu(\\lambda) = A + \\frac{B}{\\lambda^2} \\implies \\mu_{\\text{violet}} > \\mu_{\\text{red}}" },
      { label: "Angular Dispersion", formula: "\\theta = \\delta_{\\text{violet}} - \\delta_{\\text{red}}" }
    ],
    simulationType: "optics_prism",
    description: "White light enters a triangular glass prism, refracting and dispersing into the seven spectral colors (VIBGYOR) due to wavelength-dependent refractive index.",
    parameters: [
      { key: "incidenceAngle", label: "Angle of Incidence (i)", min: 30, max: 70, step: 2, defaultValue: 48, unit: "°", description: "Angle at which incident ray strikes the first prism surface.", symbol: "i" },
      { key: "prismAngle", label: "Prism Angle (A)", min: 45, max: 65, step: 5, defaultValue: 60, unit: "°", description: "Angle between the two refracting faces of the prism.", symbol: "A" },
      { key: "glassIndex", label: "Glass Refractive Index (n)", min: 1.45, max: 1.70, step: 0.02, defaultValue: 1.52, unit: "ratio", description: "Optical density of the prism glass.", symbol: "n" },
      { key: "lightMode", label: "Light Source (1:White, 0:Laser)", min: 0, max: 1, step: 1, defaultValue: 1, unit: "mode", description: "Polychromatic white sunlight beam vs monochromatic green laser.", symbol: "Light" },
    ],
    liveOutputs: [
      { key: "deviationAngle", label: "Total Deviation (δ)", formulaStr: "i + e - A", unit: "°", description: "Angle between incident ray direction and emergent ray direction." },
      { key: "redDeviation", label: "Red Deviation (δ_R)", formulaStr: "(\\mu_R - 1) A", unit: "°", description: "Deviation angle of red spectral ray (least deviated)." },
      { key: "violetDeviation", label: "Violet Deviation (δ_V)", formulaStr: "(\\mu_V - 1) A", unit: "°", description: "Deviation angle of violet spectral ray (most deviated)." }
    ],
    cherryObservation: {
      hinglishGuide: "Amazing beta! White light jab glass prism me jaati hai toh 7 colors me phail jaati hai: VIBGYOR (Violet, Indigo, Blue, Green, Yellow, Orange, Red)! Glass ke andar Violet light ki speed sabse kam hoti hai isliye uska refractive index sabse zyada hota hai aur wo sabse zyada bend hoti hai!",
      keyRuleLaw: "Snell's Law of Refraction & Dispersion of Light",
      examTrap: "Board Exam Question: Which color has the maximum speed in glass? RED light has the longest wavelength and highest speed in glass, so it deviates the LEAST!",
      whatToObserve: [
        "Red light sabse upar rehti hai (least deviated) aur Violet light sabse neeche (most deviated).",
        "Prism angle A badhane se total deviation δ badhta hai.",
        "Laser light select karne par koi dispersion nahi hota kyunki laser monochromatic (single wavelength) hoti hai!"
      ],
      proTip: "Sir Isaac Newton proved that white light is made of 7 colors by placing an inverted second prism that recombined the 7 colors back into white light!"
    },
    visualTheme: {
      primaryColor: "#38bdf8",
      accentColor: "#a855f7",
      bgTheme: "slate"
    }
  },

  "optics refraction snell": {
    id: "sim-optics-refraction",
    topic: "Refraction & Snell's Law",
    title: "Snell's Law of Refraction & Total Internal Reflection (TIR)",
    hindiTitle: "स्नेल का अपवर्तन नियम एवं पूर्ण आन्तरिक परावर्तन",
    subject: "physics",
    grade: "Class 10",
    category: "Ray Optics",
    conceptFormula: "n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2, \\quad \\sin\\theta_c = \\frac{n_2}{n_1} \\quad (n_1 > n_2)",
    secondaryFormulas: [
      { label: "Refractive Index & Velocity", formula: "n = \\frac{c}{v} = \\frac{\\lambda_0}{\\lambda}" },
      { label: "Critical Angle for TIR", formula: "\\theta_c = \\arcsin\\left(\\frac{n_2}{n_1}\\right)" },
      { label: "Lateral Displacement", formula: "d = t \\frac{\\sin(\\theta_1 - \\theta_2)}{\\cos\\theta_2}" }
    ],
    simulationType: "optics_refraction",
    description: "Track light rays propagating across an optical interface. Observe bending towards or away from the normal, measure the critical angle, and trigger Total Internal Reflection (TIR).",
    parameters: [
      { key: "incidentAngle", label: "Angle of Incidence (θ₁)", min: 0, max: 85, step: 5, defaultValue: 45, unit: "deg", description: "Angle measured from the normal line.", symbol: "θ₁" },
      { key: "indexN1", label: "Medium 1 Refractive Index (n₁)", min: 1.0, max: 2.4, step: 0.05, defaultValue: 1.5, unit: "ratio", description: "Optical density of upper medium (1.00 Air, 1.33 Water, 1.50 Glass, 2.42 Diamond).", symbol: "n₁" },
      { key: "indexN2", label: "Medium 2 Refractive Index (n₂)", min: 1.0, max: 2.4, step: 0.05, defaultValue: 1.0, unit: "ratio", description: "Optical density of lower medium.", symbol: "n₂" }
    ],
    liveOutputs: [
      { key: "refractedAngle", label: "Angle of Refraction (θ₂)", formulaStr: "isTIR ? 'TIR (No Refraction)' : (rAngleDeg).toFixed(1)", unit: "deg", description: "Angle of refracted beam in medium 2." },
      { key: "criticalAngle", label: "Critical Angle (θ_c)", formulaStr: "critAngleDeg ? critAngleDeg.toFixed(1) : 'None (n1 <= n2)'", unit: "deg", description: "Incident angle where refraction angle reaches 90°." },
      { key: "opticalState", label: "Optical Phenomenon", formulaStr: "isTIR ? 'Total Internal Reflection' : 'Refraction + Partial Reflection'", unit: "status", description: "Behavior of the incident ray at the interface boundary." }
    ],
    cherryObservation: {
      hinglishGuide: "Jab light ray Denser medium (jaise Glass n=1.5) se Rarer medium (jaise Air n=1.0) me jaati hai, toh normal se DOOR hat-ti hai (bends away from normal)! Jaise-jaise angle of incidence θ₁ badhate hain, refracted ray interface ke aur paas aati hai. Ek khaas angle (Critical Angle θ_c) par refraction angle theek 90° ho jata hai! Agar angle θ₁ isse bada kar diya, toh light doosre medium me jaati hi nahi - balki 100% waapas reflect ho jaati hai! Isi ko TOTAL INTERNAL REFLECTION (TIR) kehte hain!",
      keyRuleLaw: "Snell's Law of Refraction & Fermat's Principle of Least Time",
      examTrap: "Board / NEET Exam Alert: TIR hone ke liye do zaroori conditions hoti hain: (1) Light hamesha DENSER se RARER medium me travel karni chahiye (n₁ > n₂), (2) Angle of incidence critical angle se bada hona chahiye (θ₁ > θ_c)!",
      whatToObserve: [
        "Medium 1 ko Glass (1.5) aur Medium 2 ko Air (1.0) rakho: θ_c lagbhag 41.8° aayega.",
        "Angle θ₁ ko 45° par set karo: Dekho kaise refraction gayab ho jata hai aur pure 100% ray reflect hoti hai (TIR)!",
        "Medium 1 aur 2 barabar (n₁ = n₂) karne par light bina bhatke seedhi nikal jaati hai."
      ],
      proTip: "Optical Fibres (Jo pure internet ko high-speed data transmit karte hain) aur Diamond ki chamak (brilliance) dono TIR par kaam karte hain!"
    },
    visualTheme: {
      primaryColor: "#38bdf8",
      accentColor: "#eab308",
      bgTheme: "slate"
    }
  },
};
