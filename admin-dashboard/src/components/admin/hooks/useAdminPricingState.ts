import { useState, useEffect } from "react";
import QRCode from "qrcode";
import {
  getActiveSubscriptionPlans,
  saveCustomSubscriptionPlans,
  resetCustomSubscriptionPlans,
  getActiveUpiConfig,
  saveCustomUpiConfig,
  resetCustomUpiConfig,
  buildDynamicUpiUri,
  saveSubscriptionSettingsToCloud,
  SubscriptionPlan,
  UpiConfig,
} from "../../../utils/subscriptionStore";

export function useAdminPricingState(onToast?: (message: string, type?: "success" | "error" | "info" | "warning") => void) {
  const [plans, setPlans] = useState<SubscriptionPlan[]>(() => getActiveSubscriptionPlans());
  const [hasPlanChanges, setHasPlanChanges] = useState(false);
  const [isSavingPlans, setIsSavingPlans] = useState(false);

  const [upiConfig, setUpiConfig] = useState<UpiConfig>(() => getActiveUpiConfig());
  const [upiReceiverInput, setUpiReceiverInput] = useState(() => upiConfig.receiverUpiId);
  const [merchantNameInput, setMerchantNameInput] = useState(() => upiConfig.merchantName);
  const [hasUpiChanges, setHasUpiChanges] = useState(false);
  const [isSavingUpi, setIsSavingUpi] = useState(false);
  const [testQrDataUrl, setTestQrDataUrl] = useState<string>("");
  const [testPlanId, setTestPlanId] = useState<string>("semiannual_149");
  const [copiedUpi, setCopiedUpi] = useState(false);

  useEffect(() => {
    const selectedPlan = plans.find((p) => p.id === testPlanId) || plans[0];
    const amount = selectedPlan ? selectedPlan.priceINR : 149;
    const uri = buildDynamicUpiUri({
      receiverUpiId: upiReceiverInput.trim() || upiConfig.receiverUpiId,
      merchantName: merchantNameInput.trim() || upiConfig.merchantName,
      amount,
      transactionRef: "ADMIN-TEST-" + Date.now().toString().slice(-4),
      note: `CherryAI Pro Test - Admin Preview`,
    });

    QRCode.toDataURL(uri, {
      width: 240,
      margin: 1,
      color: { dark: "#0f172a", light: "#ffffff" },
      errorCorrectionLevel: "H",
    })
      .then((url) => setTestQrDataUrl(url))
      .catch((err) => console.error("Error generating admin preview QR:", err));
  }, [upiReceiverInput, merchantNameInput, testPlanId, plans, upiConfig]);

  const handleSaveAllPlans = async (newPlans?: SubscriptionPlan[]) => {
    setIsSavingPlans(true);
    const plansToSave = newPlans || plans;
    try {
      saveCustomSubscriptionPlans(plansToSave);
      await saveSubscriptionSettingsToCloud(plansToSave, upiConfig);
      setPlans(plansToSave);
      setHasPlanChanges(false);
      onToast?.("Subscription pricing & validity updated in Local & Cloud! 💳☁️", "success");
    } catch {
      onToast?.("Failed to save plan pricing.", "error");
    } finally {
      setTimeout(() => setIsSavingPlans(false), 300);
    }
  };

  const handleResetPlans = () => {
    const defs = resetCustomSubscriptionPlans();
    setPlans(defs);
    setHasPlanChanges(false);
    onToast?.("Plans reset to default pricing & validity 🔄", "info");
  };

  const handleSaveUpiConfig = async () => {
    const trimmedUpi = upiReceiverInput.trim();
    if (!trimmedUpi.includes("@")) {
      onToast?.("Please enter a valid UPI ID (e.g. name@okhdfcbank or 9876543210@paytm)", "error");
      return;
    }
    setIsSavingUpi(true);
    try {
      const updated: UpiConfig = {
        receiverUpiId: trimmedUpi,
        merchantName: merchantNameInput.trim() || "Cherry AI Classroom",
      };
      saveCustomUpiConfig(updated);
      setUpiConfig(updated);
      await saveSubscriptionSettingsToCloud(plans, updated);
      setHasUpiChanges(false);
      onToast?.(`UPI Receiver updated to ${updated.receiverUpiId} in Local & Cloud! 📲☁️`, "success");
    } catch {
      onToast?.("Failed to save UPI settings.", "error");
    } finally {
      setTimeout(() => setIsSavingUpi(false), 300);
    }
  };

  const handleResetUpiConfig = () => {
    const def = resetCustomUpiConfig();
    setUpiConfig(def);
    setUpiReceiverInput(def.receiverUpiId);
    setMerchantNameInput(def.merchantName);
    setHasUpiChanges(false);
    onToast?.("UPI settings reset to default ID 🔄", "info");
  };

  const handleCopyUpi = () => {
    const idToCopy = upiReceiverInput.trim() || upiConfig.receiverUpiId;
    navigator.clipboard?.writeText(idToCopy);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
    onToast?.(`Copied UPI ID: ${idToCopy}`, "info");
  };

  return {
    plans,
    setPlans,
    hasPlanChanges,
    setHasPlanChanges,
    isSavingPlans,
    upiConfig,
    setUpiConfig,
    upiReceiverInput,
    setUpiReceiverInput,
    merchantNameInput,
    setMerchantNameInput,
    hasUpiChanges,
    setHasUpiChanges,
    isSavingUpi,
    testQrDataUrl,
    testPlanId,
    setTestPlanId,
    copiedUpi,
    handleSaveAllPlans,
    handleResetPlans,
    handleSaveUpiConfig,
    handleResetUpiConfig,
    handleCopyUpi,
  };
}
