/**
 * PoojaFloatingCopilot.tsx
 * Pure Voice AI Agent for Pooja Ma'am across Bootcamp Pages.
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 * 
 * Design Standards:
 * 1. ZERO OVERLAY / ZERO BOX / ZERO BUBBLE: Only the circular icon is displayed.
 *    The screen is 100% clean and unobstructed for Maths problems & diagrams.
 * 2. 1-Click Active / 1-Click Close:
 *    - Click 1: Icon pulses with glowing acoustic soundwaves; Pooja Ma'am immediately
 *      speaks the complete page guidance (Overview, How To Use, and 70+ Marks Benefits)
 *      without skipping any information.
 *    - Click 2: Instantly mutes/stops voice and listening, returning to idle.
 * 3. Live Socratic Voice Conversation:
 *    - Auto-listens for student voice queries after briefing.
 *    - Answers student doubts via live voice and gently redirects off-topic discussions.
 * 4. 100% Movable / Draggable:
 *    - Can be repositioned anywhere on screen on all 7 pages.
 */

import React, { useState, useEffect, useRef } from "react";
import {
  Volume2,
  VolumeX,
  Mic,
  MicOff,
  Sparkles,
} from "lucide-react";
import {
  fetchPoojaNeuralSpeech,
  createBlobUrlFromBase64,
  cleanScriptForAudio,
} from "../../services/poojaNeuralVoiceService";

/**
 * Convert Base64 string to ArrayBuffer for Web Audio API
 */
function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binaryString = window.atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
}

/**
 * Safely decode audio buffer across modern and legacy mobile browsers
 */
function decodeAudioSafely(audioCtx: AudioContext, arrayBuffer: ArrayBuffer): Promise<AudioBuffer> {
  return new Promise((resolve, reject) => {
    try {
      const res = audioCtx.decodeAudioData(
        arrayBuffer,
        (buf) => resolve(buf),
        (err) => reject(err)
      );
      if (res && typeof (res as any).then === "function") {
        (res as any).then(resolve).catch(reject);
      }
    } catch (e) {
      reject(e);
    }
  });
}

export interface PageBriefingData {
  pageId: string;
  pageTitle: string;
  overview: string;
  howToUse: string;
  benefits: string;
  quickQuestions: string[];
}

export interface ChatMessage {
  id: string;
  role: "student" | "pooja";
  text: string;
  isOffTopic?: boolean;
  timestamp: string;
}

interface PoojaFloatingCopilotProps {
  pageId: string;
  pageTitle: string;
  studentName?: string;
  floatingClassName?: string;
}

