export * from "./labTypes";
import { AISimulationSpec } from "./labTypes";

export type CuratedSimulationSpec = AISimulationSpec;

export interface VirtualLabStudioProps {
  studentGrade?: string;
  studentSubject?: string;
  mediumOfLearning?: string;
  onOpenClassroomWithTopic: (topicTitle: string, experimentDetails?: any) => void;
  initialMode?: "ready" | "custom_ai" | "visualiser";
  onBackToHub?: () => void;
  hideHeader?: boolean;
  openVisualiserDirectly?: boolean;
}
