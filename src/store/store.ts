import { configureStore } from "@reduxjs/toolkit";
import wordsReducer from "./wordsSlice";

const loadState = () => {
  try {
    const serializedState = localStorage.getItem("wordGameState");
    if (serializedState === null) {
      return undefined;
    }
    const parsed = JSON.parse(serializedState);
    return {
      words: parsed.words,
    };
  } catch (err) {
    return undefined;
  }
};

const preloadedState = loadState();

export const store = configureStore({
  reducer: {
    words: wordsReducer,
  },
  ...(preloadedState && { preloadedState }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

const saveState = (state: RootState) => {
  try {
    const serializedState = JSON.stringify({
      words: state.words,
    });
    localStorage.setItem("wordGameState", serializedState);
  } catch (err) {}
};

store.subscribe(() => {
  saveState(store.getState());
});
