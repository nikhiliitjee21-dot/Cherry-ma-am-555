import { useState, useEffect, useRef } from "react";
import { RoutineSlot, RoutineProfile } from "./types";
import { DEFAULT_SLOTS } from "./defaultSlots";

const STORAGE_KEY = "cherry_kiara_interactive_routine_v1";

export function useSmartRoutine(subject: string = "Mathematics") {
  const [profile, setProfile] = useState<RoutineProfile>("school_day");
  const [slots, setSlots] = useState<RoutineSlot[]>(DEFAULT_SLOTS.school_day);
  const [showCustomizer, setShowCustomizer] = useState<boolean>(false);

  // Custom user inputs for dynamic routine recalculation
  const [schoolHours, setSchoolHours] = useState<string>("08:00 AM - 02:30 PM");
  const [targetFocusSubject, setTargetFocusSubject] = useState<string>(subject);
  const [dailyFocusGoalHrs, setDailyFocusGoalHrs] = useState<number>(3);

  // Pomodoro Focus Engine State
  const [isPomodoroActive, setIsPomodoroActive] = useState<boolean>(false);
  const [pomodoroMode, setPomodoroMode] = useState<"work" | "short_break" | "long_break">("work");
  const [timeLeftSec, setTimeLeftSec] = useState<number>(25 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [activeTaskTitle, setActiveTaskTitle] = useState<string>("Slot Focus Sprint");
  const [completedPomodoros, setCompletedPomodoros] = useState<number>(0);
  const [ambientSound, setAmbientSound] = useState<"none" | "alpha_wave" | "lofi_crackle" | "gentle_tick">("alpha_wave");
  const [isSoundMuted] = useState<boolean>(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const tickTimerRef = useRef<any>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.profile) setProfile(parsed.profile);
        if (Array.isArray(parsed.slots)) setSlots(parsed.slots);
        if (typeof parsed.completedPomodoros === "number") setCompletedPomodoros(parsed.completedPomodoros);
      }
    } catch (e) {
      console.warn("Could not load saved routine:", e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          profile,
          slots,
          completedPomodoros,
        })
      );
    } catch (e) {
      console.warn("Could not save routine:", e);
    }
  }, [profile, slots, completedPomodoros]);

  // Web Audio Ambient Synthesis
  const initAudio = () => {
    if (audioCtxRef.current) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;
      const gain = ctx.createGain();
      gain.gain.value = 0.08;
      gain.connect(ctx.destination);
      gainRef.current = gain;
    } catch (err) {
      console.warn("Web Audio not supported:", err);
    }
  };

  const stopAudio = () => {
    if (oscRef.current) {
      try {
        oscRef.current.stop();
        oscRef.current.disconnect();
      } catch (e) {}
      oscRef.current = null;
    }
    if (tickTimerRef.current) {
      clearInterval(tickTimerRef.current);
      tickTimerRef.current = null;
    }
  };

  const playCompletionChime = () => {
    try {
      initAudio();
      const ctx = audioCtxRef.current;
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(587.33, now); // D5
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.3); // A5
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.2);
    } catch (e) {}
  };

  // Pomodoro Timer Loop
  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && timeLeftSec > 0) {
      interval = setInterval(() => {
        setTimeLeftSec((prev) => prev - 1);
      }, 1000);
    } else if (timeLeftSec === 0 && isTimerRunning) {
      playCompletionChime();
      if (pomodoroMode === "work") {
        const newCount = completedPomodoros + 1;
        setCompletedPomodoros(newCount);
        if (newCount % 4 === 0) {
          setPomodoroMode("long_break");
          setTimeLeftSec(15 * 60);
        } else {
          setPomodoroMode("short_break");
          setTimeLeftSec(5 * 60);
        }
      } else {
        setPomodoroMode("work");
        setTimeLeftSec(25 * 60);
      }
      setIsTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timeLeftSec, pomodoroMode, completedPomodoros]);

  const updateAmbientAudio = () => {
    stopAudio();
    if (!isTimerRunning || isSoundMuted || ambientSound === "none") return;

    initAudio();
    const ctx = audioCtxRef.current;
    const gain = gainRef.current;
    if (!ctx || !gain) return;

    if (ambientSound === "alpha_wave") {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(432, ctx.currentTime);
      osc.connect(gain);
      osc.start();
      oscRef.current = osc;
    } else if (ambientSound === "gentle_tick") {
      tickTimerRef.current = setInterval(() => {
        try {
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const tickGain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(1200, now);
          tickGain.gain.setValueAtTime(0.04, now);
          tickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
          osc.connect(tickGain);
          tickGain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.04);
        } catch (e) {}
      }, 1000);
    }
  };

  useEffect(() => {
    updateAmbientAudio();
    return () => stopAudio();
  }, [isTimerRunning, isSoundMuted, ambientSound]);

  const handleToggleSlot = (id: string) => {
    setSlots((prev) =>
      prev.map((s) => (s.id === id ? { ...s, completed: !s.completed } : s))
    );
  };

  const handleStartSlotPomodoro = (slot: RoutineSlot) => {
    setActiveTaskTitle(slot.title);
    setPomodoroMode("work");
    setTimeLeftSec(25 * 60);
    setIsTimerRunning(true);
    setIsPomodoroActive(true);
  };

  const handleSelectProfile = (newProfile: RoutineProfile) => {
    setProfile(newProfile);
    setSlots(DEFAULT_SLOTS[newProfile]);
  };

  const handleRecalculateAdaptive = () => {
    const base = DEFAULT_SLOTS[profile];
    const updated = base.map((slot) => {
      if (slot.category === "school") {
        return {
          ...slot,
          time: schoolHours,
          title: `🏫 School & Coaching Hours (${schoolHours})`,
        };
      }
      if (slot.category === "focus" && slot.title.includes("Slot 1")) {
        return {
          ...slot,
          title: `⚡ Slot 1: Peak Focus (${targetFocusSubject})`,
          detail: `Toughest concepts & derivations for ${targetFocusSubject}. Deep cognitive session.`,
        };
      }
      return slot;
    });
    setSlots(updated);
    setShowCustomizer(false);
  };

  return {
    profile,
    slots,
    setSlots,
    showCustomizer,
    setShowCustomizer,
    schoolHours,
    setSchoolHours,
    targetFocusSubject,
    setTargetFocusSubject,
    dailyFocusGoalHrs,
    setDailyFocusGoalHrs,
    isPomodoroActive,
    setIsPomodoroActive,
    pomodoroMode,
    setPomodoroMode,
    timeLeftSec,
    setTimeLeftSec,
    isTimerRunning,
    setIsTimerRunning,
    activeTaskTitle,
    completedPomodoros,
    ambientSound,
    setAmbientSound,
    handleToggleSlot,
    handleStartSlotPomodoro,
    handleSelectProfile,
    handleRecalculateAdaptive,
  };
}