const DEFAULT_BRIEFINGS: Record<string, PageBriefingData> = {
  bootcamp_dashboard: {
    pageId: "bootcamp_dashboard",
    pageTitle: "Bootcamp Main Mission Dashboard",
    overview:
      "Yeh aapka CBSE Class 10 Maths 70+ Mission Control Room hai. Yahan pure 5 Dino ka structured syllabus, live marks locked meter aur daily 4-step progressive quests organized hain.",
    howToUse:
      "Sabse pehle apna target goal (Booster 70+) set karein. Phir Day 1 se lekar Day 5 tak daily 4 steps complete karein: Masterclass ➔ 6 Mother Questions ➔ Speed Sprint ➔ Case Study Lab.",
    benefits:
      "Isme CBSE ke pichhle 10 saalo ke 30 recurring blueprints covered hain. Ise follow karne se 70+ marks guaranteed lock hote hain aur exam paper me zero surprise rehta hai.",
    quickQuestions: [
      "5 din me 70+ marks kaise score karein?",
      "Daily 4 steps ka sequence kya hai?",
      "Live Marks Meter kaise unlock hoga?",
      "Kya standard aur basic dono ke liye helpful hai?",
    ],
  },
  proof_masterclass: {
    pageId: "proof_masterclass",
    pageTitle: "Step 1: Forensic Proof Masterclass",
    overview:
      "Yeh aapka CBSE 10-Year Forensic Proof Masterclass hai. Yahan aapko saboot milta hai ki CBSE har saal naye sawal nahi banata, sirf numbers change karta hai. Har question ka exact blueprint, 10-year proof aur official step-marking scheme yahan verified hai.",
    howToUse:
      "Pehle 10-Year Forensic Evidence tab me repetition pattern aur examiner trap radar ko dhyan se padhein. Uske baad 'Cherry Live Board' tab par jaakar live blackboard derivation step-by-step master karein aur last me 'Mark Done' button dabakar 3 marks lock karein.",
    benefits:
      "Is masterclass se exam ka darr khatam hota hai aur aapko pata hota hai ki paper me kaun sa theorem pakka aayega. Step-marking scheme samajhne se examiner aapka aadha marks bhi nahi kaat sakta.",
    quickQuestions: [
      "Yeh 30 Mother Blueprints kya hain aur CBSE kitna repeat karta hai?",
      "CBSE Step-Marking me full marks kaise secure karein?",
      "Examiner Traps aur silly mistakes se kaise bachein?",
      "Cherry Ma'am ke board par derivation kaise practice karein?",
    ],
  },
  question_deck: {
    pageId: "question_deck",
    pageTitle: "Step 2: 6 Golden Mother Questions Deck",
    overview:
      "Yeh aapka Step 2: 6 Golden Mother Questions Deck hai. Isme pure chapter ke 6 sabse high-yield question archetypes hain, jinka CBSE board exam me aana lagbhag 100% tay hota hai.",
    howToUse:
      "Q1 se lekar Q6 tak har question ko screen se dekh kar apni physical paper notebook par solve karein. Agar kisi step me doubt ho toh 'Step Auditor' use karein. Solve karne ke baad 'Mark Solved' button daba kar apne marks lock karein.",
    benefits:
      "In 6 questions ko notebook par solve karne se examiner-grade presentation aur handwriting speed develop hoti hai. Inhi 6 formats se board paper ke Sections B, C aur D ke questions aate hain, jisse aapke minimum 16-20 marks directly confirm ho jaate hain.",
    quickQuestions: [
      "In 6 Mother Questions ko solve karne ka best method kya hai?",
      "Kya Board Exam me yahi exact 6 archetypes aate hain?",
      "Notebook par presentation aur step marking kaise maintain karein?",
      "Step Auditor se apna solution kaise verify karun?",
    ],
  },
  speed_sprint: {
    pageId: "speed_sprint",
    pageTitle: "Step 3: 10-Minute Formula Speed Sprint",
    overview:
      "Yeh aapka Step 3: 10-Minute Formula Speed Sprint Arena hai. Yahan countdown timer ke sath aapke formulas, identities, aur quick calculation speed ki rapid-fire testing hoti hai.",
    howToUse:
      "Timer start hote hi screen par aane wale har formula MCQ ko 30-45 seconds me solve karke right option select karein. Answer lock karte hi niche 'Formula Insight' open hoga jise padhkar next question par badhein aur 3 bonus marks lock karein.",
    benefits:
      "Board exam me 80 marks ke paper me 20 marks MCQs aur quick calculations ke hote hain. Is sprint se silly mistakes 0% ho jaati hain aur aapka 15-20 minute ka board time bachta hai jo aap 5-mark ke lambe questions me use kar sakte hain.",
    quickQuestions: [
      "Sprint me 100% score karne ki kya trick hai?",
      "Silly calculation mistakes se kaise bachein?",
      "Board exam me MCQs me kitna time lagana chahiye?",
      "Formula bhool jaane par kya karein?",
    ],
  },
  case_study: {
    pageId: "case_study",
    pageTitle: "Step 4: Section E Case Study Lab",
    overview:
      "Yeh aapka Step 4: Section E Case Study Lab hai. CBSE Board exam me Section E pure 12 marks (3 case studies × 4 marks) ka hota hai, jisme real-world situations par mathematical reasoning apply karni hoti hai.",
    howToUse:
      "Pehle story context aur diagram ko dhyan se observe karein. Phir teeno sub-questions (Part i, ii, iii) ko physical copy me step-by-step solve karein. Agar koi doubt ho toh 'Hint' ya 'Examiner Rubric' open karke check karein aur last me 'Lock 4 Marks' par tap karein.",
    benefits:
      "Case studies me maximum students lengthy story dekh kar ghabra jaate hain. Is lab se aap real-life context se mathematical equations extract karna sikh jaate hain, jisse board exam ke 12 marks 100% full secure hote hain bina kisi confusion ke.",
    quickQuestions: [
      "Section E Case Study me full 4 marks kaise secure karein?",
      "Sub-question (iii) ke OR option me se kaun sa choose karna chahiye?",
      "Story problem se formula kaise extract karein?",
      "Case study me diagrams aur step-marking ka kya importance hai?",
    ],
  },
  sec_a_drill: {
    pageId: "sec_a_drill",
    pageTitle: "Bonus Section A: 20-MCQ Board Drill Arena",
    overview:
      "Yeh aapka Bonus Section A: 20-MCQ & Assertion-Reasoning Drill Arena hai. Yahan pure 20 marks ke objective questions (18 MCQs + 2 Assertion-Reason) ka real board simulation practice hota hai.",
    howToUse:
      "Q1 se Q20 tak har question ko timer target (60-90s) me solve karein. Option choose karte hi answer lock ho jayega aur niche 'Examiner Trap Breakdown' open hoga. Last me summary dekh kar apna 20 Marks score lock karein.",
    benefits:
      "CBSE Board paper ka 25% weightage (pure 20 marks) Section A se aata hai. Yahan 1 mark ke question me step-marking nahi hoti — ya toh poora 1 mark milta hai ya zero. Is arena se examiner ke elimination tricks aur assertion-reason techniques master hoti hain taaki 20 out of 20 score pakka ho sake.",
    quickQuestions: [
      "Section A me 20 out of 20 score karne ki strategy kya hai?",
      "Assertion-Reason questions ko sahi karne ka trick kya hai?",
      "Option elimination method kaise use karein?",
      "Examiner Traps aur tricky wording se kaise bachein?",
    ],
  },
  gps_roadmap: {
    pageId: "gps_roadmap",
    pageTitle: "55-Day GPS Battle Roadmap & Mock Test Hub",
    overview:
      "Yeh aapka 55-Day GPS Battle Roadmap & Mock Test Hub hai. 5-Day Bootcamp complete karne ke baad, yeh dynamic roadmap aapke board exam ki exact date tak daily revision, 10 CBSE Standard full mocks aur final revision sprints ko automatically schedule karta hai.",
    howToUse:
      "Sabse pehle apna exact Board Exam start date select karein. System automatically available days calculate karega. Roadmap tab me Phase 1 se Phase 3 tak ke revision milestones dekhein, aur 'Mocks' tab me jakar 3-hour CBSE pattern full mock tests live attempt karein.",
    benefits:
      "Is dynamic GPS system se exam se pehle kabhi stress ya anxiety nahi hoti kyunki har din ka goal pehle se defined hota hai. 10 authentic mock tests dene se 3-hour time management master ho jata hai aur exam hall me 100% confidence rehta hai.",
    quickQuestions: [
      "55-Day GPS Roadmap ko daily kaise follow karein?",
      "Mock tests kab aur kaise attempt karne chahiye?",
      "3-hour exam time management kaise master karein?",
      "Board exam se 1 hafte pehle revision strategy kya honi chahiye?",
    ],
  },
};

