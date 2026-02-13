
export type AppTab = 'OVERVIEW' | 'BENCH' | 'ASSESSMENT';

export type BeakerId = 'Fe' | 'Cu' | 'Co';

export type QuestStepType = 'INSTRUCTION' | 'ACTION' | 'OBSERVATION' | 'SYSTEM_COMPLETE';

export interface BeakerState {
  id: BeakerId;
  name: string;
  volume: number; // in mL
  baseColor: string; // The color of the solution
  turbidity: number; // 0 to 1
  precipitateAmount: number; // 0 to 1
  precipitateColor: string;
  labels: string[];
}

export interface QuestStep {
  id: number;
  system: BeakerId;
  type: QuestStepType;
  title: string;
  text: string;
  targetAction?: string;
  hint?: string;
  feedback?: string;
  observationQuestion?: string;
  correctObservation?: string;
}

export interface AssessmentQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
