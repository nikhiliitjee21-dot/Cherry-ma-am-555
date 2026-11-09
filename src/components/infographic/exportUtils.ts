import html2canvas from "html2canvas";
import { toPng, toBlob } from "html-to-image";
import { db, auth } from "../../lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

/**
 * Safe helper to convert base64 data URL to binary Blob.
 */
export const dataUrlToBlob = (dataUrl: string): Blob => {
  try {
    const parts = dataUrl.split(",");
    const mime = parts[0].match(/:(.*?);/)?.[1] || "image/png";
    const bstr = atob(parts[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new Blob([u8arr], { type: mime });
  } catch {
    return new Blob([], { type: "image/png" });
  }
};

/**
 * Renders the poster HTML element to an unconstrained, crisp HTML5 canvas.
 */
export const renderPosterToCanvas = async (
  sourceEl: HTMLElement | null,
  scale: number = 2.0
): Promise<HTMLCanvasElement | null> => {
  if (!sourceEl) return null;
  const targetWidth = Math.max(sourceEl.offsetWidth || 0, 820);
  const targetHeight = Math.max(sourceEl.scrollHeight || 0, 1160);

  const cloneWrapper = document.createElement("div");
  cloneWrapper.style.position = "fixed";
  cloneWrapper.style.left = "-9999px";
  cloneWrapper.style.top = "0";
  cloneWrapper.style.width = `${targetWidth}px`;
  cloneWrapper.style.minHeight = `${targetHeight}px`;
  cloneWrapper.style.backgroundColor = "#ffffff";
  cloneWrapper.style.zIndex = "-9999";
  cloneWrapper.style.overflow = "visible";
  cloneWrapper.style.transform = "none";

  const clonedEl = sourceEl.cloneNode(true) as HTMLElement;
  clonedEl.style.position = "static";
  clonedEl.style.left = "auto";
  clonedEl.style.top = "auto";
  clonedEl.style.display = "flex";
  clonedEl.style.visibility = "visible";
  clonedEl.style.opacity = "1";
  clonedEl.style.transform = "none";
  clonedEl.style.width = `${targetWidth}px`;
  clonedEl.style.minWidth = `${targetWidth}px`;
  clonedEl.style.maxWidth = `${targetWidth}px`;
  clonedEl.style.minHeight = `${targetHeight}px`;
  clonedEl.style.margin = "0";
  clonedEl.style.boxShadow = "none";

  clonedEl.querySelectorAll(".no-export").forEach((el) => el.remove());

  cloneWrapper.appendChild(clonedEl);
  document.body.appendChild(cloneWrapper);

  await new Promise((resolve) => setTimeout(resolve, 80));

  try {
    try {
      const canvas = await html2canvas(clonedEl, {
        scale,
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#ffffff",
        logging: false,
        width: targetWidth,
        height: targetHeight,
        windowWidth: 1280,
        windowHeight: 1600,
        scrollX: 0,
        scrollY: 0,
      });
      if (canvas && canvas.width > 0 && canvas.height > 0) {
        if (document.body.contains(cloneWrapper)) {
          document.body.removeChild(cloneWrapper);
        }
        return canvas;
      }
    } catch (err1) {
      console.warn("[Infographic] html2canvas on clone failed:", err1);
    }

    try {
      const pngData = await toPng(clonedEl, {
        quality: 0.98,
        pixelRatio: scale,
        backgroundColor: "#ffffff",
        cacheBust: true,
        skipFonts: true,
        fontEmbedCSS: "",
        width: targetWidth,
        height: targetHeight,
        style: {
          transform: "none",
          margin: "0",
          width: `${targetWidth}px`,
          height: `${targetHeight}px`,
        },
      });
      if (pngData && pngData.length > 500) {
        const imgCanvas = document.createElement("canvas");
        imgCanvas.width = targetWidth * scale;
        imgCanvas.height = targetHeight * scale;
        const img = new Image();
        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
          img.src = pngData;
        });
        const ctx = imgCanvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(img, 0, 0, imgCanvas.width, imgCanvas.height);
          if (document.body.contains(cloneWrapper)) {
            document.body.removeChild(cloneWrapper);
          }
          return imgCanvas;
        }
      }
    } catch (err2) {
      console.warn("[Infographic] html-to-image toPng fallback failed:", err2);
    }

    const directCanvas = await html2canvas(sourceEl, {
      scale: 1.5,
      useCORS: true,
      allowTaint: true,
      backgroundColor: "#ffffff",
      logging: false,
      scrollX: 0,
      scrollY: 0,
    });
    if (document.body.contains(cloneWrapper)) {
      document.body.removeChild(cloneWrapper);
    }
    return directCanvas;
  } catch (finalErr) {
    console.error("[Infographic] All canvas rendering methods failed:", finalErr);
    if (document.body.contains(cloneWrapper)) {
      document.body.removeChild(cloneWrapper);
    }
    return null;
  }
};

/**
 * Saves thumbnail & meta to LocalStorage and Firestore student snapshot collection.
 */
export const savePosterToBinder = async (
  posterEl: HTMLElement,
  cleanMainTitle: string,
  cleanSubject: string,
  cleanGrade: string
): Promise<void> => {
  const targetW = posterEl.offsetWidth || 820;
  const targetH = posterEl.offsetHeight || 1160;
  const canvas = await html2canvas(posterEl, {
    scale: 1,
    useCORS: true,
    backgroundColor: "#ffffff",
    logging: false,
    width: targetW,
    height: targetH,
  });

  const maxW = 480;
  let w = canvas.width;
  let h = canvas.height;
  if (w > maxW) {
    h = Math.round((h * maxW) / w);
    w = maxW;
  }
  const thumbCanvas = document.createElement("canvas");
  thumbCanvas.width = w;
  thumbCanvas.height = h;
  const ctx = thumbCanvas.getContext("2d");
  if (ctx) {
    ctx.drawImage(canvas, 0, 0, w, h);
  }
  const thumbData = thumbCanvas.toDataURL("image/jpeg", 0.7);

  const existingSnaps = JSON.parse(
    localStorage.getItem("cherry_visual_cheat_sheets") || "[]"
  );
  existingSnaps.unshift({
    id: `cheat_sheet_${Date.now()}`,
    title: cleanMainTitle,
    subject: cleanSubject,
    grade: cleanGrade,
    thumbnail: thumbData,
    createdAt: new Date().toISOString(),
  });
  localStorage.setItem(
    "cherry_visual_cheat_sheets",
    JSON.stringify(existingSnaps.slice(0, 30))
  );

  const currentUser = auth.currentUser;
  if (currentUser) {
    const snapRef = collection(db, "studentProfiles", currentUser.uid, "boardSnapshots");
    await addDoc(snapRef, {
      snapshotId: `snap_${Date.now()}`,
      userId: currentUser.uid,
      topicTitle: `${cleanMainTitle} (Cheat Sheet)`,
      description: `High-yield 1-page visual formula poster for ${cleanSubject} - ${cleanGrade}`,
      imgData: thumbData,
      subject: cleanSubject,
      timestamp: serverTimestamp(),
      createdAt: new Date().toISOString(),
    });
  }
};
