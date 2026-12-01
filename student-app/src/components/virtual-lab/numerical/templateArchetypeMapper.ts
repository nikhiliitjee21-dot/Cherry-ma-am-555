/**
 * templateArchetypeMapper.ts
 * Maps physics numerical templates to accurate simulation engines,
 * tailored Free Body Diagram (FBD) forces, and Socratic observations.
 * Strict < 180 LOC, 100% modular.
 */
import { CustomSimulationType } from "../labTypes";
import { FbdObjectSpec } from "../../../types/numericalParserTypes";
import { PopularNumericalTemplate } from "./popularTemplatesData";

export function getTemplateSimulationType(template: PopularNumericalTemplate): CustomSimulationType {
  const tid = template.id;
  if (tid.includes("projectile")) return "projectile_kinetics";
  if (tid.includes("spring")) return "spring_oscillation";
  if (tid.includes("pendulum")) return "pendulum_shm";
  if (tid.includes("collision")) return "particle_collision";
  if (tid.includes("prism") || tid.includes("optics") || tid.includes("mirror")) return "optics_prism";
  if (tid.includes("block-on-block") || tid.includes("friction") || tid.includes("buoyancy")) return "friction_mechanics";
  if (tid.includes("coulomb") || tid.includes("elec-field") || tid.includes("magnet") || tid.includes("ohms") || tid.includes("torch-bulb")) return "electric_dipole";
  if (tid.includes("river-boat") || tid.includes("speed")) return "vector_addition";
  if (tid.includes("banked-curve")) return "incline_pulley";
  return "incline_pulley";
}

export function getTemplateTargetUnknowns(template: PopularNumericalTemplate): string[] {
  const tid = template.id;
  if (tid.includes("speed")) return ["Distance Traveled (s)", "Average Speed (v)", "Elapsed Time (t)"];
  if (tid.includes("torch-bulb") || tid.includes("ohms")) return ["Bulb Resistance (R)", "Current Flow (I)", "Battery Voltage (V)"];
  if (tid.includes("buoyancy")) return ["Solid Density (ρ)", "Buoyant Force (F_b)", "Floatation State"];
  if (tid.includes("mirror") || tid.includes("optics")) return ["Image Distance (v)", "Object Distance (u)", "Virtual Nature"];
  if (tid.includes("magnet") || tid.includes("electromagnet")) return ["Magnetic Field (B)", "Needle Deflection (θ)", "Pole Polarity"];
  if (tid.includes("projectile")) return ["Time of Flight (T)", "Maximum Height (H)", "Horizontal Range (R)"];
  if (tid.includes("spring")) return ["Oscillation Frequency (f)", "Max Velocity (v_max)", "Total Mechanical Energy (E)"];
  if (tid.includes("pendulum")) return ["Effective Gravity (g_eff)", "Time Period (T)", "Period Percentage Shift"];
  if (tid.includes("collision")) return ["Post-Collision Velocity v₁'", "Post-Collision Velocity v₂'", "Kinetic Energy Conserved"];
  if (tid.includes("prism")) return ["Angle of Minimum Deviation (δ_m)", "Angle of Incidence (i)"];
  if (tid.includes("block-on-block")) return ["Max Acceleration (a_max)", "Max Driving Force (F_max)"];
  if (tid.includes("coulomb")) return ["Null Point Position (x)", "Net Electric Field (E_net)"];
  if (tid.includes("elec-field")) return ["Vertical Deflection (y)", "Transverse Exit Velocity (v_y)"];
  if (tid.includes("river-boat")) return ["Upstream Heading Angle (θ)", "Total Crossing Time (t)"];
  if (tid.includes("banked-curve")) return ["Optimum Banking Speed (v)", "Centripetal Acceleration (a_c)"];
  return ["System Acceleration (a)", "String Tension (T)", "Net Friction (f)"];
}

