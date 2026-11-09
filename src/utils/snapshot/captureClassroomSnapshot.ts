import { toJpeg } from "html-to-image";
import html2canvas from "html2canvas";
import { generateFallbackChalkboardImage } from "./canvasChalkboardGenerator";
import { saveSnapshotToLocalStorage, syncSnapshotToFirestore } from "./snapshotStorage";
import { CaptureSnapshotParams, BoardSnapshotItem } from "./snapshotTypes";

/**
 * Capture whiteboard content as a high-fidelity image snapshot and synchronize locally and to Firestore
 */
export async function captureClassroomSnapshot({
  topicIndex,
  boardContent,
  isManual = false,
  topics,
  boardBg,
  subject,
  grade,
  sessionId,
  currentUser,
  onSnapshotSaved,
  addToast,
}: CaptureSnapshotParams): Promise<BoardSnapshotItem | null> {
  if (!boardContent || !boardContent.trim()) return null;

  const topicContent = topics[topicIndex] || "";
  let topicTitle = `Topic ${topicIndex + 1}`;
  let topicDescription = "Interactive whiteboard mathematical derivation or chalkboard notes.";

  if (topicContent) {
    const lines = topicContent.split("\n");
    for (const line of lines) {
      const trimmed = line.replace(/[#*📌$]/g, "").trim();
      if (trimmed) {
        topicTitle = trimmed;
        break;
      }
    }

    let descCandidate = "";
    for (let i = 1; i < lines.length; i++) {
      const lineVal = lines[i].replace(/[#*📌$]/g, "").trim();
      if (lineVal && lineVal.length > 8) {
        descCandidate = lineVal;
        break;
      }
    }
    if (descCandidate) {
      topicDescription = descCandidate;
    }
  }

  if (topicDescription.length > 90) {
    topicDescription = topicDescription.substring(0, 87) + "...";
  }

  try {
    let imgData = "";

    // 1. High-fidelity DOM capture using html-to-image
    const slateEl =
      document.getElementById("chalkboard-main-slate") ||
      document.getElementById("active-chalkboard-topic-block") ||
      document.querySelector(".chalkboard-frame");

    const textWithoutHeaders = (slateEl?.textContent || "")
      .replace(/TOPIC \d+|Cherry Ma'am Live 1-on-1 Classroom|PAST LECTURE NOTE|Option A|Option B/gi, "")
      .trim();

    const isDomReady = slateEl && textWithoutHeaders.length >= Math.min(80, boardContent.trim().length * 0.7);

    if (isDomReady && slateEl) {
      try {
        imgData = await toJpeg(slateEl as HTMLElement, {
          quality: 0.95,
          pixelRatio: 2,
          backgroundColor: boardBg,
          cacheBust: true,
          skipFonts: true,
          fontEmbedCSS: "",
          filter: (domNode) => {
            if (domNode instanceof HTMLElement) {
              if (domNode.tagName === "BUTTON" || domNode.classList?.contains("no-snapshot")) return false;
              if ((domNode.getAttribute("title") || "").toLowerCase().includes("exit")) return false;
            }
            return true;
          },
        });
      } catch (htmlToImgErr) {
        console.warn("DOM html-to-image capture failed, trying html2canvas fallback:", htmlToImgErr);
        try {
          const canvas = await html2canvas(slateEl as HTMLElement, {
            useCORS: true,
            allowTaint: true,
            backgroundColor: boardBg,
            scale: 1.5,
            logging: false,
            ignoreElements: (el) => {
              return (
                el.tagName === "BUTTON" ||
                el.classList?.contains("no-snapshot") ||
                (el.getAttribute("title") || "").includes("Exit")
              );
            },
          });
          imgData = canvas.toDataURL("image/jpeg", 0.9);
        } catch (domErr) {
          console.warn("DOM html2canvas fallback failed:", domErr);
        }
      }
    }

    // 2. High-definition blackboard canvas fallback
    if (!imgData || imgData.length < 50) {
      imgData = await generateFallbackChalkboardImage(
        topicTitle,
        boardContent,
        boardBg,
        subject || "Mathematics",
        topicIndex
      );
    }

    if (!imgData) return null;

    const effectiveUid = currentUser?.uid || "local_guest_student";

    const newSnapshot: BoardSnapshotItem = {
      id: `snap_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      snapshotId: `auto_snap_${sessionId ? sessionId.replace(/[^a-zA-Z0-9]/g, "_") : "sess"}_top_${topicIndex}`,
      userId: effectiveUid,
      topicTitle,
      description: topicDescription,
      imgData,
      subject: subject || "Mathematics",
      grade: grade || "Class 10",
      topicIndex: topicIndex,
      timestamp: { seconds: Math.floor(Date.now() / 1000), nanoseconds: 0 },
    };

    if (onSnapshotSaved) {
      onSnapshotSaved(newSnapshot);
    }

    // Save locally
    saveSnapshotToLocalStorage(newSnapshot, topicIndex, topicTitle, effectiveUid);

    // Cloud firestore sync
    await syncSnapshotToFirestore(newSnapshot, effectiveUid, sessionId);

    if (addToast) {
      addToast(
        isManual
          ? `Chalkboard snapshot saved of "${topicTitle}"! 📸📘`
          : `Captured complete whiteboard notes for: "${topicTitle}"! 📸☁️`,
        "success"
      );
    }

    return newSnapshot;
  } catch (err) {
    console.warn("captureClassroomSnapshot failed:", err);
    return null;
  }
}
