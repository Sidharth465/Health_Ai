export interface ChatMessage {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: string;
}

export interface LabMarker {
  name: string;
  value: string;
  unit: string;
  referenceRange: string;
  status: "low" | "high" | "normal";
  explanation: string;
}

export interface LabReport {
  reportName: string;
  overallSummary: string;
  markers: LabMarker[];
  actionItems: string[];
  doctorConsultationNeeded: boolean;
}

export interface HealthProfile {
  age: number;
  gender: "male" | "female" | "other";
  weight: number; // kg
  height: number; // cm
  systolicBP: number; // mmHg
  diastolicBP: number; // mmHg
  fastingBloodSugar?: number; // mg/dL
  activityLevel: "sedentary" | "moderate" | "active";
  sleepHours: number;
  waterIntake: number; // liters
  symptoms: string[];
}

export interface HealthAssessment {
  score: number;
  status: string;
  cardioRisk: string;
  metabolicRisk: string;
  strengths: string[];
  areasOfConcern: string[];
  dietTips: string[];
  exerciseTips: string[];
  lifestyleTips: string[];
}

export interface VitalsState {
  waterIntake: number; // Liters
  steps: number;
  sleepHours: number;
  mood: "energetic" | "calm" | "tired" | "stressed" | "unwell";
  weight: number; // kg
  heartRate: number; // bpm
}
