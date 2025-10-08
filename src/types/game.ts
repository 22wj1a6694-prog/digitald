export type BloomLevel = 'remember' | 'understand' | 'apply' | 'analyze' | 'evaluate' | 'create';

export type BettingAction = 'all-in' | 'show' | 'fold';

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  bloomLevel: BloomLevel;
  hint: string;
  explanation: string;
}

export interface GameState {
  currentHandIndex: number;
  currentQuestionIndex: number;
  chips: number;
  totalHands: number;
  score: number;
  history: HandResult[];
}

export interface HandResult {
  handNumber: number;
  questionsAnswered: number;
  chipsWon: number;
  chipsLost: number;
  accuracy: number;
  avatar: string;
  AIR: number; // All-in Ratio
  SR: number; // Show Ratio
  FR: number; // Fold Ratio
}

export interface BettingState {
  action: BettingAction | null;
  chipsBet: number;
  canReveal: boolean;
}
