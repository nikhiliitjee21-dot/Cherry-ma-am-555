import { Router } from "express";
import {
  problemGuideHandler,
  parseYouTubeHandler,
  generateRevisionDeckHandler,
  generateSimulationHandler,
  generateDirectCurriculumHandler,
} from "../controllers/guideController";
import { parsePhysicsProblemHandler } from "../controllers/numericalParserController";

const router = Router();

// Socratic Problem Guide Chat Endpoint
router.post("/api/problem-guide", problemGuideHandler);

// YouTube Video Lecture Syllabus & Blackboard Notes Parser
router.post("/api/parse-youtube", parseYouTubeHandler);

// Direct Study Rich Socratic Blackboard Curriculum Generator
router.post("/api/direct-study/generate", generateDirectCurriculumHandler);

// Smart Revision Deck (Flashcards & Mind Map) Generator
router.post("/api/generate-revision-deck", generateRevisionDeckHandler);

// STEM Virtual Lab Interactive Simulation Generator
router.post("/api/generate-simulation", generateSimulationHandler);

// AI Physics Numerical Problem-to-Simulation Parser
router.post("/api/parse-physics-problem", parsePhysicsProblemHandler);

export default router;
