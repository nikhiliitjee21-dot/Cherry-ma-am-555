import { SlashInsightOutput, ChapterSubtopicInsight } from "../../types";

const NUMBER_EMOJIS = ["1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣", "6️⃣", "7️⃣", "8️⃣", "9️⃣", "🔟"];

/**
 * Formats chapter insights into a clean, distraction-free document matching
 * Gemini and ChatGPT mobile layouts. Zero fluff, pure educational clarity.
 */
export function formatChapterInsightMarkdown(data: Omit<SlashInsightOutput, "markdown">): string {
  const lines: string[] = [];
  const title = data.chapter || data.topic || "Core Academic Insights";

  // 1. Header & 1-line Core Thesis (ChatGPT Style)
  lines.push(`# 💡 INSIGHT — ${title}`);
  if (data.coreThesis) {
    lines.push(`\n${data.coreThesis}\n`);
  } else {
    lines.push(`\nCore concepts, governing laws, limiting boundaries, and real-world mechanisms explained clearly.\n`);
  }

  // 2. The Big Picture Overview Table
  lines.push(`## 🧠 The Big Picture\n`);
  lines.push(`| Subtopic / Law | Main Question / Condition | Core Idea / Result |`);
  lines.push(`| :--- | :--- | :--- |`);

  if (data.bigPictureOverview && data.bigPictureOverview.length > 0) {
    data.bigPictureOverview.forEach((bp) => {
      lines.push(`| **${bp.subtopic}** | ${bp.question} | ${bp.coreIdea} |`);
    });
  } else {
    data.subtopics.forEach((sub, i) => {
      const shortTitle = sub.title.replace(/^(Topic\s*\d+:|Law\s*\d+:)/i, "").trim();
      const question = sub.boundaryConditions?.[0]?.condition || "When does this apply?";
      const coreIdea = sub.corePrinciple.length > 60 ? `${sub.corePrinciple.slice(0, 57)}...` : sub.corePrinciple;
      lines.push(`| **${sub.topicNumber || i + 1}. ${shortTitle}** | ${question} | ${coreIdea} |`);
    });
  }
  lines.push("");

  // 3. Subtopics in Clean Flowing Document Style
  data.subtopics.forEach((sub: ChapterSubtopicInsight, idx: number) => {
    lines.push(`---\n`);
    const emoji = NUMBER_EMOJIS[idx % NUMBER_EMOJIS.length];
    const cleanTitle = sub.title.replace(/^(Topic\s*\d+:|Topic\s*\d+|Subtopic\s*\d+:)/i, "").trim();
    lines.push(`## ${emoji} ${cleanTitle}\n`);

    // Core statement in blockquote
    lines.push(`> ${sub.corePrinciple}\n`);

    // Governing Formulas
    if (sub.formulasAndEquations && sub.formulasAndEquations.length > 0) {
      lines.push(`### 📐 Formula`);
      sub.formulasAndEquations.forEach((f) => {
        lines.push(`$$${f.latex}$$`);
        if (f.variables) {
          lines.push(`*where:*`);
          const varList = f.variables.split(/[,;]/).map((v) => v.trim()).filter(Boolean);
          if (varList.length > 1) {
            varList.forEach((v) => lines.push(`- ${v}`));
          } else {
            lines.push(`- ${f.variables}`);
          }
        }
        if (f.conditions) {
          lines.push(`*Condition:* ${f.conditions}`);
        }
      });
      lines.push("");
    }

    // Key Observations & Principles
    if (sub.keyObservationsAndValues && sub.keyObservationsAndValues.length > 0) {
      lines.push(`### 🔑 Key Principles & Observations`);
      sub.keyObservationsAndValues.forEach((obs) => {
        lines.push(`- ${obs}`);
      });
      lines.push("");
    }

    // Limiting Cases & Boundary Conditions
    if (sub.boundaryConditions && sub.boundaryConditions.length > 0) {
      lines.push(`### 🔀 Limiting Cases & Boundaries`);
      sub.boundaryConditions.forEach((b) => {
        lines.push(`- **${b.condition}:** ${b.outcome}`);
      });
      lines.push("");
    }

    // Subtopic Specific Traps
    if (sub.examTrapsAndTips && sub.examTrapsAndTips.length > 0) {
      lines.push(`### ⚠️ High-Yield Trap`);
      sub.examTrapsAndTips.forEach((trap) => {
        lines.push(`- ❌ **Trap:** ${trap.trap}`);
        lines.push(`  ✅ **Reality:** ${trap.correction}`);
        if (trap.tip) lines.push(`  💡 **Tip:** ${trap.tip}`);
      });
      lines.push("");
    }
  });

  // 4. Global High-Yield Exam Traps & Misconceptions
  const masterTraps = data.masterSynthesis?.criticalExceptionsAndTraps;
  if (masterTraps && masterTraps.length > 0) {
    lines.push(`---\n`);
    lines.push(`## ⚠️ Common Traps & Misconceptions\n`);
    masterTraps.forEach((trap) => {
      lines.push(`- ❌ **Trap:** ${trap.trapOrException} (${trap.context})`);
      lines.push(`  ✅ **Reality:** ${trap.correction}`);
    });
    lines.push("");
  }

  // 5. Real-World & Modern Applications (Gemini Style)
  const applications = data.realWorldApplications || data.masterSynthesis?.realWorldApplications;
  if (applications && applications.length > 0) {
    lines.push(`---\n`);
    lines.push(`## 🛠️ Real-World & Modern Applications\n`);
    applications.forEach((app) => {
      lines.push(`- **${app.area}:** ${app.application}`);
    });
    lines.push("");
  }

  // 6. Rapid Recall Points
  if (data.masterSynthesis?.oneGlanceSummary?.length > 0) {
    lines.push(`---\n`);
    lines.push(`## ⚡ Rapid 10-Second Recall Points\n`);
    data.masterSynthesis.oneGlanceSummary.forEach((point) => {
      lines.push(`- ★ ${point}`);
    });
    lines.push("");
  }

  return lines.join("\n");
}
