/**
 * cherryChunkDiscussionGate.ts
 * Turn-Locked Discussion Gate for Socratic Classroom & Direct Study.
 * Strict < 250 LOC, 100% modular architecture.
 */

export type ChunkDiscussionStatus = "PRESENTING" | "AWAITING_STUDENT" | "RESOLVED";

export interface ChunkGateState {
  currentChunkIndex: number;
  totalChunks: number;
  status: ChunkDiscussionStatus;
  currentChunkContent: string;
  hasStudentConfirmedCurrent: boolean;
  hasActiveDoubt: boolean;
  chunkCreatedAt: number;
  lastTeacherQuestionTime: number;
  gracePeriodMs: number;
  nudgeCount: number;
}

export interface AdvanceCheckResult {
  allowed: boolean;
  reason: "already_advanced" | "skip_prohibited" | "confirmed" | "resolved" | "active_doubt" | "in_grace_period" | "needs_nudge" | "silence_timeout";
  message?: string;
}

import { classifyStudentComprehension } from "./cherryStudentRemediation";

export class CherryChunkDiscussionGate {
  private state: ChunkGateState;
  private isExplainer: boolean = false;

  constructor(totalChunks: number = 1) {
    this.state = {
      currentChunkIndex: 0,
      totalChunks: Math.max(1, totalChunks),
      status: "PRESENTING",
      currentChunkContent: "",
      hasStudentConfirmedCurrent: false,
      hasActiveDoubt: false,
      chunkCreatedAt: Date.now(),
      lastTeacherQuestionTime: 0,
      gracePeriodMs: 7500,
      nudgeCount: 0,
    };
  }

  public setIsExplainer(val: boolean): void {
    this.isExplainer = val;
    if (val) {
      this.state.gracePeriodMs = 2000;
    }
  }

  public setTotalChunks(total: number): void {
    this.state.totalChunks = Math.max(1, total);
  }

  public setGracePeriodMs(ms: number): void {
    this.state.gracePeriodMs = Math.max(50, ms);
  }

  public getState(): Readonly<ChunkGateState> {
    return { ...this.state };
  }

  public recordTeacherNudge(): void {
    this.state.nudgeCount += 1;
    this.state.lastTeacherQuestionTime = Date.now();
    this.state.gracePeriodMs = 5000;
  }

  public onTeacherWroteChunk(chunkIndex: number, content: string): void {
    if (chunkIndex !== this.state.currentChunkIndex) {
      this.state.currentChunkIndex = chunkIndex;
      this.state.hasStudentConfirmedCurrent = false;
      this.state.hasActiveDoubt = false;
      this.state.nudgeCount = 0;
      this.state.chunkCreatedAt = Date.now();
      this.state.lastTeacherQuestionTime = 0;
    }
    this.state.currentChunkContent = content;
    this.state.status = "PRESENTING";
  }

  public onTeacherFinishedSpeaking(): void {
    if (this.state.status === "PRESENTING") {
      this.state.status = "AWAITING_STUDENT";
      this.state.lastTeacherQuestionTime = Date.now();
    }
  }

