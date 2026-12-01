import { AudioPodcastData } from "../../../types";

/**
 * Builds markdown document containing executive overview, key takeaways, and speaker transcript
 */
export function buildPodcastMarkdown(podcast: AudioPodcastData): string {
  let md = `# 🎙️ Audio Podcast Summary: ${podcast.title}\n`;
  if (podcast.hindiTitle) md += `### ${podcast.hindiTitle}\n\n`;
  md += `**Subject:** ${podcast.subject} | **Grade:** ${podcast.grade} | **Language:** ${podcast.language}\n`;
  const mentorName = podcast.hosts?.mentor?.name || podcast.hosts?.mentorName || "Tara Ma'am";
  const mentorRole = podcast.hosts?.mentor?.role || podcast.hosts?.mentor?.title || "Mentor";
  const studentName = podcast.hosts?.student?.name || podcast.hosts?.studentName || "Aarav";
  const studentRole = podcast.hosts?.student?.role || podcast.hosts?.student?.title || "Student";

  md += `**Hosts:** ${mentorName} (${mentorRole}) & ${studentName} (${studentRole})\n`;
  md += `**Generated:** ${new Date().toLocaleDateString()} via Cherry AI Classroom\n\n`;
  md += `---\n\n## 📖 Executive Overview\n\n${podcast.overview || "Executive concept summary and intuitive audio overview."}\n\n`;
  md += `## 🎯 High-Yield Key Takeaways\n\n`;
  const takeaways = Array.isArray(podcast.keyTakeaways) ? podcast.keyTakeaways : [];
  if (takeaways.length > 0) {
    takeaways.forEach((t, i) => {
      md += `${i + 1}. ${t}\n`;
    });
  } else {
    md += `1. Understand fundamental concepts of ${podcast.topic || "the topic"}.\n`;
    md += `2. Focus on conceptual clarity and variable relationships.\n`;
  }
  md += `\n---\n\n## 📝 Full Audio Conversation Transcript\n\n`;
  (podcast.segments || []).forEach((s) => {
    md += `**${s.speakerName || s.speaker}** (${s.intent || "discussion"}):\n> "${s.text}"\n\n`;
  });

  if (podcast.interactiveTurns && podcast.interactiveTurns.length > 0) {
    md += `\n---\n\n## ✋ Interactive Live Q&A Discussions\n\n`;
    podcast.interactiveTurns.forEach((t, i) => {
      md += `### Q${i + 1}: ${t.question}\n`;
      md += `**${mentorName}:**\n> "${t.answer}"\n\n`;
    });
  }

  return md;
}

/**
 * Triggers browser download of markdown summary and takeaways file
 */
export function downloadPodcastTakeawaysAndTranscript(podcast: AudioPodcastData): void {
  const md = buildPodcastMarkdown(podcast);
  const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${(podcast.topic || "Audio_Summary").replace(/[^a-zA-Z0-9_-]/g, "_")}_Key_Takeaways.md`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Copies the entire conversation transcript to clipboard
 */
export function copyPodcastTranscript(podcast: AudioPodcastData, onCopied: () => void): void {
  let fullText = (podcast.segments || []).map((s) => `${s.speakerName}: "${s.text}"`).join("\n\n");
  if (podcast.interactiveTurns && podcast.interactiveTurns.length > 0) {
    fullText += "\n\n--- ✋ Interactive Live Q&A ---\n\n";
    fullText += podcast.interactiveTurns.map((t) => `Student: "${t.question}"\nMentor: "${t.answer}"`).join("\n\n");
  }
  navigator.clipboard.writeText(fullText);
  onCopied();
}
