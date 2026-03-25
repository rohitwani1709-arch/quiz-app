import React from 'react'
import './quiz.css'
import QuestionsList from './questionList'

function Quiz() {
  const questions = [
    {
      question: "What is React?",
      options: [
        "A JavaScript library for building user interfaces",
        "A programming language",
        "A database",
        "An operating system"
      ],
      answer: "A JavaScript library for building user interfaces"
    },
    {
      question: "What is JSX?",
      options: [
        "A syntax extension for JavaScript",
        "A database query language",
        "A CSS framework",
        "A server"
      ],
      answer: "A syntax extension for JavaScript"
    },
    {
      question: "Which hook is used to manage state in React?",
      options: [
        "useState",
        "useEffect",
        "useRef",
        "useContext"
      ],
      answer: "useState"
    },
    {
      question: "What is Node.js?",
      options: [
        "A JavaScript runtime environment",
        "A browser",
        "A programming language",
        "A database"
      ],
      answer: "A JavaScript runtime environment"
    },
    {
      question: "Which command is used to create a React app?",
      options: [
        "npx create-react-app app-name",
        "npm start",
        "npm install react",
        "node app.js"
      ],
      answer: "npx create-react-app app-name"
    },
    {
      question: "What does CSS stand for?",
      options: [
        "Cascading Style Sheets",
        "Computer Style Sheets",
        "Creative Style System",
        "Colorful Style Syntax"
      ],
      answer: "Cascading Style Sheets"
    }
  ];

  const [currentquestionIndex, setCurrentquestionIndex] = React.useState(0);
  const [selectedAnswer, setSelectedAnswer] = React.useState(null);
  const [score, setScore] = React.useState(0);
  const [showResult, setShowResult] = React.useState(false);

  const currentQuestion = questions[currentquestionIndex];

  // Simple background
  React.useEffect(() => {
    document.body.style.background = "#f5f5f5";
  }, []);

  const handleAnswerSelect = (answer) => {
    setSelectedAnswer(answer);
  };

  const handleNext = () => {
    if (selectedAnswer === currentQuestion.answer) {
      setScore(score + 1);
    }

    setSelectedAnswer(null);

    if (currentquestionIndex < questions.length - 1) {
      setCurrentquestionIndex(currentquestionIndex + 1);
    } else {
      setShowResult(true);
    }
  };

  if (showResult) {
    return (
      <div className="quiz-container">
        <h1>Quiz Complete</h1>
        <p>Your score: {score} / {questions.length}</p>

        <button onClick={() => {
          setCurrentquestionIndex(0);
          setScore(0);
          setShowResult(false);
        }}>
          Restart
        </button>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <p>Question {currentquestionIndex + 1} / {questions.length}</p>

      <QuestionsList
        question={currentQuestion.question}
        options={currentQuestion.options}
        onSelect={handleAnswerSelect}
        selectedAnswer={selectedAnswer}
      />

      <button onClick={handleNext} disabled={!selectedAnswer}>
        Next
      </button>
    </div>
  );
}

export default Quiz;