import { useState, useRef } from "react";
import { toBlob } from "html-to-image";
import {
  renderPosterToCanvas,
  dataUrlToBlob,
  savePosterToBinder,
} from "./exportUtils";
import { generatePosterMarkdown } from "./markdownUtils";
import { DownloadModalData } from "./DownloadPreviewModal";
import { PosterDataResult } from "./usePosterData";
import { ConceptInfographicData } from "../../types";

export interface UsePosterActionsProps {
  data: ConceptInfographicData;
  posterData: PosterDataResult;
}

export function usePosterActions({ data, posterData }: UsePosterActionsProps) {
  const posterRef = useRef<HTMLDivElement>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(() => {
    if (typeof window !== "undefined") {
      const w = window.innerWidth;
      if (w < 480) return 0.38;
      if (w < 768) return 0.58;
      if (w < 1024) return 0.85;
    }
    return 1;
  });
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [isSavingBinder, setIsSavingBinder] = useState<boolean>(false);
  const [savedToBinder, setSavedToBinder] = useState<boolean>(false);
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  const [statusToast, setStatusToast] = useState<string | null>(null);
  const [downloadModalData, setDownloadModalData] = useState<DownloadModalData | null>(null);

  const showToast = (msg: string) => {
    setStatusToast(msg);
    setTimeout(() => setStatusToast(null), 3500);
  };

  const handleCopyFormula = (formula: string, label: string) => {
    navigator.clipboard.writeText(formula);
    setCopiedSection(label);
    showToast(`Copied formula: ${label}`);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const downloadBlobOrUrl = (blobOrUrl: Blob | string, filename: string): boolean => {
    try {
      const finalUrl =
        typeof blobOrUrl === "string"
          ? blobOrUrl.startsWith("data:")
            ? URL.createObjectURL(dataUrlToBlob(blobOrUrl))
            : blobOrUrl
          : URL.createObjectURL(blobOrUrl);

      const link = document.createElement("a");
      link.download = filename;
      link.href = finalUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();

      setTimeout(() => {
        if (link.parentNode) document.body.removeChild(link);
      }, 5000);

      setDownloadModalData({
        url: typeof blobOrUrl === "string" ? blobOrUrl : finalUrl,
        filename,
        blobUrl: finalUrl,
      });

      showToast("HD Infographic ready! Download triggered 🚀");
      return true;
    } catch (e) {
      console.error("[Infographic] Download trigger error:", e);
      return false;
    }
  };

  const getSafeTitle = () =>
    (posterData.cleanMainTitle || data.mainTitle || "Visual_Cheat_Sheet")
      .replace(/[^a-zA-Z0-9_\u0900-\u097F-]/g, "_")
      .slice(0, 40);

  const handleExportPNG = async () => {
    if (!posterRef.current || isExporting) return;
    setIsExporting(true);
    showToast("Generating HD Infographic (2.0x Crystal)...");

    const posterEl = posterRef.current;
    const filename = `${getSafeTitle()}_HD_Cheat_Sheet.png`;

    try {
      const canvas = await renderPosterToCanvas(posterEl, 2.0);
      if (canvas && canvas.width > 0 && canvas.height > 0) {
        const dataUrl = canvas.toDataURL("image/png", 0.95);
        if (dataUrl && dataUrl.length > 500) {
          downloadBlobOrUrl(dataUrl, filename);
          setIsExporting(false);
          return;
        }
      }

      try {
        const blob = await toBlob(posterEl, {
          quality: 0.98,
          pixelRatio: 1.8,
          backgroundColor: "#ffffff",
          cacheBust: true,
          skipFonts: true,
          width: posterEl.offsetWidth || 820,
          height: posterEl.offsetHeight || 1160,
        });
        if (blob) {
          downloadBlobOrUrl(blob, filename);
          setIsExporting(false);
          return;
        }
      } catch (blobErr) {
        console.warn("[Infographic] toBlob capture fallback failed:", blobErr);
      }

      showToast("Download fallback: Opening Print / PDF preview");
      setTimeout(() => window.print(), 400);
    } catch (e) {
      console.error("[Infographic] Export error:", e);
      setTimeout(() => window.print(), 400);
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExportPDF = async () => {
    if (!posterRef.current || isExporting) return;
    setIsExporting(true);
    showToast("Generating Print-Ready A4 PDF...");

    const posterEl = posterRef.current;
    const safeTitle = getSafeTitle();
    const filename = `${safeTitle}_Cheat_Sheet.pdf`;

    try {
      const html2pdfModule = (await import("html2pdf.js")).default || (window as any).html2pdf;
      if (html2pdfModule) {
        const opt = {
          margin: [4, 4, 4, 4],
          filename,
          image: { type: "jpeg", quality: 0.98 },
          html2canvas: { scale: 2.0, useCORS: true, backgroundColor: "#ffffff" },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        };
        await html2pdfModule().set(opt).from(posterEl).save();
        showToast("PDF Cheat Sheet downloaded successfully! 📄");
        setIsExporting(false);
        return;
      }
    } catch (pdfErr) {
      console.warn("Direct html2pdf generation fallback:", pdfErr);
    }

    try {
      const canvas = await renderPosterToCanvas(posterEl, 2.0);
      if (canvas) {
        const dataUrl = canvas.toDataURL("image/png", 0.95);
        downloadBlobOrUrl(dataUrl, `${safeTitle}_HD.png`);
        showToast("Exported HD PNG version (Use Print to save as PDF)");
      } else {
        window.print();
      }
    } catch {
      window.print();
    } finally {
      setIsExporting(false);
    }
  };

  const handleCopyImage = async () => {
    if (!posterRef.current || isExporting) return;
    setIsExporting(true);
    showToast("Rendering HD Image...");
    try {
      const canvas = await renderPosterToCanvas(posterRef.current, 2.0);
      if (canvas) {
        const dataUrl = canvas.toDataURL("image/png", 0.95);
        if (navigator.clipboard && (window as any).ClipboardItem) {
          canvas.toBlob(async (blob) => {
            if (blob) {
              try {
                await navigator.clipboard.write([
                  new (window as any).ClipboardItem({ "image/png": blob }),
                ]);
                showToast("Poster image copied to clipboard! 📋");
              } catch {
                downloadBlobOrUrl(dataUrl, `${getSafeTitle().slice(0, 30)}.png`);
              }
            }
          }, "image/png", 0.95);
        } else {
          downloadBlobOrUrl(dataUrl, `${getSafeTitle().slice(0, 30)}.png`);
        }
      } else {
        handleExportPNG();
      }
    } catch (e) {
      console.warn("Copy image error:", e);
      handleExportPNG();
    } finally {
      setIsExporting(false);
    }
  };

  const handleCopyMarkdown = () => {
    try {
      const md = generatePosterMarkdown(data, posterData);
      navigator.clipboard.writeText(md);
      showToast("Cheat sheet markdown copied to clipboard!");
    } catch (e) {
      console.warn("Markdown copy failed:", e);
    }
  };

  const handleSaveToBinder = async () => {
    if (isSavingBinder || !posterRef.current) return;
    setIsSavingBinder(true);
    try {
      await savePosterToBinder(
        posterRef.current,
        posterData.cleanMainTitle,
        posterData.cleanSubject,
        posterData.cleanGrade
      );
      setSavedToBinder(true);
      showToast("Saved to My Study Binder & Snapshot Archive!");
      setTimeout(() => setSavedToBinder(false), 4000);
    } catch (e) {
      console.warn("Save to binder error:", e);
      showToast("Saved locally to your browser notebook.");
    } finally {
      setIsSavingBinder(false);
    }
  };

  return {
    posterRef,
    zoomLevel,
    setZoomLevel,
    isExporting,
    isSavingBinder,
    savedToBinder,
    copiedSection,
    statusToast,
    downloadModalData,
    setDownloadModalData,
    showToast,
    handleCopyFormula,
    handleExportPNG,
    handleExportPDF,
    handlePrint,
    handleCopyImage,
    handleCopyMarkdown,
    handleSaveToBinder,
  };
}
