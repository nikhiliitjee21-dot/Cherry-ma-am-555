/**
 * classroomSyncHelper.ts
 * Modular network sync and retry manager for ClassroomContext syllabus documents.
 * Handles remote API document fetching, background syncing, and seamless offline IndexedDB fallback.
 * Strict < 300 LOC Modular Architecture Policy compliant.
 */

import { apiFetch } from "../utils/apiConfig";
import { ActiveDocumentData } from "./ClassroomContext";
import {
  loadInitialCachedDocument,
  persistActiveDocumentToCache,
} from "./classroomStorageHelper";

export interface SyncHandlers {
  setActiveDocument: (doc: ActiveDocumentData | null) => void;
  setActiveTopicIndex: (idx: number) => void;
  onSubjectDetected?: (subject: string) => void;
}

/**
 * Fetches active document from remote server with retry, falling back to IndexedDB if offline.
 */
export function fetchActiveDocumentWithRetry(
  handlers: SyncHandlers,
  isActive: () => boolean,
  retries = 3,
  delay = 1000
): void {
  const { setActiveDocument, setActiveTopicIndex, onSubjectDetected } = handlers;

  apiFetch("/api/active-document")
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
      return res.text();
    })
    .then((text) => {
      if (text.trim().startsWith("{")) return JSON.parse(text);
      throw new Error("Invalid json response payload format");
    })
    .then((data) => {
      if (!isActive()) return;
      if (data && data.activeDocument) {
        if (data.activeDocument?.filename?.toLowerCase().includes("quadratic")) {
          return;
        }
        setActiveDocument(data.activeDocument);
        if (data.activeDocument?.detectedSubject && onSubjectDetected) {
          onSubjectDetected(data.activeDocument.detectedSubject);
        }
        persistActiveDocumentToCache(data.activeDocument);
        setActiveTopicIndex(0);
      }
    })
    .catch((err) => {
      if (!isActive()) return;
      if (retries > 0) {
        setTimeout(() => {
          fetchActiveDocumentWithRetry(handlers, isActive, retries - 1, delay * 1.5);
        }, delay);
      } else {
        console.warn("[classroomSyncHelper] Offline mode active. Hydrating from IndexedDB local cache:", err?.message || err);
        loadInitialCachedDocument().then((cached) => {
          if (isActive() && cached) {
            setActiveDocument(cached);
            if (cached.detectedSubject && onSubjectDetected) {
              onSubjectDetected(cached.detectedSubject);
            }
          }
        });
      }
    });
}

/**
 * Synchronizes active syllabus document to the backend server for a specific session.
 */
export async function syncActiveDocumentToServer(
  activeDocument: ActiveDocumentData | null,
  sessionId?: string | null
): Promise<void> {
  const cleanSid = sessionId && sessionId !== "default" ? sessionId : undefined;
  if (!cleanSid) return;
  try {
    await apiFetch("/api/active-document", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sessionId: cleanSid,
        activeDocument,
      }),
    });
  } catch (err) {
    // Graceful offline failure
    console.debug("[classroomSyncHelper] Server sync offline, document cached locally:", err);
  }
}
