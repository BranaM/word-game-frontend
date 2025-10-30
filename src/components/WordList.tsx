import { useEffect } from "react";
import { useAppSelector, useAppDispatch } from "../store/hooks";
import { fetchWords } from "../store/wordsSlice";

export const WordList = () => {
  const dispatch = useAppDispatch();
  const { words, lastSubmittedId, loading } = useAppSelector(
    (state) => state.words
  );

  useEffect(() => {
    if (words.length === 0) {
      dispatch(fetchWords());
    }
  }, [dispatch, words.length]);

  if (loading && words.length === 0) {
    return <div className="loading">Loading words...</div>;
  }

  if (words.length === 0) {
    return (
      <div className="word-list-container">
        <h2>Submitted Words</h2>
        <p className="empty-state">
          No words submitted yet. Enter a word above to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="word-list-container">
      <h2>Submitted Words ({words.length})</h2>
      <div className="word-list">
        {words.map((word) => (
          <div
            key={word.id}
            className={`word-item ${
              word.id === lastSubmittedId ? "highlighted" : ""
            }`}
          >
            <span className="word-text">{word.word}</span>
            <span className="word-score">Score: {word.score}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