export function getTemplateFBDForces(template: PopularNumericalTemplate): FbdObjectSpec[] {
  const tid = template.id;

  if (tid.includes("projectile")) {
    return [
      {
        objectName: "Projectile Particle (m)",
        massSymbol: "m",
        forces: [
          { name: "Downward Gravity", formula: "F_g = m·g", direction: "Vertically Downward", magnitude: "m·g" },
          { name: "Horizontal Inertia", formula: "F_x = 0 (No drag)", direction: "Along X-axis", magnitude: "v_x = u·cosθ" },
          { name: "Vertical Restoring", formula: "a_y = -g", direction: "Opposing upward velocity", magnitude: "9.8 m/s²" },
        ],
      },
    ];
  }

  if (tid.includes("spring")) {
    return [
      {
        objectName: "Harmonic Oscillator Mass",
        massSymbol: "m",
        forces: [
          { name: "Restoring Spring Force", formula: "F_s = -k·x", direction: "Toward equilibrium (x=0)", magnitude: "k·x" },
          { name: "Normal Reaction", formula: "N = m·g", direction: "Vertically Upward", magnitude: "m·g" },
          { name: "Gravity", formula: "W = m·g", direction: "Vertically Downward", magnitude: "m·g" },
        ],
      },
    ];
  }

  if (tid.includes("pendulum")) {
    return [
      {
        objectName: "Pendulum Bob in Lift",
        massSymbol: "m",
        forces: [
          { name: "Gravity Weight", formula: "W = m·g", direction: "Vertically Downward", magnitude: "m·g" },
          { name: "Inertial Pseudo-Force", formula: "F_pseudo = m·a_lift", direction: "Downwards (Opposing lift accel)", magnitude: "m·a" },
          { name: "Cord Tension", formula: "T = m·(g + a_lift)", direction: "Along string toward pivot", magnitude: "T" },
        ],
      },
    ];
  }

  if (tid.includes("prism")) {
    return [
      {
        objectName: "Optical Wavefront at Interface",
        massSymbol: "Ray",
        forces: [
          { name: "Incident Wave Vector", formula: "n_1·sin(i) = n_2·sin(r_1)", direction: "Face 1 Interface", magnitude: "i = 48.6°" },
          { name: "Internal Ray Path", formula: "r_1 = r_2 = A / 2", direction: "Symmetric Base Parallel", magnitude: "r = 30°" },
          { name: "Emergent Deviation", formula: "δ_m = 2i - A", direction: "Net ray bending", magnitude: "δ_m = 37.2°" },
        ],
      },
    ];
  }

  if (tid.includes("collision")) {
    return [
      {
        objectName: "Sphere 1 (Moving)",
        massSymbol: "m₁",
        forces: [
          { name: "Impact Contact Force", formula: "F_impact = -dp/dt", direction: "Leftward (opposing motion)", magnitude: "Impulse J" },
          { name: "Gravity", formula: "m₁·g", direction: "Downward", magnitude: "m₁·g" },
          { name: "Normal Reaction", formula: "N₁ = m₁·g", direction: "Upward", magnitude: "N₁" },
        ],
      },
    ];
  }

  if (tid.includes("block-on-block")) {
    return [
      {
        objectName: "Top Block A (m₁)",
        massSymbol: "m₁",
        forces: [
          { name: "Static Friction", formula: "f_s = m₁·a", direction: "Forward (driven by B)", magnitude: "μ_s·m₁·g" },
          { name: "Normal Contact", formula: "N_A = m₁·g", direction: "Perpendicular from B", magnitude: "m₁·g" },
          { name: "Gravity", formula: "W_A = m₁·g", direction: "Downward", magnitude: "m₁·g" },
        ],
      },
    ];
  }

  // Default Incline Atwood
  return [
    {
      objectName: "Block on Incline (m₁)",
      massSymbol: "m₁",
      forces: [
        { name: "Gravity Component", formula: "m₁·g·sin(θ)", direction: "Down slope", magnitude: "m₁·g·sinθ" },
        { name: "Normal Reaction", formula: "N = m₁·g·cos(θ)", direction: "Perpendicular to incline", magnitude: "N" },
        { name: "Kinetic Friction", formula: "f_k = μ·N", direction: "Opposing slip", magnitude: "f_k" },
        { name: "String Tension", formula: "T", direction: "Up slope toward pulley", magnitude: "T" },
      ],
    },
  ];
}

export function getTemplateCherryObservation(template: PopularNumericalTemplate) {
  const tid = template.id;

  if (tid.includes("projectile")) {
    return {
      hinglishGuide: `Dekho beta! Projectile motion me horizontal velocity constant rehti hai kyunki horizontal me koi force nahi lagta. Maximum horizontal range 45° angle par milti hai!`,
      keyRuleLaw: "Independence of Perpendicular Kinematic Motions",
      examTrap: "Exam Trap: Vertical velocity summit par 0 hoti hai, lekin horizontal velocity (u*cosθ) abhi bhi non-zero hoti hai!",
      whatToObserve: [
        "Launch angle 45° karne par range maximum achieve hoti hai.",
        "Complementary angles (jaise 30° aur 60°) par same range milti hai.",
      ],
      proTip: `Solve directly using: ${template.keyFormula}`,
    };
  }

  if (tid.includes("spring")) {
    return {
      hinglishGuide: `Notice karo beta! Spring-mass system ka time period T = 2π√(m/k) amplitude par depend NAHI karta (Isochronous motion)! Mass badhane par frequency drop hoti hai.`,
      keyRuleLaw: "Hooke's Law & Simple Harmonic Motion Conservation",
      examTrap: "Amplitude double karne se time period change nahi hota, lekin maximum speed (v_max = ωA) double ho jati hai!",
      whatToObserve: [
        "Spring stiffness k badhane par oscillation tez ho jata hai.",
        "Equilibrium par kinetic energy maximum aur potential energy zero hoti hai.",
      ],
      proTip: `Formula: ${template.keyFormula}`,
    };
  }

  if (tid.includes("prism")) {
    return {
      hinglishGuide: `Minimum deviation tab occur hota hai jab prism ke andar refracted ray base ke bilkul parallel ho jati hai (i = e aur r₁ = r₂ = A/2)!`,
      keyRuleLaw: "Snell's Law & Prism Refraction Geometry",
      examTrap: "Angle of minimum deviation sirf prism ke refractive index aur apex angle A par depend karta hai!",
      whatToObserve: [
        "Angle of incidence vary karne par deviation curve ka minimum point observe karein.",
        "Higher refractive index glass ray ko zyada bend karta hai.",
      ],
      proTip: `Prism formula: ${template.keyFormula}`,
    };
  }

  return {
    hinglishGuide: `Notice how the system parameters directly satisfy ${template.keyFormula}. Check the live FBD vectors and gauges in real-time.`,
    keyRuleLaw: template.keyFormula,
    examTrap: "Sign conventions on coordinate axes and direction of opposing friction.",
    whatToObserve: [
      "Vector direction of friction opposes relative motion.",
      "Equilibrium condition when net driving force equals zero.",
    ],
    proTip: `Solve directly using: ${template.keyFormula}`,
  };
}
