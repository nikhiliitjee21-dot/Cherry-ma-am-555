/**
 * cloudPayoutService.ts
 * Real-time Firestore synchronization for Student Referral UPI Payout Requests
 * Domain: Referral & Monetization (< 150 LOC)
 */
import { collection, doc, onSnapshot, getDocs, setDoc, query, limit, serverTimestamp } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { WithdrawalRecord, WITHDRAWALS_KEY } from "./referralTypes";
import { safeGetItem, safeSetItem } from "../safeStorage";
import { loadReferralState, saveReferralState } from "./referralAccountService";

/**
 * Merge cloud and local withdrawal records seamlessly
 */
export function mergeWithdrawalRecords(
  cloudRecords: WithdrawalRecord[],
  localRecords: WithdrawalRecord[]
): WithdrawalRecord[] {
  const map = new Map<string, WithdrawalRecord>();

  localRecords.forEach((rec) => {
    if (rec.id) map.set(rec.id, rec);
  });

  cloudRecords.forEach((rec) => {
    if (rec.id) map.set(rec.id, { ...map.get(rec.id), ...rec });
  });

  return Array.from(map.values()).sort((a, b) => {
    const tA = new Date(a.requestedAt).getTime() || 0;
    const tB = new Date(b.requestedAt).getTime() || 0;
    return tB - tA;
  });
}

/**
 * Save new withdrawal request to Firestore payout_requests collection
 */
export async function saveWithdrawalToCloud(record: WithdrawalRecord): Promise<boolean> {
  try {
    const docRef = doc(db, "payout_requests", record.id);
    await setDoc(docRef, { ...record, updatedAt: serverTimestamp() }, { merge: true });
    return true;
  } catch (err) {
    console.warn("[CloudPayoutService] Save to cloud failed:", err);
    return false;
  }
}

/**
 * Update withdrawal status (approved/rejected with UTR) in Firestore
 */
export async function updateCloudWithdrawalStatus(
  id: string,
  status: "approved" | "rejected",
  utrNumber?: string,
  adminNotes?: string
): Promise<boolean> {
  try {
    const docRef = doc(db, "payout_requests", id);
    await setDoc(
      docRef,
      {
        status,
        processedAt: new Date().toISOString(),
        ...(utrNumber ? { utrNumber } : {}),
        ...(adminNotes ? { adminNotes } : {}),
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
    return true;
  } catch (err) {
    console.warn("[CloudPayoutService] Update status failed:", err);
    return false;
  }
}

/**
 * Real-time listener for payout_requests collection
 */
export function subscribeToCloudPayoutRequests(
  callback: (records: WithdrawalRecord[]) => void
): () => void {
  try {
    const colRef = collection(db, "payout_requests");
    const q = query(colRef, limit(100));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const cloudRecords: WithdrawalRecord[] = [];
        snapshot.forEach((docSnap) => {
          const d = docSnap.data();
          cloudRecords.push({
            id: docSnap.id,
            userId: d.userId || "user_unknown",
            userName: d.userName || "Scholar",
            userEmail: d.userEmail,
            upiId: d.upiId || "",
            amountINR: d.amountINR ?? d.amount ?? 0,
            status: d.status || "pending",
            requestedAt: d.requestedAt || new Date().toISOString(),
            processedAt: d.processedAt,
            adminNotes: d.adminNotes,
            utrNumber: d.utrNumber,
          });
        });

        const raw = safeGetItem(WITHDRAWALS_KEY, "[]");
        let local: WithdrawalRecord[] = [];
        try {
          local = JSON.parse(raw);
        } catch (_) {}

        const merged = mergeWithdrawalRecords(cloudRecords, local);
        safeSetItem(WITHDRAWALS_KEY, JSON.stringify(merged));

        // Sync individual student states if statuses changed in cloud
        cloudRecords.forEach((cr) => {
          if (cr.userId) {
            try {
              const stdState = loadReferralState(cr.userName, cr.userId);
              let hasChange = false;
              const updatedW = (stdState.withdrawals || []).map((w) => {
                if (w.id === cr.id && (w.status !== cr.status || w.utrNumber !== cr.utrNumber)) {
                  hasChange = true;
                  return { ...w, ...cr };
                }
                return w;
              });
              if (hasChange) {
                stdState.withdrawals = updatedW;
                saveReferralState(stdState, cr.userId);
              }
            } catch (_) {}
          }
        });

        if (typeof window !== "undefined") {
          try {
            window.dispatchEvent(new CustomEvent("cherry_referrals_updated", { detail: merged }));
          } catch (_) {}
        }

        callback(merged);
      },
      (error) => {
        console.warn("[CloudPayoutService] Snapshot error:", error);
      }
    );

    return unsubscribe;
  } catch (err) {
    console.warn("[CloudPayoutService] Setup failed:", err);
    return () => {};
  }
}

/**
 * One-off fetch of all payout requests
 */
export async function fetchCloudPayoutRequestsOnce(): Promise<WithdrawalRecord[]> {
  try {
    const colRef = collection(db, "payout_requests");
    const q = query(colRef, limit(100));
    const snap = await getDocs(q);
    const cloudRecords: WithdrawalRecord[] = [];

    snap.forEach((docSnap) => {
      const d = docSnap.data();
      cloudRecords.push({
        id: docSnap.id,
        userId: d.userId || "user_unknown",
        userName: d.userName || "Scholar",
        upiId: d.upiId || "",
        amountINR: d.amountINR ?? d.amount ?? 0,
        status: d.status || "pending",
        requestedAt: d.requestedAt || new Date().toISOString(),
        processedAt: d.processedAt,
        adminNotes: d.adminNotes,
        utrNumber: d.utrNumber,
      });
    });

    const raw = safeGetItem(WITHDRAWALS_KEY, "[]");
    let local: WithdrawalRecord[] = [];
    try {
      local = JSON.parse(raw);
    } catch (_) {}

    const merged = mergeWithdrawalRecords(cloudRecords, local);
    safeSetItem(WITHDRAWALS_KEY, JSON.stringify(merged));
    return merged;
  } catch (err) {
    console.warn("[CloudPayoutService] One-off fetch failed:", err);
    return [];
  }
}
