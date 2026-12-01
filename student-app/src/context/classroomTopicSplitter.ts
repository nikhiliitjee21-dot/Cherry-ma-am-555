/**
 * classroomTopicSplitter.ts
 * Topic partitioner for client classroom state.
 * Unified with backend explainerTopicPartitioner.
 *
 * Strict < 30 LOC, 100% modular.
 */
import { sliceMarkdownToTopics } from "../backend/state/explainerTopicPartitioner";

export function splitDocumentIntoTopics(
  rawMarkdown: string,
  mode?: string,
  _subject?: string
): string[] {
  return sliceMarkdownToTopics(rawMarkdown, mode);
}