export const PoojaFloatingCopilot: React.FC<PoojaFloatingCopilotProps> = ({
  pageId,
  pageTitle,
  studentName = "Beta",
  floatingClassName,
}) => {
  const [isActive, setIsActive] = useState<boolean>(false);
  const [briefing, setBriefing] = useState<PageBriefingData>(
    () => DEFAULT_BRIEFINGS[pageId] || DEFAULT_BRIEFINGS.bootcamp_dashboard
  );
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Draggable physics states with localStorage persistence across pages
  const [position, setPosition] = useState<{ x: number; y: number } | null>(() => {
    try {
      const saved = localStorage.getItem("eduract_pooja_copilot_coords");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed?.x === "number" && typeof parsed?.y === "number") {
          return { x: parsed.x, y: parsed.y };
        }
      }
    } catch {
      // ignore
    }
    return null;
  });
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const isActiveRef = useRef<boolean>(false);
  const currentPosRef = useRef<{ x: number; y: number } | null>(position);
  const dragContainerRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<{
    isDown: boolean;
    hasMoved: boolean;
    startPointerX: number;
    startPointerY: number;
    initialX: number;
    initialY: number;
    parentWidth: number;
    parentHeight: number;
    elemWidth: number;
    elemHeight: number;
  } | null>(null);
  const justDraggedRef = useRef<boolean>(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const recognitionRef = useRef<any>(null);
  const isSpeakingRef = useRef<boolean>(false);
  const currentSpokenTextRef = useRef<string>("");
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const isRecognitionRunningRef = useRef<boolean>(false);
  const restartTimerRef = useRef<any>(null);
  const currentBlobUrlRef = useRef<string | null>(null);
  const hasMicPermissionRef = useRef<boolean>(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const compressorNodeRef = useRef<DynamicsCompressorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const bufferSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const briefingQueueRef = useRef<string[]>([]);
  const briefingStepIndexRef = useRef<number>(0);
  const stepTimerRef = useRef<any>(null);
  // Phase 1: Single-Voice Anti-Overlap Mutex Engine (prevents 2+ voices playing simultaneously)
  const speechEpochRef = useRef<number>(0);
  // Phase 2: Synchronous Query Lock (prevents duplicate queries during speech recognition)
  const isQueryProcessingRef = useRef<boolean>(false);
  // Phase 3: Adaptive Conversational Silence Debounce (prevents cutting student off mid-sentence)
  const accumulatedTranscriptRef = useRef<string>("");
  const speechDebounceTimerRef = useRef<any>(null);

  // Initialize Web Audio API with Studio Dynamics Compressor
  const getOrCreateAudioContext = (): AudioContext | null => {
    if (typeof window === "undefined") return null;
    try {
      if (!audioCtxRef.current || audioCtxRef.current.state === "closed") {
        const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioCtxClass) return null;
        const ctx = new AudioCtxClass();

        // Setup Studio Dynamics Compressor (eliminates volume jumps & clipping pops)
        const compressor = ctx.createDynamicsCompressor();
        compressor.threshold.setValueAtTime(-24, ctx.currentTime);
        compressor.knee.setValueAtTime(30, ctx.currentTime);
        compressor.ratio.setValueAtTime(12, ctx.currentTime);
        compressor.attack.setValueAtTime(0.003, ctx.currentTime);
        compressor.release.setValueAtTime(0.25, ctx.currentTime);

        // Setup Studio Gain Node for balanced speech loudness
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(1.15, ctx.currentTime);

        compressor.connect(gain);
        gain.connect(ctx.destination);

        audioCtxRef.current = ctx;
        compressorNodeRef.current = compressor;
        gainNodeRef.current = gain;
      }

      if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume().catch(() => {});
      }

      return audioCtxRef.current;
    } catch (e) {
      console.warn("[Pooja Copilot] Web Audio init notice:", e);
      return null;
    }
  };

  // Keep isActiveRef & isSpeakingRef synced
  useEffect(() => {
    isActiveRef.current = isActive;
  }, [isActive]);

  useEffect(() => {
    isSpeakingRef.current = isSpeaking;
  }, [isSpeaking]);

  // Handle container boundary clamping on mount & resize
  useEffect(() => {
    const handleClamp = () => {
      if (!currentPosRef.current || !dragContainerRef.current) return;
      const parent = (dragContainerRef.current.offsetParent as HTMLElement) || document.body;
      const parentRect = parent.getBoundingClientRect();
      const elemRect = dragContainerRef.current.getBoundingClientRect();

      const minX = 12;
      // Guard against layout not being computed yet (e.g., initial modal mount)
      if (parentRect.width < 100 || parentRect.height < 100) return;
      const maxX = Math.max(minX, parentRect.width - elemRect.width - 12);
      const minY = 56;
      const maxY = Math.max(minY, parentRect.height - elemRect.height - 16);

      const cur = currentPosRef.current;
      const clampedX = Math.min(Math.max(cur.x, minX), maxX);
      const clampedY = Math.min(Math.max(cur.y, minY), maxY);

      if (clampedX !== cur.x || clampedY !== cur.y) {
        currentPosRef.current = { x: clampedX, y: clampedY };
        setPosition({ x: clampedX, y: clampedY });
        try {
          localStorage.setItem(
            "eduract_pooja_copilot_coords",
            JSON.stringify({ x: clampedX, y: clampedY })
          );
        } catch {
          // ignore
        }
      }
    };

    const timer = setTimeout(handleClamp, 60);
    window.addEventListener("resize", handleClamp);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", handleClamp);
    };
  }, []);

  // Pointer drag event handlers for mouse & touch
  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;

    const el = e.currentTarget;
    const container = dragContainerRef.current;
    if (!container) return;

    const parent = (container.offsetParent as HTMLElement) || document.body;
    const containerRect = container.getBoundingClientRect();
    const parentRect = parent.getBoundingClientRect();
    const buttonRect = el.getBoundingClientRect();

    const curX = containerRect.left - parentRect.left;
    const curY = containerRect.top - parentRect.top;

    dragStateRef.current = {
      isDown: true,
      hasMoved: false,
      startPointerX: e.clientX,
      startPointerY: e.clientY,
      initialX: curX,
      initialY: curY,
      parentWidth: parentRect.width,
      parentHeight: parentRect.height,
      elemWidth: buttonRect.width,
      elemHeight: buttonRect.height,
    };

    try {
      el.setPointerCapture(e.pointerId);
    } catch {
      // pointer capture fallback
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const state = dragStateRef.current;
    if (!state || !state.isDown) return;

    const dx = e.clientX - state.startPointerX;
    const dy = e.clientY - state.startPointerY;
    const dist = Math.hypot(dx, dy);

    if (!state.hasMoved && dist >= 6) {
      state.hasMoved = true;
      setIsDragging(true);
    }

    if (state.hasMoved) {
      const minX = 12;
      const maxX = Math.max(minX, state.parentWidth - state.elemWidth - 12);
      const minY = 56;
      const maxY = Math.max(minY, state.parentHeight - state.elemHeight - 16);

      const targetX = Math.min(Math.max(state.initialX + dx, minX), maxX);
      const targetY = Math.min(Math.max(state.initialY + dy, minY), maxY);

      currentPosRef.current = { x: targetX, y: targetY };
      setPosition({ x: targetX, y: targetY });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const state = dragStateRef.current;
    if (!state || !state.isDown) return;

    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }

    const wasMoved = state.hasMoved;
    dragStateRef.current = null;
    setIsDragging(false);

    if (wasMoved) {
      justDraggedRef.current = true;
      setTimeout(() => {
        justDraggedRef.current = false;
      }, 150);

      if (currentPosRef.current) {
        try {
          localStorage.setItem(
            "eduract_pooja_copilot_coords",
            JSON.stringify(currentPosRef.current)
          );
        } catch {
          // ignore
        }
      }
    }
  };

  const handlePointerCancel = (e: React.PointerEvent<HTMLButtonElement>) => {
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    dragStateRef.current = null;
    setIsDragging(false);
  };

  // Reset icon to default corner position on double tap
  const handleResetPosition = () => {
    try {
      localStorage.removeItem("eduract_pooja_copilot_coords");
    } catch {
      // ignore
    }
    currentPosRef.current = null;
    setPosition(null);
  };

  // Fetch page briefing on Mount
  useEffect(() => {
    fetch("/api/bootcamp/pooja-copilot", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pageId, pageTitle, studentName, studentQuery: "" }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.briefing) {
          setBriefing(data.briefing);
        }
      })
      .catch((err) => console.warn("[Pooja Copilot] Initial fetch fallback:", err));

    return () => {
      stopSpeech();
      stopListening();
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        try {
          audioCtxRef.current.close();
        } catch {
          // ignore
        }
        audioCtxRef.current = null;
      }
    };
  }, [pageId, pageTitle, studentName]);

  // Stop Speech (Invalidates any in-flight download & halts active playback)
  const stopSpeech = () => {
    // Invalidate any in-flight speech synthesis requests so they never start playing
    speechEpochRef.current++;

    // 0. Cancel any pending sequential briefing timer & student debounce timer
    if (stepTimerRef.current) {
      clearTimeout(stepTimerRef.current);
      stepTimerRef.current = null;
    }
    if (speechDebounceTimerRef.current) {
      clearTimeout(speechDebounceTimerRef.current);
      speechDebounceTimerRef.current = null;
    }
    accumulatedTranscriptRef.current = "";
    briefingQueueRef.current = [];
    briefingStepIndexRef.current = 0;

    // 1. Stop Web Audio BufferSource if active
    if (bufferSourceRef.current) {
      try {
        bufferSourceRef.current.stop();
        bufferSourceRef.current.disconnect();
      } catch {
        // ignore
      }
      bufferSourceRef.current = null;
    }
    // 2. Stop HTML5 Audio if fallback active
    if (audioRef.current) {
      try {
        audioRef.current.pause();
      } catch {
        // ignore
      }
      audioRef.current = null;
    }
    // 3. Clean up blob URL
    if (currentBlobUrlRef.current) {
      try {
        URL.revokeObjectURL(currentBlobUrlRef.current);
      } catch {
        // ignore
      }
      currentBlobUrlRef.current = null;
    }
    setIsSpeaking(false);
    isSpeakingRef.current = false;
    currentSpokenTextRef.current = "";
  };

  // Stop Listening and Release Mic Streams
  const stopListening = () => {
    if (restartTimerRef.current) {
      clearTimeout(restartTimerRef.current);
      restartTimerRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {
        // ignore
      }
      recognitionRef.current = null;
    }
    isRecognitionRunningRef.current = false;
    setIsListening(false);

    if (mediaStreamRef.current) {
      try {
        mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      } catch {
        // ignore
      }
      mediaStreamRef.current = null;
    }
  };

  // Speech Recognition (Two-Way Live Duplex with Barge-in Interruption)
  const startContinuousRecognition = () => {
    if (!isActiveRef.current) return;
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRec) {
      console.warn("[Pooja Copilot] SpeechRecognition not supported in this browser.");
      return;
    }

    if (isRecognitionRunningRef.current && recognitionRef.current) {
      return;
    }

    try {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // ignore
        }
      }

      const recognition = new SpeechRec();
      recognition.lang = "hi-IN";
      recognition.continuous = true; // Duplex continuous stream
      recognition.interimResults = true; // Essential for instant Barge-in!
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        isRecognitionRunningRef.current = true;
        if (!isSpeakingRef.current) {
          setIsListening(true);
        }
      };

      recognition.onresult = (event: any) => {
        if (!isActiveRef.current) return;

        let interimTranscript = "";
        let finalTranscript = "";

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const item = event.results[i];
          const text = item[0]?.transcript || "";
          if (item.isFinal) {
            finalTranscript += text;
          } else {
            interimTranscript += text;
          }
        }

        const heardSpeech = (interimTranscript || finalTranscript).trim();
        if (!heardSpeech) return;

        // Check if teacher was speaking at the start of this incoming speech packet
        const wasSpeaking = isSpeakingRef.current;

        // Acoustic Echo Suppression: Ignore if mic picks up Pooja Ma'am's own current speech
        if (wasSpeaking && currentSpokenTextRef.current) {
          const normSpoken = currentSpokenTextRef.current.toLowerCase().replace(/[^a-z0-9\s]/g, "");
          const normHeard = heardSpeech.toLowerCase().replace(/[^a-z0-9\s]/g, "");
          // 1. Direct substring check
          if (normHeard.length > 3 && normSpoken.includes(normHeard)) {
            return;
          }
          // 2. Token overlap check (rejects speaker feedback with minor word/phonetic variations)
          const heardWords = normHeard.split(/\s+/).filter((w) => w.length > 2);
          if (heardWords.length > 0) {
            const matchingWords = heardWords.filter((w) => normSpoken.includes(w));
            if (matchingWords.length / heardWords.length >= 0.45) {
              return;
            }
          }
        }

        // ⚡ PHASE 2 CLEAN BARGE-IN & ECHO DISCARD:
        // If teacher was speaking and student interrupts (>= 3 chars):
        // 1. Immediately pause teacher audio and invalidate any queued briefing
        // 2. Abort recognition engine to flush leftover speaker audio buffer from the mic
        // 3. Restart clean recognition in 150ms so student can speak freshly
        // 4. RETURN IMMEDIATELY so the cut-off speaker words are NEVER sent as a prompt!
        if (wasSpeaking) {
          const isMeaningfulStudentInterruption = heardSpeech.length >= 3;
          if (isMeaningfulStudentInterruption) {
            stopSpeech();
            setIsListening(true);
            if (recognitionRef.current) {
              try {
                recognitionRef.current.abort();
              } catch {
                // ignore
              }
            }
            setTimeout(() => {
              if (isActiveRef.current && !isSpeakingRef.current) {
                startContinuousRecognition();
              }
            }, 150);
          }
          return; // Crucial: Discard this packet so speaker echo is NEVER sent to AI!
        }

        // Phase 3: Adaptive Conversational Silence Debounce (850ms)
        // When teacher is NOT speaking: accumulate student speech so pauses between words do NOT cut student off
        if (finalTranscript.trim()) {
          accumulatedTranscriptRef.current = (
            accumulatedTranscriptRef.current + " " + finalTranscript.trim()
          ).trim();
        }

        const candidateSpeech = (
          accumulatedTranscriptRef.current || heardSpeech
        ).trim();

        if (candidateSpeech.length >= 2 && !isSpeakingRef.current && !isQueryProcessingRef.current) {
          if (speechDebounceTimerRef.current) {
            clearTimeout(speechDebounceTimerRef.current);
          }
          speechDebounceTimerRef.current = setTimeout(() => {
            const finalQuery = (
              accumulatedTranscriptRef.current || heardSpeech
            ).trim();
            accumulatedTranscriptRef.current = "";

            if (finalQuery.length >= 2 && !isSpeakingRef.current && !isQueryProcessingRef.current) {
              setIsListening(false);
              handleStudentVoiceQuery(finalQuery);
            }
          }, 850);
        }
      };

      recognition.onerror = (event: any) => {
        if (event.error !== "no-speech" && event.error !== "aborted") {
          console.warn("[Pooja Copilot] Speech recognition event error:", event.error);
        }
      };

      recognition.onend = () => {
        isRecognitionRunningRef.current = false;
        // Auto-restart keep-alive ONLY if session is active AND teacher is NOT speaking
        // (prevents hardware mic thrashing while teacher is delivering audio)
        if (isActiveRef.current && !isSpeakingRef.current) {
          if (restartTimerRef.current) clearTimeout(restartTimerRef.current);
          restartTimerRef.current = setTimeout(() => {
            if (isActiveRef.current && !isRecognitionRunningRef.current && !isSpeakingRef.current) {
              startContinuousRecognition();
            }
          }, 300);
        } else {
          setIsListening(false);
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.warn("[Pooja Copilot] startContinuousRecognition error:", err);
      isRecognitionRunningRef.current = false;
    }
  };

  // Playback via HTML5 Audio Fallback if Web Audio is unsupported
  const playHtml5AudioFallback = (speechData: any, onEnded?: () => void, epoch?: number) => {
    if (epoch !== undefined && speechEpochRef.current !== epoch) return;
    const blobUrl = createBlobUrlFromBase64(speechData.audioBase64, speechData.mimeType || "audio/wav");
    currentBlobUrlRef.current = blobUrl;

    const audio = new Audio(blobUrl);
    audio.preload = "auto";
    audio.volume = 1.0;
    audioRef.current = audio;

    audio.onended = () => {
      if (epoch !== undefined && speechEpochRef.current !== epoch) return;
      setIsSpeaking(false);
      isSpeakingRef.current = false;
      currentSpokenTextRef.current = "";
      if (onEnded) {
        onEnded();
      } else if (isActiveRef.current) {
        setIsListening(true);
        startContinuousRecognition();
      }
    };

    audio.onerror = (err) => {
      console.warn("[Pooja Copilot] HTML5 audio notice:", err);
      if (epoch !== undefined && speechEpochRef.current !== epoch) return;
      setIsSpeaking(false);
      isSpeakingRef.current = false;
      currentSpokenTextRef.current = "";
      if (onEnded) {
        onEnded();
      } else if (isActiveRef.current) {
        setIsListening(true);
        startContinuousRecognition();
      }
    };

    audio.play().catch((playErr) => {
      console.warn("[Pooja Copilot] HTML5 audio play error:", playErr);
      if (epoch !== undefined && speechEpochRef.current !== epoch) return;
      setIsSpeaking(false);
      isSpeakingRef.current = false;
      if (onEnded) {
        onEnded();
      } else if (isActiveRef.current) {
        setIsListening(true);
        startContinuousRecognition();
      }
    });
  };

  // Handle Speech Synthesis Playback via Web Audio Studio Dynamics Compressor (Phase 1 Single-Voice Mutex)
  const speakText = async (text: string, onEnded?: () => void) => {
    // Phase 1 Mutex: Increment epoch so ANY prior in-flight fetch/decode is immediately discarded
    const currentEpoch = ++speechEpochRef.current;
    try {
      // Ensure background mic capture is stopped during speech
      // so Android stays in high-fidelity STREAM_MUSIC mode with zero AGC ducking
      stopListening();

      // Only stop existing buffer if currently playing
      if (bufferSourceRef.current) {
        try {
          bufferSourceRef.current.stop();
          bufferSourceRef.current.disconnect();
        } catch {
          // ignore
        }
        bufferSourceRef.current = null;
      }
      if (audioRef.current) {
        try {
          audioRef.current.pause();
        } catch {
          // ignore
        }
        audioRef.current = null;
      }

      currentSpokenTextRef.current = text;
      setIsSpeaking(true);
      isSpeakingRef.current = true;
      setIsListening(false);

      const clean = cleanScriptForAudio(text);
      const speechData = await fetchPoojaNeuralSpeech(clean, `copilot_${pageId}_${clean.slice(0, 30)}`);

      // Epoch Check 1: Discard if cancelled or superseded during fetch
      if (!isActiveRef.current || speechEpochRef.current !== currentEpoch) {
        return;
      }

      if (speechData.audioBase64) {
        const ctx = getOrCreateAudioContext();
        if (ctx && compressorNodeRef.current) {
          try {
            // Web Audio Studio Pipeline (Sample Rate Matcher + Dynamics Compressor)
            const arrayBuffer = base64ToArrayBuffer(speechData.audioBase64);
            const audioBuffer = await decodeAudioSafely(ctx, arrayBuffer);

            // Epoch Check 2: Discard if cancelled or superseded during decode
            if (!isActiveRef.current || speechEpochRef.current !== currentEpoch) {
              return;
            }

            if (bufferSourceRef.current) {
              try {
                bufferSourceRef.current.stop();
                bufferSourceRef.current.disconnect();
              } catch {
                // ignore
              }
              bufferSourceRef.current = null;
            }

            const source = ctx.createBufferSource();
            source.buffer = audioBuffer;
            source.connect(compressorNodeRef.current);
            bufferSourceRef.current = source;

            source.onended = () => {
              if (speechEpochRef.current !== currentEpoch) return;
              bufferSourceRef.current = null;
              setIsSpeaking(false);
              isSpeakingRef.current = false;
              currentSpokenTextRef.current = "";
              if (onEnded) {
                onEnded();
              } else if (isActiveRef.current) {
                setIsListening(true);
                startContinuousRecognition();
              }
            };

            source.start(0);
          } catch (decodeErr) {
            console.warn("[Pooja Copilot] Web Audio decode fallback to HTML5:", decodeErr);
            playHtml5AudioFallback(speechData, onEnded, currentEpoch);
          }
        } else {
          playHtml5AudioFallback(speechData, onEnded, currentEpoch);
        }
      } else {
        if (speechEpochRef.current === currentEpoch) {
          setIsSpeaking(false);
          isSpeakingRef.current = false;
          currentSpokenTextRef.current = "";
          if (onEnded) {
            onEnded();
          } else if (isActiveRef.current) {
            setIsListening(true);
            startContinuousRecognition();
          }
        }
      }
    } catch (err) {
      console.warn("[Pooja Copilot] Speech error:", err);
      if (speechEpochRef.current === currentEpoch) {
        setIsSpeaking(false);
        isSpeakingRef.current = false;
        currentSpokenTextRef.current = "";
        if (onEnded) {
          onEnded();
        } else if (isActiveRef.current) {
          setIsListening(true);
          startContinuousRecognition();
        }
      }
    }
  };

  // 3-Part Sequential Dialogue Flow & Full Page Guidance Delivery (Phase 4)
  const startSequentialBriefing = () => {
    // Deliver complete information sequentially in 3 natural bite-sized parts without skipping anything:
    // 1. Part 1: Page Overview
    // 2. Part 2: How To Step-by-Step Solve/Use
    // 3. Part 3: CBSE 70+ Marks Benefit & Invitation to ask doubts
    const queue = [
      `Namaste ${studentName}! ${briefing.overview}`,
      `Ise use karne ka tarika: ${briefing.howToUse}`,
      `Aur CBSE Board exam me iska fayda: ${briefing.benefits}. Agar koi bhi doubt ho toh poochhiye, main sun rahi hoon!`,
    ];
    briefingQueueRef.current = queue;
    briefingStepIndexRef.current = 0;

    // Immediately pre-fetch Part 1 and Part 2 in the background for 0-latency instant playback
    try {
      const p1 = cleanScriptForAudio(queue[0]);
      fetchPoojaNeuralSpeech(p1, `copilot_${pageId}_${p1.slice(0, 30)}`).catch(() => {});
      const p2 = cleanScriptForAudio(queue[1]);
      fetchPoojaNeuralSpeech(p2, `copilot_${pageId}_${p2.slice(0, 30)}`).catch(() => {});
    } catch {
      // ignore
    }

    playNextBriefingStep();
  };

  const playNextBriefingStep = () => {
    if (!isActiveRef.current) return;
    const queue = briefingQueueRef.current;
    const index = briefingStepIndexRef.current;

    if (index >= queue.length) {
      // Completed all 3 parts! Now fully transition into attentive listening mode
      setIsSpeaking(false);
      isSpeakingRef.current = false;
      currentSpokenTextRef.current = "";
      if (isActiveRef.current) {
        setIsListening(true);
        startContinuousRecognition();
      }
      return;
    }

    const currentText = queue[index];

    // Pipeline: Pre-fetch next part in the background while current sentence plays
    if (index + 1 < queue.length) {
      const nextText = cleanScriptForAudio(queue[index + 1]);
      fetchPoojaNeuralSpeech(nextText, `copilot_${pageId}_${nextText.slice(0, 30)}`).catch(() => {});
    }

    speakText(currentText, () => {
      // Breath pause: 600ms natural human teacher cadence between parts
      if (isActiveRef.current && briefingQueueRef.current.length > 0) {
        stepTimerRef.current = setTimeout(() => {
          if (isActiveRef.current) {
            briefingStepIndexRef.current++;
            playNextBriefingStep();
          }
        }, 600);
      } else if (isActiveRef.current) {
        setIsListening(true);
        startContinuousRecognition();
      }
    });
  };

  // Phase 3: Zero-Wait Audio Acknowledgment Cue (Instant Web Audio chime eliminates dead silence)
  const playThinkingAudioCue = () => {
    try {
      const ctx = getOrCreateAudioContext();
      if (!ctx || ctx.state === "closed") return;
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      const now = ctx.currentTime;
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(650, now + 0.16);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.28);
    } catch {
      // Audio cue is pure enhancement; ignore if blocked
    }
  };

  // Handle Student Voice Query with Socratic AI & Off-Topic Redirection
  const handleStudentVoiceQuery = async (queryText: string) => {
    if (!isActiveRef.current || !queryText || isQueryProcessingRef.current) return;
    isQueryProcessingRef.current = true;
    // Phase 1: Immediately kill any ongoing speech, cancel pending briefing steps & invalidate in-flight fetches
    stopSpeech();
    setIsLoading(true);
    playThinkingAudioCue(); // Instant 0ms acknowledgment chime
    stopListening(); // Stop mic capture while AI generates reply to prevent hardware audio collision

    try {
      const historyPayload = messages.slice(-4).map((m) => ({
        role: m.role,
        text: m.text,
      }));

      const res = await fetch("/api/bootcamp/pooja-copilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pageId,
          pageTitle,
          studentName,
          studentQuery: queryText,
          chatHistory: historyPayload,
        }),
      });

      const data = await res.json();
      const replyText =
        data.reply ||
        "Beta, chalo is page ke maths target par focus karte hain aur 70+ marks secure karte hain!";

      const userMsg: ChatMessage = {
        id: `std-${Date.now()}`,
        role: "student",
        text: queryText,
        timestamp: "Abhi",
      };
      const poojaMsg: ChatMessage = {
        id: `pooja-${Date.now()}`,
        role: "pooja",
        text: replyText,
        isOffTopic: Boolean(data.isOffTopic),
        timestamp: "Abhi",
      };

      setMessages((prev) => [...prev, userMsg, poojaMsg]);

      // Speak Pooja Ma'am's reply live
      if (isActiveRef.current) {
        speakText(replyText);
      }
    } catch (err) {
      console.error("[Pooja Copilot] Voice Query error:", err);
      if (isActiveRef.current) {
        speakText("Beta, chalo is page ke maths question par focus karte hain aur 70+ marks secure karte hain!");
      }
    } finally {
      isQueryProcessingRef.current = false;
      setIsLoading(false);
    }
  };

  // 1-Click Active / 1-Click Close Handler with Smart Audio Mode Separation
  const handleToggleActive = () => {
    if (justDraggedRef.current) return;

    if (isActive) {
      // ⚡ 1-Tap Interruption (Barge-in): If Pooja Ma'am is talking and student taps icon,
      // immediately stop speech and switch to attentive listening mode for student's doubt!
      if (isSpeaking) {
        stopSpeech();
        if (isActiveRef.current) {
          setIsListening(true);
          startContinuousRecognition();
        }
        return;
      }

      // Click: Close / Mute / Deactivate
      isActiveRef.current = false;
      setIsActive(false);
      stopSpeech();
      stopListening();
    } else {
      // Click 1: Active mode!
      isActiveRef.current = true;
      setIsActive(true);

      // Phase 2 Fix: Warm up / Resume Web Audio AudioContext on user gesture
      const ctx = getOrCreateAudioContext();
      if (ctx && ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }

      // Phase 1 Fix: Prime mic permission on user gesture once, but do NOT hold
      // a live recording stream during speech so Android hardware stays in clean STREAM_MUSIC mode!
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia && !hasMicPermissionRef.current) {
        navigator.mediaDevices
          .getUserMedia({ audio: true })
          .then((stream) => {
            hasMicPermissionRef.current = true;
            // Stop tracks immediately so Android does NOT switch into phone call mode
            stream.getTracks().forEach((track) => track.stop());
          })
          .catch((err) => {
            console.warn("[Pooja Copilot] Mic permission notice:", err);
          });
      }

      // Delivers complete sequential information of the page without skipping (Phase 4):
      // 1. Is page me kya hai? (Overview)
      // 2. Ise kaise step-by-step use karna hai? (How To Use)
      // 3. Board exam me kya fayda hoga? (Benefits)
      startSequentialBriefing();
    }
  };

  return (
    <div
      ref={dragContainerRef}
      style={
        position
          ? {
              left: `${position.x}px`,
              top: `${position.y}px`,
              right: "auto",
              bottom: "auto",
            }
          : undefined
      }
      className={`absolute z-40 select-none touch-none ${
        !position ? (floatingClassName || "bottom-6 right-4 sm:bottom-6 sm:right-5") : ""
      }`}
    >
      {/* PURE VOICE AI AGENT: ZERO BOX / ZERO POPUP / ZERO OVERLAY */}
      {/* 1 CLICK ME ACTIVE, 1 CLICK ME CLOSE */}
      <button
        type="button"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onClick={handleToggleActive}
        onDoubleClick={handleResetPosition}
        title={
          isDragging
            ? "Dragging Pooja Ma'am..."
            : isSpeaking
            ? "Pooja Ma'am is speaking · Tap to interrupt & ask doubt · Double-tap to reset"
            : isActive
            ? "Pooja Ma'am is listening · Tap to close/mute · Double-tap to reset"
            : "Tap to activate Pooja Ma'am voice guide · Drag anywhere"
        }
        className={`group relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr from-[#1E1B4B] via-[#796AEF] to-[#10B981] p-[2.5px] transition-all duration-200 select-none touch-none cursor-pointer ${
          isDragging
            ? "cursor-grabbing scale-105 shadow-2xl shadow-[#796AEF]/60 ring-4 ring-[#796AEF]/50"
            : isActive
            ? "ring-4 ring-emerald-400 shadow-2xl shadow-[#10B981]/50 scale-105"
            : "shadow-xl shadow-[#796AEF]/35 hover:shadow-2xl hover:shadow-[#796AEF]/50 active:scale-90"
        }`}
      >
        {/* Ambient Glowing Aura Ring */}
        <div
          className={`absolute -inset-1 rounded-full bg-gradient-to-r from-[#796AEF] via-purple-400 to-[#10B981] blur-[4px] transition-opacity ${
            isDragging || isActive ? "opacity-100" : "opacity-70 group-hover:opacity-100 animate-pulse"
          }`}
        />

        {/* Live Acoustic Soundwave Concentric Ripples when speaking */}
        {isActive && isSpeaking && (
          <>
            <div className="absolute -inset-2.5 rounded-full border-2 border-[#796AEF] opacity-75 animate-ping pointer-events-none" />
            <div className="absolute -inset-4 rounded-full border-2 border-[#10B981] opacity-60 animate-pulse pointer-events-none" />
          </>
        )}

        {/* Live Listening Acoustic Ripple when listening */}
        {isActive && !isSpeaking && isListening && (
          <>
            <div className="absolute -inset-2 rounded-full border-2 border-rose-500 opacity-80 animate-ping pointer-events-none" />
            <div className="absolute -inset-3.5 rounded-full border border-rose-400 opacity-60 animate-pulse pointer-events-none" />
          </>
        )}

        {/* Inner Avatar Container */}
        <div className="relative w-full h-full rounded-full bg-[#1B1746] flex items-center justify-center overflow-hidden border border-white/20">
          <span
            className={`text-2xl sm:text-3xl select-none transform transition-transform pointer-events-none ${
              isDragging
                ? "scale-115 rotate-3"
                : isSpeaking
                ? "scale-110 animate-bounce"
                : isListening
                ? "scale-105"
                : "group-hover:scale-110"
            }`}
          >
            👩‍🏫
          </span>

          {/* Online / Active Status Dot */}
          <div
            className={`absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full border-2 border-white flex items-center justify-center pointer-events-none ${
              isActive ? (isListening ? "bg-rose-500" : "bg-[#10B981]") : "bg-[#10B981]"
            }`}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
          </div>

          {/* Top Status Icon Pill (Audio / Mic / Thinking indicator on avatar) */}
          {isActive && (
            <div
              className={`absolute top-0 right-0 w-4 h-4 rounded-full text-white flex items-center justify-center border border-white text-[9px] pointer-events-none shadow-xs ${
                isLoading
                  ? "bg-amber-500 animate-pulse"
                  : isSpeaking
                  ? "bg-[#796AEF] animate-pulse"
                  : isListening
                  ? "bg-rose-500 animate-pulse"
                  : "bg-emerald-600"
              }`}
            >
              {isLoading ? (
                <Sparkles className="w-2.5 h-2.5 animate-spin" />
              ) : isSpeaking ? (
                <Volume2 className="w-2.5 h-2.5" />
              ) : isListening ? (
                <Mic className="w-2.5 h-2.5" />
              ) : (
                <Sparkles className="w-2.5 h-2.5" />
              )}
            </div>
          )}
        </div>
      </button>
    </div>
  );
};

export default PoojaFloatingCopilot;
