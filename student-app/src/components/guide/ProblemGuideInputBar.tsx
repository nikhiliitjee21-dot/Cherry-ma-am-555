import React from "react";
import {
  Send,
  Image as ImageIcon,
  Camera,
  CheckCircle,
  HelpCircle,
  Lightbulb,
  Target,
  X,
} from "lucide-react";

export interface ProblemGuideInputBarProps {
  inputText: string;
  setInputText: (val: string) => void;
  isLoading: boolean;
  selectedImage: File | null;
  imagePreview: string | null;
  onSendMessage: (text?: string) => void;
  onGallerySelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onCameraSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onRemoveAttachedImage: () => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  cameraInputRef: React.RefObject<HTMLInputElement | null>;
}

export const ProblemGuideInputBar: React.FC<ProblemGuideInputBarProps> = ({
  inputText,
  setInputText,
  isLoading,
  selectedImage,
  imagePreview,
  onSendMessage,
  onGallerySelect,
  onCameraSelect,
  onRemoveAttachedImage,
  fileInputRef,
  cameraInputRef,
}) => {
  return (
    <>
      {/* Quick Response Chips */}
      <div className="bg-slate-50 border-t border-slate-200 px-3 py-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
        <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider shrink-0">
          Quick Reply:
        </span>
        <button
          type="button"
          disabled={isLoading}
          onClick={() => onSendMessage("हाँ, मैंने प्रश्न को हल कर लिया है! (Yes, I solved it!)")}
          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white rounded-xl text-xs font-bold shrink-0 cursor-pointer flex items-center gap-1.5 shadow-xs transition-all disabled:opacity-50"
        >
          <CheckCircle className="w-3.5 h-3.5 text-emerald-200" />
          <span>✅ हाँ, Solve हो गया!</span>
        </button>
        <button
          type="button"
          disabled={isLoading}
          onClick={() =>
            onSendMessage(
              "नहीं, मुझसे हल नहीं हो पाया। कृपया step-by-step guideline दीजिए। (No, I'm stuck, need guidance)"
            )
          }
          className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 active:scale-95 text-white rounded-xl text-xs font-bold shrink-0 cursor-pointer flex items-center gap-1.5 shadow-xs transition-all disabled:opacity-50"
        >
          <HelpCircle className="w-3.5 h-3.5 text-amber-200" />
          <span>❌ नहीं, अटक गया / Help chahiye</span>
        </button>
        <button
          type="button"
          disabled={isLoading}
          onClick={() => onSendMessage("Step 1 का hint या formula बताइए")}
          className="px-2.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200/80 rounded-xl text-xs font-semibold shrink-0 cursor-pointer flex items-center gap-1 transition-all disabled:opacity-50"
        >
          <Lightbulb className="w-3 h-3 text-[#796AEF]" />
          <span>Step 1 Hint</span>
        </button>
        <button
          type="button"
          disabled={isLoading}
          onClick={() => onSendMessage("Is there any unit conversion needed in this problem?")}
          className="px-2.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200/80 rounded-xl text-xs font-semibold shrink-0 cursor-pointer flex items-center gap-1 transition-all disabled:opacity-50"
        >
          <Target className="w-3 h-3 text-indigo-600" />
          <span>Unit Check</span>
        </button>
      </div>

      {/* Image Attachment Tray */}
      {imagePreview && (
        <div className="bg-slate-100 border-t border-slate-200 p-2.5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-12 h-12 rounded-xl overflow-hidden border border-slate-300 shrink-0 bg-slate-900">
              <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
            </div>
            <div className="text-left min-w-0">
              <p className="text-xs font-bold text-slate-800 truncate">
                {selectedImage?.name || "Problem Image Attached"}
              </p>
              <p className="text-[10px] text-slate-500 font-mono">Ready to deconstruct</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onRemoveAttachedImage}
            className="p-1.5 hover:bg-slate-200 rounded-full text-slate-600 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Input Footer Form */}
      <div className="bg-white border-t border-slate-200/90 p-2.5 sm:p-3 shrink-0">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSendMessage();
          }}
          className="flex items-center gap-1.5 sm:gap-2"
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={onGallerySelect}
            accept="image/*"
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="p-2 sm:p-2.5 hover:bg-indigo-50 text-slate-600 rounded-2xl transition-colors cursor-pointer shrink-0 border border-slate-200 hover:border-indigo-200"
            title="Upload photo from Gallery"
          >
            <ImageIcon className="w-4 h-4 sm:w-5 sm:h-5 text-[#796AEF]" />
          </button>

          <input
            type="file"
            ref={cameraInputRef}
            onChange={onCameraSelect}
            accept="image/*"
            capture="environment"
            className="hidden"
          />
          <button
            type="button"
            onClick={() => cameraInputRef.current?.click()}
            className="p-2 sm:p-2.5 hover:bg-indigo-50 text-slate-600 rounded-2xl transition-colors cursor-pointer shrink-0 border border-slate-200 hover:border-indigo-200"
            title="Capture photo from Camera"
          >
            <Camera className="w-4 h-4 sm:w-5 sm:h-5 text-[#796AEF]" />
          </button>

          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type your Maths, Physics, Chem problem or answer..."
            disabled={isLoading}
            className="flex-1 bg-slate-50 border border-slate-200/90 rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-[#796AEF] transition-all font-sans"
          />

          <button
            type="submit"
            disabled={isLoading || (!inputText.trim() && !selectedImage)}
            className={`p-2.5 sm:p-3 rounded-2xl font-bold flex items-center justify-center transition-all shrink-0 cursor-pointer shadow-md ${
              isLoading || (!inputText.trim() && !selectedImage)
                ? "bg-slate-200 text-slate-400 cursor-not-allowed shadow-none"
                : "bg-[#796AEF] hover:bg-indigo-700 text-white shadow-indigo-500/20 active:scale-95"
            }`}
          >
            <Send className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
          </button>
        </form>
      </div>
    </>
  );
};
