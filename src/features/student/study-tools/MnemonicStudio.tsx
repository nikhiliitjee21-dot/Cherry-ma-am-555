import React from "react";
import { AnimatePresence, motion } from "motion/react";
import { Lightbulb, Sparkles } from "lucide-react";
import { MnemonicItem, MnemonicStudioProps } from "../../../components/mnemonic/types";
import { MnemonicCard } from "../../../components/mnemonic/MnemonicCard";
import { MnemonicGeneratorDrawer } from "../../../components/mnemonic/MnemonicGeneratorDrawer";
import { MnemonicHeaderHub } from "../../../components/mnemonic/MnemonicHeaderHub";
import { useMnemonicStudio } from "../../../components/mnemonic/useMnemonicStudio";

export type { MnemonicItem, MnemonicStudioProps };

export const MnemonicStudio: React.FC<MnemonicStudioProps> = ({
  studentName = "Student",
  grade = "10",
  board = "CBSE",
  subject = "Science",
  onAskKiaraInChat,
  onStartVoiceCall,
}) => {
  const {
    mnemonics,
    selectedSubject,
    setSelectedSubject,
    searchQuery,
    setSearchQuery,
    savedVaultIds,
    flippedCardId,
    setFlippedCardId,
    speakingId,
    isGenerating,
    customTopic,
    setCustomTopic,
    generatorStyle,
    setGeneratorStyle,
    generatorSubject,
    setGeneratorSubject,
    showGeneratorDrawer,
    setShowGeneratorDrawer,
    toggleSaveVault,
    handleToggleMastered,
    handleListenTrick,
    handleGenerateCustomMnemonic,
    filteredMnemonics,
    masteredCount,
    masteryPercentage,
  } = useMnemonicStudio(studentName, grade, board);

  return (
    <div className="space-y-4 font-sans text-left">
      <MnemonicHeaderHub
        masteredCount={masteredCount}
        totalCount={mnemonics.length}
        masteryPercentage={masteryPercentage}
        savedVaultCount={savedVaultIds.length}
        selectedSubject={selectedSubject}
        onSelectSubject={setSelectedSubject}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        showGeneratorDrawer={showGeneratorDrawer}
        onToggleGeneratorDrawer={() => setShowGeneratorDrawer((prev) => !prev)}
      />

      {/* AI Instant Generator Drawer */}
      <AnimatePresence>
        {showGeneratorDrawer && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <MnemonicGeneratorDrawer
              customTopic={customTopic}
              setCustomTopic={setCustomTopic}
              generatorSubject={generatorSubject}
              setGeneratorSubject={setGeneratorSubject}
              generatorStyle={generatorStyle}
              setGeneratorStyle={setGeneratorStyle}
              isGenerating={isGenerating}
              onGenerate={handleGenerateCustomMnemonic}
              onClose={() => setShowGeneratorDrawer(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3D Interactive Flip Flashcards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filteredMnemonics.map((item) => (
          <MnemonicCard
            key={item.id}
            item={item}
            isFlipped={flippedCardId === item.id}
            isSaved={savedVaultIds.includes(item.id)}
            isSpeaking={speakingId === item.id}
            onFlip={() => setFlippedCardId(flippedCardId === item.id ? null : item.id)}
            onToggleVault={(e) => toggleSaveVault(item.id, e)}
            onToggleMastered={(e) => handleToggleMastered(item.id, e)}
            onListenTrick={(e) => handleListenTrick(item, e)}
            onAskKiaraInChat={onAskKiaraInChat}
            onStartVoiceCall={onStartVoiceCall}
          />
        ))}
      </div>

      {filteredMnemonics.length === 0 && (
        <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center space-y-2">
          <Lightbulb className="w-8 h-8 text-slate-300 mx-auto" />
          <h5 className="text-sm font-black text-slate-800">No Mnemonics Found</h5>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            {selectedSubject === "Vault"
              ? "You haven't saved any mnemonics to your vault yet. Tap the bookmark icon on any card to save it!"
              : `No mnemonics matched "${searchQuery}". Tap "Invent New Mnemonic ✨" to create one instantly!`}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedSubject("All");
              setSearchQuery("");
            }}
            className="text-xs font-bold text-[#796AEF] hover:underline pt-1 cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Bottom CTA */}
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            if (onAskKiaraInChat) {
              onAskKiaraInChat(
                `Kiara, mujhe mere current syllabus (${subject}, Class ${grade}) ke top 5 most confusing formulas ke mnemonics batao.`
              );
            }
          }}
          className="w-full sm:w-auto bg-[#796AEF] hover:bg-indigo-700 text-white text-xs font-bold uppercase px-6 py-3 rounded-2xl transition-all cursor-pointer shadow-md active:scale-95 flex items-center justify-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Ask Kiara For Syllabus-Wise Top Formula Mnemonics 💡</span>
        </button>
      </div>
    </div>
  );
};

export default MnemonicStudio;
