import { WordSubmitResponse, WordsListResponse } from "../types/WordTypes";

const API_BASE_URL = "";

export const wordApi = {
  async submitWord(word: string): Promise<WordSubmitResponse> {
    const response = await fetch(`${API_BASE_URL}/word`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ word }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to submit word");
    }

    return response.json();
  },

  async getRankedWords(): Promise<WordsListResponse> {
    const response = await fetch(`${API_BASE_URL}/words/ranked`);

    if (!response.ok) {
      throw new Error("Failed to fetch words");
    }

    return response.json();
  },
};
