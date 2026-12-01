import { useState, useEffect } from "react";
import {
  ReferralCommissionConfig,
  DEFAULT_REFERRAL_COMMISSION_CONFIG,
  getReferralCommissionConfig,
  saveReferralCommissionConfig,
  saveCommissionConfigToCloud,
  syncCommissionConfigFromCloud,
  PlanReferralTier,
  DEFAULT_PLAN_REFERRAL_TIERS,
  getPlanReferralTiers,
  validatePlanReferralTiers,
  createDefaultTierForPlan,
} from "../../../utils/referralStore";
import { getActiveSubscriptionPlans } from "../../../utils/subscriptionStore";

interface UseAdminCommissionStateProps {
  onToast?: (msg: string, type?: "success" | "info" | "warning" | "error") => void;
  onConfigSaved?: () => void;
}

export const useAdminCommissionState = ({
  onToast,
  onConfigSaved,
}: UseAdminCommissionStateProps) => {
  const [config, setConfig] = useState<ReferralCommissionConfig>(() =>
    getReferralCommissionConfig()
  );
  const [level1Input, setLevel1Input] = useState<number>(50);
  const [level5Input, setLevel5Input] = useState<number>(50);
  const [minWithdrawalInput, setMinWithdrawalInput] = useState<number>(50);
  const [tiersInput, setTiersInput] = useState<PlanReferralTier[]>(() =>
    getPlanReferralTiers(getReferralCommissionConfig())
  );
  const [isSaving, setIsSaving] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [syncStatus, setSyncStatus] = useState<string>("Synced with Local State");

  // Load and populate fields
  useEffect(() => {
    const current = getReferralCommissionConfig();
    setConfig(current);
    setLevel1Input(current.level1Reward);
    setLevel5Input(current.level5Reward);
    setMinWithdrawalInput(current.minWithdrawalLimit || 50);
    setTiersInput(getPlanReferralTiers(current));
  }, []);

  // Real-time listener: When Admin adds, edits, or deletes plans in Plan & Pricing, reflect instantly
  useEffect(() => {
    const handlePlansUpdated = () => {
      const current = getReferralCommissionConfig();
      const syncedTiers = getPlanReferralTiers(current);
      setTiersInput(syncedTiers);
      setSyncStatus(`Auto-synced with ${syncedTiers.length} Active Plans`);
    };

    window.addEventListener("cherry_plans_updated", handlePlansUpdated);
    window.addEventListener("cherry_referral_commission_updated", handlePlansUpdated);
    return () => {
      window.removeEventListener("cherry_plans_updated", handlePlansUpdated);
      window.removeEventListener("cherry_referral_commission_updated", handlePlansUpdated);
    };
  }, []);

  // Track unsaved modifications
  useEffect(() => {
    const activeConfigTiers = config.planTiers || DEFAULT_PLAN_REFERRAL_TIERS;
    const tiersChanged =
      JSON.stringify(
        tiersInput.map((t) => ({ id: t.tierId, l1: t.level1Percent, l5: t.level5Percent }))
      ) !==
      JSON.stringify(
        activeConfigTiers.map((t) => ({ id: t.tierId, l1: t.level1Percent, l5: t.level5Percent }))
      );

    const changed = minWithdrawalInput !== config.minWithdrawalLimit || tiersChanged;
    setHasChanges(changed);
  }, [minWithdrawalInput, tiersInput, config]);

  const handleTierPercentageChange = (
    tierIdentifier: string | number,
    field: "level1Percent" | "level5Percent",
    val: number
  ) => {
    setTiersInput((prev) =>
      prev.map((t) => {
        const match =
          t.tierId === tierIdentifier ||
          t.planId === tierIdentifier ||
          t.durationMonths === tierIdentifier;
        if (!match) return t;
        const updatedL1 = field === "level1Percent" ? val : t.level1Percent;
        const updatedL5 = field === "level5Percent" ? val : t.level5Percent;
        return {
          ...t,
          level1Percent: updatedL1,
          level5Percent: updatedL5,
          totalPercent: updatedL1 + updatedL5,
        };
      })
    );
  };

  const handleResetTierDefaults = () => {
    try {
      const activePlans = getActiveSubscriptionPlans();
      if (activePlans && activePlans.length > 0) {
        const resetTiers = activePlans.map(createDefaultTierForPlan);
        const maxDur = Math.max(...resetTiers.map((t) => t.durationMonths || 1), 12);
        const finalTiers = resetTiers.map((t) => ({
          ...t,
          isMaxVip: t.durationMonths === maxDur || t.durationMonths >= 12,
        }));
        setTiersInput(finalTiers);
        onToast?.(`Tier multipliers reset for ${finalTiers.length} active plans! 🔄`, "info");
        return;
      }
    } catch {
      // fallback
    }
    setTiersInput(DEFAULT_PLAN_REFERRAL_TIERS);
    onToast?.("Tier multipliers reset to platform defaults! 🔄", "info");
  };

  const handleSave = async () => {
    if (level1Input < 0 || isNaN(level1Input)) {
      onToast?.("1st Level (Direct) reward must be a valid amount (>= ₹0).", "error");
      return;
    }
    if (level5Input < 0 || isNaN(level5Input)) {
      onToast?.("5th Level (Indirect) reward must be a valid amount (>= ₹0).", "error");
      return;
    }
    if (minWithdrawalInput < 10 || isNaN(minWithdrawalInput)) {
      onToast?.("Minimum withdrawal limit must be at least ₹10.", "error");
      return;
    }

    // Validate custom tier percentages
    const tierValidation = validatePlanReferralTiers(tiersInput);
    if (!tierValidation.isValid || !tierValidation.sanitizedTiers) {
      onToast?.(tierValidation.errors[0] || "Invalid plan tier percentages.", "error");
      return;
    }

    setIsSaving(true);
    try {
      const vipTier =
        tierValidation.sanitizedTiers.find((t) => t.isMaxVip) ||
        tierValidation.sanitizedTiers[tierValidation.sanitizedTiers.length - 1];

      const updated: ReferralCommissionConfig = {
        ...config,
        level1Reward: Math.round(level1Input),
        level5Reward: Math.round(level5Input),
        minWithdrawalLimit: Math.round(minWithdrawalInput),
        planTiers: tierValidation.sanitizedTiers,
        promoTagline: `Refer & Earn: Up to ${vipTier.level1Percent}% Direct + ${vipTier.level5Percent}% Team Royalty (Max ${vipTier.totalPercent}%) on ${vipTier.label}!`,
        updatedBy: "Admin",
      };

      // Save locally & persist to Firestore Cloud
      saveReferralCommissionConfig(updated);
      setConfig(updated);
      setTiersInput(tierValidation.sanitizedTiers);
      setHasChanges(false);

      const cloudRes = await saveCommissionConfigToCloud(updated);
      if (cloudRes.success) {
        setSyncStatus(`Cloud Synced: ${new Date().toLocaleTimeString()}`);
        onToast?.(
          `Commission & Tier Multipliers Saved to Cloud! ☁️ (${tierValidation.sanitizedTiers.length} Plans configured)`,
          "success"
        );
      } else {
        setSyncStatus("Saved locally (offline mode)");
        onToast?.(
          `Commission rates & tier multipliers updated locally! (${tierValidation.sanitizedTiers.length} Plans)`,
          "info"
        );
      }

      if (onConfigSaved) onConfigSaved();
    } catch (e: any) {
      onToast?.(`Failed to save commission rates: ${e?.message || "Error"}`, "error");
    } finally {
      setIsSaving(false);
    }
  };

  const handleResetDefaults = async () => {
    try {
      const currentPlans = getActiveSubscriptionPlans();
      const defaultTiers = currentPlans.map(createDefaultTierForPlan);
      const resetCfg: ReferralCommissionConfig = {
        ...DEFAULT_REFERRAL_COMMISSION_CONFIG,
        planTiers: defaultTiers.length > 0 ? defaultTiers : DEFAULT_PLAN_REFERRAL_TIERS,
      };
      setLevel1Input(resetCfg.level1Reward);
      setLevel5Input(resetCfg.level5Reward);
      setMinWithdrawalInput(resetCfg.minWithdrawalLimit || 50);
      setTiersInput(resetCfg.planTiers || DEFAULT_PLAN_REFERRAL_TIERS);
      saveReferralCommissionConfig(resetCfg);
      setConfig(resetCfg);
      await saveCommissionConfigToCloud(resetCfg);
      setHasChanges(false);
      setSyncStatus(`Reset to Platform Defaults (${defaultTiers.length} Plans)`);
      onToast?.("Commission rates & tier multipliers restored to default! 🔄", "info");
      if (onConfigSaved) onConfigSaved();
    } catch {
      setLevel1Input(DEFAULT_REFERRAL_COMMISSION_CONFIG.level1Reward);
      setLevel5Input(DEFAULT_REFERRAL_COMMISSION_CONFIG.level5Reward);
      setMinWithdrawalInput(DEFAULT_REFERRAL_COMMISSION_CONFIG.minWithdrawalLimit);
      setTiersInput(DEFAULT_PLAN_REFERRAL_TIERS);
      saveReferralCommissionConfig(DEFAULT_REFERRAL_COMMISSION_CONFIG);
      setConfig(DEFAULT_REFERRAL_COMMISSION_CONFIG);
      await saveCommissionConfigToCloud(DEFAULT_REFERRAL_COMMISSION_CONFIG);
      setHasChanges(false);
      setSyncStatus(`Reset to Defaults: Flat ₹50 + Standard Tiers (37%-67%)`);
      onToast?.("Commission rates & tier multipliers restored to default! 🔄", "info");
      if (onConfigSaved) onConfigSaved();
    }
  };

  const handleSyncCloud = async () => {
    setIsSyncing(true);
    try {
      const res = await syncCommissionConfigFromCloud();
      if (res.success) {
        setConfig(res.config);
        setLevel1Input(res.config.level1Reward);
        setLevel5Input(res.config.level5Reward);
        setMinWithdrawalInput(res.config.minWithdrawalLimit || 50);
        setTiersInput(getPlanReferralTiers(res.config));
        setHasChanges(false);
        setSyncStatus(`Cloud Fetched: ${new Date().toLocaleTimeString()}`);
        onToast?.(res.message, "success");
        if (onConfigSaved) onConfigSaved();
      } else {
        onToast?.(res.message, "info");
      }
    } catch (err: any) {
      onToast?.(`Sync failed: ${err?.message || "Unknown error"}`, "error");
    } finally {
      setIsSyncing(false);
    }
  };

  return {
    config,
    minWithdrawalInput,
    setMinWithdrawalInput,
    tiersInput,
    isSaving,
    isSyncing,
    hasChanges,
    syncStatus,
    handleTierPercentageChange,
    handleResetTierDefaults,
    handleSave,
    handleResetDefaults,
    handleSyncCloud,
  };
};
