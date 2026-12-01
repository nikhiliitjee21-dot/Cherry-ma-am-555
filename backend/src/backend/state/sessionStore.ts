import { normalizeSubjectName, classifyAcademicDiscipline } from "../services/subjectClassifierService";
import { sliceMarkdownToTopics, generateSourceContentBlock } from "./markdownSlicer";
import { partitionTopicIntoBeats } from "./topicPartitioner";
import { extractSocraticDocumentChunks, stripPredictionPollsFromText, SocraticChunk } from "./socraticChunkEngine";
import { formatSocraticChalkboardChunk, detectChunkSubjectArchetype } from "./socraticBoardFormatter";
import { partitionToAtomicMicroChunks, classifyChunkPedagogy, countPedagogicalWords } from "./microChunkEngine";

export {
  normalizeSubjectName,
  classifyAcademicDiscipline,
  sliceMarkdownToTopics,
  generateSourceContentBlock,
  partitionTopicIntoBeats,
  extractSocraticDocumentChunks,
  stripPredictionPollsFromText,
  formatSocraticChalkboardChunk,
  detectChunkSubjectArchetype,
  partitionToAtomicMicroChunks,
  classifyChunkPedagogy,
  countPedagogicalWords,
  type SocraticChunk,
};

// Key document-driven syllabus store
export interface ActiveDoc {
  filename: string;
  mimeType: string;
  markdown: string;
  mode?: string;
  detectedSubject?: string;
}

export let activeDocument: ActiveDoc | null = null;

export function setGlobalActiveDocument(doc: ActiveDoc | null) {
  activeDocument = doc;
}

// Global memory store for persistent live session state across WebSocket reconnections
export interface SessionBackup {
  history: Array<{ sender: "student" | "cherry"; text: string }>;
  teachingPhase: string;
  whiteboardNotes: string;
  activeTopicIndex?: number;
  isSessionPaused?: boolean;
  hasKickedOff?: boolean;
  lastKickoffTime?: number;
  lastInjectedPrompt?: { text: string; time: number };
  chunkGate?: any;
}

export let activeSessionBackup: SessionBackup = {
  history: [],
  teachingPhase: "intro",
  whiteboardNotes: "",
  activeTopicIndex: 0,
  isSessionPaused: false,
  hasKickedOff: false,
  lastKickoffTime: 0,
};

export function setGlobalActiveSessionBackup(backup: SessionBackup) {
  activeSessionBackup = backup;
}
import crypto from "crypto";

export interface SessionState {
  sessionId: string;
  activeDocument: ActiveDoc | null;
  activeSessionBackup: SessionBackup;
  createdAt: number;
  lastAccessedAt: number;
}

export const MAX_SESSIONS = 500;
export const SESSION_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours idle TTL
export const sessions = new Map<string, SessionState>();

function evictLruSession(now: number): void {
  // Pass 1: Purge any sessions idle for > SESSION_TTL_MS
  for (const [key, sess] of sessions.entries()) {
    if (now - sess.lastAccessedAt > SESSION_TTL_MS) {
      sessions.delete(key);
      if (sessions.size < MAX_SESSIONS) return;
    }
  }
  // Pass 2: Evict true least-recently-used key (head of Map insertion order)
  const oldestKey = sessions.keys().next().value;
  if (oldestKey) {
    sessions.delete(oldestKey);
  }
}

/**
 * Read-only lookup: returns existing session state without allocating phantom memory.
 * Promotes key to Most Recently Used (MRU) position if found.
 */
export function getSession(sessionId?: string | null): SessionState | null {
  if (!sessionId || typeof sessionId !== "string") return null;
  const cleanId = sessionId.trim();
  if (!cleanId || cleanId === "default") return null;

  const state = sessions.get(cleanId);
  if (!state) return null;

  // LRU promotion on read access
  state.lastAccessedAt = Date.now();
  sessions.delete(cleanId);
  sessions.set(cleanId, state);
  return state;
}

export function getOrCreateSession(sessionId?: string | null): SessionState {
  const cleanId = (sessionId && typeof sessionId === "string") ? sessionId.trim() : "";
  // Disallow sharing the static "default" collision bucket; generate an isolated session
  const sid = (cleanId && cleanId !== "default")
    ? cleanId.slice(0, 128)
    : `anon_${Date.now().toString(36)}_${crypto.randomUUID().slice(0, 8)}`;

  const now = Date.now();
  let state = sessions.get(sid);

  if (!state) {
    // Evict oldest session via True LRU & TTL sweeper if capacity reached
    if (sessions.size >= MAX_SESSIONS) {
      evictLruSession(now);
    }
    state = {
      sessionId: sid,
      activeDocument: activeDocument ? { ...activeDocument } : null,
      activeSessionBackup: {
        history: [],
        teachingPhase: "intro",
        whiteboardNotes: "",
        activeTopicIndex: 0,
      },
      createdAt: now,
      lastAccessedAt: now,
    };
    sessions.set(sid, state);
  } else {
    // True LRU promotion: update lastAccessedAt and re-insert at end of Map (MRU)
    state.lastAccessedAt = now;
    sessions.delete(sid);
    sessions.set(sid, state);
  }

  return state;
}

export function deleteSession(sessionId: string): boolean {
  if (!sessionId || sessionId === "default") return false;
  return sessions.delete(sessionId);
}
