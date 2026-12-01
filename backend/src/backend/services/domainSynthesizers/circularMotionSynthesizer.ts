import { ExtractedChapterInsights } from "../../../types";
import { UnifiedPosterData } from "../../../types/unifiedInfographicTypes";

/**
 * Dedicated Curriculum Synthesizer for Circular & Rotational Motion
 * Provides authentic, zero-slop physics formulas, analogies, and exam insights.
 */
export function synthesizeCircularMotionPoster(
  insights: ExtractedChapterInsights,
  subject: string,
  grade: string,
  title: string
): UnifiedPosterData {
  return {
    domain: "physics",
    heroHeader: {
      title: "CIRCULAR MOTION & DYNAMICS",
      subtitle: `${subject || "Physics"} – ${grade || "Senior Secondary"} | Chapter: ${title || "Uniform Circular Motion"}`,
      badgeIcon: "atom",
      stickyNote: "Master the Tangent & the Radial Vector!",
      domain: "physics",
    },
    modules: [
      {
        id: "mod-1-big-idea",
        number: 1,
        title: "THE BIG IDEA: CIRCULAR MOTION KINEMATICS",
        subtitle: "When a body moves in a circular path, velocity vector continuously turns:",
        colorTheme: "navy",
        layoutType: "hybrid_flow",
        data: {
          chain: [
            { label: "RADIUS (r)", color: "blue" },
            { label: "ANGULAR SPEED (ω)", color: "sky" },
            { label: "TANGENTIAL VELOCITY (v)", color: "teal" },
            { label: "RADIAL ACCELERATION (ac)", color: "amber" },
            { label: "CENTRIPETAL FORCE (Fc)", color: "rose" },
            { label: "ZERO WORK (W = 0)", color: "emerald" },
          ],
          definitionTitle: "Uniform Circular Motion (UCM)",
          definitionBody:
            insights.summary ||
            "Motion of a particle along the circumference of a circle at constant speed. Because direction of velocity continuously changes, the motion is strictly accelerated.",
          bullets: [
            "Velocity vector v is always tangential to the circular trajectory.",
            "Centripetal acceleration points radially inward toward the center O.",
            "Orthogonal geometry: F_c ⊥ v at every instant (angle θ = 90°).",
            "Speed is constant, but velocity and momentum vector continuously change.",
          ],
          pushPullLabel: "Central Acceleration",
        },
      },
      {
        id: "mod-2-governing-formulas",
        number: 2,
        title: "CENTRIPETAL FORCE & ACCELERATION EQUATIONS",
        subtitle: "Radial inward force required to constrain mass m into radius r at speed v:",
        colorTheme: "emerald",
        layoutType: "formula_matrix",
        data: {
          formulaLatex: "F_c = \\frac{m v^2}{r} = m \\omega^2 r = m \\left(\\frac{2\\pi}{T}\\right)^2 r",
          variablesExplanation:
            "where m = mass (kg), v = tangential speed (m/s), r = radius (m), ω = angular velocity (rad/s), and T = time period (s).",
          mostImportantInsight:
            "Centripetal force is NOT a new physical force; it is provided by tension, friction, gravity, or normal force.",
          insightPoints: [
            "Centripetal acceleration: a_c = v² / r = ω² r (directed toward center O).",
            "Period-Frequency relation: ω = 2π f = 2π / T.",
            "Doubling speed v quadruples the required centripetal force (Fc ∝ v²).",
            "Halving radius r doubles the required centripetal force (Fc ∝ 1/r).",
          ],
          unit: "Force: N (Newton) | a_c: m/s²",
          numericalPatterns: [
            { formulaLatex: "a_c = \\frac{v^2}{r} = \\omega^2 r" },
            { formulaLatex: "v = \\omega r = \\frac{2\\pi r}{T}" },
            { formulaLatex: "F_c = m a_c = \\frac{m v^2}{r}" },
          ],
          deductiveTakeaway:
            "If speed v doubles on a curved road, required tire grip (Fc) increases 4×!",
        },
      },
      {
        id: "mod-3-linear-vs-angular",
        number: 3,
        title: "LINEAR vs ANGULAR MOTION — THE MASTER MAP",
        subtitle: "Direct 1-to-1 correspondence between translational and rotational dynamics:",
        colorTheme: "purple",
        layoutType: "contrast_grid",
        data: {
          conceptA: {
            title: "Translational (Linear)",
            definition: "Straight line motion governed by linear inertia (mass m).",
            formulaLatex: "v = \\frac{dx}{dt},\\quad F = m a",
            nature: "Vector along trajectory line",
            unit: "x (m), v (m/s), a (m/s²)",
            dependsOn: "Linear displacement & force",
            points: [
              "Displacement x (meters)",
              "Velocity v = dx/dt",
              "Mass m provides linear inertia",
              "Force F = m · a creates translation",
            ],
          },
          conceptB: {
            title: "Rotational (Angular)",
            definition: "Circular motion governed by rotational inertia (moment I).",
            formulaLatex: "\\omega = \\frac{d\\theta}{dt},\\quad \\tau = I \\alpha",
            nature: "Axial vector along rotation axis",
            unit: "θ (rad), ω (rad/s), α (rad/s²)",
            dependsOn: "Angular displacement & torque",
            points: [
              "Angular displacement θ = s / r (radians)",
              "Angular velocity ω = v / r",
              "Moment of inertia I = Σ m r²",
              "Torque τ = r × F creates rotation",
            ],
          },
          keyRelationships: [
            "v = r \\cdot \\omega",
            "a_t = r \\cdot \\alpha",
            "W = \\vec{F} \\cdot \\Delta\\vec{r} = 0\\text{ J}",
          ],
          thereforePoints: [
            "• Every linear formula has an identical angular counterpart.",
            "• Centripetal force acts perpendicular to displacement ➔ Work done W = 0 J.",
          ],
        },
      },
      {
        id: "mod-4-exam-traps",
        number: 4,
        title: "HIGH-YIELD EXAM PITFALLS & MISCONCEPTION BUSTERS",
        colorTheme: "rose",
        layoutType: "classified_cards",
        data: {
          cards: [
            {
              badge: "1. Speed vs Velocity Trap",
              condition: "Assuming acceleration is zero because speed is constant",
              examples: [
                "❌ Trap: 'Speed is 20 m/s constantly, so acceleration a = 0!'",
                "✅ Reality: Velocity direction changes continuously! Hence a_c = v²/r ≠ 0.",
                "💡 Golden Rule: In UCM, speed is constant but velocity is NEVER constant.",
              ],
              color: "rose",
            },
            {
              badge: "2. Centrifugal Force Confusion",
              condition: "Drawing centrifugal force in an inertial ground frame",
              examples: [
                "❌ Trap: Treating centrifugal force as a real physical action force.",
                "✅ Reality: Centrifugal force is a pseudo force appearing ONLY in a rotating frame.",
                "💡 Golden Rule: In a ground (inertial) frame, only real centripetal force exists.",
              ],
              color: "purple",
            },
            {
              badge: "3. Work Done by Centripetal Force",
              condition: "Calculating work done during complete or partial circle",
              examples: [
                "❌ Trap: Thinking a large centripetal force does massive work over time.",
                "✅ Reality: Fc ⊥ v at all times (θ = 90°). W = F · d · cos(90°) = 0 Joules!",
                "💡 Golden Rule: Centripetal force changes direction, NEVER kinetic energy.",
              ],
              color: "emerald",
            },
          ],
        },
      },
      {
        id: "mod-5-applications-table",
        number: 5,
        title: "REAL-WORLD APPLICATIONS & CRITICAL THRESHOLDS",
        colorTheme: "cyan",
        layoutType: "systematic_table",
        data: {
          headers: ["Application", "Physics Mechanism", "Governing Equation"],
          rows: [
            {
              cols: [
                "Banking of Curved Roads",
                "Horizontal normal component provides required centripetal force",
                "\\tan\\theta = \\frac{v^2}{rg} \\implies v = \\sqrt{rg\\tan\\theta}",
              ],
            },
            {
              cols: [
                "Unbanked Level Road Turn",
                "Static friction μs between tires & asphalt provides Fc",
                "v_{\\max} = \\sqrt{\\mu_s r g}",
              ],
            },
            {
              cols: [
                "Vertical Circular Loop",
                "Critical speed at top loop to maintain cable tension T ≥ 0",
                "v_{\\text{top}} \\ge \\sqrt{gr},\\quad v_{\\text{bottom}} \\ge \\sqrt{5gr}",
              ],
            },
            {
              cols: [
                "Centrifugal Cream Separator",
                "Denser milk plasma needs larger Fc, migrates to outer wall",
                "F_c = m\\omega^2 r \\propto m",
              ],
            },
            {
              cols: [
                "Satellite Planetary Orbit",
                "Universal gravitational pull provides exact centripetal force",
                "\\frac{G M m}{r^2} = \\frac{m v^2}{r} \\implies v = \\sqrt{\\frac{GM}{r}}",
              ],
            },
          ],
        },
      },
    ],
    bottomBar: {
      memoryChain: [
        { label: "ANGLE (θ)", formulaOrRule: "θ = s / r (rad)", color: "blue" },
        { label: "ANGULAR SPEED", formulaOrRule: "ω = 2π / T = v / r", color: "sky" },
        { label: "CENTRIPETAL a", formulaOrRule: "ac = v² / r = ω² r", color: "amber" },
        { label: "FORCE Fc", formulaOrRule: "Fc = m v² / r", color: "rose" },
        { label: "BANKING", formulaOrRule: "tan θ = v² / (rg)", color: "purple" },
        { label: "ZERO WORK", formulaOrRule: "Fc ⊥ v ➔ W = 0 J", color: "emerald" },
      ],
      highValueInsights: [
        "In Uniform Circular Motion, speed & kinetic energy are CONSTANT, but velocity & acceleration continuously change.",
        "Centripetal acceleration is strictly RADIAL (inward); tangential velocity is strictly TANGENTIAL.",
        "Centripetal force does ZERO work because force and displacement vectors are orthogonal at every instant.",
        "On an unbanked circular turn, safe speed is independent of vehicle mass: v_max = √(μ_s · r · g).",
        "Never draw centripetal and centrifugal forces simultaneously on the same free-body diagram.",
      ],
      footerSlogan: "Turn Velocity ➔ Radial Force Inward ➔ Zero Work, Pure Directional Change!",
    },
  };
}
