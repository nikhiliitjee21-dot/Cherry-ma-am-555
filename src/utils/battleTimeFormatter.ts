/**
 * battleTimeFormatter.ts
 * Safe time formatting utility for Battle Rooms (Instant & Scheduled dates).
 */

export interface BattleTimeSource {
  isInstant?: boolean;
  scheduledAt?: any;
  scheduledDateTime?: string;
  scheduledTime?: string;
}

/**
 * Safely parses any date/timestamp representation into a valid JavaScript Date.
 * Handles ISO strings, millisecond numbers, and Firestore Timestamp objects ({ seconds: number }).
 */
export function parseBattleDate(input: any): Date | null {
  if (!input) return null;

  try {
    // Firestore Timestamp format
    if (typeof input === "object" && typeof input.seconds === "number") {
      const d = new Date(input.seconds * 1000);
      return isNaN(d.getTime()) ? null : d;
    }

    // Number timestamp
    if (typeof input === "number") {
      const d = new Date(input);
      return isNaN(d.getTime()) ? null : d;
    }

    if (typeof input === "string") {
      const trimmed = input.trim();
      if (!trimmed) return null;

      // Handle simple HH:MM time string (e.g. "14:30")
      const timeOnlyMatch = /^(\d{1,2}):(\d{2})$/.exec(trimmed);
      if (timeOnlyMatch) {
        const today = new Date();
        today.setHours(parseInt(timeOnlyMatch[1], 10), parseInt(timeOnlyMatch[2], 10), 0, 0);
        return today;
      }

      const d = new Date(trimmed);
      return isNaN(d.getTime()) ? null : d;
    }
  } catch {
    return null;
  }

  return null;
}

/**
 * Returns a clean, human-friendly formatted time string for scheduled battle rooms.
 * Examples: "Instant Match", "Today at 4:30 PM", "Tomorrow at 10:00 AM", "Sun, Oct 5, 3:00 PM".
 */
export function formatBattleScheduledTime(room?: BattleTimeSource | null): string {
  if (!room) return "Instant Match";
  if (room.isInstant) return "Instant Match";

  const raw = room.scheduledAt || room.scheduledDateTime || room.scheduledTime;
  if (!raw) return "Instant Match";

  // If already formatted with AM/PM or friendly string
  if (typeof raw === "string" && (raw.includes("AM") || raw.includes("PM") || raw.toLowerCase().includes("instant"))) {
    return raw;
  }

  const date = parseBattleDate(raw);
  if (!date) {
    return typeof raw === "string" ? raw : "Scheduled";
  }

  const now = new Date();
  const isToday = date.toDateString() === now.toDateString();
  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);
  const isTomorrow = date.toDateString() === tomorrow.toDateString();

  const timeStr = date.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  if (isToday) {
    return `Today at ${timeStr}`;
  }
  if (isTomorrow) {
    return `Tomorrow at ${timeStr}`;
  }

  // Same year: e.g., "Sun, Oct 5 at 4:30 PM"
  const isSameYear = date.getFullYear() === now.getFullYear();
  const dateStr = date.toLocaleDateString([], {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: isSameYear ? undefined : "numeric",
  });

  return `${dateStr} at ${timeStr}`;
}
