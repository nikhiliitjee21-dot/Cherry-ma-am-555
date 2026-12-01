/**
 * Domain-specific templates for Physics and Chemistry Infographic Fallbacks
 */

export function generatePhysicsFallback(topic: string, subject: string, grade: string) {
  const title = topic.toUpperCase();
  const isNewton = topic.toLowerCase().includes("newton");

  return {
    metadata: {
      title,
      subtitle: isNewton
        ? "Fundamental governing laws of classical dynamics, momentum conservation, and vector equilibrium."
        : `Axiomatic physical principles, vector relationships, and standard SI equations for ${grade}.`,
      domain: "science",
      subjectBadge: subject.toUpperCase(),
      gradeBadge: grade.toUpperCase(),
      chapterBadge: title,
      tagBadge: "HIGH-YIELD REVISION",
      weightageBadge: "8-10 Marks • Board Core",
      moleculeFormulaLatex: "\\vec{F}_{\\text{net}} = m \\cdot \\vec{a} = \\frac{d\\vec{p}}{dt}",
      relativeMassOrWeight: "SI Unit: Newton (N) = kg·m/s²",
      geometricStructure: "Vector Plane Representation",
    },
    overviewSection: {
      card1_occurrence: {
        cardTitle: "AXIOMATIC PRINCIPLES & GOVERNING LAWS",
        bullets: [
          { label: "1st Law (Law of Inertia)", text: "A body persists in its state of rest or uniform motion unless compelled by a net external force.", iconKey: "scale" },
          { label: "2nd Law (Rate of Momentum)", text: "Net external force is directly proportional to the time rate of change of momentum (F = dp/dt = ma).", iconKey: "atom" },
          { label: "3rd Law (Action-Reaction)", text: "To every action, there is always an equal and opposite reaction acting simultaneously on different bodies.", iconKey: "sparkles" },
        ],
      },
      card2_forms: {
        cardTitle: "EQUILIBRIUM & DYNAMIC REGIMES",
        items: [
          { id: 1, name: "Static Equilibrium", description: "Resultant net force ΣF = 0 and linear acceleration a = 0; body remains permanently stationary.", badge: "a = 0", iconKey: "layers" },
          { id: 2, name: "Translational Acceleration", description: "Constant non-zero net force causes steady acceleration along the direction of the vector.", badge: "F = ma", iconKey: "cube" },
          { id: 3, name: "Connected Systems (Tension)", description: "Pulleys, cables, and connected bodies where acceleration is uniform across all members.", badge: "Tension T", iconKey: "layers" },
          { id: 4, name: "Non-Inertial Frames", description: "Accelerating reference frames requiring fictitious pseudo-force (F_pseudo = -m·a_frame).", badge: "Pseudo F", iconKey: "atom" },
        ],
      },
    },
    labOrPrepSection: {
      sectionTitle: "LAB EXPERIMENT & GOVERNING FORMULA VERIFICATION",
      reactantsOrInputs: "Standard Mass Trolley (m), Suspended Pan (M), Frictionless Air Track, Light String",
      reactionEquationLatex: "\\vec{F}_{\\text{net}} = \\sum \\vec{F} = m \\cdot \\vec{a} \\implies a = \\frac{M \\cdot g}{m + M}",
      precautionsAndDrying: "Friction must be compensated using an inclined air-track; string must be light and inextensible.",
      collectionMethod: "Dual photogate timer logging velocity transition across laser gates (v² = u² + 2as).",
      unsuitableAlert: {
        title: "Crucial Boundary Misconception",
        warningText: "Action and reaction forces never act on the same body; hence they can NEVER cancel each other out.",
        reagentsOrExceptions: ["Interpreting normal force as reaction to weight", "Ignoring pulley inertia"],
        balancedEquations: ["N = m(g \\pm a) \\quad \\text{(In accelerating elevators)}"],
      },
    },
    manufactureOrProcessSection: {
      sectionTitle: "SYSTEM PROBLEM-SOLVING WORKFLOW",
      reactantsRatio: "System Invariant: Momentum Conserv. (Σp_i = Σp_f)",
      reactionEquationLatex: "\\vec{p} = m\\vec{v}, \\quad \\vec{J} = \\int \\vec{F} dt = \\Delta \\vec{p}",
      favourableConditions: [
        { parameter: "System Boundary", condition: "Isolate all interacting masses", optimalRange: "Defined FBD", role: "Prevents internal forces" },
        { parameter: "Coordinate Frame", condition: "Align axes with acceleration", optimalRange: "+x along a", role: "Eliminates perpendicular accel" },
        { parameter: "Constraint Equations", condition: "Inextensible string relations", optimalRange: "a1 = a2", role: "Resolves multi-body systems" },
        { parameter: "Sign Convention", condition: "Vector direction consistency", optimalRange: "Right/Up (+)", role: "Prevents sign cancellation traps" },
      ],
      flowStages: [
        { stageNumber: 1, stageTitle: "System Isolation", description: "Select boundary and identify all real external contact and field forces." },
        { stageNumber: 2, stageTitle: "Free-Body Diagram", description: "Sketch isolated object and draw all force vectors originating from center of mass." },
        { stageNumber: 3, stageTitle: "Axis Decomposition", description: "Resolve forces into parallel (ΣFx = ma) and perpendicular (ΣFy = 0) components." },
        { stageNumber: 4, stageTitle: "Simultaneous Solution", description: "Combine kinematic constraints with Newton's equations to solve target variables." },
      ],
    },
    caseStudies: [
      { id: 1, title: "Elevator Apparent Weight", condition: "Accelerating upward with acceleration a", resultText: "Apparent weight N = m(g + a); passenger feels heavier than normal." },
      { id: 2, title: "Inclined Plane Sliding", condition: "Angle θ with coefficient of friction μ", resultText: "Acceleration a = g(sin θ - μ cos θ); independent of mass m." },
      { id: 3, title: "Atwood Machine", condition: "Two masses m1 > m2 over a frictionless pulley", resultText: "Common acceleration a = g(m1 - m2)/(m1 + m2); Tension T = 2m1m2g/(m1 + m2)." },
      { id: 4, title: "Impulse & Recoil", condition: "Bullet fired from rifle with high velocity", resultText: "Rifle recoils backward with v_rifle = -(m_bullet/M_rifle) * v_bullet." },
    ],
    examTrapsSection: {
      title: "EXAM PITFALLS & SILLY MISTAKES",
      traps: [
        {
          trapNumber: 1,
          misconception: "Believing that action and reaction cancel each other out to keep bodies in equilibrium.",
          correction: "Action and reaction act on TWO DIFFERENT bodies, so they can NEVER cancel or produce equilibrium.",
          examTip: "Always draw separate Free Body Diagrams for body A and body B.",
        },
        {
          trapNumber: 2,
          misconception: "Assuming the normal force N is always equal to m·g on all surfaces.",
          correction: "On an incline N = mg·cos θ, and in an elevator N = m(g ± a). Never memorize N = mg unconditionally.",
          examTip: "Always balance ΣF_perpendicular = 0 to solve for the exact normal reaction.",
        },
        {
          trapNumber: 3,
          misconception: "Confusing momentum (m·v) with kinetic energy (1/2 m·v²) during collisions.",
          correction: "Momentum is conserved in ALL collisions (elastic and inelastic); kinetic energy is conserved only in elastic collisions.",
          examTip: "Apply momentum conservation first before evaluating energy conservation.",
        },
      ],
    },
    mnemonicSection: {
      acronym: "F.A.S.T.",
      explanation: "Force = mass × Accel, Action-reaction pairs on different bodies, SI units (Newtons), Two-axis FBD decomposition.",
    },
    footerNote: "Master the 3 Laws, always sketch a Free-Body Diagram before calculating, and check SI units for full marks.",
  };
}

