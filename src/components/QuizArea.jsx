import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle } from 'lucide-react';

export default function QuizArea({ questions, subPageId, onComplete }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Reset state when subpage changes
  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
  }, [subPageId]);

  const handleSelect = (qIndex, optionIndex) => {
    if (submitted) return;
    setAnswers(prev => ({
      ...prev,
      [qIndex]: optionIndex
    }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    // Calculate if they passed
    let score = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.answerIndex) {
        score++;
      }
    });

    if (score === questions.length) {
      onComplete(subPageId);
    }
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.answerIndex) score++;
    });
    return score;
  };

  return (
    <div className="quiz-area glass-panel">
      <h3>Knowledge Check</h3>
      <p className="quiz-desc">Test your understanding before moving on.</p>
      
      <div className="questions-list">
        {questions.map((q, qIdx) => {
          const userAnswer = answers[qIdx];
          const isCorrect = userAnswer === q.answerIndex;
          
          return (
            <div key={qIdx} className="question-card">
              <h4>{qIdx + 1}. {q.question}</h4>
              <div className="options-grid">
                {q.options.map((opt, oIdx) => {
                  let className = "quiz-option";
                  if (userAnswer === oIdx) className += " selected";
                  
                  if (submitted) {
                    if (oIdx === q.answerIndex) {
                      className += " correct";
                    } else if (userAnswer === oIdx && !isCorrect) {
                      className += " incorrect";
                    }
                  }

                  return (
                    <button 
                      key={oIdx} 
                      className={className}
                      onClick={() => handleSelect(qIdx, oIdx)}
                      disabled={submitted}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              
              {submitted && (
                <div className={`explanation ${isCorrect ? 'success' : 'error'}`}>
                  {isCorrect ? <CheckCircle size={18} /> : <XCircle size={18} />}
                  <span>{q.explanation}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="quiz-footer">
        {!submitted ? (
          <button 
            className="btn btn-primary" 
            onClick={handleSubmit}
            disabled={Object.keys(answers).length !== questions.length}
          >
            Submit Answers
          </button>
        ) : (
          <div className="quiz-results">
            <h4>Score: {calculateScore()} / {questions.length}</h4>
            {calculateScore() === questions.length ? (
              <div className="success-msg">Excellent! You've mastered this topic.</div>
            ) : (
              <div className="error-msg">Review the explanations and try again.</div>
            )}
            <button className="btn btn-secondary" onClick={() => setSubmitted(false)}>
              Retake Quiz
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
