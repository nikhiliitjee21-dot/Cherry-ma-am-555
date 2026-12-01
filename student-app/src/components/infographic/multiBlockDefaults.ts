export function getOccurrenceDefaults(isAmmoniaTopic: boolean, cleanDefPill: string) {
  return {
    cardTitle: "OCCURRENCE",
    bullets: isAmmoniaTopic
      ? [
          {
            label: "Free State",
            text: "Present in minute traces in the atmosphere and in traces in natural water.",
            iconKey: "cloud",
          },
          {
            label: "Combined State",
            text: "Occurs naturally as ammonium salts (e.g. NH4Cl, (NH4)2SO4), urea, and decomposed organic matter.",
            iconKey: "flask",
          },
          {
            label: "Origin / Decay",
            text: "Formed by bacterial decay and putrefaction of nitrogenous animal and vegetable organic matter.",
            iconKey: "bio",
          },
        ]
      : [
          {
            label: "Fundamental Origin",
            text:
              cleanDefPill ||
              "Foundational basis and historical emergence under standard conditions.",
            iconKey: "book",
          },
          {
            label: "Combined Relationships",
            text: "Interacts across related systems and core parameters.",
            iconKey: "sparkles",
          },
          {
            label: "Primary Dynamic",
            text: "Governed by intrinsic constraints and conservation laws.",
            iconKey: "atom",
          },
        ],
  };
}

export function getFormsDefaults(isAmmoniaTopic: boolean) {
  return {
    cardTitle: isAmmoniaTopic ? "FORMS OF AMMONIA" : "CLASSIFICATION & REGIMES",
    items: isAmmoniaTopic
      ? [
          {
            id: 1,
            name: "Gaseous Ammonia",
            description: "Dry ammonia gas at standard temperature & pressure.",
            badge: "Dry Gas",
            iconKey: "gas",
          },
          {
            id: 2,
            name: "Liquid Ammonia",
            description:
              "Anhydrous ammonia liquefied under high pressure / severe cooling.",
            badge: "High Pressure",
            iconKey: "cylinder",
          },
          {
            id: 3,
            name: "Liquor Ammonia Fortis (.880)",
            description:
              "Saturated aqueous solution of ammonia in water (relative density = 0.880).",
            badge: "0.880 Density",
            iconKey: "bottle",
          },
          {
            id: 4,
            name: "Laboratory Bench Reagent",
            description:
              "Dilute aqueous solution of ammonia used for qualitative cation group analysis.",
            badge: "Dilute Bench",
            iconKey: "dropper",
          },
        ]
      : [
          {
            id: 1,
            name: "Standard State",
            description: "Primary baseline form under initial conditions.",
            badge: "Baseline",
            iconKey: "atom",
          },
          {
            id: 2,
            name: "Dynamic / Active Phase",
            description: "Regime under applied energy, forces, or policy shifts.",
            badge: "Dynamic",
            iconKey: "layers",
          },
          {
            id: 3,
            name: "Saturated / Equilibrium State",
            description: "Balanced steady-state distribution across boundaries.",
            badge: "Equilibrium",
            iconKey: "cube",
          },
          {
            id: 4,
            name: "Benchmark Reference",
            description: "Standard calibrated system used for comparative analysis.",
            badge: "Standard",
            iconKey: "atom",
          },
        ],
  };
}

export function getLabPrepDefaults(isAmmoniaTopic: boolean, cleanConceptFormula: string) {
  return {
    sectionNumber: 3,
    sectionTitle: isAmmoniaTopic
      ? "LABORATORY PREPARATION FROM AMMONIUM CHLORIDE"
      : "CORE LABORATORY & THEORETICAL DERIVATION",
    reactantsOrInputs: isAmmoniaTopic
      ? "Ammonium chloride (NH4Cl) and an excess of Calcium Hydroxide [Ca(OH)2] (Slaked lime) in 2:3 ratio"
      : "Core Inputs & Governing Boundary Parameters",
    reactionEquationLatex: isAmmoniaTopic
      ? "2NH_4Cl + Ca(OH)_2 \\xrightarrow{\\Delta} CaCl_2 + 2H_2O + 2NH_3\\uparrow"
      : cleanConceptFormula || "\\text{Core Derivation Equation}",
    precautionsAndDrying: isAmmoniaTopic
      ? "The round-bottom flask is fitted in a slanting position with mouth tilted downwards to prevent condensed water droplets from trickling back and cracking the heated glass flask. Dried using quicklime (CaO) lumps."
      : "Carefully maintained boundary conditions ensure stability without unwanted secondary side effects.",
    collectionMethod: isAmmoniaTopic
      ? "Collected by downward displacement of air because it is lighter than air (V.D. = 8.5 vs air 14.4) and highly soluble in water (cannot be collected over water)."
      : "Measured and captured using standard calibrated procedures.",
    unsuitableAlert: isAmmoniaTopic
      ? {
          title: "Unsuitability of Other Drying Agents",
          warningText:
            "Common drying agents like conc. H2SO4, P2O5, and anhydrous CaCl2 CANNOT be used because they react chemically with basic ammonia gas.",
          reagentsOrExceptions: ["conc. H2SO4", "P2O5", "anhydrous CaCl2"],
          balancedEquations: [
            "2NH_3 + H_2SO_4 \\rightarrow (NH_4)_2SO_4",
            "CaCl_2 + 4NH_3 \\rightarrow CaCl_2\\cdot 4NH_3\\ \\text{(Addition compound)}",
          ],
        }
      : undefined,
  };
}

