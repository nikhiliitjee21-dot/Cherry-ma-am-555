import { StudentSubscriptionRecord, SubscriptionPlan, UpiConfig } from "../../utils/subscriptionStore";
import { StudentReferralSummary, WithdrawalRecord, ReferralCommissionConfig, PlanReferralTier, getReferralSystemMetrics } from "../../utils/referralStore";

export type ReferralSystemMetrics = ReturnType<typeof getReferralSystemMetrics>;

export type AdminTabType =
  | "overview"
  | "students"
  | "referrals"
  | "pricing"
  | "audit"
  | "analytics"
  | "access"
  | "specs"
  | "questions";

export interface StudentCRMRecord {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  grade: string;
  board: string;
  subject: string;
  mediumOfLearning: string;
  updatedAt: string;
  totalSessions: number;
  totalQuizzes: number;
  quizAccuracy: number; // percentage (0-100)
  weakTopics: string[];
  strongTopics: string[];
  isRealFirestoreUser: boolean;
  notesCount: number;
  isPro?: boolean;
  subscriptionStatus?: "active" | "pending_verification" | "free" | "expired" | "suspended" | "pending" | "revoked" | string;
  subscriptionPlan?: string;
  planId?: string;
  subscriptionExpires?: string;
  utrNumber?: string;
  paymentAmount?: number;
  submittedAt?: string;
  approvedBy?: string;
  notes?: string;
  isManualAdminProvisioned?: boolean;
  isSuspended?: boolean;
  suspensionReason?: string;
  suspendedAt?: string;
  suspendedBy?: string;
}

export interface AdminDashboardProps {
  currentUser: any;
  onSignOut: () => void;
  onSwitchToStudentView: (preset?: {
    grade?: string;
    subject?: string;
    board?: string;
    mediumOfLearning?: string;
    name?: string;
  }) => void;
  onToast?: (message: string, type?: "success" | "error" | "info" | "warning") => void;
  studentDetails?: {
    name: string;
    grade: string;
    subject: string;
    board?: string;
    mediumOfLearning?: string;
  };
}

export const SAMPLE_STUDENTS: StudentCRMRecord[] = [
  {
    id: "std_aarav_10",
    name: "Aarav Sharma",
    email: "aarav.sharma24@gmail.com",
    grade: "Class 10",
    board: "CBSE",
    subject: "Science",
    mediumOfLearning: "Hinglish",
    updatedAt: "Today, 10:30 AM",
    totalSessions: 14,
    totalQuizzes: 12,
    quizAccuracy: 88,
    weakTopics: ["Refraction through Prism", "Ohm's Law Graph Questions"],
    strongTopics: ["Chemical Reactions", "Human Eye & Colourful World"],
    isRealFirestoreUser: false,
    notesCount: 8,
    isPro: false,
    subscriptionStatus: "pending_verification",
    subscriptionPlan: "6-Month Special Launch",
    utrNumber: "428901847291",
    paymentAmount: 149,
    submittedAt: "Today, 10:15 AM",
    notes: "Google Pay UPI - Awaiting Admin Approval",
  },
  {
    id: "std_priya_12",
    name: "Priya Patel",
    email: "priya.patel.study@gmail.com",
    grade: "Class 12",
    board: "CBSE",
    subject: "Physics",
    mediumOfLearning: "English",
    updatedAt: "Yesterday, 4:15 PM",
    totalSessions: 22,
    totalQuizzes: 19,
    quizAccuracy: 92,
    weakTopics: ["Gauss's Law Applications", "LCR Resonance Circuits"],
    strongTopics: ["Electrostatic Potential", "Current Electricity"],
    isRealFirestoreUser: false,
    notesCount: 15,
    isPro: true,
    subscriptionStatus: "active",
    subscriptionPlan: "1-Year Mastery Pro",
    utrNumber: "419204817263",
    paymentAmount: 1499,
    subscriptionExpires: "12 Mar 2027",
    submittedAt: "3 days ago",
    approvedBy: "Admin",
  },
  {
    id: "std_rohan_10",
    name: "Rohan Gupta",
    email: "rohan.gupta.math@gmail.com",
    grade: "Class 10",
    board: "CBSE",
    subject: "Mathematics",
    mediumOfLearning: "Hinglish",
    updatedAt: "2 days ago",
    totalSessions: 9,
    totalQuizzes: 8,
    quizAccuracy: 74,
    weakTopics: ["Quadratic Roots Discrimination", "Trigonometric Proofs"],
    strongTopics: ["Polynomials", "Real Numbers"],
    isRealFirestoreUser: false,
    notesCount: 5,
    isPro: false,
    subscriptionStatus: "free",
    subscriptionPlan: "Free Tier",
    paymentAmount: 0,
    submittedAt: "5 days ago",
  },
  {
    id: "std_ananya_9",
    name: "Ananya Verma",
    email: "ananya.v.science@gmail.com",
    grade: "Class 9",
    board: "ICSE",
    subject: "Science",
    mediumOfLearning: "Hindi",
    updatedAt: "3 days ago",
    totalSessions: 11,
    totalQuizzes: 10,
    quizAccuracy: 82,
    weakTopics: ["Archimedes Principle", "Cell Organelles Functions"],
    strongTopics: ["Motion & Velocity Equations", "Matter in Our Surroundings"],
    isRealFirestoreUser: false,
    notesCount: 7,
    isPro: false,
    subscriptionStatus: "pending_verification",
    subscriptionPlan: "1-Month Focus Plan",
    utrNumber: "439281726354",
    paymentAmount: 199,
    submittedAt: "Yesterday, 3:45 PM",
    notes: "PhonePe UPI Transaction",
  },
  {
    id: "std_kabir_11",
    name: "Kabir Mehta",
    email: "kabir.mehta11@gmail.com",
    grade: "Class 11",
    board: "CBSE",
    subject: "Chemistry",
    mediumOfLearning: "English",
    updatedAt: "5 days ago",
    totalSessions: 6,
    totalQuizzes: 5,
    quizAccuracy: 65,
    weakTopics: ["Hybridization of Orbitals", "Thermodynamics Entropy"],
    strongTopics: ["Periodic Trends", "Chemical Bonding Basics"],
    isRealFirestoreUser: false,
    notesCount: 4,
    isPro: false,
    subscriptionStatus: "suspended",
    subscriptionPlan: "Suspended",
    paymentAmount: 0,
    submittedAt: "10 days ago",
    notes: "Access revoked by admin",
  },
];
