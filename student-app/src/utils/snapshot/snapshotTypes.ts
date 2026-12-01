export interface SubjectBadge {
  name: string;
  icon: string;
  color: string;
  bg: string;
}

export interface BoardSnapshotItem {
  id: string;
  snapshotId: string;
  userId: string;
  topicTitle: string;
  description: string;
  imgData: string;
  subject: string;
  grade: string;
  topicIndex: number;
  timestamp: { seconds: number; nanoseconds: number };
}

export interface CaptureSnapshotParams {
  topicIndex: number;
  boardContent: string;
  isManual?: boolean;
  topics: string[];
  boardBg: string;
  subject: string;
  grade: string;
  sessionId?: string | null;
  currentUser?: any;
  onSnapshotSaved?: (snapshot: any) => void;
  addToast?: (msg: string, type?: "info" | "success" | "error" | "warning") => void;
}
