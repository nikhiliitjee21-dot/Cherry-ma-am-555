import React, { useState, useEffect, useRef } from "react";
import { fetchWithKeyFailover } from "../../utils/geminiKeyStorage";
import { ChatMessage } from "./types";

interface UseProblemGuideChatProps {
  studentName: string;
  grade: string;
  subject?: string;
  board?: string;
  mediumOfLearning?: string;
  addToast: (msg: string, type: "success" | "error" | "info") => void;
}

export function useProblemGuideChat({
  studentName,
  grade,
  subject = "Mathematics",
  board = "CBSE",
  mediumOfLearning = "Hinglish",
  addToast,
}: UseProblemGuideChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);

  const [taraVoiceModalOpen, setTaraVoiceModalOpen] = useState(false);
  const [activeVoiceReplyContext, setActiveVoiceReplyContext] = useState("");
  const [activeVoiceProblemText, setActiveVoiceProblemText] = useState("");
  const [rawImageForCrop, setRawImageForCrop] = useState<string | null>(null);
  const [persistedImage, setPersistedImage] = useState<{ base64: string; mimeType: string } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  const storageKey = `cherry_guide_chat_${grade}_${subject || "general"}`;
  const imgStorageKey = `cherry_guide_img_${grade}_${subject || "general"}`;

  // Cleanup speech synthesis on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    const firstName = studentName ? studentName.split(" ")[0] : "Student";
    const subjectTitle = subject || "Mathematics & Science";
    const defaultGreeting: ChatMessage = {
      id: "init-guide-1",
      sender: "ai",
      text:
        `Namaste ${firstName}! 🧭 Welcome to **Problem Guide (गाइड)**!\n\n` +
        `Main hoon aapki **Tara Ma'am (तारा मैम)**, an interactive Socratic Guide for **${subjectTitle}** (Maths, Physics & Chemistry Numericals) for **${grade} (${board})**.\n\n` +
        `### 🎯 How this Guide works:\n` +
        `1. 📸 **Upload photo** or ✍️ **Type** your numerical / analytical question.\n` +
        `2. 🔍 **Problem Breakdown**: I will first deconstruct the question (**Given Values**, **To Find**, & **Core Concept**) so you understand the problem 100%!\n` +
        `3. 🚀 **Try Solving**: Then you attempt to solve it.\n` +
        `4. 🔄 **Update Me**:\n` +
        `   - Agar solve ho gaya: Mujhe batao, main useful **Pro-Tips & Exam Instructions** dungi! 🎉\n` +
        `   - Agar nahi hua: Main direct answer nahi balki **Step-by-Step Guidance & Micro-hints** dungi jisse aap khud solve kar sako! 💡\n` +
        `5. 🎙️ **Live Voice Discussion**: Kisi bhi step par mere reply ke niche **Speaker (🎙️ Live Discuss)** icon click karke aap direct mujhse real-time bolkar guidance le sakte hain!\n\n` +
        `Aapka numerical / question kya hai? Photo upload karein ya niche type karein! ✨`,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    try {
      const cached = localStorage.getItem(storageKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
          const cachedImg = localStorage.getItem(imgStorageKey);
          if (cachedImg) {
            try {
              setPersistedImage(JSON.parse(cachedImg));
            } catch {}
          }
          return;
        }
      }
    } catch (e) {
      console.warn("[Problem Guide] Error loading cached chat:", e);
    }

    setMessages([defaultGreeting]);
  }, [studentName, grade, board, subject]);

  // Persist messages to localStorage whenever they change
  useEffect(() => {
    if (messages.length > 0 && typeof window !== "undefined") {
      try {
        localStorage.setItem(storageKey, JSON.stringify(messages));
      } catch (e) {
        console.warn("[Problem Guide] Failed saving chat to localStorage:", e);
      }
    }
  }, [messages, storageKey]);

  // Persist original problem image to localStorage whenever it changes
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        if (persistedImage) {
          localStorage.setItem(imgStorageKey, JSON.stringify(persistedImage));
        } else {
          localStorage.removeItem(imgStorageKey);
        }
      } catch (e) {
        console.warn("[Problem Guide] Failed saving image to localStorage:", e);
      }
    }
  }, [persistedImage, imgStorageKey]);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleGallerySelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 10 * 1024 * 1024) {
        addToast("Please select an image smaller than 10MB.", "error");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result as string;
        setImagePreview(dataUrl);
        setSelectedImage(file);
        addToast("Problem photo attached from gallery! 🖼️", "success");
      };
      reader.readAsDataURL(file);
      e.target.value = "";
    }
  };

  const handleCameraSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 10 * 1024 * 1024) {
        addToast("Please capture an image smaller than 10MB.", "error");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setRawImageForCrop(reader.result as string);
      };
      reader.readAsDataURL(file);
      e.target.value = "";
    }
  };

  const handleCropComplete = (croppedDataUrl: string, croppedFile: File) => {
    setImagePreview(croppedDataUrl);
    setSelectedImage(croppedFile);
    setRawImageForCrop(null);
    addToast("Problem photo cropped & attached! 📸", "success");
  };

  const handleCropCancel = () => {
    setRawImageForCrop(null);
  };

  const removeAttachedImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    if (cameraInputRef.current) cameraInputRef.current.value = "";
  };

  const handleSendMessage = async (
    textToSend?: string,
    imageOverride?: { base64: string; mimeType: string; previewUrl: string }
  ) => {
    const queryText = (textToSend !== undefined ? textToSend : inputText).trim();
    if ((!queryText && !selectedImage && !imageOverride) || isLoading) return;

    let base64Data: string | undefined = undefined;
    let mimeType: string | undefined = undefined;
    let previewToDisplay: string | undefined = undefined;

    if (imageOverride) {
      base64Data = imageOverride.base64;
      mimeType = imageOverride.mimeType;
      previewToDisplay = imageOverride.previewUrl;
      setPersistedImage((prev) => prev || { base64: base64Data!, mimeType: mimeType! });
    } else if (imagePreview) {
      base64Data = imagePreview.split(",")[1];
      mimeType = selectedImage?.type || "image/jpeg";
      previewToDisplay = imagePreview;
      setPersistedImage({ base64: base64Data, mimeType });
    }

    const defaultText = imageOverride
      ? "Tara Ma'am, kripya mera ye rough work / calculation check karke batayein ki mere steps sahi hain ya nahi? ✍️"
      : "Please guide me on the attached numerical question.";

    const userMsg: ChatMessage = {
      id: `user-guide-${Date.now()}`,
      sender: "user",
      text: queryText || defaultText,
      imagePreview: previewToDisplay,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setSelectedImage(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    setIsLoading(true);

    try {
      const isSlash = queryText.trim().toLowerCase().startsWith("/insight") || queryText.trim().toLowerCase().startsWith("/infographic");

      let replyText = "";
      if (isSlash) {
        const slashRes = await fetchWithKeyFailover("/api/chat/slash-command", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: queryText,
            subject,
            grade,
            fileBase64: base64Data,
            fileMimeType: mimeType,
          }),
        });

        if (!slashRes.ok) throw new Error("Slash command service error");
        const slashJson = await slashRes.json();
        const data = slashJson.data;

        if (data.command === "insight") {
          replyText = data.markdown || `### 💡 Chapter Insights: ${data.topic}\n\n${data.keyTakeaways?.join("\n• ")}`;
        } else {
          replyText = `🎨 **One-Page Infographic Poster Synthesized for ${data.topic}!**\n\nAap **Visual Cheat Sheet** tab ya Syllabus Desk par jakar iska complete high-density visual poster open kar sakte hain.`;
        }
      } else {
        const history = messages
          .filter((m) => m.id !== "init-guide-1" && !m.id.startsWith("err-guide-"))
          .slice(-10)
          .map((m) => ({
            role: m.sender === "user" ? "user" : "model",
            text: m.text,
          }));

        const res = await fetchWithKeyFailover("/api/problem-guide", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userMessage: queryText,
            imageBase64: base64Data,
            mimeType,
            persistedImageBase64: persistedImage?.base64,
            persistedMimeType: persistedImage?.mimeType,
            studentName,
            grade,
            subject,
            board,
            mediumOfLearning,
            chatHistory: history,
          }),
        });

        if (!res.ok) throw new Error("Problem guide service error");
        const data = await res.json();
        if (data.success && data.reply) {
          replyText = data.reply;
        } else {
          throw new Error("Invalid response format");
        }
      }

      if (replyText) {
        const aiMsg: ChatMessage = {
          id: `ai-guide-${Date.now()}`,
          sender: "ai",
          text: replyText,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages((prev) => [...prev, aiMsg]);
        addToast("Problem guide updated! 🧭", "success");
      } else {
        throw new Error("Invalid response format");
      }
    } catch (err: any) {
      console.error("Problem Guide error:", err);
      const errorMsg: ChatMessage = {
        id: `err-guide-${Date.now()}`,
        sender: "ai",
        text: `Network issue aa gaya hai! 😅 Please ek baar try-again karein ya question dobara bhejein. Problem Guide is ready! 🧭`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, errorMsg]);
      addToast("Failed to get response from Problem Guide", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string, msgId: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(msgId);
    addToast("Text copied to clipboard! 📋", "success");
    setTimeout(() => setCopiedId(null), 2500);
  };

  const clearChat = () => {
    const firstName = studentName ? studentName.split(" ")[0] : "Student";
    setPersistedImage(null);
    try {
      localStorage.removeItem(storageKey);
      localStorage.removeItem(imgStorageKey);
    } catch (e) {
      console.warn("[Problem Guide] Error clearing cached chat:", e);
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingMessageId(null);
    setMessages([
      {
        id: `init-guide-${Date.now()}`,
        sender: "ai",
        text: `Chat cleared! Ready for your next numerical problem, ${firstName}! 🧭\n\nUpload a new question photo or type it below!`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
    addToast("Chat history reset", "info");
  };

  const handleSpeechPlayback = (text: string, msgId: string) => {
    if (speakingMessageId === msgId) {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      setSpeakingMessageId(null);
      return;
    }

    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      addToast("Audio playback not supported on this browser", "error");
      return;
    }

    window.speechSynthesis.cancel();

    // Clean audio text from markdown, SVGs, LaTeX backslashes, and URLs
    const cleanAudioText = text
      .replace(/```[\s\S]*?```/g, "")
      .replace(/<svg[\s\S]*?<\/svg>/gi, "")
      .replace(/<[^>]+>/g, "")
      .replace(/\\(?:frac|sqrt|times|cdot|approx|pm|div|degree|theta|alpha|beta|pi|mu|lambda|sigma|Omega|ohm|text)/g, " ")
      .replace(/[*#_`~${}\\]/g, "")
      .replace(/https?:\/\/\S+/g, "")
      .replace(/\s+/g, " ")
      .trim();

    if (!cleanAudioText) {
      addToast("No audio text found to read", "info");
      return;
    }

    const utterance = new SpeechSynthesisUtterance(cleanAudioText);
    utterance.rate = 0.95;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(
      (v) =>
        v.lang.includes("hi-IN") ||
        v.lang.includes("en-IN") ||
        v.name.toLowerCase().includes("india") ||
        v.name.toLowerCase().includes("hindi")
    );
    if (preferredVoice) utterance.voice = preferredVoice;

    utterance.onend = () => setSpeakingMessageId(null);
    utterance.onerror = () => setSpeakingMessageId(null);

    setSpeakingMessageId(msgId);
    window.speechSynthesis.speak(utterance);
  };

  const handleStartTaraVoiceDiscussion = (replyText: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingMessageId(null);
    const latestUserMsg = [...messages].reverse().find((m) => m.sender === "user")?.text || "";
    setActiveVoiceReplyContext(replyText);
    setActiveVoiceProblemText(latestUserMsg);
    setTaraVoiceModalOpen(true);
  };

  const handleSendRoughWorkDrawing = async (dataUrl: string) => {
    if (!dataUrl || isLoading) return;
    const base64 = dataUrl.split(",")[1];
    const mimeType = "image/png";
    await handleSendMessage(
      "Tara Ma'am, kripya mera ye rough work / calculation check karke batayein ki mere steps sahi hain ya nahi? ✍️",
      {
        base64,
        mimeType,
        previewUrl: dataUrl,
      }
    );
  };

  return {
    messages,
    inputText,
    setInputText,
    selectedImage,
    imagePreview,
    isLoading,
    copiedId,
    speakingMessageId,
    taraVoiceModalOpen,
    setTaraVoiceModalOpen,
    activeVoiceReplyContext,
    activeVoiceProblemText,
    rawImageForCrop,
    fileInputRef,
    cameraInputRef,
    chatBottomRef,
    handleGallerySelect,
    handleCameraSelect,
    handleCropComplete,
    handleCropCancel,
    removeAttachedImage,
    handleSendMessage,
    handleSendRoughWorkDrawing,
    copyToClipboard,
    clearChat,
    handleSpeechPlayback,
    handleStartTaraVoiceDiscussion,
  };
}
