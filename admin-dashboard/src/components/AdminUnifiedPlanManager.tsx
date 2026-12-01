import React, { useState } from "react";
import { SubscriptionPlan } from "../utils/subscriptionStore";
import { PlanFormData, DEFAULT_FEATURE_PRESETS } from "./admin/planManager/types";
import { AdminPlanManagerHeader } from "./admin/planManager/AdminPlanManagerHeader";
import { AdminPlanCard } from "./admin/planManager/AdminPlanCard";
import { AdminPlanFormModal } from "./admin/planManager/AdminPlanFormModal";
import { AdminPlanDeleteModal } from "./admin/planManager/AdminPlanDeleteModal";
import { AdminPlanSaveBar } from "./admin/planManager/AdminPlanSaveBar";

interface AdminUnifiedPlanManagerProps {
  plans: SubscriptionPlan[];
  onPlansChange: (newPlans: SubscriptionPlan[]) => void;
  onSaveAllPlans: (newPlans?: SubscriptionPlan[]) => Promise<void>;
  onResetPlans: () => void;
  isSaving: boolean;
  hasChanges: boolean;
  onToast?: (msg: string, type?: "success" | "error" | "info") => void;
}

export const AdminUnifiedPlanManager: React.FC<AdminUnifiedPlanManagerProps> = ({
  plans,
  onPlansChange,
  onSaveAllPlans,
  onResetPlans,
  isSaving,
  hasChanges,
  onToast,
}) => {
  // Modal state for Add/Edit Unified Form
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPlanId, setEditingPlanId] = useState<string | null>(null);

  // Plan Delete confirmation state
  const [planToDelete, setPlanToDelete] = useState<SubscriptionPlan | null>(null);

  // Unified Form state
  const [formData, setFormData] = useState<PlanFormData>({
    name: "",
    tagline: "",
    durationMonths: 1,
    durationLabel: "1 Month",
    priceINR: 149,
    originalPriceINR: 499,
    popular: false,
    features: [...DEFAULT_FEATURE_PRESETS],
  });

  // Helper to open the unified form in "Add" mode
  const handleOpenAddForm = () => {
    setEditingPlanId(null);
    setFormData({
      name: "",
      tagline: "",
      durationMonths: 6,
      durationLabel: "6 Months",
      priceINR: 149,
      originalPriceINR: 999,
      popular: false,
      features: [...DEFAULT_FEATURE_PRESETS],
    });
    setIsFormOpen(true);
  };

  // Helper to open the unified form in "Edit" mode
  const handleOpenEditForm = (plan: SubscriptionPlan) => {
    setEditingPlanId(plan.id);
    setFormData({
      id: plan.id,
      name: plan.name,
      tagline: plan.tagline || "",
      durationMonths: plan.durationMonths || 1,
      durationLabel: plan.durationLabel || `${plan.durationMonths || 1} Months`,
      priceINR: plan.priceINR,
      originalPriceINR: plan.originalPriceINR || plan.priceINR * 2,
      popular: !!plan.popular,
      features:
        Array.isArray(plan.features) && plan.features.length > 0
          ? [...plan.features]
          : [...DEFAULT_FEATURE_PRESETS],
    });
    setIsFormOpen(true);
  };

  // Save the Unified Form (Add or Edit)
  const handleSaveForm = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      onToast?.("Please enter a Plan Name (e.g. 6 Months Special Pass)", "error");
      return;
    }

    if (formData.priceINR < 0) {
      onToast?.("Price cannot be negative", "error");
      return;
    }

    if (formData.durationMonths <= 0) {
      onToast?.("Duration in months must be at least 1", "error");
      return;
    }

    const calculatedDiscount =
      formData.originalPriceINR > formData.priceINR && formData.originalPriceINR > 0
        ? Math.round(
            ((formData.originalPriceINR - formData.priceINR) / formData.originalPriceINR) * 100
          )
        : 0;

    let updatedPlans: SubscriptionPlan[];

    if (editingPlanId) {
      // EDIT existing plan
      updatedPlans = plans.map((p) => {
        if (p.id !== editingPlanId) {
          // If this edited plan is marked popular, unmark others if desired
          return formData.popular ? { ...p, popular: false } : p;
        }
        return {
          ...p,
          name: formData.name.trim(),
          tagline: formData.tagline.trim(),
          durationMonths: formData.durationMonths,
          durationLabel: formData.durationLabel.trim() || `${formData.durationMonths} Months`,
          priceINR: formData.priceINR,
          originalPriceINR: formData.originalPriceINR,
          discountPercent: calculatedDiscount,
          popular: formData.popular,
          features: formData.features.length > 0 ? formData.features : DEFAULT_FEATURE_PRESETS,
        };
      });
      onToast?.(`Plan "${formData.name.trim()}" updated successfully! ✨`, "success");
    } else {
      // ADD new plan
      const newPlanId =
        "plan_" +
        formData.name.toLowerCase().replace(/[^a-z0-9]/g, "_").slice(0, 20) +
        "_" +
        Date.now().toString().slice(-4);

      const newPlan: SubscriptionPlan = {
        id: newPlanId,
        name: formData.name.trim(),
        tagline: formData.tagline.trim(),
        durationMonths: formData.durationMonths,
        durationLabel: formData.durationLabel.trim() || `${formData.durationMonths} Months`,
        priceINR: formData.priceINR,
        originalPriceINR: formData.originalPriceINR,
        discountPercent: calculatedDiscount,
        popular: formData.popular,
        features: formData.features.length > 0 ? formData.features : DEFAULT_FEATURE_PRESETS,
      };

      updatedPlans = formData.popular
        ? [...plans.map((p) => ({ ...p, popular: false })), newPlan]
        : [...plans, newPlan];

      onToast?.(`New plan "${newPlan.name}" added to list! 🎉`, "success");
    }

    onPlansChange(updatedPlans);
    setIsFormOpen(false);

    // Auto-save to cloud & local storage
    await onSaveAllPlans(updatedPlans);
  };

  // Confirm and delete plan
  const handleConfirmDeletePlan = async () => {
    if (!planToDelete) return;

    if (plans.length <= 1) {
      onToast?.("At least one subscription plan must remain active for student onboarding.", "error");
      setPlanToDelete(null);
      return;
    }

    const updatedPlans = plans.filter((p) => p.id !== planToDelete.id);
    onPlansChange(updatedPlans);
    onToast?.(`Plan "${planToDelete.name}" deleted.`, "info");
    setPlanToDelete(null);

    // Auto-save to cloud & local storage
    await onSaveAllPlans(updatedPlans);
  };

  // Toggle popular status
  const handleTogglePopular = async (planId: string) => {
    const updatedPlans = plans.map((p) => ({
      ...p,
      popular: p.id === planId ? !p.popular : false,
    }));
    onPlansChange(updatedPlans);
    await onSaveAllPlans(updatedPlans);
    onToast?.("Featured popular plan updated! ★", "info");
  };

  // Duplicate plan shortcut
  const handleDuplicatePlan = async (plan: SubscriptionPlan) => {
    const copyId = `plan_copy_${Date.now().toString().slice(-5)}`;
    const copiedPlan: SubscriptionPlan = {
      ...plan,
      id: copyId,
      name: `${plan.name} (Copy)`,
      popular: false,
    };
    const updatedPlans = [...plans, copiedPlan];
    onPlansChange(updatedPlans);
    await onSaveAllPlans(updatedPlans);
    onToast?.(`Duplicated "${plan.name}" as new plan! 📋`, "success");
  };

  return (
    <div className="space-y-4">
      {/* Header & Controls Bar */}
      <AdminPlanManagerHeader
        planCount={plans.length}
        onResetPlans={onResetPlans}
        onOpenAddForm={handleOpenAddForm}
      />

      {/* Plan Cards Grid / List */}
      <div className="space-y-3.5">
        {plans.map((plan, index) => (
          <AdminPlanCard
            key={`${plan.id || "plan"}_${index}`}
            plan={plan}
            index={index}
            totalPlans={plans.length}
            onTogglePopular={handleTogglePopular}
            onDuplicatePlan={handleDuplicatePlan}
            onOpenEditForm={handleOpenEditForm}
            onRequestDelete={setPlanToDelete}
          />
        ))}
      </div>

      {/* Bottom Floating Save Action Bar */}
      <AdminPlanSaveBar
        planCount={plans.length}
        hasChanges={hasChanges}
        isSaving={isSaving}
        onResetPlans={onResetPlans}
        onSaveAllPlans={onSaveAllPlans}
      />

      {/* UNIFIED PLAN FORM MODAL (Add / Edit Plan) */}
      {isFormOpen && (
        <AdminPlanFormModal
          editingPlanId={editingPlanId}
          formData={formData}
          setFormData={setFormData}
          onClose={() => setIsFormOpen(false)}
          onSubmit={handleSaveForm}
        />
      )}

      {/* DELETE CONFIRMATION MODAL */}
      <AdminPlanDeleteModal
        planToDelete={planToDelete}
        onCancel={() => setPlanToDelete(null)}
        onConfirm={handleConfirmDeletePlan}
      />
    </div>
  );
};
