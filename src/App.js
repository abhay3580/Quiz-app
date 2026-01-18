import React, { useState } from "react";
import "./App.css"; // optional CSS

const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Tool Markup Language",
      "Hyper Text Markup Language",
      "High Text Markup Language",
      "Hyperlinks Text Mark Language"
    ],
    correctAnswer: 1
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "JQuery", "CSS", "XML"],
    correctAnswer: 2
  },
  {
    question: "Which is not a JavaScript framework?",
    options: ["React", "Angular", "Vue", "Django"],
    correctAnswer: 3
  },
  {
    question: "Inside which HTML element do we put JavaScript?",
    options: ["<js>", "<javascript>", "<script>", "<scripting>"],
    correctAnswer: 2
  },
  {
    question: "Which hook is used for state in React?",
    options: ["useEffect", "useState", "useRef", "useContext"],
    correctAnswer: 1
  }
];

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  // BONUS STATES
  const [isCorrect, setIsCorrect] = useState(null);

  const handleNext = () => {
    if (selectedOption === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
      setIsCorrect(true);
    } else {
      setIsCorrect(false);
    }

    setTimeout(() => {
      setIsCorrect(null);
      setSelectedOption(null);

      if (currentQuestion + 1 < questions.length) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setShowResult(true);
      }
    }, 800); // small delay for feedback
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedOption(null);
    setShowResult(false);
    setIsCorrect(null);
  };

  return (
    <div className="container">
      {!showResult ? (
        <>
          {/* Progress Bar */}
          <div style={{ marginBottom: "15px" }}>
            <div
              style={{
                height: "10px",
                width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                backgroundColor: "green",
                borderRadius: "5px"
              }}
            ></div>
          </div>

          {/* Question Number */}
          <h2>
            Question {currentQuestion + 1} / {questions.length}
          </h2>

          {/* Question Text */}
          <p>{questions[currentQuestion].question}</p>

          {/* Options */}
          {questions[currentQuestion].options.map((option, index) => (
            <div
              key={index}
              style={{
                backgroundColor:
                  selectedOption === index ? "#d1e7dd" : "transparent",
                padding: "6px",
                borderRadius: "5px",
                marginBottom: "5px"
              }}
            >
              <input
                type="radio"
                name="option"
                disabled={selectedOption !== null}
                checked={selectedOption === index}
                onChange={() => setSelectedOption(index)}
              />
              <label style={{ marginLeft: "8px" }}>{option}</label>
            </div>
          ))}

          {/* Correct / Incorrect Feedback */}
          {isCorrect !== null && (
            <p style={{ color: isCorrect ? "green" : "red" }}>
              {isCorrect ? "Correct Answer " : "Wrong Answer "}
            </p>
          )}

          {/* Next Button */}
          <button
            onClick={handleNext}
            disabled={selectedOption === null}
          >
            Next
          </button>
        </>
      ) : (
        <>
          {/* Result Screen */}
          <h2>Quiz Completed 🎉</h2>
          <p>Your Score: {score}</p>
          <p>Total Questions: {questions.length}</p>

          <button onClick={restartQuiz}>Restart Quiz</button>
        </>
      )}
    </div>
  );
}

export default App;