export function generateChemistryFallback(topic: string, subject: string, grade: string) {
  const title = topic.toUpperCase();
  return {
    metadata: {
      title,
      subtitle: `Systematic chemical properties, laboratory synthesis, and industrial reaction mechanisms for ${grade}.`,
      domain: "science",
      subjectBadge: subject.toUpperCase(),
      gradeBadge: grade.toUpperCase(),
      chapterBadge: title,
      tagBadge: "HIGH-YIELD REVISION",
      weightageBadge: "8-10 Marks • Board Core",
      moleculeFormulaLatex: "\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g) + 92.4\\text{ kJ}",
      relativeMassOrWeight: "Molar Mass: 17.03 g/mol",
      geometricStructure: "Trigonal Pyramidal (Bond Angle: 107.5°)",
    },
    overviewSection: {
      card1_occurrence: {
        cardTitle: "OCCURRENCE & FUNDAMENTAL CHARACTERISTICS",
        bullets: [
          { label: "Free State", text: "Traces present in atmospheric air and volcanic emissions from decay.", iconKey: "cloud" },
          { label: "Combined State", text: "Occurs as ammonium salts in minerals, fertilizers, and animal excretions.", iconKey: "flask" },
          { label: "Bonding & Geometry", text: "Nitrogen forms three covalent bonds with one lone pair; trigonal pyramidal.", iconKey: "atom" },
        ],
      },
      card2_forms: {
        cardTitle: "PHYSICAL FORMS & SOLUBILITY REGIMES",
        items: [
          { id: 1, name: "Gaseous Compound", description: "Colorless gas with pungent, choking alkaline odor; lighter than air.", badge: "V.D. = 8.5", iconKey: "gas" },
          { id: 2, name: "Liquor Ammoniae Fortis", description: "Saturated aqueous solution (0.880 density) with 35% dissolved gas by weight.", badge: "35% Conc", iconKey: "bottle" },
          { id: 3, name: "Liquid Form", description: "Pure compressed liquid under 8-10 atm; excellent refrigerant.", badge: "b.p. -33.4°C", iconKey: "cylinder" },
          { id: 4, name: "Ammonium Hydroxide", description: "Weakly ionized base in aqueous state furnishing NH4+ and OH- ions.", badge: "Weak Alkali", iconKey: "dropper" },
        ],
      },
    },
    labOrPrepSection: {
      sectionTitle: "LABORATORY PREPARATION & APPARATUS SETUP",
      reactantsOrInputs: "Ammonium Chloride (NH4Cl) and Dry Slaked Lime [Ca(OH)2] in 2:3 ratio by weight",
      reactionEquationLatex: "2\\text{NH}_4\\text{Cl} + \\text{Ca(OH)}_2 \\xrightarrow{\\Delta} \\text{CaCl}_2 + 2\\text{H}_2\\text{O} + 2\\text{NH}_3\\uparrow",
      precautionsAndDrying: "Round-bottom flask tilted downward to prevent back-condensation crack; dried exclusively over Quicklime (CaO).",
      collectionMethod: "Downward displacement of air (inverted jar) because it is lighter than air and highly water-soluble.",
      unsuitableAlert: {
        title: "Unsuitability of Other Drying Agents",
        warningText: "Concentrated H2SO4, fused CaCl2, and P2O5 react chemically with basic gas to form addition products.",
        reagentsOrExceptions: ["Conc. H2SO4 forms (NH4)2SO4", "CaCl2 forms octammine complex CaCl2·8NH3"],
        balancedEquations: ["2\\text{NH}_3 + \\text{H}_2\\text{SO}_4 \\rightarrow (\\text{NH}_4)_2\\text{SO}_4"],
      },
    },
    manufactureOrProcessSection: {
      sectionTitle: "INDUSTRIAL MANUFACTURE & EQUILIBRIUM",
      reactantsRatio: "N2 : H2 = 1 : 3 by volume (Exothermic, reversible reaction)",
      reactionEquationLatex: "\\text{N}_2(g) + 3\\text{H}_2(g) \\underset{200\\text{ atm}}{\\overset{450-500^\\circ\\text{C}}{\\rightleftharpoons}} 2\\text{NH}_3(g) + 92.4\\text{ kJ}",
      favourableConditions: [
        { parameter: "Temperature", condition: "Optimum moderate temperature", optimalRange: "450°C - 500°C", role: "Balances kinetic rate and yield" },
        { parameter: "Pressure", condition: "High pressure (Le Chatelier)", optimalRange: "200 - 900 atm", role: "Shifts equilibrium toward products" },
        { parameter: "Catalyst", condition: "Finely divided Iron (Fe)", optimalRange: "Porous high surface area", role: "Lowers activation energy barrier" },
        { parameter: "Promoter", condition: "Molybdenum (Mo) / Al2O3", optimalRange: "Trace addition", role: "Maintains catalyst activity" },
      ],
      flowStages: [
        { stageNumber: 1, stageTitle: "Gas Purification", description: "Remove CO, CO2, and sulfur impurities that poison iron catalyst." },
        { stageNumber: 2, stageTitle: "Compression", description: "Compress 1:3 stoichiometric gas mixture to 200 atmospheres." },
        { stageNumber: 3, stageTitle: "Catalytic Chamber", description: "Pass over heated iron-molybdenum bed at 450-500°C; ~15% conversion." },
        { stageNumber: 4, stageTitle: "Condensation & Recirculation", description: "Liquefy gas at -33°C; unreacted gases recirculated to achieve ~98% yield." },
      ],
    },
    caseStudies: [
      { id: 1, title: "Fountain Experiment", condition: "Dry flask filled with gas inverted in water containing red litmus", resultText: "Water rushes in as a spectacular blue fountain due to partial vacuum from high solubility." },
      { id: 2, title: "Catalytic Oxidation (Ostwald)", condition: "Gas mixed with air over red-hot Platinum gauze at 800°C", resultText: "Forms Nitric Oxide (NO) which rapidly turns reddish-brown NO2 on air contact." },
      { id: 3, title: "Precipitation with Metal Salts", condition: "Dropwise addition to copper sulfate solution", resultText: "Pale blue precipitate of Cu(OH)2 dissolves in excess to give deep inky-blue [Cu(NH3)4]2+." },
      { id: 4, title: "Reaction with Chlorine Gas", condition: "Excess ammonia vs excess chlorine gas", resultText: "Excess NH3 produces harmless N2 and dense NH4Cl fumes; excess Cl2 forms explosive NCl3." },
    ],
    examTrapsSection: {
      title: "EXAM PITFALLS & SILLY MISTAKES",
      traps: [
        {
          trapNumber: 1,
          misconception: "Using Concentrated Sulfuric Acid (H2SO4) or CaCl2 to dry alkaline gas.",
          correction: "H2SO4 and CaCl2 react chemically with basic gas. Only basic Quicklime (CaO) can be used.",
          examTip: "Always write CaO in the drying tower question for 100% full marks.",
        },
        {
          trapNumber: 2,
          misconception: "Heating ammonium nitrate (NH4NO3) directly in laboratory preparation.",
          correction: "Ammonium nitrate is highly explosive and detonates violently upon direct heating; never use it.",
          examTip: "Remember: always use Ammonium Chloride with Slaked Lime.",
        },
        {
          trapNumber: 3,
          misconception: "Confusing downward delivery with downward displacement of air.",
          correction: "Gas is collected by upward delivery (downward displacement of air) because it is lighter than air.",
          examTip: "Specify Vapour Density = 8.5 vs Air = 14.4 to earn reasoning marks.",
        },
      ],
    },
    mnemonicSection: {
      acronym: "C.A.O. - D.O.W.N.",
      explanation: "Calcium Oxide drying, Alkaline odor, Over-water impossible, Weakly basic, Nitrogen-rich fertilizer.",
    },
    footerNote: "Remember the Fountain Experiment demonstrates extreme solubility, and drying is exclusively done with quicklime.",
  };
}
