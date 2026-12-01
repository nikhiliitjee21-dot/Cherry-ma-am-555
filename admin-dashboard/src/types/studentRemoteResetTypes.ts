/**
 * studentRemoteResetTypes.ts
 * Types for Admin Remote Session / Token & Cache Reset Control (< 40 LOC)
 */

export type RemoteResetAction = "cache_reset" | "session_reset" | "full_refresh";

export interface RemoteResetCommand {
  nonce: string;
  studentId: string;
  studentName?: string;
  action: RemoteResetAction;
  reason?: string;
  requestedAt: number;
  requestedBy: string;
}
