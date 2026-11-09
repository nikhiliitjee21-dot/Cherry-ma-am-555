import { splitDocumentIntoTopics } from "../context/classroomTopicSplitter";

/**
 * Utility for parsing active document markdown into distinct sequential syllabus topics.
 * Delegates directly to splitDocumentIntoTopics for 100% Socratic Chunk parity with the backend.
 */
export function parseSyllabusTopics(markdown?: string | null, mode?: string): string[] {
  if (!markdown) return [];
  return splitDocumentIntoTopics(markdown, mode);
}

