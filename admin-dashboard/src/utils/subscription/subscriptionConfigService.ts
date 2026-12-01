import { safeGetItem, safeSetItem, safeRemoveItem } from "../safeStorage";
import {
  SubscriptionPlan,
  UpiConfig,
  DEFAULT_SUBSCRIPTION_PLANS,
  DEFAULT_UPI_CONFIG,
  SUB_PLANS_KEY,
  UPI_CONFIG_KEY,
} from "./subscriptionTypes";

export function getActiveSubscriptionPlans(): SubscriptionPlan[] {
  try {
    const raw = safeGetItem(SUB_PLANS_KEY, "");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {}
  return DEFAULT_SUBSCRIPTION_PLANS;
}

export function saveCustomSubscriptionPlans(plans: SubscriptionPlan[]): void {
  safeSetItem(SUB_PLANS_KEY, JSON.stringify(plans));
}

export function resetCustomSubscriptionPlans(): SubscriptionPlan[] {
  safeRemoveItem(SUB_PLANS_KEY);
  return DEFAULT_SUBSCRIPTION_PLANS;
}

export function getActiveUpiConfig(): UpiConfig {
  try {
    const raw = safeGetItem(UPI_CONFIG_KEY, "");
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_UPI_CONFIG,
        ...parsed,
        receiverUpiId: parsed.receiverUpiId || parsed.upiId || DEFAULT_UPI_CONFIG.upiId,
        upiId: parsed.upiId || parsed.receiverUpiId || DEFAULT_UPI_CONFIG.upiId,
      };
    }
  } catch {}
  return {
    ...DEFAULT_UPI_CONFIG,
    receiverUpiId: DEFAULT_UPI_CONFIG.upiId,
  };
}

export function saveCustomUpiConfig(config: UpiConfig): void {
  const normalized = {
    ...config,
    upiId: config.upiId || config.receiverUpiId || DEFAULT_UPI_CONFIG.upiId,
    receiverUpiId: config.receiverUpiId || config.upiId || DEFAULT_UPI_CONFIG.upiId,
  };
  safeSetItem(UPI_CONFIG_KEY, JSON.stringify(normalized));
}

export function resetCustomUpiConfig(): UpiConfig {
  safeRemoveItem(UPI_CONFIG_KEY);
  return {
    ...DEFAULT_UPI_CONFIG,
    receiverUpiId: DEFAULT_UPI_CONFIG.upiId,
  };
}

export function generateTransactionReference(): string {
  return `TXN${Date.now().toString().slice(-8)}${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
}

export function buildDynamicUpiUri(
  amountOrConfig: number | { receiverUpiId?: string; merchantName?: string; amount: number; transactionRef?: string; note?: string },
  orderId: string = "CHERRY"
): string {
  if (typeof amountOrConfig === "object" && amountOrConfig !== null) {
    const upi = getActiveUpiConfig();
    const pa = encodeURIComponent(amountOrConfig.receiverUpiId || upi.upiId || "");
    const pn = encodeURIComponent(amountOrConfig.merchantName || upi.merchantName);
    const tn = encodeURIComponent(amountOrConfig.note || `${upi.notes} - ${amountOrConfig.transactionRef || orderId}`);
    const am = (amountOrConfig.amount || 0).toFixed(2);
    return `upi://pay?pa=${pa}&pn=${pn}&tn=${tn}&am=${am}&cu=INR`;
  }
  const upi = getActiveUpiConfig();
  const pa = encodeURIComponent(upi.upiId || "");
  const pn = encodeURIComponent(upi.merchantName);
  const tn = encodeURIComponent(`${upi.notes} - ${orderId}`);
  const am = (amountOrConfig as number).toFixed(2);
  return `upi://pay?pa=${pa}&pn=${pn}&tn=${tn}&am=${am}&cu=INR`;
}
