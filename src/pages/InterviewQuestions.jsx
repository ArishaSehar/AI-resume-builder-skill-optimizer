// ======================================
// CSS Import
// ======================================

import "./InterviewQuestions.css";

// ======================================
// React Imports
// ======================================
import { useNavigate } from "react-router-dom";
import { useState } from "react";

// ======================================
// Main Component
// ======================================

function InterviewQuestions() {
const navigate = useNavigate();
  // ======================================
  // Dummy Questions
  // Baad mein AI se ayenge
  // ======================================

  const questions = [

    "Tell me about yourself.",

    "Why do you want this role?",

    "What are your strengths?",

    "What are your weaknesses?",

    "Explain your latest project.",

    "Why should we hire you?",

    "What is React?",

    "What is useEffect?",

    "Difference between state and props?",

    "What is Virtual DOM?",

    "Explain API integration.",

    "What is asynchronous JavaScript?",

    "Difference between let, var and const?",

    "What are React Hooks?",

    "What is component lifecycle?"
  ];

  // ======================================
  // Answers State
  // ======================================

  const [answers, setAnswers] =
    useState({});

  // ======================================
  // Score State
  // ======================================

  const [score, setScore] =
    useState(null);

  // ======================================
  // Answer Change
  // ======================================

  const handleAnswerChange = (
    index,
    value
  ) => {

    setAnswers({
      ...answers,
      [index]: value
    });

  };

  // ======================================
  // Submit Answers
  // Dummy Scoring
  // ======================================

  const handleSubmit = () => {

    let answered = 0;

    Object.values(
      answers
    ).forEach((answer) => {

      if (
        answer.trim() !== ""
      ) {
        answered++;
      }

    });

    const finalScore =
      Math.round(
        (answered /
          questions.length) *
        100
      );

    setScore(
      finalScore
    );

  };

  return (

    <div className="interview-page">

      <div className="interview-card">

        <h1>
          AI Interview Questions
        </h1>

        <p>
          Answer the questions
          below to evaluate your
          preparation.
        </p>

        {

          questions.map(
            (
              question,
              index
            ) => (

              <div
                className="question-box"
                key={index}
              >

                <h3>
                  Q{index + 1}.
                  {question}
                </h3>

                <textarea
                  placeholder="Write your answer here..."
                  onChange={(e)=>
                    handleAnswerChange(
                      index,
                      e.target.value
                    )
                  }
                />

              </div>

            )
          )

        }

    <button
  className="submit-btn"
  onClick={
    handleSubmit
  }
>
  Check Score
</button>

{
  score !== null && (

    <div className="score-box">

      Your Score:
      {score}%

    </div>

  )
}
        

      </div>

    </div>

  );
}

export default InterviewQuestions;