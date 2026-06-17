// src/Lab4/QuizCompleted.js
import React, { useContext } from 'react';
import { QuizContext } from './QuizContext';

const QuizCompleted = () => {
    const { score, questions, resetQuiz } = useContext(QuizContext);

    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
            <h1 style={{ color: '#c92a3e', fontSize: '42px', margin: '0 0 15px 0' }}>
                Quiz Completed!
            </h1>
            <p style={{ fontSize: '22px', color: '#333', marginBottom: '20px' }}>
                Your score: {score} {/* [cite: 54] */}
            </p>
            <button
                onClick={resetQuiz}
                style={{
                    backgroundColor: '#0066cc',
                    color: 'white',
                    border: 'none',
                    padding: '10px 20px',
                    fontSize: '16px',
                    borderRadius: '4px',
                    cursor: 'pointer'
                }}
            >
                Try Again
            </button>
        </div>
    );
};

export default QuizCompleted;