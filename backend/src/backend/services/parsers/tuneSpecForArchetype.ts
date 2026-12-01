/**
 * tuneSpecForArchetype.ts
 * Selects and auto-tunes preset AISimulationSpec based on parsed numerical parameters.
 * Supports Projectile, Spring SHM, Pendulum, Newton's Laws, Friction, Prism, Collision, and Incline Pulley.
 * Strict < 200 LOC, 100% modular.
 */
import { AISimulationSpec } from "../../../components/virtual-lab/labTypes";
import { INCLINE_PULLEY_PRESET } from "../../../components/virtual-lab/presets/inclinePulleyPreset";
import { NEWTONS_LAWS_PRESET } from "../../../components/virtual-lab/presets/newtonsLawsPreset";
import { SPRING_MASS_SHM_PRESET } from "../../../components/virtual-lab/presets/springMassPreset";
import { PHYSICS_MECHANICS_PRESETS } from "../../../components/virtual-lab/presets/physicsMechanicsPresets";
import { PHYSICS_OPTICS_WAVE_PRESETS } from "../../../components/virtual-lab/presets/physicsOpticsWavePresets";

export function tuneSpecForArchetype(
  simType: string,
  detectedScenario: string,
  givens: Record<string, any>
): AISimulationSpec {
  const normType = (simType || "").toLowerCase().trim();

  // 1. Projectile Motion
  if (normType === "projectile_kinetics" || normType.includes("projectile")) {
    const base = PHYSICS_MECHANICS_PRESETS["projectile motion"] || INCLINE_PULLEY_PRESET;
    return {
      ...base,
      id: `sim-projectile-${Date.now()}`,
      title: detectedScenario || base.title,
      parameters: base.parameters.map((p) => {
        if (p.key === "initialSpeed") {
          const val = givens.u ?? givens.initialSpeed ?? givens.v0 ?? givens.velocity ?? givens.speed;
          if (val !== undefined) return { ...p, defaultValue: Number(val) };
        }
        if (p.key === "launchAngle") {
          const val = givens.theta ?? givens.launchAngle ?? givens.angle;
          if (val !== undefined) return { ...p, defaultValue: Number(val) };
        }
        return p;
      }),
    };
  }

  // 2. Spring-Mass Harmonic Oscillation
  if (normType === "spring_oscillation" || normType.includes("spring")) {
    const base = SPRING_MASS_SHM_PRESET;
    return {
      ...base,
      id: `sim-spring-${Date.now()}`,
      title: detectedScenario || base.title,
      parameters: base.parameters.map((p) => {
        if (p.key === "springConstant" || p.key === "k") {
          const val = givens.k ?? givens.springConstant ?? givens.stiffness;
          if (val !== undefined) return { ...p, defaultValue: Number(val) };
        }
        if (p.key === "mass" || p.key === "bobMass") {
          const val = givens.m ?? givens.mass ?? givens.bobMass;
          if (val !== undefined) return { ...p, defaultValue: Number(val) };
        }
        if (p.key === "amplitude") {
          const val = givens.A ?? givens.amplitude ?? givens.amplitudeCm ?? givens.displacement;
          if (val !== undefined) return { ...p, defaultValue: Number(val) };
        }
        return p;
      }),
    };
  }

  // 3. Simple Pendulum SHM
  if (normType === "pendulum_shm" || normType.includes("pendulum")) {
    const base = PHYSICS_MECHANICS_PRESETS["simple pendulum shm"] || INCLINE_PULLEY_PRESET;
    return {
      ...base,
      id: `sim-pendulum-${Date.now()}`,
      title: detectedScenario || base.title,
      parameters: base.parameters.map((p) => {
        if (p.key === "stringLength") {
          const val = givens.l ?? givens.length ?? givens.stringLength ?? givens.L;
          if (val !== undefined) return { ...p, defaultValue: Number(val) };
        }
        if (p.key === "gravity") {
          const val = givens.g ?? givens.gravity ?? givens.g_eff;
          if (val !== undefined) return { ...p, defaultValue: Number(val) };
        }
        if (p.key === "releaseAngle") {
          const val = givens.theta ?? givens.angle ?? givens.releaseAngle;
          if (val !== undefined) return { ...p, defaultValue: Number(val) };
        }
        return p;
      }),
    };
  }

  // 4. Newton's 2nd Law Motion (F = ma)
  if (normType === "newtons_laws_motion" || normType.includes("newton")) {
    const base = NEWTONS_LAWS_PRESET;
    return {
      ...base,
      id: `sim-newton-${Date.now()}`,
      title: detectedScenario || base.title,
      parameters: base.parameters.map((p) => {
        if (p.key === "appliedForce") {
          const val = givens.F ?? givens.force ?? givens.appliedForce ?? givens.f;
          if (val !== undefined) return { ...p, defaultValue: Number(val) };
        }
        if (p.key === "cartMass") {
          const val = givens.m ?? givens.mass ?? givens.cartMass;
          if (val !== undefined) return { ...p, defaultValue: Number(val) };
        }
        if (p.key === "frictionCoeff") {
          const val = givens.mu ?? givens.friction ?? givens.frictionCoeff;
          if (val !== undefined) return { ...p, defaultValue: Number(val) };
        }
        return p;
      }),
    };
  }

  // 5. Friction Mechanics (Block on block / horizontal friction)
  if (normType === "friction_mechanics" || normType.includes("friction")) {
    const base = PHYSICS_MECHANICS_PRESETS["friction surfaces"] || INCLINE_PULLEY_PRESET;
    return {
      ...base,
      id: `sim-friction-${Date.now()}`,
      title: detectedScenario || base.title,
      parameters: base.parameters.map((p) => {
        if (p.key === "pullForce") {
          const val = givens.F ?? givens.force ?? givens.pullForce;
          if (val !== undefined) return { ...p, defaultValue: Number(val) };
        }
        if (p.key === "staticFriction") {
          const val = givens.mu_s ?? givens.mu ?? givens.friction ?? givens.staticFriction;
          if (val !== undefined) return { ...p, defaultValue: Number(val) };
        }
        if (p.key === "blockMass") {
          const val = givens.m ?? givens.mass ?? givens.m1;
          if (val !== undefined) return { ...p, defaultValue: Number(val) };
        }
        return p;
      }),
    };
  }

  // 6. Optics Prism Dispersion
  if (normType === "optics_prism" || normType.includes("prism")) {
    const base = PHYSICS_OPTICS_WAVE_PRESETS["prism dispersion"] || INCLINE_PULLEY_PRESET;
    return {
      ...base,
      id: `sim-prism-${Date.now()}`,
      title: detectedScenario || base.title,
      parameters: base.parameters.map((p) => {
        if (p.key === "prismAngle") {
          const val = givens.A ?? givens.angle ?? givens.prismAngle;
          if (val !== undefined) return { ...p, defaultValue: Number(val) };
        }
        if (p.key === "refractiveIndex") {
          const val = givens.mu ?? givens.n ?? givens.refractiveIndex;
          if (val !== undefined) return { ...p, defaultValue: Number(val) };
        }
        return p;
      }),
    };
  }

  // 7. Particle Collisions / Momentum Transfer
  if (normType === "particle_collision" || normType.includes("collision") || normType.includes("cradle")) {
    const base = PHYSICS_MECHANICS_PRESETS["newton's cradle"] || INCLINE_PULLEY_PRESET;
    return {
      ...base,
      id: `sim-collision-${Date.now()}`,
      title: detectedScenario || base.title,
      parameters: base.parameters.map((p) => {
        if (p.key === "ballMass") {
          const val = givens.m ?? givens.m1 ?? givens.ballMass;
          if (val !== undefined) return { ...p, defaultValue: Number(val) };
        }
        if (p.key === "elasticity") {
          const val = givens.e ?? givens.elasticity;
          if (val !== undefined) return { ...p, defaultValue: Number(val) };
        }
        return p;
      }),
    };
  }

  // 8. Default: Incline Pulley Atwood
  return {
    ...INCLINE_PULLEY_PRESET,
    id: `sim-atwood-${Date.now()}`,
    title: detectedScenario || INCLINE_PULLEY_PRESET.title,
    parameters: INCLINE_PULLEY_PRESET.parameters.map((p) => {
      if (p.key === "inclineAngle") {
        const val = givens.theta ?? givens.inclineAngle ?? givens.angle;
        if (val !== undefined) return { ...p, defaultValue: Number(val) };
      }
      if (p.key === "m2Mass") {
        const val = givens.m2 ?? givens.m2Mass ?? givens.mass;
        if (val !== undefined) return { ...p, defaultValue: Number(val) };
      }
      if (p.key === "m1Mass") {
        const val = givens.m1 ?? givens.m1Mass ?? givens.hangingMass;
        if (val !== undefined) return { ...p, defaultValue: Number(val) };
      }
      if (p.key === "frictionCoeff") {
        const val = givens.mu ?? givens.frictionCoeff ?? givens.friction;
        if (val !== undefined) return { ...p, defaultValue: Number(val) };
      }
      return p;
    }),
  };
}

export default tuneSpecForArchetype;
