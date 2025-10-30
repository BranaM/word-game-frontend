import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { Word } from "../types/WordTypes";
import { wordApi } from "../api/wordApi";

interface WordsState {
  words: Word[];
  lastSubmittedId: number | null;
  loading: boolean;
  error: string | null;
  submitSuccess: boolean;
  submitMessage: string | null;
  messageType: "success" | "info" | "error" | null;
}

const initialState: WordsState = {
  words: [],
  lastSubmittedId: null,
  loading: false,
  error: null,
  submitSuccess: false,
  submitMessage: null,
  messageType: null,
};

export const submitWord = createAsyncThunk(
  "words/submitWord",
  async (word: string, { rejectWithValue }) => {
    try {
      const response = await wordApi.submitWord(word);
      return response;
    } catch (error) {
      return rejectWithValue((error as Error).message);
    }
  }
);

export const fetchWords = createAsyncThunk(
  "words/fetchWords",
  async (_, { rejectWithValue }) => {
    try {
      const response = await wordApi.getRankedWords();
      return response.words;
    } catch (error) {
      return rejectWithValue((error as Error).message);
    }
  }
);

const wordsSlice = createSlice({
  name: "words",
  initialState,
  reducers: {
    clearSubmitStatus: (state) => {
      state.submitSuccess = false;
      state.submitMessage = null;
      state.error = null;
      state.messageType = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitWord.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.submitSuccess = false;
        state.submitMessage = null;
        state.messageType = null;
      })
      .addCase(submitWord.fulfilled, (state, action) => {
        state.loading = false;
        state.submitSuccess = action.payload.success;

        if (action.payload.success) {
          const existingWordIndex = state.words.findIndex(
            (w) => w.word === action.payload.word
          );

          if (existingWordIndex !== -1) {
            const existingWord = state.words[existingWordIndex];
            state.words[existingWordIndex] = {
              ...existingWord,
              score: action.payload.score,
              createdAt: new Date().toISOString(),
            };
            state.lastSubmittedId = existingWord.id;
            state.submitMessage = `Word "${action.payload.word}" already exists, with ${action.payload.score} score!`;
            state.messageType = "info";
          } else {
            const newWord: Word = {
              id: Date.now(),
              word: action.payload.word,
              score: action.payload.score,
              createdAt: new Date().toISOString(),
            };
            state.words.push(newWord);
            state.lastSubmittedId = newWord.id;
            state.submitMessage = `Word "${action.payload.word}" successfully saved, with ${action.payload.score} score!`;
            state.messageType = "success";
          }
          state.words.sort((a, b) => b.score - a.score);
        } else {
          state.submitMessage = `Word "${action.payload.word}" - ${action.payload.message}`;
          state.messageType = "error";
        }
      })
      .addCase(submitWord.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.submitSuccess = false;
      })
      .addCase(fetchWords.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWords.fulfilled, (state, action: PayloadAction<Word[]>) => {
        state.loading = false;
        state.words = action.payload;
      })
      .addCase(fetchWords.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearSubmitStatus } = wordsSlice.actions;
export default wordsSlice.reducer;
