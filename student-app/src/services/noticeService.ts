import { db } from "../lib/firebase";
import { doc, onSnapshot, setDoc, getDocs, collection, query, orderBy, limit, serverTimestamp } from "firebase/firestore";
import { SystemNotice } from "../types";
import { safeGetItem, safeSetItem, safeRemoveItem } from "../utils/safeStorage";

const NOTICE_STORAGE_KEY = "cherry_active_system_notice";

function dispatchNoticeEvent(notice: SystemNotice | null) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("cherry_system_notice_sync", { detail: notice }));
  }
}

export async function publishSystemNotice(notice: Partial<SystemNotice>): Promise<void> {
  const noticeId = notice.id || `notice_${Date.now()}`;
  const fullNotice: SystemNotice = {
    id: noticeId,
    title: notice.title || "Announcement",
    message: notice.message || "",
    priority: notice.priority || "info",
    active: true,
    isActive: true,
    linkText: notice.linkText || notice.actionText,
    linkUrl: notice.linkUrl || notice.actionLink,
    actionText: notice.actionText || notice.linkText,
    actionLink: notice.actionLink || notice.linkUrl,
    createdAt: notice.createdAt || Date.now(),
    publishedBy: notice.publishedBy,
  };

  safeSetItem(NOTICE_STORAGE_KEY, JSON.stringify(fullNotice));
  dispatchNoticeEvent(fullNotice);

  try {
    const activeDocRef = doc(db, "system_notices", "active_broadcast");
    const historyDocRef = doc(db, "system_notices", noticeId);
    
    await Promise.all([
      setDoc(activeDocRef, { ...fullNotice, updatedAt: serverTimestamp() }, { merge: true }),
      setDoc(historyDocRef, { ...fullNotice, updatedAt: serverTimestamp() }, { merge: true }),
    ]);
  } catch (err) {
    console.warn("[NoticeService] Firestore publish notice failed:", err);
  }
}

export async function unpublishSystemNotice(): Promise<void> {
  safeRemoveItem(NOTICE_STORAGE_KEY);
  dispatchNoticeEvent(null);

  try {
    const docRef = doc(db, "system_notices", "active_broadcast");
    await setDoc(docRef, { active: false, isActive: false, updatedAt: serverTimestamp() }, { merge: true });
  } catch (err) {
    console.warn("[NoticeService] Firestore unpublish notice failed:", err);
  }
}

export function subscribeToActiveNotice(callback: (notice: SystemNotice | null) => void): () => void {
  // 1. Immediately hydrate from local storage
  try {
    const localRaw = safeGetItem(NOTICE_STORAGE_KEY, "");
    if (localRaw) {
      const parsed = JSON.parse(localRaw);
      if (parsed.active || parsed.isActive) {
        callback({ ...parsed, active: true, isActive: true });
      }
    }
  } catch {}

  // 2. Listen to custom window event for instant same-tab/cross-tab sync
  const handleLocalSync = (e: any) => {
    callback(e.detail);
  };
  if (typeof window !== "undefined") {
    window.addEventListener("cherry_system_notice_sync", handleLocalSync);
  }

  // 3. Real-time Firestore onSnapshot listener
  try {
    const docRef = doc(db, "system_notices", "active_broadcast");
    const unsubscribe = onSnapshot(
      docRef,
      (snap) => {
        if (snap.exists()) {
          const data = snap.data() as SystemNotice;
          if (data.active || data.isActive) {
            const formatted: SystemNotice = {
              ...data,
              active: true,
              isActive: true,
              actionText: data.actionText || data.linkText,
              actionLink: data.actionLink || data.linkUrl,
            };
            safeSetItem(NOTICE_STORAGE_KEY, JSON.stringify(formatted));
            callback(formatted);
            return;
          }
        }
        safeRemoveItem(NOTICE_STORAGE_KEY);
        callback(null);
      },
      (err) => {
        console.warn("[NoticeService] Snapshot listener error:", err);
      }
    );

    return () => {
      unsubscribe();
      if (typeof window !== "undefined") {
        window.removeEventListener("cherry_system_notice_sync", handleLocalSync);
      }
    };
  } catch {
    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("cherry_system_notice_sync", handleLocalSync);
      }
    };
  }
}

export async function fetchNoticeHistory(): Promise<SystemNotice[]> {
  try {
    const colRef = collection(db, "system_notices");
    const q = query(colRef, orderBy("createdAt", "desc"), limit(10));
    const snap = await getDocs(q);
    const history: SystemNotice[] = [];
    snap.forEach((d) => {
      if (d.id !== "active_broadcast") {
        history.push({ id: d.id, ...(d.data() as any) });
      }
    });
    return history;
  } catch (err) {
    console.warn("[NoticeService] Fetch notice history failed:", err);
    return [];
  }
}

