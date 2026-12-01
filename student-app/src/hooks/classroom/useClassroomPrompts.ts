import { useState, useRef, useEffect, useMemo, type FormEvent } from "react";
import { useClassroomPedagogyHandshake } from "./useClassroomPedagogyHandshake";
import { useStudentDoubtDetector } from "./useStudentDoubtDetector";

interface UseClassroomPromptsProps {
  state: string;
  teachingPhase: string;
  userVolume: number;
  userTranscript: { text?: string };
  cherryTranscript: { text?: string; id?: string };
  injectPromptText: (text: string) => void;
  addToast: (message: string, type: "info" | "success" | "error") => void;
  activeTopicIndex?: number;
  totalTopics?: number;
  isOpenBoard?: boolean;
  isExplainer?: boolean;
  customBoardContent?: string;
  cherryVolume?: number;
}

export function useClassroomPrompts({
  state,
  teachingPhase,
  userVolume,
  userTranscript,
  cherryTranscript,
  injectPromptText,
  addToast,
  activeTopicIndex,
  totalTopics = 1,
  isOpenBoard = false,
  isExplainer = false,
  customBoardContent,
  cherryVolume = 0,
}: UseClassroomPromptsProps) {
  // Dialogue History state
  const [dialogueHistory, setDialogueHistory] = useState<Array<{ id: string; sender: "user" | "cherry"; text: string }>>([]);
  const [typedInput, setTypedInput] = useState("");

  // ASR Live Dialogue Sync Logic
  useEffect(() => {
    if (cherryTranscript.text && cherryTranscript.text.trim() && cherryTranscript.id) {
      setDialogueHistory((prev) => {
        const index = prev.findIndex((item) => item.id === cherryTranscript.id);
        if (index !== -1) {
          const next = [...prev];
          next[index] = { ...next[index], text: cherryTranscript.text! };
          return next;
        } else {
          return [
            ...prev,
            { id: cherryTranscript.id!, sender: "cherry", text: cherryTranscript.text! },
          ];
        }
      });
    }
  }, [cherryTranscript.text, cherryTranscript.id]);

  // Client-side VAD Silence Detection Effect for Phase 1 (Intro Poll), Phase 3 (Example Calculation), and Phase 4 (Doubt / Q&A)
  const hasTriggeredSilenceProbeRef = useRef(false);
  const hasTriggeredIntroSilenceRef = useRef(false);
  const hasTriggeredExampleSilenceRef = useRef(false);
  const hasTriggeredExplainerAdvanceRef = useRef(false);
  const lastActiveTopicForAdvanceRef = useRef<number | undefined>(activeTopicIndex);

  useEffect(() => {
    // Reset triggers on phase or topic transition
    if (teachingPhase !== "doubt") hasTriggeredSilenceProbeRef.current = false;
    if (teachingPhase !== "intro") hasTriggeredIntroSilenceRef.current = false;
    if (teachingPhase !== "example") hasTriggeredExampleSilenceRef.current = false;
    if (activeTopicIndex !== lastActiveTopicForAdvanceRef.current) {
      lastActiveTopicForAdvanceRef.current = activeTopicIndex;
      hasTriggeredExplainerAdvanceRef.current = false;
    }
    if (state === "speaking") {
      hasTriggeredExplainerAdvanceRef.current = false;
    }

    // Only allow auto-progression if Cherry has already spoken in this session
    const hasCherrySpoken =
      dialogueHistory.some((item) => item.sender === "cherry") ||
      (cherryTranscript.text && cherryTranscript.text.trim().length > 25);

    // In Explainer Mode: Provide a natural, gentle Socratic nudge after 12s of student hesitation,
    // encouraging them to ask doubts or confirm clarity, eliminating classroom deadlocks!
    if (isExplainer) {
      if (
        hasCherrySpoken &&
        (state === "listening" || state === "idle") &&
        !hasTriggeredExplainerAdvanceRef.current &&
        userVolume < 0.08
      ) {
        const explainerTimer = setTimeout(() => {
          if (
            (state === "listening" || state === "idle") &&
            !hasTriggeredExplainerAdvanceRef.current &&
            userVolume < 0.08
          ) {
            hasTriggeredExplainerAdvanceRef.current = true;
            console.log("[Client VAD] Explainer Socratic silence probe triggered after 12s of student silence.");
            injectPromptText(
              "[SYSTEM_EVENT: EXPLAINER_SILENCE_NUDGE]: Student has been listening quietly for 12 seconds. Speak ONLY 1 gentle, encouraging Hinglish line: 'Beta, kya ye point crystal clear hai ya koi doubt hai? Agar clear hai toh bas boliye—haan clear hai, aur hum agle section par chalenge!' and yield turn immediately."
            );
          }
        }, 12000);
        return () => clearTimeout(explainerTimer);
      }
      return;
    }

    // Intro Phase Silence Nudge: triggers AT MOST ONCE after 14s of student hesitation on poll (Non-explainer modes)
    if (
      teachingPhase === "intro" &&
      hasCherrySpoken &&
      (state === "listening" || state === "idle") &&
      !hasTriggeredIntroSilenceRef.current
    ) {
      const introTimer = setTimeout(() => {
        if (
          teachingPhase === "intro" &&
          (state === "listening" || state === "idle") &&
          !hasTriggeredIntroSilenceRef.current &&
          userVolume < 0.08
        ) {
          hasTriggeredIntroSilenceRef.current = true;
          console.log("[Client VAD] Single 14s silence nudge triggered for Intro phase.");
          if (isOpenBoard) {
            injectPromptText(
              "[SYSTEM_EVENT: OPEN_BOARD_STUDENT_SILENT]: Student is thinking what to ask or solve. Speak ONLY 1 warm line: 'Beta, koi bhi topic, formula, derivation, ya numerical problem seekhna ho to seedhe boliye, main blackboard par step-by-step samjhaungi!' and yield turn immediately."
            );
          } else {
            injectPromptText(
              "[SYSTEM_EVENT: STUDENT_POLL_SILENT_NUDGE]: Student is considering the poll dilemma. STRICT RULE: DO NOT repeat your greeting, topic intro, or curiosity story! Speak ONLY this 1 gentle line: 'Arrey sankoch mat karo beta, bas ek andaza lagao—Option A ya Option B?' and yield turn immediately."
            );
          }
        }
      }, 14000);
      return () => clearTimeout(introTimer);
    }

    // Phase 3 Example Silence Probe: encourages student if computing or hesitating during numerical calculation
    if (teachingPhase === "example" && (state === "listening" || state === "idle") && !hasTriggeredExampleSilenceRef.current) {
      if (userVolume > 0.08) {
        hasTriggeredExampleSilenceRef.current = false;
        return;
      }
      const exampleTimer = setTimeout(() => {
        if (
          teachingPhase === "example" &&
          (state === "listening" || state === "idle") &&
          !hasTriggeredExampleSilenceRef.current &&
          userVolume < 0.08
        ) {
          hasTriggeredExampleSilenceRef.current = true;
          console.log("[Client VAD] 10s Silence detected in Example phase. Triggering calculation assist prompt.");
          injectPromptText(
            "[SYSTEM_EVENT: STUDENT_CALCULATION_SILENT_10_SEC]: Student is thinking or solving the numerical problem. Give a short, encouraging 1-line hint on the calculation or values and wait warmly for their answer!"
          );
        }
      }, 10000);
      return () => clearTimeout(exampleTimer);
    }

    // Doubt Phase Silence Probe (encourages student if stuck for 10 seconds during Q&A)
    if (teachingPhase === "doubt" && (state === "listening" || state === "idle") && !hasTriggeredSilenceProbeRef.current) {
      if (userVolume > 0.08) {
        hasTriggeredSilenceProbeRef.current = false;
        return;
      }
      const timer = setTimeout(() => {
        if (
          teachingPhase === "doubt" &&
          (state === "listening" || state === "idle") &&
          !hasTriggeredSilenceProbeRef.current &&
          userVolume < 0.08
        ) {
          hasTriggeredSilenceProbeRef.current = true;
          console.log("[Client VAD] 10s Silence detected in Doubt phase. Triggering gentle probe prompt.");
          injectPromptText("[SYSTEM_EVENT: STUDENT_SILENT_7_SEC]");
        }
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [
    teachingPhase,
    state,
    userVolume,
    injectPromptText,
    dialogueHistory,
    cherryTranscript.text,
    isExplainer,
    activeTopicIndex,
    totalTopics,
    isOpenBoard,
  ]);

  // Socratic Pedagogy Handshakes, Doubt Escalations & Phase 5 Active Retrieval Practice
  useClassroomPedagogyHandshake({
    sessionState: state,
    teachingPhase,
    userTranscript,
    activeTopicIndex,
    totalTopics,
    injectPromptText,
    isExplainer,
    cherryVolume,
  });

  // Real-time Student Doubt Query Classifier and Blackboard Memory Recall Hook (Phase 3)
  useStudentDoubtDetector({
    sessionState: state,
    userTranscript,
    teachingPhase,
    customBoardContent,
    injectPromptText,
    addToast,
  });


  const handleSendPromptText = (e: FormEvent) => {
    e.preventDefault();
    if (!typedInput.trim()) return;
    const safeMsgId = "student_typed_" + Math.random().toString(36).substring(2, 11) + Date.now().toString(36);
    setDialogueHistory((prev) => [...prev, { id: safeMsgId, sender: "user", text: typedInput }]);
    injectPromptText(typedInput);
    addToast(`Prompt sent to Cherry Ma'am!`, "success");
    setTypedInput("");
  };

  const studentAskedForWritingOrDrawing = useMemo(() => {
    const keywords = [
      "write", "draw", "sketch", "diagram", "plot", "graph", "formula", "equation", "solve",
      "calculate", "show me", "explain on board", "table", "chart", "figure", "visualize", "illustrate", "derive",
      "likh", "likho", "likhiye", "bana", "banao", "banaye", "draw karo", "solve karo", "dikhao", "dikhaye", "diagram banao", "graph banao", "figure banao", "board pe",
    ];
    const textToCheck = (userTranscript?.text || dialogueHistory.filter((i) => i.sender === "user").slice(-1)[0]?.text || "").toLowerCase();
    return keywords.some((kw) => textToCheck.includes(kw));
  }, [dialogueHistory, userTranscript?.text]);

  // Listen for interactive blackboard Gut-Check poll selections
  useEffect(() => {
    const handlePollSelect = (e: Event) => {
      const customEvent = e as CustomEvent<{ optionId: string; text: string }>;
      if (!customEvent.detail) return;
      const { optionId, text } = customEvent.detail;
      const prompt = `[STUDENT_POLL_ANSWER]: Option ${optionId}: ${text}. Validate my prediction choice warmly without false praise, announce the topic heading, call setTeachingState(phase='concept'), call updateWhiteboard to write the complete Phase 2 chalkboard notes starting cleanly with '# [Topic Title]', and seamlessly begin decoding line-by-line without stopping into dead silence!`;
      const isLive = state !== "disconnected" && state !== "connecting" && state !== "error";
      if (isLive) {
        injectPromptText(prompt);
        addToast(`Choice locked: Option ${optionId}! 🎯`, "success");
      }
    };

    window.addEventListener("socratic_poll_select", handlePollSelect);
    return () => window.removeEventListener("socratic_poll_select", handlePollSelect);
  }, [state, injectPromptText, addToast]);

  const latestSpeechText = cherryTranscript.text || (dialogueHistory.filter((item) => item.sender === "cherry").slice(-1)[0]?.text || "");

  const handleSelectPrompt = (promptText: string) => {
    const isLive = state !== "disconnected" && state !== "connecting" && state !== "error";
    if (isLive) {
      injectPromptText(promptText);
      addToast(`Sending query: "${promptText}"`, "info");
    } else {
      addToast(`To ask Cherry Ma'am, read aloud: "${promptText}" or connect the live session first!`, "info");
    }
  };

  const getSubTitleText = () => {
    const subtitles: Record<string, string> = {
      disconnected: "Class is at recess. Wake up Cherry Ma'am to start studying! 🤓🎒",
      connecting: "Cherry Ma'am is preparing today's sassy lesson slides... Brief moment... ☕📝",
      idle: "Ask anything—Maths, Physics formulas, or poetic classics! 📐✨",
      listening: "Tell me your query... I'm listening like an incredibly smart friend! 🧠👂",
      speaking: "Listen closely, I'm delivering some effortless intellect! 🎙️🌟",
      error: "Oops student, class network dropped. Let's hit reconnect... 💔🔌",
    };
    return subtitles[state] || "Connected and ready to learn.";
  };

  return {
    dialogueHistory,
    setDialogueHistory,
    typedInput,
    setTypedInput,
    handleSendPromptText,
    studentAskedForWritingOrDrawing,
    latestSpeechText,
    handleSelectPrompt,
    getSubTitleText,
  };
}
