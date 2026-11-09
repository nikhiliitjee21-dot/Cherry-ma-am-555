/**
 * HTML Escaping & PDF Title Sanitization Helpers
 */

export const escapeHTML = (text: string): string => {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
};

export const sanitizeTitleForPDF = (
  title: string,
  fallbackSubject?: string,
  topicList?: string[],
): string => {
  let firstTopicHeader = "";
  if (topicList && topicList.length > 0) {
    firstTopicHeader = (topicList[0].split("\n")[0] || "")
      .replace(/[#*_]/g, "")
      .replace(/\.(md|markdown|txt|pdf|docx|jpg|jpeg|png|webp|gif)\b/gi, "")
      .trim();
  }

  if (!title) {
    if (firstTopicHeader) {
      return fallbackSubject
        ? `${fallbackSubject} • ${firstTopicHeader}`
        : firstTopicHeader;
    }
    return fallbackSubject
      ? `${fallbackSubject} Classroom Notes`
      : "Classroom Lecture Notes";
  }

  let clean = (title || "")
    .trim()
    .replace(/\.(md|markdown|txt|pdf|docx|jpg|jpeg|png|webp|gif)$/i, "")
    .replace(/\.(md|markdown|txt|pdf|docx|jpg|jpeg|png|webp|gif)\b/gi, "")
    .replace(/^["']|["']$/g, "")
    .replace(/[\_]/g, " ")
    .trim();

  const isRawFileId =
    /^\d{8,}$/.test(clean) ||
    (clean.length > 20 && /^[0-9a-fA-F\-]+$/.test(clean));

  if (isRawFileId) {
    if (firstTopicHeader) {
      return fallbackSubject
        ? `${fallbackSubject} • ${firstTopicHeader}`
        : firstTopicHeader;
    }
    return fallbackSubject
      ? `${fallbackSubject} Lecture Handout`
      : "Classroom Study Handout";
  }

  return clean;
};
