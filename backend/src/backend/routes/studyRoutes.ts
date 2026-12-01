import { Router } from "express";
import {
  generateQuizHandler,
  extractBattleSyllabusHandler,
  counselorChatHandler,
  generateMnemonicHandler,
  homeworkMakerHandler,
  generateConceptInfographicHandler,
  slashCommandHandler,
  detectTopicFromSourceHandler,
  poojaCopilotChatHandler,
} from "../controllers/studyController";

const router = Router();

// Socratic & Adaptive Classroom Quiz Generator
router.post("/api/generate-quiz", generateQuizHandler);

// AI Syllabus Parser & Question Generator for Multiplayer Battle Arena
router.post("/api/battle-room/extract-syllabus", extractBattleSyllabusHandler);

// Kiara AI Student Mindset & Sentiment Counselor Chat
router.post("/api/counselor-chat", counselorChatHandler);

// Kiara AI Instant Mnemonic Studio
router.post("/api/generate-mnemonic", generateMnemonicHandler);

// Maestry AI Homework Maker & School Copy Assistant
router.post("/api/homework-maker", homeworkMakerHandler);

// AI Visual Cheat Sheet & Concept Infographic Generator
router.post("/api/generate-concept-infographic", generateConceptInfographicHandler);

// AI Dual-Mode Slash Command (/insight & /infographic) Processor
router.post("/api/chat/slash-command", slashCommandHandler);

// Fast Automatic Academic Chapter / Topic Detection from Source
router.post("/api/detect-topic", detectTopicFromSourceHandler);

// Pooja Ma'am Floating Socratic Co-Pilot for Bootcamp
router.post("/api/bootcamp/pooja-copilot", poojaCopilotChatHandler);

export default router;
