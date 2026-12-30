
import { useState } from "react";
import "./App.css";

const cards = [
  {
    value: 1,
    color: "purple",
    numbers: [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 31]
  },
  {
    value: 2,
    color: "orange",
    numbers: [2, 3, 6, 7, 10, 11, 14, 15, 18, 19, 22, 23, 26, 27, 30, 31]
  },
  {
    value: 4,
    color: "green",
    numbers: [4, 5, 6, 7, 12, 13, 14, 15, 20, 21, 22, 23, 28, 29, 30, 31]
  },
  {
    value: 8,
    color: "pink",
    numbers: [8, 9, 10, 11, 12, 13, 14, 15, 24, 25, 26, 27, 28, 29, 30, 31]
  },
  {
    value: 16,
    color: "blue",
    numbers: [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31]
  }
];

function App() {
  const [started, setStarted] = useState(false);
  const [currentCard, setCurrentCard] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);

  function handleAnswer(answer) {
    const updatedAnswers = [...answers, answer];
    setAnswers(updatedAnswers);

    if (currentCard === 4) {
      const guessedNumber = cards.reduce(
        (sum, card, index) =>
          sum + (updatedAnswers[index] ? card.value : 0),
        0
      );

      setResult(guessedNumber);
    } else {
      setCurrentCard(currentCard + 1);
    }
  }

  function restartGame() {
    setStarted(false);
    setCurrentCard(0);
    setAnswers([]);
    setResult(null);
    setShowExplanation(false);
  }

  const selectedValues = cards
    .filter((card, index) => answers[index])
    .map(card => card.value);

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="brand">
          <div className="brand-icon">?</div>

          <div className="brand-text">
            <span>Number Guesser</span>
            <small>THE BINARY MAGIC GAME</small>
          </div>
        </div>

        <span className="tag">
          A little bit of magic ✨
        </span>
      </nav>

      <main className="game">
        {/* Welcome Screen */}
        {!started ? (
          <section className="welcome">
            <span className="eyebrow">
              ✦ THE NUMBER GUESSING GAME ✦
            </span>

            <h1>
              Can we guess
              <br />
              <span>your number?</span>
            </h1>

            <p>
              Think of a number between 1 and 31.
              Answer five simple questions and let us reveal it!
            </p>

            <button
              className="start-button"
              onClick={() => setStarted(true)}
            >
              Let's play →
            </button>
          </section>
        ) : result !== null ? (
          /* Result Screen */
          <section className="welcome result result-card">
            <div className="result-decoration">
              ✦ ✨ ✦
            </div>

            <span className="eyebrow">
              THE MAGIC REVEALED
            </span>

            <h1>
              We guessed
              <br />
              your number!
            </h1>

            <div className="result-number">
              {result}
              <span>!</span>
            </div>

            <p>
              Was that your number? We hope we got it right! 🎉
            </p>

            {/* Explanation Toggle */}
            <button
              className="explain-button"
              onClick={() => setShowExplanation(!showExplanation)}
            >
              {showExplanation
                ? "Hide explanation ↑"
                : "How did we guess? ↓"}
            </button>

            {/* Explanation Content */}
            {showExplanation && (
              <div className="explanation">
                <h2>
                  Here's the little secret! 🪄
                </h2>

                <p>
                  Each card has a special value:
                  1, 2, 4, 8 and 16.
                  Whenever you answer YES, we add that card's value.
                </p>

                <div className="calculation">
                  {selectedValues.length > 0 ? (
                    selectedValues.map((value, index) => (
                      <span
                        key={index}
                        className="calculation-number"
                      >
                        {value}
                      </span>
                    ))
                  ) : (
                    <span className="calculation-number">0</span>
                  )}
                </div>

                <div className="calculation-total">
                  {selectedValues.length > 0
                    ? selectedValues.join(" + ")
                    : "0"} = {result}
                </div>

                <p>
                  These values are powers of 2.
                  This is a clever mathematical idea called the{" "}
                  <strong>binary number system</strong>.
                  Each YES or NO combination represents a different number.
                </p>

                <div className="secret-note">
                  ✨ Five cards can identify every number
                  from 1 to 31.
                </div>
              </div>
            )}

            <button
              className="start-button"
              onClick={restartGame}
            >
              Play again ↻
            </button>

            <div className="result-caption">
              THANKS FOR PLAYING · NUMBER GUESSER
            </div>
          </section>
        ) : (
          /* Game Screen */
          <section className="game-screen">
            <span className="eyebrow">
              ✦ QUESTION {currentCard + 1} OF 5 ✦
            </span>

            <h1>
              Is your number
              <br />
              <span>on this card?</span>
            </h1>

            <p className="instruction">
              Look carefully. Does your number appear below?
            </p>

            <div className="progress">
              <div
                style={{
                  width: `${(currentCard + 1) * 20}%`
                }}
              />
            </div>

            <div className={`number-card ${cards[currentCard].color}`}>
              <div className="card-label">
                CARD {currentCard + 1}
              </div>

              <div className="number-grid">
                {cards[currentCard].numbers.map(number => (
                  <span key={number}>
                    {number}
                  </span>
                ))}
              </div>
            </div>

            <div className="answer-buttons">
              <button
                className="yes-button"
                onClick={() => handleAnswer(true)}
              >
                YES ✓
              </button>

              <button
                className="no-button"
                onClick={() => handleAnswer(false)}
              >
                NO ✕
              </button>
            </div>
          </section>
        )}
      </main>

      <footer>
        MADE WITH CURIOSITY & A LITTLE MAGIC ✨
      </footer>
    </div>
  );
}

export default App;