export function getManufactureDefaults(isAmmoniaTopic: boolean, cleanSynthesisFormula: string) {
  return {
    sectionNumber: 4,
    sectionTitle: isAmmoniaTopic
      ? "MANUFACTURE BY HABER'S PROCESS"
      : "INDUSTRIAL SCALE PROCESS & EQUILIBRIUM MECHANICS",
    reactantsRatio: isAmmoniaTopic
      ? "Dry Nitrogen (from liquid air) and Hydrogen (from water gas/methane) in 1 : 3 ratio by volume"
      : "Primary Reactants / System Inputs in Stoichiometric Ratio",
    reactionEquationLatex: isAmmoniaTopic
      ? "N_2(g) + 3H_2(g) \\rightleftharpoons 2NH_3(g) + \\text{Heat}\\quad (\\Delta H = -92.4\\text{ kJ/mol})"
      : cleanSynthesisFormula || "A + B \\rightleftharpoons C + D",
    favourableConditions: isAmmoniaTopic
      ? [
          {
            parameter: "Temperature",
            value: "450°C - 500°C (Optimum compromise between exothermic yield & kinetic rate)",
            iconKey: "temperature",
            badge: "Optimum 450-500°C",
          },
          {
            parameter: "Pressure",
            value: "Above 200 atm (~250 atm; Le-Chatelier shift reduces volume from 4 to 2 vol)",
            iconKey: "pressure",
            badge: "High (200-250 atm)",
          },
          {
            parameter: "Catalyst",
            value: "Finely divided Iron (Fe) provides high surface area for N2 bond dissociation",
            iconKey: "catalyst",
            badge: "Finely Divided Fe",
          },
          {
            parameter: "Promoter",
            value: "Traces of Molybdenum (Mo) or Alumina (Al2O3) enhances catalyst efficiency",
            iconKey: "promoter",
            badge: "Traces of Mo / Al2O3",
          },
        ]
      : [
          {
            parameter: "Primary Driver",
            value: "Optimized energy / incentive gradient across system boundary",
            iconKey: "zap",
            badge: "Key Driver",
          },
          {
            parameter: "Operational Range",
            value: "Stable calibrated operational envelope preventing degradation",
            iconKey: "gear",
            badge: "Optimum",
          },
          {
            parameter: "Catalytic Factor",
            value: "Accelerates conversion rate without consuming auxiliary resources",
            iconKey: "catalyst",
            badge: "Crucial",
          },
          {
            parameter: "System Yield",
            value: "High-density steady state throughput with zero collateral loss",
            iconKey: "promoter",
            badge: "Max Yield",
          },
        ],
    flowStages: isAmmoniaTopic
      ? [
          {
            stepNumber: 1,
            label: "Purifier & Compression",
            subtext: "1 vol N2 : 3 vol H2 compressed to 200 atm",
          },
          {
            stepNumber: 2,
            label: "Catalytic Chamber (500°C)",
            subtext: "Passed over Fe + Mo catalyst (15% conversion)",
          },
          {
            stepNumber: 3,
            label: "Condenser / Cooler",
            subtext: "Liquefies NH3 (-33°C) separating it from gases",
          },
          {
            stepNumber: 4,
            label: "Liquid NH3 Storage",
            subtext: "Collected in cryogenic storage vessels",
          },
          {
            stepNumber: 5,
            label: "Recirculation Pump",
            subtext: "Unreacted N2+H2 recirculated for 98% yield",
          },
        ]
      : [
          {
            stepNumber: 1,
            label: "Input Preparation",
            subtext: "Calibration and staging of core inputs",
          },
          {
            stepNumber: 2,
            label: "Transformation Phase",
            subtext: "Primary operational mechanism execution",
          },
          {
            stepNumber: 3,
            label: "Separation / Analysis",
            subtext: "Extraction of target output",
          },
          {
            stepNumber: 4,
            label: "Recycle & Feedback",
            subtext: "Continuous loop to maximize efficiency",
          },
        ],
    recoveryAndRecycle: isAmmoniaTopic
      ? "Unreacted N2 and H2 gases are separated via liquefaction or water absorption and recirculated back to the catalyst chamber, achieving an overall yield of ~98%."
      : "Continuous feedback recirculation loop ensures maximum throughput and conservation of inputs.",
  };
}
