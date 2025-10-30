export interface Word {
  id: number;
  word: string;
  score: number;
  createdAt: string;
}

export interface WordSubmitResponse {
  success: boolean;
  word: string;
  score: number;
  message: string;
}

export interface WordsListResponse {
  success: boolean;
  count: number;
  words: Word[];
}
