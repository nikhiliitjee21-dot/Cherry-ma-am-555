export interface CommissionLedgerEntry {
  id: string;
  studentId: string;
  studentName: string;
  studentGrade?: string;
  activityName: string;
  level: number;
  amount: number;
  date: string;
  status: string;
  planName?: string;
  planPriceINR?: number;
  appliedPercent?: number;
  tierLabel?: string;
}
