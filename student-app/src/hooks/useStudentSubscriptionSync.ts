/**
 * useStudentSubscriptionSync.ts
 * Real-time student subscription synchronization hook (< 70 LOC)
 * Ensures Admin UTR approvals & Bonus Pro grants reflect instantly in Student Dashboard
 */
import { useEffect, useRef } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db, auth } from "../lib/firebase";
import { safeSetItem } from "../utils/safeStorage";
import { CURRENT_USER_SUB_KEY } from "../utils/subscription/subscriptionTypes";

export function useStudentSubscriptionSync(
  studentId?: string,
  onToast?: (message: string, type?: "info" | "success" | "error" | "warning") => void
) {
  const activeStudentId = studentId || auth.currentUser?.uid;
  const onToastRef = useRef(onToast);
  onToastRef.current = onToast;
  const lastEmittedStateRef = useRef<string>("");

  useEffect(() => {
    if (
      !activeStudentId ||
      !auth.currentUser ||
      activeStudentId.startsWith("local_") ||
      activeStudentId.startsWith("test_")
    ) {
      return;
    }

    try {
      const subRef = doc(db, "student_subscriptions", activeStudentId);
      const unsub = onSnapshot(
        subRef,
        (snapshot) => {
          if (!snapshot.exists()) return;
          const data = snapshot.data() as any;

          const expiryTime = data.expiresAt
            ? typeof data.expiresAt === "number"
              ? data.expiresAt
              : new Date(data.expiresAt).getTime()
            : data.expiryDate
            ? new Date(data.expiryDate).getTime()
            : 0;

          const isStillValid = expiryTime > Date.now();
          const isActive = data.status === "active" && isStillValid;

          if (isActive) {
            const freshState = {
              isSubscribed: true,
              isPro: true,
              activePlan: {
                id: data.planId || "pro_plan",
                name: data.planName || "Pro Plan",
                price: data.amountINR || 149,
                durationMonths: 6,
              },
              expiryDate: new Date(expiryTime).toISOString(),
              subscriptionRecord: data,
            };

            const serialized = JSON.stringify(freshState);
            if (serialized !== lastEmittedStateRef.current) {
              lastEmittedStateRef.current = serialized;
              safeSetItem(CURRENT_USER_SUB_KEY, serialized);
              if (typeof window !== "undefined") {
                window.dispatchEvent(
                  new CustomEvent("cherry_subscription_updated", { detail: freshState })
                );
              }
            }
          }
        },
        (error) => {
          console.warn("[StudentSubscriptionSync] Snapshot warning:", error);
        }
      );

      return () => unsub();
    } catch (err) {
      console.warn("[StudentSubscriptionSync] Listener note:", err);
      return () => {};
    }
  }, [activeStudentId]);
}
