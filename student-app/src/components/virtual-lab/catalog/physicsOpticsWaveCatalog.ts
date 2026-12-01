import { LabExperiment } from "../labTypes";

export const PHYSICS_OPTICS_WAVE_EXPERIMENTS: LabExperiment[] = [
  {
    id: "optics-lens",
    title: "Optics & Lens Lab: Ray Tracing",
    hindiTitle: "प्रकाशिकी एवं लेंस प्रयोग: किरण आरेख",
    subject: "physics",
    grades: ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10", "Class 12"],
    category: "Geometrical Optics",
    icon: "🔭",
    description: "Vary focal length and object distance to observe real-time ray tracing, principal focus, and image magnification.",
    conceptFormula: "\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}, \\quad m = \\frac{v}{u} = \\frac{h_i}{h_o}",
    color: "from-cyan-500/20 to-blue-600/10",
    accentColor: "#0284c7",
    defaultParams: {
      focalLength: 105,
      objectDistance: 160,
      objectHeight: 50,
      lensType: 1, // 1 = Convex (Converging), 0 = Concave (Diverging)
    },
    paramConfigs: [
      { key: "objectDistance", label: "Object Distance (u)", min: 40, max: 260, step: 5, unit: "cm", description: "Distance of the object arrow from the optical center (O)." },
      { key: "focalLength", label: "Focal Length (f)", min: 40, max: 120, step: 5, unit: "cm", description: "Distance between optical center O and principal focus F." },
      { key: "objectHeight", label: "Object Height (hₒ)", min: 20, max: 70, step: 5, unit: "cm", description: "Height of the luminous object." },
      { key: "lensType", label: "Lens Mode (1:Convex, 0:Concave)", min: 0, max: 1, step: 1, unit: "type", description: "Toggle between Converging Convex Lens and Diverging Concave Lens." },
    ],
    explanation: "When object is beyond 2F, the real, inverted, diminished image forms between F and 2F. When placed within focal length (u < f), a virtual, erect, and magnified image forms on the same side.",
    aim: "To determine the image distance (v), nature, and magnification (m) for various object positions using a convex/concave lens.",
    apparatus: ["Optical Bench", "Convex Lens (f = 10-20 cm)", "Concave Lens", "Illuminated Object Arrow / Needle", "Screen / Sensor", "Meter Scale"],
    procedure: [
      { stepNumber: 1, title: "Position Lens at Center", instruction: "Place the lens at the central optical axis mark (O) of the bench." },
      { stepNumber: 2, title: "Adjust Object Distance (u)", instruction: "Slide the object arrow beyond 2F, at 2F, between F and 2F, and within F." },
      { stepNumber: 3, title: "Trace Principal Rays", instruction: "Observe Ray 1 (parallel to axis), Ray 2 (through optical center O), and Ray 3 (through focal point)." },
      { stepNumber: 4, title: "Log Image Distance (v)", instruction: "Record image distance and calculate linear magnification using m = v / u." }
    ],
    precautions: [
      "Ensure the principal axis is straight and parallel to the optical bench.",
      "The upright object and lens center must lie on the same horizontal plane.",
      "Apply sign conventions strictly (u is negative according to Cartesian sign rules)."
    ],
    vivaQuestions: [
      { question: "What is the optical center of a lens?", answer: "The central point on the principal axis through which a ray of light passes without experiencing any deviation.", formula: "\\text{Deviation } \\delta = 0" },
      { question: "When does a convex lens form a virtual and magnified image?", answer: "When the object is placed between the optical center (O) and the principal focus (F₁), acting as a magnifying glass." },
      { question: "What is the power of a lens with focal length 20 cm?", answer: "Power P = 100 / f (in cm) = 100 / 20 = +5.0 Dioptres (D).", formula: "P = \\frac{1}{f(\\text{m})} = +5.0\\text{ D}" }
    ]
  },
  {
    id: "double-slit",
    title: "Young's Double Slit Wave Interference",
    hindiTitle: "यंग का द्वि-स्लिट प्रकाश व्यतिकरण",
    subject: "physics",
    grades: ["Class 12"],
    category: "Wave Optics",
    icon: "🌊",
    description: "Coherent monochromatic light waves passing through two close slits overlap on the screen to form alternating bright and dark interference fringes.",
    conceptFormula: "\\beta = \\frac{\\lambda D}{d}, \\quad I = 4I_0 \\cos^2\\left(\\frac{\\pi d \\sin\\theta}{\\lambda}\\right)",
    color: "from-emerald-500/20 to-green-600/10",
    accentColor: "#10b981",
    defaultParams: {
      wavelength: 532,
      slitDistance: 0.25,
      screenDistance: 1.2,
      sourceIntensity: 80,
    },
    paramConfigs: [
      { key: "wavelength", label: "Wavelength (λ)", min: 400, max: 700, step: 20, unit: "nm", description: "Wavelength of the monochromatic laser source (Violet to Red)." },
      { key: "slitDistance", label: "Slit Separation (d)", min: 0.1, max: 0.8, step: 0.05, unit: "mm", description: "Distance between the two narrow slits S₁ and S₂." },
      { key: "screenDistance", label: "Screen Distance (D)", min: 0.5, max: 2.0, step: 0.1, unit: "m", description: "Distance from the double-slit plane to observation screen." },
      { key: "sourceIntensity", label: "Laser Intensity (I₀)", min: 20, max: 100, step: 10, unit: "%", description: "Base intensity of the incoming coherent laser beam." },
    ],
    explanation: "Constructive interference occurs when optical path difference Δx = nλ (Bright fringe). Destructive interference occurs when Δx = (n - 1/2)λ (Dark fringe). Fringe width β = λD/d.",
    aim: "To demonstrate wave interference using a double slit aperture and verify fringe width variation with wavelength (λ), slit separation (d), and screen distance (D).",
    apparatus: ["Monochromatic Laser Diode (532 nm / 650 nm)", "Double Slit Slide (d = 0.25 mm)", "Optical Rail & Bench", "Observation Screen / Light Sensor", "Micrometer Travel Scale"],
    procedure: [
      { stepNumber: 1, title: "Mount Laser & Slit", instruction: "Align the laser beam perpendicular to the double-slit slide on the optical bench." },
      { stepNumber: 2, title: "Position Observation Screen", instruction: "Place the white screen at distance D = 1.0 m to 1.5 m from the slit plane." },
      { stepNumber: 3, title: "Measure Fringe Spacing", instruction: "Use traveling microscope scale to measure distance across 5 bright fringes to calculate mean fringe width β." },
      { stepNumber: 4, title: "Vary Slit Separation", instruction: "Switch slit separation d and observe that narrower slits produce wider, more resolved fringes." }
    ],
    precautions: [
      "Never look directly into the laser aperture.",
      "The slit slide must be perpendicular to the incident laser beam.",
      "Avoid ambient light to observe high-contrast dark minima."
    ],
    vivaQuestions: [
      { question: "What are coherent light sources?", answer: "Two sources having zero or constant phase difference with identical frequency and wavelength.", formula: "\\Delta \\phi = \\text{constant}" },
      { question: "What happens if the entire apparatus is immersed in water?", answer: "The wavelength in water decreases (λ' = λ / n), so the fringe width shrinks by a factor of 1.33.", formula: "\\beta' = \\frac{\\beta}{\\mu}" },
      { question: "Why is central fringe always bright in YDSE?", answer: "Because at the central axis (y = 0), path difference between both slits is identically zero (Δx = 0), producing constructive interference." }
    ]
  },
  {
    id: "doppler-effect",
    title: "Doppler Effect: Moving Sound Source & Wavefronts",
    hindiTitle: "डॉप्लर प्रभाव: गतिशील ध्वनि स्रोत एवं तरंगदैर्घ्य संकुचन",
    subject: "physics",
    grades: ["Class 11"],
    category: "Waves & Acoustics",
    icon: "📢",
    description: "Apparent change in frequency of sound wave for an observer moving relative to its source, showing compressed circular wavefronts ahead and elongated wavefronts behind.",
    conceptFormula: "f' = f_0 \\left( \\frac{v \\pm v_o}{v \\mp v_s} \\right)",
    color: "from-pink-500/20 to-rose-600/10",
    accentColor: "#db2777",
    defaultParams: {
      sourceSpeed: 120,
      soundSpeed: 340,
      sourceFrequency: 440,
      observerSpeed: 0,
    },
    paramConfigs: [
      { key: "sourceSpeed", label: "Source Velocity (v_s)", min: 0, max: 300, step: 20, unit: "m/s", description: "Speed of the siren or vehicle moving to the right." },
      { key: "soundSpeed", label: "Speed of Sound (v)", min: 300, max: 360, step: 10, unit: "m/s", description: "Speed of sound in air at current temperature." },
      { key: "sourceFrequency", label: "Source Pitch (f₀)", min: 200, max: 1000, step: 50, unit: "Hz", description: "Natural frequency emitted by the siren." },
      { key: "observerSpeed", label: "Observer Velocity (v_o)", min: -50, max: 50, step: 10, unit: "m/s", description: "Velocity of listener towards or away from source." },
    ],
    explanation: "When a sound source moves toward an observer, successive wavefronts are emitted closer together, shortening the apparent wavelength (λ' < λ) and increasing perceived pitch (f' > f₀).",
    aim: "To demonstrate the Doppler frequency shift for moving sound sources and observe sonic barrier and Mach cone formation.",
    apparatus: ["Acoustic Doppler Siren Apparatus", "Linear Air Track / Moving Carriage", "Dual Digital Frequency Counters", "High-sensitivity Microphones"],
    procedure: [
      { stepNumber: 1, title: "Emit Baseline Frequency", instruction: "Set stationary source frequency to f₀ = 440 Hz and note receiver frequency f' = 440 Hz." },
      { stepNumber: 2, title: "Accelerate Source Towards Receiver", instruction: "Drive source towards right at velocity vs = 120 m/s and record elevated pitch f'_ahead." },
      { stepNumber: 3, title: "Record Receding Frequency", instruction: "Measure reduced pitch f'_behind as source moves away from the left observer." },
      { stepNumber: 4, title: "Simulate Sonic Barrier (Mach 1)", instruction: "Increase vs = v (340 m/s) to observe all wavefronts overlapping into a high-pressure shockwave barrier." }
    ],
    precautions: [
      "Ensure track alignment is strictly linear along the listener axis to avoid cosine angular correction.",
      "Correct for ambient temperature which affects air sound velocity (v = 331 + 0.6T)."
    ],
    vivaQuestions: [
      { question: "What is the Doppler formula when source moves towards stationary observer?", answer: "Apparent frequency f' = f₀ × (v / (v - v_s)), which is strictly greater than source frequency f₀.", formula: "f' = f_0 \\left(\\frac{v}{v - v_s}\\right)" },
      { question: "What is a Mach Cone or Sonic Boom?", answer: "When source speed exceeds sound speed (v_s > v), circular wavefronts form a tangent conical shockwave envelope called Mach Cone." },
      { question: "Does Doppler effect occur if source and observer move in same direction with same velocity?", answer: "No. Since relative velocity between source and observer is zero (v_rel = 0), apparent frequency equals true frequency." }
    ]
  },
  {
    id: "rutherford-scattering",
    title: "Rutherford Gold Foil Experiment: Discovery of Nucleus",
    hindiTitle: "रदरफोर्ड स्वर्ण पत्र प्रयोग: परमाणु नाभिक की खोज",
    subject: "physics",
    grades: ["Class 12"],
    category: "Atomic Physics",
    icon: "✨",
    description: "Alpha particles (He²⁺) fired at thin gold foil; most pass straight through while a tiny fraction deflect at large angles, proving atom is mostly empty space with a dense positive nucleus.",
    conceptFormula: "N(\\theta) \\propto \\frac{1}{\\sin^4(\\theta / 2)}, \\quad r_0 = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2 Z e^2}{K}",
    color: "from-yellow-500/20 to-amber-600/10",
    accentColor: "#ca8a04",
    defaultParams: {
      alphaEnergy: 5.5,
      atomicNumber: 79,
      beamIntensity: 60,
      foilThickness: 1,
    },
    paramConfigs: [
      { key: "alphaEnergy", label: "Alpha Kinetic Energy (K)", min: 3, max: 10, step: 0.5, unit: "MeV", description: "Kinetic energy of alpha particles from Bismuth-214 source." },
      { key: "atomicNumber", label: "Target Nucleus (Gold Z)", min: 29, max: 92, step: 10, unit: "Z", description: "Atomic number of the foil target (Gold = 79, Silver = 47, Copper = 29)." },
      { key: "beamIntensity", label: "Alpha Beam Flux", min: 20, max: 100, step: 10, unit: "%", description: "Particle count rate per second." },
      { key: "foilThickness", label: "Foil Layers", min: 1, max: 5, step: 1, unit: "layers", description: "Atomic layer thickness of the metal foil." },
    ],
    explanation: "Because the positive nuclear charge is concentrated in a tiny volume (10⁻¹⁵ m) compared to atomic size (10⁻¹⁰ m), 99.9% particles pass undeviated, while head-on impacts (b = 0) rebound at 180°.",
    aim: "To demonstrate alpha particle scattering by atomic nuclei and estimate the upper bound of nuclear radius via distance of closest approach r₀.",
    apparatus: ["Alpha Radioactive Source (²¹⁴Bi / ²⁴¹Am)", "Collimating Lead Slits", "Ultra-thin Gold Foil (100 nm)", "Rotatable Zinc Sulfide (ZnS) Scintillation Screen", "Microscope Detector in Evacuated Chamber"],
    procedure: [
      { stepNumber: 1, title: "Evacuate Chamber", instruction: "Evacuate scattering chamber to prevent alpha particle collisions with air molecules." },
      { stepNumber: 2, title: "Collimated Alpha Beam", instruction: "Direct a fine beam of 5.5 MeV alpha particles onto the thin gold foil target." },
      { stepNumber: 3, title: "Count Scintillations at Angles", instruction: "Rotate ZnS detector from θ = 0° to 180° and count flash rate N(θ)." },
      { stepNumber: 4, title: "Verify Sin⁴(θ/2) Law", instruction: "Plot N(θ) vs 1/sin⁴(θ/2) to confirm Coulomb inverse-square electrostatic repulsion." }
    ],
    precautions: [
      "Use extremely thin gold foil (~1000 atomic layers) to ensure single scattering events.",
      "Maintain high vacuum (< 10⁻⁴ torr) inside the chamber."
    ],
    vivaQuestions: [
      { question: "Why did Rutherford choose gold foil?", answer: "Gold is the most malleable metal, allowing fabrication of ultra-thin foil (~100 nm or ~1000 atoms thick) ensuring single alpha collisions." },
      { question: "What is distance of closest approach (r₀)?", answer: "The minimum distance between an alpha particle and target nucleus in a head-on collision where all kinetic energy transforms into electrostatic potential energy.", formula: "r_0 = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2 Z e^2}{K}" },
      { question: "What was the critical flaw in Rutherford's planetary atomic model?", answer: "According to classical electromagnetic theory, accelerating electrons must radiate energy continuously, causing them to spiral into the nucleus within 10⁻⁸ seconds (Atom instability)." }
    ]
  },
  {
    id: "prism-dispersion",
    title: "Glass Prism: Dispersion & Rainbow Spectrum",
    hindiTitle: "कांच का प्रिज्म: प्रकाश का विक्षेपण और 7 रंग",
    subject: "physics",
    grades: ["Class 6", "Class 7", "Class 8", "Class 10", "Class 12"],
    category: "Light & Optics",
    icon: "🌈",
    description: "Shine white light through an equilateral glass prism to refract and split it into the 7 vibrant colors of the visible spectrum (VIBGYOR).",
    conceptFormula: "\\delta = i + e - A, \\quad \\mu_{\\text{violet}} > \\mu_{\\text{red}} \\implies \\delta_{\\text{violet}} > \\delta_{\\text{red}}",
    color: "from-sky-500/20 to-purple-600/10",
    accentColor: "#38bdf8",
    defaultParams: {
      incidenceAngle: 48,
      prismAngle: 60,
      glassIndex: 1.52,
      lightMode: 1,
    },
    paramConfigs: [
      { key: "incidenceAngle", label: "Angle of Incidence (i)", min: 30, max: 70, step: 2, unit: "°", description: "Angle at which incident ray strikes the first prism surface." },
      { key: "prismAngle", label: "Prism Angle (A)", min: 45, max: 65, step: 5, unit: "°", description: "Angle between the two refracting faces of the prism." },
      { key: "glassIndex", label: "Glass Refractive Index (n)", min: 1.45, max: 1.70, step: 0.02, unit: "ratio", description: "Optical density of the prism glass." },
      { key: "lightMode", label: "Light Source (1:White, 0:Laser)", min: 0, max: 1, step: 1, unit: "mode", description: "Polychromatic white sunlight beam vs monochromatic green laser." },
    ],
    explanation: "White light is a mixture of seven wavelengths. Glass has a higher refractive index for violet than red light, causing violet to bend most and red least, producing dispersion.",
    aim: "To observe the dispersion of white light into seven spectral colors using an equilateral glass prism.",
    apparatus: ["Equilateral Glass Prism (A = 60°)", "Ray Box / Slit Lamp with White Light", "White Viewing Screen", "Drawing Board", "Protractor & Ruler"],
    procedure: [
      { stepNumber: 1, title: "Place Prism on Base", instruction: "Place triangular prism with one refracting face facing the narrow white light beam." },
      { stepNumber: 2, title: "Adjust Angle of Incidence", instruction: "Rotate the incident ray to strike at ~45°-50° to obtain sharp emergent spectrum." },
      { stepNumber: 3, title: "Catch Spectrum on Screen", instruction: "Position white card screen on opposite side to observe colored band: Violet, Indigo, Blue, Green, Yellow, Orange, Red." },
      { stepNumber: 4, title: "Test Monochromatic Laser", instruction: "Switch light mode to Green Laser and observe single refracted ray without dispersion." }
    ],
    precautions: [
      "Carry out the experiment in a semi-darkened room for high-contrast spectrum viewing.",
      "Handle prism by triangular frosted base to avoid smudging optical refracting faces."
    ],
    vivaQuestions: [
      { question: "What is dispersion of light?", answer: "The phenomenon of splitting of white light into its component seven colors when passing through a refracting medium like a prism." },
      { question: "Which color of light bends the most and which bends the least?", answer: "Violet bends the most (highest refractive index / lowest speed), and Red bends the least (longest wavelength / highest speed in glass)." },
      { question: "Who first proved that white sunlight consists of seven colors?", answer: "Sir Isaac Newton in 1666, using a glass prism and a recombination inverted second prism." }
    ]
  },
];
