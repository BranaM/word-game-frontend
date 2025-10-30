import { useState, FormEvent } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { submitWord, clearSubmitStatus } from "../store/wordsSlice";

export const WordForm = () => {
  const [inputWord, setInputWord] = useState("");
  const dispatch = useAppDispatch();
  const { loading, submitMessage, error, messageType } = useAppSelector(
    (state) => state.words
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!inputWord.trim()) {
      return;
    }

    await dispatch(submitWord(inputWord.trim()));
    setInputWord("");

    setTimeout(() => {
      dispatch(clearSubmitStatus());
    }, 5000);
  };

  return (
    <div className="word-form-container">
      <h1>Word Game</h1>
      <form onSubmit={handleSubmit} className="word-form">
        <div className="input-group">
          <input
            type="text"
            value={inputWord}
            onChange={(e) => setInputWord(e.target.value)}
            placeholder="Enter a word..."
            disabled={loading}
            className="word-input"
          />
          <button
            type="submit"
            disabled={loading || !inputWord.trim()}
            className="submit-button"
          >
            {loading ? "Submitting..." : "Submit"}
          </button>
        </div>
      </form>

      {submitMessage && (
        <div className={`message ${messageType || "info"}`}>
          {submitMessage}
        </div>
      )}

      {error && <div className="message error">{error}</div>}
    </div>
  );
};
