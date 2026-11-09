import { safeGetItem, safeSetItem } from "../safeStorage";
import {
  PlanReferralTier,
  ReferralCommissionConfig,
  PLAN_REFERRAL_TIERS,
  DEFAULT_REFERRAL_COMMISSION_CONFIG,
  REFERRAL_CONFIG_KEY,
} from "./referralTypes";

export function getReferralCommissionConfig(): ReferralCommissionConfig {
  try {
    const raw = safeGetItem(REFERRAL_CONFIG_KEY, "");
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_REFERRAL_COMMISSION_CONFIG,
        ...parsed,
        minWithdrawalLimit: parsed.minWithdrawalLimit || parsed.minimumWithdrawalINR || 50,
        level1Reward: parsed.level1Reward ?? 30,
        level5Reward: parsed.level5Reward ?? 5,
      };
    }
  } catch {}
  return DEFAULT_REFERRAL_COMMISSION_CONFIG;
}

export function saveReferralCommissionConfig(config: ReferralCommissionConfig): void {
  safeSetItem(REFERRAL_CONFIG_KEY, JSON.stringify(config));
}

export function getPlanReferralTiers(config?: any): PlanReferralTier[] {
  if (config?.tiers && Array.isArray(config.tiers) && config.tiers.length > 0) {
    return config.tiers;
  }
  const currentConfig = getReferralCommissionConfig();
  return currentConfig.tiers || PLAN_REFERRAL_TIERS;
}

export function getDynamicTierConfig(arg1: any = 0, _arg2?: any): any {
  if (typeof arg1 === "number") {
    const durationMonths = arg1;
    const tiers = getPlanReferralTiers();
    if (durationMonths >= 12) return tiers.find((t) => t.isMaxVip || (t.durationMonths || t.minMonths) >= 12) || tiers[tiers.length - 1];
    if (durationMonths >= 6) return tiers.find((t) => (t.durationMonths || t.minMonths) >= 6) || tiers[2] || tiers[1] || tiers[0];
    if (durationMonths >= 3) return tiers.find((t) => (t.durationMonths || t.minMonths) >= 3) || tiers[1] || tiers[0];
    return tiers[0];
  }
  // Called with (commissionConfig, referrerTier)
  return getPlanReferralTiers(arg1);
}

export function getReferrerActivePlanTier(durationOrId?: string | number, config?: any): PlanReferralTier {
  if (typeof durationOrId === "number") {
    return getDynamicTierConfig(durationOrId);
  }
  const tiers = getPlanReferralTiers(config);
  try {
    const rawSub = safeGetItem("cherry_active_subscription", "");
    if (rawSub) {
      const sub = JSON.parse(rawSub);
      const months = sub.durationMonths || (sub.planId?.includes("12m") ? 12 : sub.planId?.includes("6m") ? 6 : 0);
      if (months >= 12) return tiers.find(t => t.isMaxVip || (t.durationMonths || t.minMonths) >= 12) || tiers[tiers.length - 1];
      if (months >= 6) return tiers.find(t => (t.durationMonths || t.minMonths) >= 6) || tiers[2] || tiers[0];
      if (months >= 3) return tiers.find(t => (t.durationMonths || t.minMonths) >= 3) || tiers[1] || tiers[0];
    }
  } catch {}
  return tiers[0] || PLAN_REFERRAL_TIERS[0];
}

export function assignStudentSubscriptionTier(studentId: string, studentName: string, months: number): { success: boolean; tier: PlanReferralTier; message: string } {
  const tier = getDynamicTierConfig(months);
  return {
    success: true,
    tier,
    message: `Assigned ${studentName} to ${tier.name || tier.label || "Tier"} (${months} Months)`,
  };
}

