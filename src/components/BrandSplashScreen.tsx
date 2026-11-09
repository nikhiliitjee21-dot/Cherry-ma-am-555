import React, { useEffect } from "react";
import {
  SplashAmbientAura,
  SplashHeaderBar,
  SplashHeroStage,
  SplashProgressFooter,
} from "./splash";

export interface BrandSplashScreenProps {
  onComplete: () => void;
}

export const BrandSplashScreen: React.FC<BrandSplashScreenProps> = ({ onComplete }) => {
  // Auto-progress to next phase after 3.2s
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3200);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      id="brand-splash-screen"
      onClick={onComplete}
      className="w-full h-full min-h-full flex-1 bg-[#F8FAFC] text-slate-900 flex flex-col items-center justify-between p-5 sm:p-6 relative overflow-hidden select-none cursor-pointer"
    >
      {/* Dynamic Ambient Background Aura Rings & Twinkles */}
      <SplashAmbientAura />

      {/* Top Floating App Header Bar */}
      <SplashHeaderBar onSkip={onComplete} />

      {/* Main Center Stage: Animated Logo, Typography & Feature Badges */}
      <SplashHeroStage />

      {/* Bottom Progress Bar & Tap to Continue */}
      <SplashProgressFooter />
    </div>
  );
};
