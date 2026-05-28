export type ClientRole = "admin" | "host" | "player";
export type GamePhase = "lobby" | "board" | "question" | "final_wager" | "final_answer" | "ended";

export interface Player {
  id: string;
  name: string;
  score: number;
  ready: boolean;
  connected: boolean;
}

export interface QuestionCell {
  id: string;
  category: string;
  value: number;
  type: "text" | "image" | "lyrics";
  prompt: string;
  image?: string;
  answer: string;
  used: boolean;
}

export interface RoundData {
  index: 1 | 2;
  title: string;
  board: QuestionCell[][];
}

export interface ActiveQuestion {
  questionId: string;
  category: string;
  value: number;
  type: "text" | "image" | "lyrics";
  prompt: string;
  image?: string;
  answer: string;
  roundIndex: 1 | 2;
  answerRevealed: boolean;
}

export interface RoomState {
  roomCode: string;
  phase: GamePhase;
  players: Player[];
  rounds: RoundData[];
  currentRoundIndex: 1 | 2;
  activeQuestion: ActiveQuestion | null;
  buzzOpen: boolean;
  buzzWinnerId: string | null;
  questionTimerMs: number;
  timerEndsAt: number | null;
  finalPrompt: string;
  finalWagers: Record<string, number>;
  finalAnswers: Record<string, string>;
  hostConnected: boolean;
  adminConnected: boolean;
  eventLog: string[];
}

export interface PublicState {
  roomCode: string;
  phase: GamePhase;
  players: Player[];
  rounds: RoundData[];
  currentRoundIndex: 1 | 2;
  activeQuestion: ActiveQuestion | null;
  buzzOpen: boolean;
  buzzWinnerId: string | null;
  questionTimerMs: number;
  timerEndsAt: number | null;
  finalPrompt: string;
  hostConnected: boolean;
  adminConnected: boolean;
  eventLog: string[];
}
