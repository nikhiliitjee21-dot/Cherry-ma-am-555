/**
 * numericalParserService.ts
 * AI-powered physics problem understanding & parameter extraction service.
 * Translates arbitrary textbook physics numericals into live simulation specifications.
 * Strict < 250 LOC.
 */
import { generateContentWithRetry } from "../config/gemini";
import { ParsedNumericalResult } from "../../types/numericalParserTypes";
import { parseNumericalFallback } from "./numericalFallbackParser";
import { tuneSpecForArchetype } from "./parsers/tuneSpecForArchetype";

export async function parsePhysicsNumericalProblem(
  problemText: string,
  grade = "Class 11",
  subject = "physics"
): Promise<{ success: boolean; data: ParsedNumericalResult }> {
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || "";
  const cleanedText = (problemText || "").trim();

  if (!cleanedText) {
    return { success: true, data: parseNumericalFallback("Atwood machine on 35.3 incline m1=6.3kg m2=10kg mu=0.28") };
  }

  if (!apiKey) {
    return { success: true, data: parseNumericalFallback(cleanedText) };
  }

  const prompt = `You are a world-class STEM Physics & Mechanics Professor and Simulation Architect.
The student has provided this physics numerical problem:
"${cleanedText}" (Grade: ${grade}, Subject: ${subject})

Your task is to:
1. Identify the scenario (e.g. "Atwood Machine & Inclined Plane with Friction", "Projectile Motion", "Spring Mass SHM", "Newton's 2nd Law Motion").
2. Extract all given numerical parameters (masses, angle, friction coefficient, initial velocity, spring constant, etc.) normalized into SI units.
3. Map to one of the simulationTypes: "incline_pulley" | "newtons_laws_motion" | "projectile_kinetics" | "spring_oscillation" | "pendulum_shm" | "particle_collision" | "friction_mechanics" | "optics_prism".
4. Identify target unknowns to solve (e.g. Acceleration, Tension, Velocity).
5. List the Free Body Diagram (FBD) forces acting on each body with formula and direction.
6. Provide a 3-step mathematical solution in LaTeX.
7. Return a tuned simulation specification with the parameters pre-set to the problem's values.

Return ONLY valid JSON matching this structure:
{
  "problemSummary": "1-2 sentence summary of the numerical",
  "detectedScenario": "Scenario Name",
  "simulationType": "incline_pulley",
  "matchedSimulationId": "sim-atwood-incline",
  "givens": { "m1": 6.3, "m2": 10, "theta": 35.3, "mu": 0.28 },
  "extractedParams": [
    { "key": "m2", "label": "Mass on Incline", "value": 10, "unit": "kg", "symbol": "m₂", "role": "given" },
    { "key": "m1", "label": "Hanging Mass", "value": 6.3, "unit": "kg", "symbol": "m₁", "role": "given" },
    { "key": "theta", "label": "Incline Angle", "value": 35.3, "unit": "deg", "symbol": "θ", "role": "given" },
    { "key": "mu", "label": "Friction Coeff", "value": 0.28, "unit": "ratio", "symbol": "μ", "role": "given" }
  ],
  "targetUnknowns": ["Acceleration (a)", "String Tension (T)"],
  "fbdForces": [
    {
      "objectName": "Block on Incline",
      "massSymbol": "m₂",
      "forces": [
        { "name": "Normal Force", "formula": "N = m₂g cosθ", "direction": "Perpendicular to surface", "magnitude": "80.0 N" },
        { "name": "Gravity Component", "formula": "m₂g sinθ", "direction": "Down slope", "magnitude": "56.6 N" },
        { "name": "Tension", "formula": "T", "direction": "Up slope", "magnitude": "61.7 N" },
        { "name": "Friction", "formula": "f = μN", direction: "Opposing relative motion", "magnitude": "5.1 N" }
      ]
    }
  ],
  "stepByStepSolution": [
    {
      "stepNumber": 1,
      "title": "Normal Force & Limiting Friction",
      "explanation": "Compute normal contact force perpendicular to the incline.",
      "formulaLatex": "N = m_2 g \\\\cos\\\\theta",
      "calculatedValue": "80.0 N"
    },
    {
      "stepNumber": 2,
      "title": "Net Driving Force",
      "explanation": "Compare driving gravitational component with maximum friction.",
      "formulaLatex": "F_{\\\\text{net}} = m_1 g - m_2 g \\\\sin\\\\theta - f",
      "calculatedValue": "0 N (Static)"
    },
    {
      "stepNumber": 3,
      "title": "Acceleration and String Tension",
      "explanation": "Determine equilibrium or motion state.",
      "formulaLatex": "a = \\\\frac{F_{\\\\text{net}}}{m_1 + m_2}",
      "calculatedValue": "a = 0 m/s², T = 61.7 N"
    }
  ],
  "finalAnswer": {
    "label": "Acceleration & Tension",
    "value": "a = 0 m/s², T = 61.74 N",
    "unit": "SI",
    "keyTakeaway": "System remains in static equilibrium because driving force is balanced by static friction."
  }
}`;

  try {
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Gemini numerical parser timed out")), 12000)
    );

    const aiPromise = generateContentWithRetry({
      model: "gemini-3.1-flash-lite",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      config: {
        temperature: 0.1,
        responseMimeType: "application/json",
      },
    }, 1, 500, apiKey, 12000);

    const response: any = await Promise.race([aiPromise, timeoutPromise]);
    const rawText = response.text ? response.text.trim() : "";
    const cleanedJson = rawText.replace(/^```json\s*/i, "").replace(/```\s*$/i, "").trim();
    const parsed = JSON.parse(cleanedJson);

    // Merge and auto-tune with simulation spec based on archetype
    const givens = parsed.givens || {};
    const simType = parsed.simulationType || "incline_pulley";
    const autoTunedSpec = tuneSpecForArchetype(simType, parsed.detectedScenario, givens);

    return {
      success: true,
      data: {
        ...parsed,
        simulationType: simType,
        matchedSimulationId:
          parsed.matchedSimulationId ||
          (simType === "projectile_kinetics"
            ? "sim-projectile-motion"
            : simType === "spring_oscillation"
            ? "sim-spring-mass-shm"
            : simType === "pendulum_shm"
            ? "sim-pendulum-shm"
            : simType === "newtons_laws_motion"
            ? "sim-newtons-laws-motion"
            : simType === "optics_prism"
            ? "sim-prism-dispersion"
            : "sim-atwood-incline"),
        autoTunedSimSpec: autoTunedSpec,
      },
    };
  } catch (err) {
    console.warn("[Numerical Parser Service] Gemini parsing failed or timed out, using fallback:", err);
    return { success: true, data: parseNumericalFallback(cleanedText) };
  }
}
