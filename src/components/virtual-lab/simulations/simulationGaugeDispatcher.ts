/**
 * simulationGaugeDispatcher.ts
 * Computes live HUD telemetry gauges for all 30 Preset Virtual Lab Simulations
 */
import { LiveGaugeItem } from "../LabCanvasBottomGauges";

export function getSimulationGauges(
  expId: string,
  params: Record<string, number>,
  isLive: boolean
): LiveGaugeItem[] {
  switch (expId) {
    // 1. Optics & Waves
    case "optics-lens": {
      const u = -(params.objectDistance || 160);
      const f = (params.focalLength || 105) * ((params.lensType ?? 1) === 0 ? -1 : 1);
      const v = (1 / f + 1 / u) !== 0 ? 1 / (1 / f + 1 / u) : 9999;
      return [
        { label: "u", value: `${u.toFixed(0)} cm`, color: "cyan" },
        { label: "v", value: `${v > 0 ? "+" : ""}${Math.round(v)} cm`, color: "amber" },
      ];
    }
    case "double-slit": {
      const lambda = (params.wavelength || 532) * 1e-9;
      const d = (params.slitDistance || 0.25) * 1e-3;
      const D = params.screenDistance || 1.2;
      const betaMm = (lambda * D / d) * 1000;
      return [
        { label: "β Fringe", value: `${betaMm.toFixed(2)} mm`, color: "emerald" },
        { label: "λ", value: `${params.wavelength || 532} nm`, color: "cyan" },
      ];
    }
    case "doppler-effect": {
      const vs = params.sourceSpeed || 120;
      const v = params.soundSpeed || 340;
      const f0 = params.sourceFrequency || 440;
      const fApparent = f0 * (v / Math.max(10, v - vs));
      return [
        { label: "f' Ahead", value: `${Math.round(fApparent)} Hz`, color: "amber" },
        { label: "Mach", value: `${(vs / v).toFixed(2)} M`, color: "cyan" },
      ];
    }
    case "rutherford-scattering": {
      const K = params.alphaEnergy || 5.5;
      const Z = params.atomicNumber || 79;
      return [
        { label: "E_k", value: `${K} MeV`, color: "amber" },
        { label: "Target", value: `Z=${Z}`, color: "cyan" },
      ];
    }
    case "prism-dispersion": {
      const i = params.incidenceAngle ?? 48;
      const n = params.glassIndex ?? 1.52;
      return [
        { label: "∠i", value: `${i}°`, color: "cyan" },
        { label: "Index n", value: `${n.toFixed(2)}`, color: "amber" },
      ];
    }

    // 2. Mechanics
    case "pendulum-motion":
    case "pendulum-shm": {
      const L = (params.length || 100) / 100;
      const g = params.gravity || 9.8;
      const T = 2 * Math.PI * Math.sqrt(L / g);
      return [
        { label: "Period T", value: `${T.toFixed(2)} s`, color: "cyan" },
        { label: "Freq f", value: `${(1 / T).toFixed(2)} Hz`, color: "emerald" },
      ];
    }
    case "newtons-cradle": {
      const n = params.liftedBalls || 1;
      const theta = params.releaseAngle || 35;
      return [
        { label: "Balls Lifted", value: `${n}`, color: "cyan" },
        { label: "Angle θ", value: `${theta}°`, color: "amber" },
      ];
    }
    case "ideal-gas-piston": {
      const T = params.temperature || 300;
      const V = params.chamberVolume || 5;
      const n = params.moleCount || 1.0;
      const P_kPa = (n * 8.314 * T) / V;
      return [
        { label: "Pressure P", value: `${Math.round(P_kPa)} kPa`, color: "amber" },
        { label: "Temp T", value: `${T} K`, color: "cyan" },
      ];
    }
    case "projectile-motion": {
      const u = params.initialSpeed || 30;
      const thetaRad = ((params.launchAngle || 45) * Math.PI) / 180;
      const g = params.gravity || 9.8;
      const R = (u * u * Math.sin(2 * thetaRad)) / g;
      const H = (u * u * Math.pow(Math.sin(thetaRad), 2)) / (2 * g);
      return [
        { label: "Range R", value: `${R.toFixed(1)} m`, color: "emerald" },
        { label: "Apex H", value: `${H.toFixed(1)} m`, color: "amber" },
      ];
    }
    case "friction-surfaces": {
      const mKg = (params.blockMass ?? 400) / 1000;
      const F = params.pullForce ?? 3.5;
      const N = mKg * 9.8;
      return [
        { label: "Normal N", value: `${N.toFixed(1)} N`, color: "cyan" },
        { label: "Pull F", value: `${F.toFixed(1)} N`, color: "amber" },
      ];
    }
    case "archimedes-buoyancy": {
      const depth = params.immersionDepth ?? 60;
      const vol = params.objectVolume ?? 100;
      const dispMl = (vol * depth) / 100;
      return [
        { label: "Displaced", value: `${dispMl.toFixed(0)} mL`, color: "cyan" },
        { label: "Depth", value: `${depth}%`, color: "emerald" },
      ];
    }
    case "incline-pulley":
    case "atwood-incline": {
      return [
        { label: "Accel a", value: `${(params.accel ?? 0).toFixed(2)} m/s²`, color: "emerald" },
        { label: "Tension T", value: `${(params.tension ?? 61.7).toFixed(1)} N`, color: "cyan" },
      ];
    }

    // 3. Circuits & Electromagnetism
    case "ohms-law": {
      const V = params.voltage || 12;
      const R = params.resistance || 6;
      const isClosed = (params.switchState ?? 1) === 1;
      const I = isClosed ? V / R : 0;
      return [
        { label: "I Current", value: `${I.toFixed(2)} A`, color: "emerald" },
        { label: "P Power", value: `${(V * I).toFixed(1)} W`, color: "amber" },
      ];
    }
    case "capacitor-rc": {
      const R_k = params.resistance || 5;
      const C_u = params.capacitance || 100;
      const tau = (R_k * C_u) / 1000;
      return [
        { label: "Time Const τ", value: `${tau.toFixed(2)} s`, color: "cyan" },
        { label: "Supply V₀", value: `${params.supplyVoltage || 12} V`, color: "amber" },
      ];
    }
    case "bar-magnet-field": {
      const strength = params.magnetStrength ?? 70;
      return [
        { label: "Strength B", value: `${strength}%`, color: "cyan" },
        { label: "Compass Dist", value: `${params.compassDistance ?? 100} px`, color: "amber" },
      ];
    }
    case "electromagnet-coil": {
      const turns = params.coilTurns ?? 40;
      const V = params.batteryVoltage ?? 6;
      return [
        { label: "Turns N", value: `${turns}`, color: "cyan" },
        { label: "Voltage", value: `${V} V`, color: "amber" },
      ];
    }
    case "faraday-induction": {
      const turns = params.coilTurns ?? 3;
      const speed = params.magnetSpeed ?? 2;
      return [
        { label: "Coil Turns", value: `${turns}`, color: "cyan" },
        { label: "Speed v", value: `${speed}x`, color: "amber" },
      ];
    }
    case "photoelectric-effect": {
      const wl = params.wavelength ?? 380;
      const photonE = (1240 / wl).toFixed(2);
      return [
        { label: "E Photon", value: `${photonE} eV`, color: "emerald" },
        { label: "λ Light", value: `${wl} nm`, color: "cyan" },
      ];
    }

    // 4. Chemistry
    case "acid-base-ph":
    case "acid-base-titration": {
      const v = params.titrantVolume || 0;
      const ph = v < 25 ? (2.0 + (v / 25) * 1.5) : v === 25 ? 7.0 : (10.0 + ((v - 25) / 25) * 2.5);
      return [
        { label: "Titrant", value: `${v.toFixed(1)} mL`, color: "cyan" },
        { label: "pH", value: `${ph.toFixed(1)}`, color: "amber" },
      ];
    }
    case "bohr-atomic-model": {
      const z = params.atomicNumber ?? 6;
      const n = params.excitationLevel ?? 1;
      return [
        { label: "Atomic Z", value: `${z}`, color: "cyan" },
        { label: "Orbit n", value: `${n}`, color: "amber" },
      ];
    }
    case "reaction-kinetics": {
      const T = params.temperature ?? 300;
      const cat = (params.catalyst ?? 0) === 1;
      return [
        { label: "Temp T", value: `${T} K`, color: "cyan" },
        { label: "Catalyst", value: cat ? "Active" : "None", color: "emerald" },
      ];
    }
    case "water-electrolysis": {
      const V = params.cellVoltage ?? 12;
      return [
        { label: "H₂ : O₂", value: "2 : 1 Ratio", color: "emerald" },
        { label: "Cell V", value: `${V} V`, color: "amber" },
      ];
    }

    // 5. Biology
    case "cell-microscope": {
      const mag = params.magnification || 100;
      return [
        { label: "Mag", value: `${mag}x`, color: "cyan" },
        { label: "Focus", value: `${params.focusDial ?? 50}%`, color: "emerald" },
      ];
    }
    case "photosynthesis-light": {
      const light = params.lightIntensity || 75;
      return [
        { label: "Photons", value: `${light} μmol`, color: "emerald" },
        { label: "ATP Yield", value: "High", color: "cyan" },
      ];
    }
    case "human-heart-circulation": {
      const bpm = params.heartRate ?? 72;
      return [
        { label: "Heart Rate", value: `${bpm} BPM`, color: "amber" },
        { label: "Output", value: `${((bpm * 70) / 1000).toFixed(1)} L/m`, color: "cyan" },
      ];
    }
    case "osmosis-plasmolysis": {
      const salt = params.soluteConcentration ?? 0.9;
      return [
        { label: "Salinity", value: `${salt.toFixed(1)}% NaCl`, color: "cyan" },
        { label: "Tonicity", value: salt < 0.8 ? "Hypotonic" : salt > 1.1 ? "Hypertonic" : "Isotonic", color: "amber" },
      ];
    }

    // 6. Mathematics
    case "trig-unit-circle":
    case "trig-circle": {
      const deg = (params.thetaDeg ?? params.angleDegrees ?? 45) % 360;
      const rad = (deg * Math.PI) / 180;
      return [
        { label: "θ Angle", value: `${deg}°`, color: "cyan" },
        { label: "sin(θ)", value: `${Math.sin(rad).toFixed(2)}`, color: "amber" },
      ];
    }
    case "rational-number-line": {
      const a = params.startValue ?? 2;
      const b = params.jumpStep ?? -5;
      return [
        { label: "Start A", value: `${a}`, color: "cyan" },
        { label: "Result", value: `${a + b}`, color: "emerald" },
      ];
    }
    case "quadratic-parabola": {
      const a = params.coeffA ?? 1;
      const b = params.coeffB ?? -2;
      const c = params.coeffC ?? -3;
      const D = b * b - 4 * a * c;
      return [
        { label: "D Discrim", value: `${D.toFixed(1)}`, color: "amber" },
        { label: "Roots", value: D > 0 ? "2 Real" : D === 0 ? "1 Equal" : "Complex", color: "cyan" },
      ];
    }
    case "pythagoras-theorem": {
      const a = params.sideA ?? 6;
      const b = params.sideB ?? 8;
      const c = Math.sqrt(a * a + b * b);
      return [
        { label: "c Hypotenuse", value: `${c.toFixed(1)}`, color: "emerald" },
        { label: "a² + b²", value: `${a * a + b * b}`, color: "cyan" },
      ];
    }
    case "normal-distribution": {
      const mu = params.mean ?? 0;
      const sigma = params.stdDev ?? 1.5;
      return [
        { label: "μ Mean", value: `${mu}`, color: "cyan" },
        { label: "σ StdDev", value: `${sigma}`, color: "amber" },
      ];
    }

    default:
      return [
        { label: "State", value: isLive ? "Running" : "Paused", color: "emerald" },
      ];
  }
}