  public onStudentSpeech(speech: string): {
    unlockedNext: boolean;
    intent: "confirm" | "doubt" | "inquiry" | "hesitation" | "general";
    message: string;
  } {
    if (!speech || !speech.trim()) {
      return { unlockedNext: false, intent: "general", message: "Empty speech" };
    }

    // Defensive Sanitization: Ignore system directives or system events completely
    const isPureSystemDirective = speech.startsWith("[SYSTEM") || speech.includes("[SYSTEM_EVENT:") || speech.includes("[SYSTEM TRIGGER:");
    if (isPureSystemDirective) {
      // If it's a student poll answer, extract the actual student selection
      if (speech.includes("[STUDENT_POLL_ANSWER]")) {
        const match = speech.match(/\[STUDENT_POLL_ANSWER\]:\s*(.*?)(?:\.|$)/i);
        speech = match ? match[1].trim() : "Option Selected";
      } else {
        return { unlockedNext: false, intent: "general", message: "System prompt ignored by discussion gate" };
      }
    }

    const classified = classifyStudentComprehension(speech);

    // 1. Explicit Doubt, Inquiry, or Scaffolding request
    if (classified.intent === "doubt" || classified.intent === "inquiry" || classified.needsRemediation) {
      this.state.status = "PRESENTING";
      this.state.hasStudentConfirmedCurrent = false;
      this.state.hasActiveDoubt = true;
      return {
        unlockedNext: false,
        intent: classified.intent === "inquiry" ? "inquiry" : "doubt",
        message: classified.message,
      };
    }

    // 2. Hesitation or Thinking pause requested
    if (classified.intent === "hesitation") {
      this.state.status = "AWAITING_STUDENT";
      this.state.hasStudentConfirmedCurrent = false;
      this.state.gracePeriodMs += 5000;
      return { unlockedNext: false, intent: "hesitation", message: classified.message };
    }

    // 3. Affirmative Comprehension Confirmation (Guarded against negations)
    if (classified.intent === "confirm" || classified.isAffirmative) {
      this.state.status = "RESOLVED";
      this.state.hasStudentConfirmedCurrent = true;
      this.state.hasActiveDoubt = false;
      return { unlockedNext: true, intent: "confirm", message: classified.message };
    }

    // 4. Fallback check on general answers: question marks or inquiry interrogatives must never auto-resolve
    if (/\?|(?<![\p{L}\p{N}])(kya|kyun|kaise|kahan|doubt)(?![\p{L}\p{N}])/iu.test(speech)) {
      this.state.status = "PRESENTING";
      this.state.hasStudentConfirmedCurrent = false;
      this.state.hasActiveDoubt = true;
      return {
        unlockedNext: false,
        intent: "inquiry",
        message: "Question or inquiry detected. Awaiting teacher explanation before advancing.",
      };
    }

    // 5. Declarative answer to Socratic check: do NOT auto-unlock next slide until confirmation!
    this.state.hasStudentConfirmedCurrent = false;
    this.state.status = "PRESENTING";
    this.state.hasActiveDoubt = false;
    return { unlockedNext: false, intent: "general", message: classified.message };
  }

