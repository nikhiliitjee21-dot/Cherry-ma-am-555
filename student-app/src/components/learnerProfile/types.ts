export type LearnerTab = 
  | "weak_topics" 
  | "subscription" 
  | "refer_earn" 
  | "history" 
  | "privacy" 
  | "settings";

export interface LearnerProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onToast?: (msg: string, type?: "info" | "success" | "warning" | "error" | any) => void;
  onSignOut?: () => void;
}
