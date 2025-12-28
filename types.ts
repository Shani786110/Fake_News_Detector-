
export interface AnalysisResult {
  score: number; // 0 to 100
  verdict: 'Reliable' | 'Questionable' | 'Unreliable' | 'Satire' | 'Potentially Misleading';
  bias: string;
  sentiment: string;
  keyClaims: Claim[];
  logicalFallacies: string[];
  summary: string;
  sources: Source[];
}

export interface Claim {
  claim: string;
  isVerified: boolean;
  explanation: string;
}

export interface Source {
  title: string;
  url: string;
}

export interface AppState {
  input: string;
  isAnalyzing: boolean;
  result: AnalysisResult | null;
  error: string | null;
}
