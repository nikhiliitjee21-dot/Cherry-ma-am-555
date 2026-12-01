import { SlashParsedResult } from "../../types/slashCommandTypes";

/**
 * Parses user input to check for /insight or /infographic commands
 */
export function parseSlashCommand(input: string): SlashParsedResult {
  if (!input || typeof input !== "string") {
    return { isSlashCommand: false, command: null, topic: "" };
  }

  const trimmed = input.trim();
  const lower = trimmed.toLowerCase();

  // Match /insight command
  if (lower.startsWith("/insight") || lower.startsWith("/insights")) {
    const topic = trimmed.replace(/^\/insights?\s*/i, "").trim();
    return { isSlashCommand: true, command: "insight", topic };
  }

  // Match /infographic command
  if (lower.startsWith("/infographic") || lower.startsWith("/poster") || lower.startsWith("/cheatsheet")) {
    const topic = trimmed.replace(/^\/(infographic|poster|cheatsheet)\s*/i, "").trim();
    return { isSlashCommand: true, command: "infographic", topic };
  }

  // Also check if slash command is embedded in the sentence
  const insightMatch = trimmed.match(/\/insights?\s+([^\n\r]+)/i);
  if (insightMatch) {
    return { isSlashCommand: true, command: "insight", topic: insightMatch[1].trim() };
  }

  const infographicMatch = trimmed.match(/\/(infographic|poster|cheatsheet)\s+([^\n\r]+)/i);
  if (infographicMatch) {
    return { isSlashCommand: true, command: "infographic", topic: infographicMatch[2].trim() };
  }

  return { isSlashCommand: false, command: null, topic: "" };
}
