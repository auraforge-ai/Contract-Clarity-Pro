export type AnalysisPersona = 'Formal Paralegal' | 'Casual Friend' | 'Sassy & Skeptical';
export type AppMode = 'Analyze' | 'Compare';

export interface AnalysisClause {
  clauseTitle: string;
  summary: string;
  originalText: string;
  riskLevel: 'Low' | 'Standard' | 'High Concern';
  suggestedQuestions: string[];
  actionableInsight?: string;
}

export interface ComparisonChange {
  changeType: 'Added' | 'Removed' | 'Modified';
  summary: string;
  riskAssessment: string;
  originalText?: string; // Present for Removed and Modified
  revisedText?: string;  // Present for Added and Modified
}

// New Theme types
export type ThemeName = 'Genesis' | 'Paper Light' | 'Retro Terminal';

export interface Theme {
  name: ThemeName;
  main: {
    bg: string;
    text: string;
    textSecondary: string;
    textTertiary: string;
    border: string;
    accent: string;
    accentHover: string;
  };
  card: {
    bg: string;
    border: string;
    ring: string;
    shadow: string;
    hover: string;
  };
  button: {
    primary: string;
    secondary: string;
    tertiary: string;
  };
  input: {
    bg: string;
    border: string;
    ring: string;
    placeholder: string;
  };
  risk: {
    low: string;
    standard: string;
    high: string;
  };
  quote: {
    bg: string;
    border: string;
    text: string;
  };
  diff: {
    added: string;
    removed: string;
    modified: string;
  };
  font: string;
}