export function calculateTieredReferralReward(
  arg1: any,
  arg2?: any,
  arg3?: any
): any {
  if (typeof arg1 === "object" && arg1 !== null) {
    const planPrice = arg1.planPriceINR || 149;
    const config = arg1.config || getReferralCommissionConfig();
    const tier: PlanReferralTier =
      arg1.tier ||
      getReferrerActivePlanTier(arg1.referrerIdOrName, config);

    const l1Pct = tier?.level1Percent || 20;
    const l2Pct = tier?.level2Percent || 10;
    const l3Pct = tier?.level3Percent || 5;
    const l4Pct = tier?.level4Percent || 3;
    const l5Pct = tier?.level5Percent || 2;

    const l1Reward = Math.max(1, Math.round(planPrice * (l1Pct / 100)));
    const l2Reward = Math.max(1, Math.round(planPrice * (l2Pct / 100)));
    const l3Reward = Math.max(1, Math.round(planPrice * (l3Pct / 100)));
    const l4Reward = Math.max(1, Math.round(planPrice * (l4Pct / 100)));
    const l5Reward = Math.max(1, Math.round(planPrice * (l5Pct / 100)));

    return {
      level1Reward: l1Reward,
      level1Percent: l1Pct,
      level2Reward: l2Reward,
      level2Percent: l2Pct,
      level3Reward: l3Reward,
      level3Percent: l3Pct,
      level4Reward: l4Reward,
      level4Percent: l4Pct,
      level5Reward: l5Reward,
      level5Percent: l5Pct,
      totalReward: l1Reward + l2Reward + l3Reward + l4Reward + l5Reward,
    };
  }

  const amountINR = Number(arg1) || 0;
  const level = Number(arg2) || 1;
  const tier: PlanReferralTier = arg3 || PLAN_REFERRAL_TIERS[0];
  let pct = tier.level1Percent;
  if (level === 2) pct = tier.level2Percent;
  else if (level === 3) pct = tier.level3Percent;
  else if (level === 4) pct = tier.level4Percent;
  else if (level === 5) pct = tier.level5Percent;

  return Math.round((amountINR * pct) / 100);
}

export function validatePlanReferralTiers(tiers: PlanReferralTier[]): {
  isValid: boolean;
  sanitizedTiers: PlanReferralTier[];
  errors: string[];
} {
  if (!Array.isArray(tiers) || tiers.length === 0) {
    return {
      isValid: false,
      sanitizedTiers: PLAN_REFERRAL_TIERS,
      errors: ["At least one plan referral tier must be configured."],
    };
  }
  const sanitized = tiers.map((t, idx) => ({
    ...t,
    level1Percent: Math.max(0, Math.min(100, Number(t.level1Percent) || 0)),
    level2Percent: Math.max(0, Math.min(100, Number(t.level2Percent) || 0)),
    level3Percent: Math.max(0, Math.min(100, Number(t.level3Percent) || 0)),
    level4Percent: Math.max(0, Math.min(100, Number(t.level4Percent) || 0)),
    level5Percent: Math.max(0, Math.min(100, Number(t.level5Percent) || 0)),
    totalPercent:
      (Number(t.level1Percent) || 0) +
      (Number(t.level2Percent) || 0) +
      (Number(t.level3Percent) || 0) +
      (Number(t.level4Percent) || 0) +
      (Number(t.level5Percent) || 0),
    isMaxVip: t.isMaxVip ?? idx === tiers.length - 1,
  }));
  return {
    isValid: true,
    sanitizedTiers: sanitized,
    errors: [],
  };
}

export function createDefaultTierForPlan(planOrId: any, planNameOrIdx?: any): PlanReferralTier {
  const planId = typeof planOrId === "object" ? planOrId.id : String(planOrId);
  const planName = typeof planOrId === "object" ? planOrId.name : typeof planNameOrIdx === "string" ? planNameOrIdx : "Plan";
  const durationMonths = typeof planOrId === "object" ? planOrId.durationMonths || 1 : 1;
  const isVip = durationMonths >= 12;
  return {
    id: `tier_${planId}`,
    name: `${planName} Tier`,
    label: `${planName} Tier`,
    minMonths: durationMonths,
    durationMonths,
    level1Percent: isVip ? 30 : durationMonths >= 6 ? 25 : 20,
    level2Percent: isVip ? 15 : 10,
    level3Percent: isVip ? 8 : 5,
    level4Percent: isVip ? 5 : 3,
    level5Percent: isVip ? 3 : 2,
    totalPercent: isVip ? 61 : durationMonths >= 6 ? 45 : 40,
    badge: planName,
    isMaxVip: isVip,
  };
}
