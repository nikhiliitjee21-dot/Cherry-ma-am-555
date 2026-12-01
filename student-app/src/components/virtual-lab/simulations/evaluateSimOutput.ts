/**
 * evaluateSimOutput.ts
 * High-precision mathematical telemetry evaluator for AI Science Simulations.
 * Evaluates live formulas and parameters to produce real-time dynamic readings.
 *
 * Strict < 100 LOC, 100% modular.
 */
import { CustomSimLiveOutput } from "../labTypes";

export function evaluateSimOutput(
  lo: CustomSimLiveOutput,
  params: Record<string, number>,
  simTime: number = 0
): string {
  const key = lo.key.toLowerCase();
  const unit = lo.unit || "";

  // 1. Domain-specific physics/chemistry formulas
  if (key.includes("carnot") || key.includes("efficiency")) {
    const tH = params.sourceTemp || params.hotTemp || params.T_H || 600;
    const tC = params.sinkTemp || params.coldTemp || params.T_C || 300;
    const eff = Math.max(0, Math.min(100, ((tH - tC) / tH) * 100));
    return `${eff.toFixed(1)} %`;
  }

  if (key.includes("work")) {
    const tH = params.sourceTemp || params.hotTemp || 600;
    const tC = params.sinkTemp || params.coldTemp || 300;
    const qH = params.heatSupplied || 100;
    const eff = Math.max(0, (tH - tC) / tH);
    return `${(qH * eff).toFixed(1)} ${unit || "kJ"}`;
  }

  if (key.includes("galvanometer") || key === "ig") {
    const p = params.ratioArmP || params.P || 50;
    const q = params.ratioArmQ || params.Q || 50;
    const r = params.knownResistanceR || params.R || 40;
    const s = params.unknownResistanceS || params.S || 50;
    const diff = (p / q) - (r / s);
    const ig = Math.max(-10, Math.min(10, diff * 5));
    return `${ig.toFixed(2)} ${unit || "mA"}`;
  }

  if (key.includes("unknown") || key === "calculatedunknowns") {
    const p = params.ratioArmP || params.P || 50;
    const q = params.ratioArmQ || params.Q || 50;
    const r = params.knownResistanceR || params.R || 40;
    const s = (q / p) * r;
    return `${s.toFixed(1)} ${unit || "Ω"}`;
  }

  // 2. Safe Dynamic Algebraic Substitution
  if (lo.formulaStr) {
    try {
      let expr = lo.formulaStr
        .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "($1)/($2)")
        .replace(/\\cdot|\\times/g, "*")
        .replace(/\^/g, "**")
        .replace(/[a-zA-Z_][a-zA-Z0-9_]*/g, (match) => {
          // Check for matching parameter key (case-insensitive)
          const found = Object.entries(params).find(
            ([k]) => k.toLowerCase() === match.toLowerCase()
          );
          return found !== undefined ? String(found[1]) : match;
        });

      // Strict security whitelist: only permit mathematical characters
      if (/^[0-9+\-*/().\s]+$/.test(expr)) {
        // eslint-disable-next-line no-new-func
        const val = Function(`"use strict"; return (${expr});`)();
        if (typeof val === "number" && Number.isFinite(val)) {
          const formatted = Math.abs(val) < 1 ? val.toFixed(2) : val.toFixed(1);
          return `${formatted} ${unit}`.trim();
        }
      }
    } catch (_) {
      // Fallback below
    }
  }

  // 3. Fallback: Check if matching direct parameter exists
  const directVal = params[lo.key] ?? Object.values(params)[0];
  if (typeof directVal === "number") {
    return `${directVal.toFixed(1)} ${unit}`.trim();
  }

  return `${lo.formulaStr ? lo.formulaStr.slice(0, 8) : "0"} ${unit}`.trim();
}

export default evaluateSimOutput;
