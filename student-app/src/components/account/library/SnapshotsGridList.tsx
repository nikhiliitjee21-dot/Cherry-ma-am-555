/**
 * SnapshotsGridList.tsx
 * Renders chalkboard lecture screenshots in a clean grid with direct 1-click PDF and Image downloads.
 * Strictly adheres to ui-ux-pro-max touch guidelines (>=44x44px touch targets).
 */
import React, { useState } from "react";
import { Eye, Trash2, Maximize2, FileDown, Image as ImageIcon, Loader2 } from "lucide-react";
import { BoardSnapshot } from "../accountTypes";
import { LibraryViewMode } from "./libraryTypes";
import { exportSnapshotToPdf, downloadSnapshotImage } from "../../../utils/pdf/snapshotPdfExporter";

interface SnapshotsGridListProps {
  snapshots: BoardSnapshot[];
  filteredSnapshots: BoardSnapshot[];
  snapshotsViewMode?: LibraryViewMode;
  snapshotScrollContainerRef?: React.RefObject<HTMLDivElement | null>;
  snapshotSearchQuery: string;
  subject?: string;
  isEnglish?: boolean;
  onOpenSnapshotModal: (snap: BoardSnapshot) => void;
  onDeleteSnapshot: (id: string) => void;
}

export const SnapshotsGridList: React.FC<SnapshotsGridListProps> = ({
  snapshots,
  filteredSnapshots,
  snapshotSearchQuery,
  subject,
  isEnglish = false,
  onOpenSnapshotModal,
  onDeleteSnapshot,
}) => {
  const [downloadingPdfId, setDownloadingPdfId] = useState<string | null>(null);

  const handleDownloadPdf = async (snap: BoardSnapshot, e: React.MouseEvent) => {
    e.stopPropagation();
    const id = snap.id || snap.snapshotId || "snap";
    setDownloadingPdfId(id);
    try {
      await exportSnapshotToPdf(snap);
    } catch (err) {
      console.error("PDF download failed:", err);
    } finally {
      setDownloadingPdfId(null);
    }
  };

  const handleDownloadImage = (snap: BoardSnapshot, e: React.MouseEvent) => {
    e.stopPropagation();
    downloadSnapshotImage(snap);
  };

  if (!snapshots || snapshots.length === 0) {
    return (
      <div className="border border-dashed border-slate-200/90 rounded-2xl sm:rounded-3xl p-6 sm:p-10 bg-slate-50/70 text-center select-none space-y-3">
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-sky-50 text-sky-600 border border-sky-200/60 flex items-center justify-center text-xl sm:text-2xl mx-auto shadow-2xs">
          📸
        </div>
        <div className="space-y-1.5">
          <p className="text-sm sm:text-base font-bold text-slate-800">
            {isEnglish ? "No Saved Chalkboard Screenshots Yet" : "अभी तक कोई ब्लैकबोर्ड स्क्रीनशॉट सेव नहीं है"}
          </p>
          <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
            {isEnglish
              ? "During any classroom lecture, blackboard screenshots are automatically captured and saved here with 1-click PDF and high-res image download."
              : "कक्षा के दौरान ब्लैकबोर्ड नोट्स यहाँ सेव होते हैं, जिन्हें 1-क्लिक में PDF या इमेज रूप में डाउनलोड किया जा सकता है।"}
          </p>
        </div>
      </div>
    );
  }

  if (filteredSnapshots.length === 0) {
    return (
      <div className="border border-dashed border-slate-200/90 rounded-2xl sm:rounded-3xl p-6 sm:p-10 bg-slate-50/70 text-center select-none space-y-2">
        <p className="text-sm font-bold text-slate-700">
          {isEnglish ? "No matching blackboard screenshots found" : "कोई ब्लैकबोर्ड स्क्रीनशॉट नहीं मिला"}
        </p>
        <p className="text-xs text-slate-400">
          {isEnglish
            ? `No screenshot matched "${snapshotSearchQuery}". Try clearing your search query.`
            : `"${snapshotSearchQuery}" से मेल खाता कोई स्क्रीनशॉट नहीं मिला।`}
        </p>
      </div>
    );
  }

  const renderSnapshotCard = (snap: BoardSnapshot, idx: number) => {
    const formattedDate = snap.timestamp?.toDate
      ? snap.timestamp.toDate().toLocaleDateString()
      : snap.timestamp
      ? new Date(snap.timestamp).toLocaleDateString()
      : "Recent";

    const isDownloadingPdf = downloadingPdfId === (snap.id || snap.snapshotId || "snap");

    return (
      <div
        key={`${snap.id || snap.snapshotId || "snap"}_${idx}`}
        className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden hover:shadow-md hover:border-sky-300 transition-all flex flex-col justify-between group active:scale-[0.99] select-none"
      >
        {/* Screenshot Image Preview Container */}
        {snap.imgData ? (
          <div
            onClick={() => onOpenSnapshotModal(snap)}
            className="w-full h-40 sm:h-44 bg-slate-950 relative overflow-hidden cursor-pointer group-hover:opacity-95 transition-opacity flex items-center justify-center"
          >
            <img
              src={snap.imgData}
              alt={snap.topicTitle || "Chalkboard screenshot"}
              className="w-full h-full object-contain p-1.5"
            />
            {/* Mobile-Friendly Always-Visible or Hover Tap Affordance */}
            <div className="absolute bottom-2 right-2 bg-black/70 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-1 rounded-lg flex items-center gap-1 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity pointer-events-none shadow-xs">
              <Maximize2 className="w-3 h-3" />
              <span>{isEnglish ? "Tap to view" : "देखें"}</span>
            </div>
          </div>
        ) : (
          <div
            onClick={() => onOpenSnapshotModal(snap)}
            className="w-full h-40 sm:h-44 bg-slate-900 flex items-center justify-center p-3 text-slate-400 text-xs font-mono cursor-pointer"
          >
            <span>📸 Chalkboard Slide</span>
          </div>
        )}

        {/* Card Body & Details */}
        <div className="p-3 sm:p-3.5 space-y-3 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-1.5 mb-1.5">
              <span className="text-[10px] font-mono font-bold uppercase text-sky-800 bg-sky-50 px-2 py-0.5 rounded-md border border-sky-200/80">
                {snap.subject || subject || "Science"}
              </span>
              <span className="text-[11px] font-mono text-slate-400">
                {formattedDate}
              </span>
            </div>
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-1 group-hover:text-sky-700 transition-colors">
              {snap.topicTitle || (isEnglish ? "Blackboard Formulation" : "ब्लैकबोर्ड नोट्स")}
            </h4>
          </div>

          {/* Action Buttons (Touch targets >= 44px, optimized for narrow 340-360px viewports) */}
          <div className="pt-2 border-t border-slate-100 flex items-center gap-1.5">
            {/* 1. Download as PDF Button (Primary Action) */}
            <button
              type="button"
              onClick={(e) => handleDownloadPdf(snap, e)}
              disabled={isDownloadingPdf}
              className="flex-1 min-h-[44px] py-2 px-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-xs cursor-pointer active:scale-95 disabled:opacity-50"
              title={isEnglish ? "Download exact blackboard lecture screenshot as PDF" : "PDF डाउनलोड करें"}
            >
              {isDownloadingPdf ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>PDF...</span>
                </>
              ) : (
                <>
                  <FileDown className="w-3.5 h-3.5" />
                  <span>PDF</span>
                </>
              )}
            </button>

            {/* 2. Download Image Button */}
            <button
              type="button"
              onClick={(e) => handleDownloadImage(snap, e)}
              className="min-h-[44px] px-2.5 sm:px-3 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200/80 text-xs font-bold flex items-center justify-center gap-1 transition-all cursor-pointer active:scale-95 shrink-0"
              title={isEnglish ? "Download high-resolution image" : "इमेज डाउनलोड करें"}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">{isEnglish ? "Image" : "इमेज"}</span>
            </button>

            {/* 3. Inspect Button (Full Slide Viewer) */}
            <button
              type="button"
              onClick={() => onOpenSnapshotModal(snap)}
              className="min-h-[44px] w-11 rounded-xl text-slate-600 hover:text-slate-900 bg-slate-100/90 hover:bg-slate-200/90 border border-slate-200/70 transition-all cursor-pointer flex items-center justify-center active:scale-95 shrink-0"
              title={isEnglish ? "Inspect Slide" : "स्लाइड देखें"}
              aria-label={isEnglish ? "Inspect Slide" : "स्लाइड देखें"}
            >
              <Eye className="w-4 h-4" />
            </button>

            {/* 4. Delete Button */}
            <button
              type="button"
              onClick={() => onDeleteSnapshot(snap.id)}
              className="min-h-[44px] w-11 rounded-xl text-slate-400 hover:text-rose-600 bg-slate-50 hover:bg-rose-50 border border-slate-200/70 hover:border-rose-200 transition-all cursor-pointer flex items-center justify-center active:scale-95 shrink-0"
              title={isEnglish ? "Delete Snapshot" : "स्क्रीनशॉट हटाएं"}
              aria-label={isEnglish ? "Delete Snapshot" : "स्क्रीनशॉट हटाएं"}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 pb-12 animate-fade-in">
      {filteredSnapshots.map((snap, idx) => renderSnapshotCard(snap, idx))}
    </div>
  );
};
