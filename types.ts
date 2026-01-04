
export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
}

export interface StoredAssessment {
  id: string;
  date: string;
  data: SymptomData;
  result: RiskAnalysis;
}

export interface SymptomData {
  age: number;
  weight: number;
  height: number;
  cycleLength: number;
  regularity: 'regular' | 'irregular';
  weightGain: boolean;
  hirsutism: boolean;
  acne: boolean;
  hairLoss: boolean;
  skinDarkening: boolean;
  fastFood: 'rarely' | 'occasionally' | 'frequently';
  exercise: 'none' | 'moderate' | 'regular';
}

export interface RiskAnalysis {
  riskLevel: 'Low' | 'Medium' | 'High';
  confidenceScore: number;
  analysisSummary: string;
  recommendations: string[];
  disclaimer: string;
  contributingFactors: {
    factor: string;
    impact: 'High' | 'Medium' | 'Low';
    reason: string;
  }[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
