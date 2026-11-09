import { useState, useEffect, useRef, ChangeEvent } from "react";
import { fetchWithKeyFailover } from "../../utils/geminiKeyStorage";
import { ChatMessage, HomeworkFormat, HomeworkMakerProps } from "./homeworkTypes";
import { copyHomeworkSolution } from "./homeworkUtils";

export function useHomeworkChat({
  studentName,
  grade,
  subject,
  board = "CBSE",
  mediumOfLearning = "Hinglish",
  addToast,
}: HomeworkMakerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [homeworkFormat, setHomeworkFormat] = useState<HomeworkFormat>("auto");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const [showMenu, setShowMenu] = useState(false);
  const [rawImageForCrop, setRawImageForCrop] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Cleanup speech on unmount
  useEffect(() => {
    return () => {
      window.speechSynthesis?.cancel();
    };
  }, []);

  // Initial greeting message in WhatsApp format
  useEffect(() => {
    const firstName = studentName ? studentName.split(" ")[0] : "Student";
    const subjectPrefix = subject ? ` for **${subject}**` : "";
    const greetingMsg: ChatMessage = {
      id: "init-hw-1",
      sender: "ai",
      text: `Namaste ${firstName}! 📝 Welcome to **Home Work Maker**!\n\n` +
        `I am your dedicated AI Homework Assistant${subjectPrefix} for **${grade} (${board})**.\n\n` +
        `• 📸 **Upload a photo** of your homework question paper or textbook exercise.\n` +
        `• ✍️ **Type or paste** any question (${subject || "Maths, Science, SST, Hindi, English, EVS, CS, etc."}).\n` +
        `• 📓 **Notebook Ready Answers**: Get clean, step-by-step solutions formatted for your school copy!\n\n` +
        `Aapka aaj ka homework kis question ka hai? Upload photo or type below! ✨`,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages([greetingMsg]);
  }, [studentName, grade, board, subject]);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleGallerySelect = (e: ChangeEvent<HTMLInputElement>) => {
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
        addToast("Homework photo attached from gallery! 🖼️", "success");
      };
      reader.readAsDataURL(file);
      e.target.value = "";
    }
  };

  const handleCameraSelect = (e: ChangeEvent<HTMLInputElement>) => {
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
    addToast("Homework photo cropped & attached! 📸", "success");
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

  const handleSendMessage = async (textToSend?: string) => {
    const queryText = (textToSend || inputText).trim();
    if ((!queryText && !selectedImage) || isLoading) return;

    let base64Data: string | undefined = undefined;
    let mimeType: string | undefined = undefined;

    if (imagePreview) {
      base64Data = imagePreview.split(",")[1];
      mimeType = selectedImage?.type || "image/jpeg";
    }

    const userMsg: ChatMessage = {
      id: `user-hw-${Date.now()}`,
      sender: "user",
      text: queryText || "Please solve the question in the attached homework image.",
      imagePreview: imagePreview || undefined,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setSelectedImage(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    setIsLoading(true);

    try {
      const history = messages
        .filter((m) => !m.id.startsWith("init-hw") && !m.id.startsWith("err-hw"))
        .slice(-6)
        .map((m) => ({
          role: m.sender === "user" ? "user" : "model",
          text: m.text,
        }));

      const res = await fetchWithKeyFailover("/api/homework-maker", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userMessage: queryText,
          imageBase64: base64Data,
          mimeType,
          studentName,
          grade,
          subject,
          board,
          mediumOfLearning,
          homeworkFormat,
          chatHistory: history,
        }),
      });

      if (!res.ok) {
        throw new Error("Homework generator service error");
      }

      const data = await res.json();
      if (data.success && data.reply) {
        const aiMsg: ChatMessage = {
          id: `ai-hw-${Date.now()}`,
          sender: "ai",
          text: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages((prev) => [...prev, aiMsg]);
        addToast("Homework solution generated! 📝", "success");
      } else {
        throw new Error("Invalid response format");
      }
    } catch (err: any) {
      console.error("Homework Maker error:", err);
      const errorMsg: ChatMessage = {
        id: `err-hw-${Date.now()}`,
        sender: "ai",
        text: `Network error aa gaya hai! 😅 Please ek baar try-again karein ya question copy-paste karein. Homework Maker is ready! 📝`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, errorMsg]);
      addToast("Failed to generate homework response", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string, msgId: string) => {
    copyHomeworkSolution(text, msgId, (id) => setCopiedId(id || null), addToast);
  };

  const handleSpeechPlayback = (text: string, msgId: string) => {
    if (speakingMessageId === msgId) {
      window.speechSynthesis?.cancel();
      setSpeakingMessageId(null);
      return;
    }

    if (!("speechSynthesis" in window)) {
      addToast("Text-to-speech not supported on this browser", "error");
      return;
    }

    window.speechSynthesis.cancel();
    const cleanAudioText = text
      .replace(/```[\s\S]*?```/g, "")
      .replace(/[*#_`~]/g, "")
      .replace(/https?:\/\/\S+/g, "");

    const utterance = new SpeechSynthesisUtterance(cleanAudioText);
    utterance.rate = 0.95;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(
      (v) => v.lang.includes("en-IN") || v.lang.includes("hi-IN") || v.name.toLowerCase().includes("india")
    );
    if (preferredVoice) utterance.voice = preferredVoice;

    utterance.onend = () => setSpeakingMessageId(null);
    utterance.onerror = () => setSpeakingMessageId(null);

    setSpeakingMessageId(msgId);
    window.speechSynthesis.speak(utterance);
  };

  const clearChat = () => {
    const firstName = studentName ? studentName.split(" ")[0] : "Student";
    setMessages([
      {
        id: `init-hw-${Date.now()}`,
        sender: "ai",
        text: `Namaste ${firstName}! Chat cleared. 📝 Type your homework question!`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
    setShowMenu(false);
    addToast("Chat history cleared!", "info");
  };

  return {
    messages,
    inputText,
    setInputText,
    selectedImage,
    imagePreview,
    homeworkFormat,
    setHomeworkFormat,
    isLoading,
    copiedId,
    speakingMessageId,
    showMenu,
    setShowMenu,
    rawImageForCrop,
    setRawImageForCrop,
    fileInputRef,
    cameraInputRef,
    chatBottomRef,
    containerRef,
    handleGallerySelect,
    handleCameraSelect,
    handleCropComplete,
    handleCropCancel,
    removeAttachedImage,
    handleSendMessage,
    copyToClipboard,
    handleSpeechPlayback,
    clearChat,
  };
}
