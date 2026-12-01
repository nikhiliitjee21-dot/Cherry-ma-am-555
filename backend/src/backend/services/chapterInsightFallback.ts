import { SlashInsightOutput, ChapterSubtopicInsight, ChapterMasterSynthesis } from "../../types";

export function generateChapterInsightFallback(
  topic: string,
  subject: string,
  grade: string,
  chapter?: string,
  rawText?: string
): Omit<SlashInsightOutput, "markdown"> {
  const norm = (topic + " " + (chapter || "") + " " + subject + " " + (rawText || "").slice(0, 500)).toLowerCase();

  // 1. Biology: Human Respiration / The 4-Second Journey of Air
  if (
    norm.includes("air") ||
    norm.includes("breath") ||
    norm.includes("respir") ||
    norm.includes("lung") ||
    norm.includes("journey") ||
    norm.includes("alveol") ||
    norm.includes("trachea")
  ) {
    const title = "The 4-Second Journey of Air (Human Respiration)";
    const subtopics: ChapterSubtopicInsight[] = [
      {
        topicNumber: 1,
        title: "Anatomy of the Respiratory Pathway",
        corePrinciple: "Air enters through the nostrils, travels through the pharynx, larynx, and trachea, which branches into bronchi, bronchioles, and terminal alveoli.",
        formulasAndEquations: [],
        keyObservationsAndValues: [
          "Nasal hairs and mucus trap foreign dust particles and pathogens.",
          "C-shaped cartilaginous rings prevent the trachea from collapsing during inspiration.",
          "Ciliated epithelial cells sweep trapped debris upwards toward the throat (mucociliary escalator).",
        ],
        boundaryConditions: [
          { condition: "Mouth breathing", outcome: "Bypasses filtration and humidification, irritating bronchi." },
        ],
        examTrapsAndTips: [
          {
            trap: "Assuming cartilage rings completely surround the trachea.",
            correction: "Rings are C-shaped (open posteriorly) to accommodate esophagus expansion when swallowing food.",
            tip: "Remember: 'C-rings' leave room for food to pass down the esophagus.",
          },
        ],
      },
      {
        topicNumber: 2,
        title: "Biophysics of Inhalation & Diaphragm Mechanics",
        corePrinciple: "Boyle's Law (P ∝ 1/V) governs ventilation: diaphragm contraction increases thoracic volume, dropping lung pressure below atmospheric pressure to draw air inward.",
        formulasAndEquations: [
          {
            name: "Boyle's Law for Ventilation",
            latex: "P_{\\text{alveolar}} \\times V_{\\text{thoracic}} = \\text{constant} \\quad (P_{\\text{lung}} < P_{\\text{atm}})",
            variables: "P = \\text{pressure}, V = \\text{volume}",
            conditions: "Constant temperature",
          },
        ],
        keyObservationsAndValues: [
          "During inhalation, the diaphragm contracts and moves downward (flattens).",
          "Intercostal muscles contract, lifting the ribs up and outward.",
          "Thoracic volume increases, decreasing internal air pressure, causing outside air to rush in.",
        ],
        boundaryConditions: [
          { condition: "Diaphragm relaxation", outcome: "Dome shape restored, thoracic volume decreases, forcing air out." },
        ],
        examTrapsAndTips: [
          {
            trap: "Believing incoming air pushes the lungs and chest outward.",
            correction: "The chest muscles and diaphragm move FIRST, creating negative pressure that pulls air in.",
            tip: "Inhalation is an ACTIVE muscular process; quiet exhalation is PASSIVE.",
          },
        ],
      },
      {
        topicNumber: 3,
        title: "Alveolar Gas Exchange & Diffusion Gradients",
        corePrinciple: "Oxygen and carbon dioxide diffuse across the microscopic alveolar-capillary membrane driven by partial pressure differences.",
        formulasAndEquations: [
          {
            name: "Gas Diffusion Gradient",
            latex: "pO_2(\\text{alveoli}) \\approx 104\\,\\text{mmHg} \\rightarrow pO_2(\\text{blood}) \\approx 40\\,\\text{mmHg}",
            variables: "pO_2 = \\text{partial pressure of oxygen}",
            conditions: "Sea level atmospheric pressure",
          },
        ],
        keyObservationsAndValues: [
          "Millions of microscopic alveoli provide an immense surface area (approx 70-80 m²).",
          "Respiratory membrane is ultra-thin (less than 0.5 micrometers) for rapid passive diffusion.",
          "Blood arrives high in CO₂ and leaves saturated with O₂.",
        ],
        boundaryConditions: [
          { condition: "High altitude (low atmospheric pO₂)", outcome: "Diffusion gradient narrows, causing hypoxia." },
        ],
        examTrapsAndTips: [
          {
            trap: "Thinking CO₂ diffuses slower because its pressure gradient (5 mmHg) is smaller than O₂ (64 mmHg).",
            correction: "CO₂ has 20-25 times higher solubility in liquid than O₂, diffusing equally fast despite a smaller gradient.",
            tip: "Diffusion rate depends on both partial pressure gradient AND solubility.",
          },
        ],
      },
      {
        topicNumber: 4,
        title: "Cellular Respiration & Energy Release",
        corePrinciple: "Absorbed oxygen combines with intracellular glucose in the mitochondria to release ATP energy, carbon dioxide, and water.",
        formulasAndEquations: [
          {
            name: "Aerobic Cellular Respiration",
            latex: "\\ce{C6H12O6 + 6O2 -> 6CO2 + 6H2O} + 36\\text{ to }38\\,\\text{ATP}",
            variables: "\\ce{C6H12O6} = \\text{glucose}, \\ce{O2} = \\text{oxygen}, \\text{ATP} = \\text{energy currency}",
            conditions: "Aerobic conditions in mitochondria",
          },
        ],
        keyObservationsAndValues: [
          "Breathing (ventilation) is purely physical; respiration is a biochemical intracellular process.",
          "Red blood cells use hemoglobin (Hb) to carry 98.5% of oxygen as oxyhemoglobin (Hb·4O₂).",
        ],
        boundaryConditions: [
          { condition: "Anaerobic condition (intense sprint)", outcome: "Lactic acid fermentation occurs, producing muscle cramps." },
        ],
        examTrapsAndTips: [
          {
            trap: "Confusing physical breathing with cellular respiration.",
            correction: "Breathing is the exchange of gases; respiration is the chemical breakdown of glucose for energy.",
            tip: "Exam questions often penalize conflating 'lungs breathing' with 'cellular respiration'.",
          },
        ],
      },
    ];

    const masterSynthesis: ChapterMasterSynthesis = {
      allFormulasRegistry: [
        { name: "Aerobic Cellular Respiration", latex: "\\ce{C6H12O6 + 6O2 -> 6CO2 + 6H2O} + 38\\,\\text{ATP}", topicRef: "Cellular Respiration" },
        { name: "Alveolar O₂ Diffusion Gradient", latex: "pO_2(\\text{alveoli}) \\approx 104\\,\\text{mmHg} > pO_2(\\text{blood}) \\approx 40\\,\\text{mmHg}", topicRef: "Gas Exchange" },
      ],
      criticalExceptionsAndTraps: [
        {
          trapOrException: "Negative Pressure Breathing",
          context: "Inhalation mechanism",
          correction: "Diaphragm flattens first to expand thoracic volume; air is drawn in passively by suction, not forced.",
        },
        {
          trapOrException: "CO₂ Solubility Advantage",
          context: "Diffusion rates",
          correction: "CO₂ diffuses efficiently across the alveolar wall because its solubility in blood is 20x higher than O₂.",
        },
      ],
      oneGlanceSummary: [
        "Inhalation takes ~2 seconds; exhalation takes ~2-3 seconds (4-5 second total cycle).",
        "Diaphragm contracts down for inhalation; relaxes up for exhalation.",
        "Alveoli provide 70 m² of diffusion surface area with ultra-thin 0.5 µm walls.",
        "Aerobic respiration generates 36-38 ATP per glucose molecule.",
      ],
      realWorldApplications: [
        { area: "Medical Ventilators", application: "Deliver positive-pressure oxygen when paralyzed diaphragm cannot create natural negative pressure." },
        { area: "High Altitude Acclimatization", application: "Low atmospheric pO₂ triggers kidney erythropoietin (EPO) release, multiplying red blood cells." },
        { area: "Sports Aerobic Training", application: "Increases alveolar capillary density and VO₂ max for sustained endurance." },
      ],
    };

    return {
      command: "insight",
      topic: title,
      chapter: title,
      subject: "Biology",
      grade: grade || "Class 8",
      totalSubtopicsCount: subtopics.length,
      detectedTopicsList: subtopics.map((s) => s.title),
      subtopics,
      masterSynthesis,
      coreThesis: "The 4-second journey of air describes the pathway, biophysical pressure mechanics, and alveolar gas exchange that deliver oxygen to every cell for cellular respiration.",
      bigPictureOverview: [
        { subtopic: "1. Nasal Pathway", question: "How is raw air prepared?", coreIdea: "Hairs & mucus filter, humidify, and warm air to 37°C." },
        { subtopic: "2. Diaphragm Inhalation", question: "What pulls air into lungs?", coreIdea: "Diaphragm flattens, dropping internal pressure below atmospheric pressure." },
        { subtopic: "3. Alveolar Gas Exchange", question: "How does oxygen reach blood?", coreIdea: "O₂ diffuses down its partial pressure gradient across 0.5 µm walls." },
        { subtopic: "4. Cellular Respiration", question: "How do cells use oxygen?", coreIdea: "Mitochondria oxidize glucose to generate 36-38 ATP." },
      ],
      realWorldApplications: masterSynthesis.realWorldApplications,
    };
  }

  // 2. Physics: Kinematics & Laws of Motion
  const defaultSubtopics: ChapterSubtopicInsight[] = [
    {
      topicNumber: 1,
      title: "Newton's First Law & Principle of Inertia",
      corePrinciple: "An object remains at rest or moves at constant velocity in a straight line unless acted on by an unbalanced external net force.",
      formulasAndEquations: [
        { name: "Condition for Equilibrium", latex: "\\sum \\vec{F}_{\\text{ext}} = 0 \\implies \\vec{a} = 0", variables: "F = \\text{force}, a = \\text{acceleration}", conditions: "Inertial frame" },
      ],
      keyObservationsAndValues: [
        "Inertia is an inherent mass property, not an applied force.",
        "Mass is the quantitative measure of inertia.",
      ],
      boundaryConditions: [
        { condition: "Zero friction", outcome: "A moving body never stops without an external counter-force." },
      ],
      examTrapsAndTips: [
        { trap: "Confusing inertia with momentum or force.", correction: "Inertia has no units; mass is its quantitative measure.", tip: "Greater mass equals greater resistance to velocity changes." },
      ],
    },
    {
      topicNumber: 2,
      title: "Newton's Second Law & Momentum Dynamics",
      corePrinciple: "The rate of change of momentum of an object is directly proportional to the applied unbalanced force in the direction of the force.",
      formulasAndEquations: [
        { name: "Newton's Second Law", latex: "\\vec{F} = \\frac{d\\vec{p}}{dt} = m\\vec{a}", variables: "F = \\text{force (N)}, m = \\text{mass (kg)}, a = \\text{accel (m/s²)}", conditions: "Constant mass" },
      ],
      keyObservationsAndValues: [
        "Force is a vector quantity; acceleration is always in the direction of net force.",
        "1 Newton is the force needed to accelerate 1 kg by 1 m/s².",
      ],
      boundaryConditions: [
        { condition: "Constant force", outcome: "Doubling mass halves acceleration (a = F/m)." },
      ],
      examTrapsAndTips: [
        { trap: "Using F = ma when mass varies (e.g. leaking cart).", correction: "Use F = dp/dt = m(dv/dt) + v(dm/dt) when mass is changing.", tip: "F = ma is valid strictly for constant mass systems." },
      ],
    },
  ];

  return {
    command: "insight",
    topic,
    chapter: chapter || topic,
    subject: subject || "Physics",
    grade: grade || "Class 10",
    totalSubtopicsCount: defaultSubtopics.length,
    detectedTopicsList: defaultSubtopics.map((s) => s.title),
    subtopics: defaultSubtopics,
    masterSynthesis: {
      allFormulasRegistry: [{ name: "Newton's 2nd Law", latex: "F = ma", topicRef: "Dynamics" }],
      criticalExceptionsAndTraps: [{ trapOrException: "F = ma Scope", context: "Variable mass", correction: "Use F = dp/dt for variable mass." }],
      oneGlanceSummary: ["Force produces acceleration; inertia resists acceleration.", "Mass is the scalar measure of inertia."],
      realWorldApplications: [{ area: "Automotive Safety", application: "Crumple zones lengthen collision time to minimize impact force." }],
    },
    coreThesis: "Newtonian dynamics establish the relationship between mass, forces, and resulting changes in motion.",
    bigPictureOverview: [
      { subtopic: "1st Law", question: "What happens when net force is zero?", coreIdea: "Object maintains its state of motion." },
      { subtopic: "2nd Law", question: "What happens when net force acts?", coreIdea: "Force produces proportional acceleration (F = ma)." },
    ],
    realWorldApplications: [{ area: "Automotive Safety", application: "Crumple zones lengthen collision time to minimize impact force." }],
  };
}
