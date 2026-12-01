import { useState, useEffect } from "react";
import { DetectedSentiment } from "./VoiceEmotionSensorCard";

export function useVoiceSentiment(userTranscriptText: string) {
  const [detectedSentiment, setDetectedSentiment] = useState<DetectedSentiment>({
    mood: "calm",
    label: "Calm & In Flow",
    emoji: "😌",
    stressLevel: "low",
    stressScore: 18,
    color: "#059669",
  });

  useEffect(() => {
    if (!userTranscriptText) return;
    const lower = userTranscriptText.toLowerCase();

    const isAnxious = /darr|anxiety|panic|tension|stress|scared|fear|phobia|blank|fail|dar lag|bura lag/i.test(lower);
    const isFrustrated = /frustrat|gussa|irritat|nahi ho raha|nahi ban raha|dimag kharab|galat ho raha|stuck|fasi hu|chidh/i.test(lower);
    const isFatigued = /thak gaya|thak gayi|sleepy|neend|tired|burnout|exhaust|bore/i.test(lower);
    const isMotivated = /topper|score|target|motivation|phod|crack|confident|ready|aasan hai/i.test(lower);

    if (isAnxious) {
      setDetectedSentiment({
        mood: "anxious",
        label: "Exam Anxiety Detected",
        emoji: "😰",
        stressLevel: "high",
        stressScore: 88,
        color: "#E11D48",
      });
    } else if (isFrustrated) {
      setDetectedSentiment({
        mood: "frustrated",
        label: "Study Frustration Detected",
        emoji: "😤",
        stressLevel: "high",
        stressScore: 92,
        color: "#DC2626",
      });
    } else if (isFatigued) {
      setDetectedSentiment({
        mood: "fatigued",
        label: "Mental Fatigue Detected",
        emoji: "🥱",
        stressLevel: "moderate",
        stressScore: 65,
        color: "#D97706",
      });
    } else if (isMotivated) {
      setDetectedSentiment({
        mood: "motivated",
        label: "High Motivation & Drive",
        emoji: "🚀",
        stressLevel: "low",
        stressScore: 12,
        color: "#059669",
      });
    }
  }, [userTranscriptText]);

  return { detectedSentiment, setDetectedSentiment };
}
