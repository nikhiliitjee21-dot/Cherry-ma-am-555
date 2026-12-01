import { ExtractedChapterInsights } from "../../../types";
import { UnifiedPosterData } from "../../../types/unifiedInfographicTypes";

/**
 * High-Impact Biology Synthesizer: The 4-Second Journey of Air (Respiration & Gas Exchange)
 * Grounded in NCERT Biology curriculum, anatomy, diffusion gradients, and cellular bioenergetics.
 */
export function synthesizeRespirationPoster(
  insights: ExtractedChapterInsights,
  subject: string,
  grade: string,
  title: string
): UnifiedPosterData {
  const chapterName = title && !title.includes("Live") ? title : "The 4-Second Journey of Air";

  return {
    domain: "biology",
    heroHeader: {
      title: chapterName.toUpperCase(),
      subtitle: `${subject} – ${grade} | Pathway of Inhalation ➔ Alveolar Diffusion ➔ Cellular Energy`,
      badgeIcon: "eye",
      stickyNote: "Breathe In... Power Up!",
      domain: "biology",
    },
    modules: [
      {
        id: "resp-mod-1-pathway-metrics",
        number: 1,
        title: "THE 4-SECOND ANATOMICAL PATHWAY & KINETICS",
        subtitle: "Air travels from ambient atmosphere to microscopic alveolar blood capillaries in ~4 seconds.",
        colorTheme: "cyan",
        layoutType: "metrics_strip",
        data: {
          metrics: [
            { label: "Transit Time", value: "≈ 4 Seconds", note: "Nasal cavity to alveolar sac" },
            { label: "Total Alveolar Area", value: "≈ 80 m²", note: "Size of a tennis court" },
            { label: "Diffusion Membrane", value: "≈ 0.2 - 0.5 µm", note: "Single-cell capillary wall" },
            { label: "Tidal Volume", value: "≈ 500 mL", note: "Normal quiet breathing per breath" },
          ],
        },
      },
      {
        id: "resp-mod-2-anatomical-stages",
        number: 2,
        title: "STEP-BY-STEP PASSAGEWAY: NOSE TO ALVEOLI",
        subtitle: "Systematic anatomical conditioning, filtration, and conduction.",
        colorTheme: "navy",
        layoutType: "systematic_table",
        data: {
          headers: ["Anatomical Station", "Primary Physiological Role", "Crucial Biological Significance"],
          rows: [
            { cols: ["Nasal Cavity", "Ciliated mucosa & mucus secretion", "Filters dust, warms cold air to 37°C, humidifies"] },
            { cols: ["Pharynx & Epiglottis", "Crossroad for food and air", "Epiglottis closes over larynx during swallowing to prevent choking"] },
            { cols: ["Larynx (Voice Box)", "Cartilaginous vocal cords vibrate", "Sound modulation; houses thyroid cartilage (Adam's apple)"] },
            { cols: ["Trachea (Windpipe)", "Supported by C-shaped hyaline cartilage rings", "Prevents airway collapse during low thoracic pressure"] },
            { cols: ["Bronchi & Bronchioles", "Branching arborization network", "Smooth muscle rings regulate airflow resistance"] },
            { cols: ["Alveoli (Air Sacs)", "Thin-walled clusters (~300-500 million)", "Primary functional site of rapid O₂/CO₂ diffusion into blood"] },
          ],
        },
      },
      {
        id: "resp-mod-3-mechanics-contrast",
        number: 3,
        title: "MECHANICS OF BREATHING: INHALATION vs EXHALATION",
        subtitle: "Driven by Boyle's law: thoracic volume changes alter internal air pressure.",
        colorTheme: "purple",
        layoutType: "contrast_grid",
        data: {
          conceptA: {
            title: "Inhalation (Active Process)",
            definition: "Drawing air inward by decreasing thoracic pressure.",
            nature: "Active muscular contraction",
            unit: "Patm > Palv (Air rushes in)",
            dependsOn: "Diaphragm contracts + flattens downward; External intercostals pull ribcage upward and outward",
            points: [
              "✔ Thoracic cavity volume increases",
              "✔ Intrapulmonary pressure drops below 760 mmHg",
              "✔ Atmospheric air rushes in until pressures equalize",
            ],
          },
          conceptB: {
            title: "Exhalation (Passive at Rest)",
            definition: "Expelling air outward by elastic thoracic recoil.",
            nature: "Passive elastic relaxation",
            unit: "Palv > Patm (Air rushes out)",
            dependsOn: "Diaphragm relaxes + domes upward; Ribcage moves downward and inward",
            points: [
              "✔ Thoracic volume decreases",
              "✔ Intrapulmonary pressure rises above atmospheric pressure",
              "✔ Air is pushed out through the respiratory tree",
            ],
          },
        },
      },
      {
        id: "resp-mod-4-bioenergetics",
        number: 4,
        title: "CELLULAR RESPIRATION: ENERGY CONVERSION EQUATION",
        subtitle: "Breathing brings oxygen; cellular respiration releases metabolic ATP energy.",
        colorTheme: "emerald",
        layoutType: "formula_matrix",
        data: {
          formulaLatex: "\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 \\xrightarrow{\\text{Enzymes}} 6\\text{CO}_2 + 6\\text{H}_2\\text{O} + 38\\,\\text{ATP}",
          variablesExplanation: "Glucose broken down in mitochondria with Oxygen to produce Carbon Dioxide, Water, and ATP.",
          mostImportantInsight: "Diffusion rate is maximized by Fick's Law: Rate ∝ (Surface Area × ΔP) / Membrane Thickness.",
          insightPoints: [
            "Hemoglobin (Hb) in RBCs binds 4 molecules of O₂ to form oxyhemoglobin.",
            "CO₂ is primarily transported dissolved as bicarbonate ions (HCO₃⁻) in blood plasma.",
            "Cellular mitochondria harness the electron transport chain for high-yield ATP synthesis.",
          ],
          unit: "ATP (Adenosine Triphosphate)",
          numericalPatterns: [
            { formulaLatex: "\\text{Aerobic: } \\text{Glucose} + \\text{O}_2 \\rightarrow 38\\,\\text{ATP}" },
            { formulaLatex: "\\text{Anaerobic (Muscle): } \\text{Glucose} \\rightarrow 2\\,\\text{Lactic Acid} + 2\\,\\text{ATP}" },
          ],
          deductiveTakeaway: "Anaerobic respiration in fatigued muscle creates oxygen debt and temporary cramps.",
        },
      },
      {
        id: "resp-mod-5-traps",
        number: 5,
        title: "HIGH-YIELD EXAM PITFALLS & BOUNDARY LIMITS",
        colorTheme: "rose",
        layoutType: "classified_cards",
        data: {
          cards: [
            {
              badge: "1. Breathing ≠ Cellular Respiration",
              condition: "Confusing mechanical ventilation with cellular oxidation",
              examples: [
                "Breathing is physical, extracellular gas exchange (lungs).",
                "Respiration is biochemical, intracellular catabolism (mitochondria).",
                "Breathing produces NO energy directly; respiration produces ATP.",
              ],
              color: "rose",
            },
            {
              badge: "2. The Gas Exchange Site Trap",
              condition: "Thinking gas exchange occurs all along the airway",
              examples: [
                "Trachea and bronchi are ONLY conducting zones (Dead Space ≈ 150 mL).",
                "Gas exchange takes place EXCLUSIVELY in the alveoli and respiratory bronchioles.",
              ],
              color: "purple",
            },
            {
              badge: "3. Residual Volume Necessity",
              condition: "Lungs can never be emptied 100% even after forceful exhalation",
              examples: [
                "Residual volume (≈ 1100 - 1200 mL) remains inside the alveoli permanently.",
                "Prevents delicate alveolar walls from completely collapsing and sticking together.",
              ],
              color: "emerald",
            },
          ],
        },
      },
    ],
    bottomBar: {
      memoryChain: [
        { label: "NOSE", formulaOrRule: "Warm & filter air (37°C)", color: "blue" },
        { label: "TRACHEA", formulaOrRule: "Cartilage C-rings (No collapse)", color: "sky" },
        { label: "ALVEOLI", formulaOrRule: "80 m² diffusion membrane", color: "purple" },
        { label: "HEMOGLOBIN", formulaOrRule: "Hb + 4 O₂ ➔ Oxyhemoglobin", color: "rose" },
        { label: "MITOCHONDRIA", formulaOrRule: "38 ATP energy yield", color: "teal" },
      ],
      highValueInsights: [
        "Inhalation is an active muscular contraction; quiet exhalation is primarily passive elastic recoil.",
        "Cartilage rings on the trachea are C-shaped (incomplete posteriorly) to allow esophagus dilation.",
        "Alveoli are coated with pulmonary surfactant to reduce surface tension and prevent alveolar collapse.",
        "Oxygen diffuses from high partial pressure in alveoli (104 mmHg) to low in capillary blood (40 mmHg).",
        "Carbon monoxide (CO) binds to hemoglobin with ~200x greater affinity than O₂, causing rapid poisoning.",
      ],
      footerSlogan: "4 SECONDS OF AIR ➔ 38 MOLECULES OF ATP ➔ INFINITE ENERGY",
    },
  };
}
