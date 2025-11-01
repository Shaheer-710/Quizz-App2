import React, { useState } from 'react';
import quizData from '../../assets/Quizdata..jsx';
import './Quiz.css';
const Quiz = () => {
  let [current, setCurrent] = useState(0);
  let [selected, setSelected] = useState(null);
  let [score, setScore] = useState(0);
  let [finished, setFinished] = useState(false);

  let question = quizData[current].question;
  let options = quizData[current].options;

  const handleSelect = (option) => {
    setSelected(option);
  };

  const handleNext = () => {
    if (selected === quizData[current].answer) {
      setScore(score + 1);
    }

    setSelected(null);

    if (current < quizData.length - 1) {
      setCurrent(current + 1);
    } else {
      setFinished(true);
    }
  };

  if (finished) {
    return (
      <div className="quiz-container">
        <h1>Quiz Finished!</h1>
        <h2>Your Score: {score} / {quizData.length}</h2>
        <button onClick={() => { setCurrent(0); setScore(0); setFinished(false); }}>Restart</button>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <h1>Quiz App</h1>
      <h2>{question}</h2>
      <ul>
        {options.map((option, index) => (
          <li
            key={index}
            onClick={() => handleSelect(option)}
            className={selected === option ? 'selected' : ''}
          >
            {option}
          </li>
        ))}
      </ul>
      <button onClick={handleNext}>Next</button>
    </div>
  );
};

export default Quiz;
