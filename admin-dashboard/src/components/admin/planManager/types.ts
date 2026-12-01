export interface PlanFormData {
  id?: string;
  name: string;
  tagline: string;
  durationMonths: number;
  durationLabel: string;
  priceINR: number;
  originalPriceINR: number;
  popular: boolean;
  features: string[];
}

export const DEFAULT_FEATURE_PRESETS = [
  "Unlimited 1-on-1 Cherry Ma'am Live Socratic Teaching",
  "Full Virtual Lab Simulation Sandbox (Class 6-12)",
  "10-Year PYQ Predicted Papers & Step-wise Marking",
  "Interactive 24/7 Kiara & Socratic Voice Whiteboard",
  "Chapter Smart Handbooks, Infographics & PDF Exports",
  "Instant Referral Earning Program (Earn ₹50 per friend)",
];