  public canAdvanceDetail(targetChunkIndex: number, currentTopicIndex?: number): AdvanceCheckResult {
    const baseIndex = typeof currentTopicIndex === "number" ? currentTopicIndex : this.state.currentChunkIndex;

    if (this.state.currentChunkIndex !== baseIndex) {
      this.state.currentChunkIndex = baseIndex;
      this.state.hasStudentConfirmedCurrent = false;
      this.state.hasActiveDoubt = false;
      this.state.nudgeCount = 0;
      this.state.chunkCreatedAt = Date.now();
      this.state.lastTeacherQuestionTime = 0;
    }

    if (targetChunkIndex <= baseIndex) {
      return { allowed: true, reason: "already_advanced" };
    }

    if (targetChunkIndex > baseIndex + 1) {
      return {
        allowed: false,
        reason: "skip_prohibited",
        message: `Cannot skip from Chunk ${baseIndex + 1} to Chunk ${targetChunkIndex + 1}. Teach linearly.`,
      };
    }

    // 1. Explicit student confirmation or Socratic answer
    if (this.state.hasStudentConfirmedCurrent || this.state.status === "RESOLVED") {
      return { allowed: true, reason: "confirmed" };
    }

    // 2. Active doubt -> Strictly Locked until remediated
    if (this.state.hasActiveDoubt) {
      return {
        allowed: false,
        reason: "active_doubt",
        message: `Student has an active doubt on Chunk ${baseIndex + 1}. Resolve the doubt before advancing.`,
      };
    }

    // In Explainer Mode: Unconditionally allow linear progression between document chunks
    // as long as student has not raised an unresolved doubt.
    if (this.isExplainer) {
      return { allowed: true, reason: "confirmed" };
    }

    // 3. Student has not confirmed yet (silence or ongoing thinking)
    const now = Date.now();
    let questionTime = this.state.lastTeacherQuestionTime;

    // Failsafe Watchdog: If questionTime is 0 (teacher finished was never emitted),
    // measure elapsed time against chunkCreatedAt. If >= limit (3500ms in explainer, 12000ms standard), auto-transition!
    const failsafeWatchdogMs = this.isExplainer ? 3500 : 12000;
    if (questionTime === 0) {
      const presentationElapsed = now - (this.state.chunkCreatedAt || now);
      if (presentationElapsed >= failsafeWatchdogMs) {
        this.state.status = "AWAITING_STUDENT";
        this.state.lastTeacherQuestionTime = now - (this.isExplainer ? 2000 : 4000);
        questionTime = this.state.lastTeacherQuestionTime;
      } else if (this.state.status === "PRESENTING") {
        return {
          allowed: false,
          reason: "in_grace_period",
          message: `Cherry Ma'am is explaining Chunk ${baseIndex + 1}. Please allow the lecture explanation to complete.`,
        };
      } else {
        this.state.lastTeacherQuestionTime = now;
        questionTime = now;
      }
    }

    const elapsed = Math.max(0, now - questionTime);

    // Grace period: give student thinking space (2s in explainer, 7.5s standard)
    if (elapsed < this.state.gracePeriodMs) {
      const remainingSec = Math.max(1, Math.ceil((this.state.gracePeriodMs - elapsed) / 1000));
      return {
        allowed: false,
        reason: "in_grace_period",
        message: `Awaiting student response to Socratic check on Chunk ${baseIndex + 1} (${remainingSec}s left). Do not rush.`,
      };
    }

    // Needs 1 gentle prompt if silent (3s in explainer, 14s standard)
    const maxNudgeWaitMs = this.isExplainer ? 3000 : 14000;
    if (this.state.nudgeCount === 0 && elapsed < maxNudgeWaitMs) {
      return {
        allowed: false,
        reason: "needs_nudge",
        message: `Student has remained silent. Prompt them gently once: "Beta, kya ye point clear hai ya koi doubt hai?" before moving to Chunk ${targetChunkIndex + 1}.`,
      };
    }

    // 4. Anti-Deadlock Safety Release
    return {
      allowed: true,
      reason: "silence_timeout",
      message: `Grace period expired on Chunk ${baseIndex + 1}. Advancing safely to prevent classroom freeze.`,
    };
  }

  public canAdvanceToChunk(targetChunkIndex: number, currentTopicIndex?: number): boolean {
    return this.canAdvanceDetail(targetChunkIndex, currentTopicIndex).allowed;
  }

  public inspectIncomingWhiteboard(
    incomingContent: string,
    append: boolean,
    totalKnownChunks?: number,
    choreographyStyle?: "write_then_read" | "simultaneous_chalk_and_talk"
  ): { allowed: boolean; reason?: string } {
    if (!incomingContent || !incomingContent.trim() || choreographyStyle === "simultaneous_chalk_and_talk" || append) {
      return { allowed: true };
    }

    if (totalKnownChunks && totalKnownChunks > this.state.totalChunks) {
      this.state.totalChunks = totalKnownChunks;
    }

    if (!this.state.currentChunkContent || (this.state.totalChunks <= 1 && this.state.currentChunkIndex === 0)) {
      return { allowed: true };
    }

    if (!append && !this.canAdvanceToChunk(this.state.currentChunkIndex + 1)) {
      const detail = this.canAdvanceDetail(this.state.currentChunkIndex + 1);
      return {
        allowed: false,
        reason: detail.message || `Discussion on Chunk ${this.state.currentChunkIndex + 1} is still active. Please finish Socratic discussion with student before advancing to next topic.`,
      };
    }

    return { allowed: true };
  }

  public reset(totalChunks: number = 1): void {
    this.state = {
      currentChunkIndex: 0,
      totalChunks: Math.max(1, totalChunks),
      status: "PRESENTING",
      currentChunkContent: "",
      hasStudentConfirmedCurrent: false,
      hasActiveDoubt: false,
      chunkCreatedAt: Date.now(),
      lastTeacherQuestionTime: 0,
      gracePeriodMs: 7500,
      nudgeCount: 0,
    };
  }
}
