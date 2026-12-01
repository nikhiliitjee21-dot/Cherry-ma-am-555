import { useState, useEffect, useRef } from "react";
import { fetchWithKeyFailover } from "../../utils/geminiKeyStorage";
import {
  PerformanceAnalytics,
  SentimentInfo,
  ChatMessage,
} from "./types";

interface UseCounselorStateProps {
  studentName: string;
  grade: string;
  subject: string;
  board?: string;
  mediumOfLearning?: string;
  analytics?: PerformanceAnalytics;
  onStartVoiceCall?: (initialTopic?: string) => void;
}

export function useCounselorState({
  studentName,
  grade,
  subject,
  board = "CBSE",
  mediumOfLearning = "Hinglish",
  analytics,
  onStartVoiceCall,
}: UseCounselorStateProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showBreathingModal, setShowBreathingModal] = useState<boolean>(false);
  const [breathingTriggerReason, setBreathingTriggerReason] = useState<string>("Mindset & Stress Reset");
  const [promptCategory, setPromptCategory] = useState<"topics" | "moods">("topics");
  const [currentMood, setCurrentMood] = useState<SentimentInfo>({
    mood: "calm",
    moodLabel: "Calm & In Flow 😌",
    stressLevel: "low",
    frustrationLevel: "low",
    requiresBreathing: false,
    actionTip: "Paced revision & error analysis keep your confidence high!",
  });

  const chatContainerRef = useRef<HTMLDivElement>(null);

  const stats = analytics || {
    conceptClarity: 78,
    theoreticalCore: 82,
    calculationPrecision: 65,
    formulaRecall: 70,
    socraticStamina: 85,
    strengths: [{ concept: "Core Definitions", category: "Theoretical Core" }],
    growths: [
      {
        concept: "Calculation Step Precision",
        category: "Calculations",
        explanation: "Avoid rushing algebraic sign transpositions.",
      },
    ],
  };

  const metrics = [
    { name: "Concept Clarity", score: stats.conceptClarity, key: "conceptClarity", icon: "🧠" },
    { name: "Theoretical Core", score: stats.theoreticalCore, key: "theoreticalCore", icon: "📚" },
    { name: "Calculation Precision", score: stats.calculationPrecision, key: "calculationPrecision", icon: "🧮" },
    { name: "Formula Recall", score: stats.formulaRecall, key: "formulaRecall", icon: "⚡" },
    { name: "Socratic Stamina", score: stats.socraticStamina, key: "socraticStamina", icon: "🔥" },
  ].sort((a, b) => a.score - b.score);

  const lowestMetric = metrics[0];
  const highestMetric = [...metrics].sort((a, b) => b.score - a.score)[0];

  useEffect(() => {
    const firstName = studentName ? studentName.split(" ")[0] : "Friend";
    const initialGreeting: ChatMessage = {
      id: "init-1",
      sender: "kiara",
      text:
        `Namaste ${firstName}! 🌸 I'm **Kiara**, your personal AI Mindset & Academic Success Counselor!\n\n` +
        `I've reviewed your **Performance Analytics Hub** for **${subject} (${grade} • ${board})**:\n` +
        `• 🌟 **Highest Strength**: ${stats.strengths[0]?.concept || highestMetric.name} (${highestMetric.score}%)\n` +
        `• 🎯 **Priority Growth Focus**: ${lowestMetric.name} is at **${lowestMetric.score}%**.\n\n` +
        `I am here to guide you with:\n` +
        `1. 🧘 **Exam Anxiety & Stress Shield**: Stay relaxed, confident, and burnout-free.\n` +
        `2. 📅 **Personalized 24H Study Timetable**: Custom routine for your school schedule.\n` +
        `3. 💡 **Memory Hacks & Mnemonics**: Tricks to remember tough formulas & definitions permanently.\n` +
        `4. 🎯 **Scoring Strategy**: Proven steps to achieve 95%+ in ${subject}.\n\n` +
        `Aaj padhai me kaisa feel kar rahe ho? Feel free to ask anything or choose a topic below! ✨`,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages([initialGreeting]);
  }, [studentName, grade, subject, board]);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const queryText = (textToSend || inputText).trim();
    if (!queryText || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: queryText,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText("");
    setIsLoading(true);

    try {
      const history = messages.slice(-8).map((m) => ({
        role: m.sender === "user" ? "user" : "model",
        text: m.text,
      }));

      const response = await fetchWithKeyFailover("/api/counselor-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userMessage: queryText,
          studentName,
          grade,
          subject,
          board,
          mediumOfLearning,
          performanceData: stats,
          chatHistory: history,
        }),
      });

      if (!response.ok) throw new Error("Counselor service error");

      const resData = await response.json();
      if (resData.success && resData.reply) {
        if (resData.sentiment) {
          setCurrentMood(resData.sentiment);
          if (resData.sentiment.requiresBreathing) {
            setBreathingTriggerReason(resData.sentiment.moodLabel || "Stress Relief Reset");
          }
        }

        const kiaraMsg: ChatMessage = {
          id: `kiara-${Date.now()}`,
          sender: "kiara",
          text: resData.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          sentiment: resData.sentiment,
        };
        setMessages((prev) => [...prev, kiaraMsg]);
      } else {
        throw new Error("Invalid response");
      }
    } catch (err) {
      console.error("Kiara Counselor error:", err);
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: "kiara",
        text: `Network check kijiye! 😅 Don't worry, ek baar phir try karein. Kiara is always here to guide you! 🌸`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartLiveDiscussion = (messageText: string) => {
    const cleanSnippet = messageText
      .replace(/[*#_`~]/g, "")
      .replace(/\[.*?\]\(.*?\)/g, "")
      .replace(/https?:\/\/\S+/g, "")
      .replace(/\s+/g, " ")
      .trim();

    const shortContext =
      cleanSnippet.length > 250 ? cleanSnippet.substring(0, 250).trim() + "..." : cleanSnippet;

    const topicPrompt = `Kiara, aapne chat me mujhe ye advice di: "${shortContext}". Mujhe is baare me aapse live voice me discuss karna hai, please mujhe detail me samjhaiye aur guide kijiye!`;

    if (onStartVoiceCall) {
      onStartVoiceCall(topicPrompt);
    }
  };

  const copyToClipboard = (text: string, msgId: string) => {
    const clean = text.replace(/[*#_`~]/g, "");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(clean).catch(() => {});
    }
    setCopiedId(msgId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const quickPrompts = [
    { emoji: "🧘", label: "Exam Anxiety & Phobia", prompt: `Mujhe exams ki wajah se stress aur fear ho raha hai. Is fear ko overcome karne ke simple psychological tips do.` },
    { emoji: "📅", label: "My Daily Study Routine", prompt: `Mera grade ${grade} (${board}) hai. Mujhe ek balanced 24-hour study routine aur timetable bana kar do.` },
    { emoji: "⏱️", label: "25-Min Pomodoro Sprint", prompt: `Kiara, mujhe ek active 25-minute Pomodoro focus study sprint plan karke do jisme distraction bilkul zero ho aur deep focus bana rahe.` },
    { emoji: "💡", label: "Formula & Concept Mnemonics", prompt: `Mujhe ${subject} ke tough formulas aur definitions yaad rakhne ki funny aur easy mnemonic tricks batao.` },
    { emoji: "📊", label: `Improve My ${lowestMetric.name}`, prompt: `Mera ${lowestMetric.name} abhi ${lowestMetric.score}% par hai. Ise 90%+ tak elevate karne ka exact step-by-step plan batao.` },
    { emoji: "🎯", label: "Paper Attempt Strategy", prompt: `Exam hall me question paper kis order me attempt karna chahiye taaki time manage ho aur silly errors zero ho?` },
  ];

  return {
    messages,
    inputText,
    setInputText,
    isLoading,
    copiedId,
    showBreathingModal,
    setShowBreathingModal,
    breathingTriggerReason,
    setBreathingTriggerReason,
    promptCategory,
    setPromptCategory,
    currentMood,
    setCurrentMood,
    chatContainerRef,
    quickPrompts,
    handleSendMessage,
    handleStartLiveDiscussion,
    copyToClipboard,
  };
}
