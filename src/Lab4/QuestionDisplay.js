// src/Lab4/QuestionDisplay.js
import React, { useContext, useEffect, useState } from 'react';
import { QuizContext } from './QuizContext';

const QuestionDisplay = () => {
    // Dùng useContext để truy cập trực tiếp dữ liệu từ Context công cộng
    const { 
        questions, 
        currentQuestionIndex, 
        selectedAnswer, 
        setSelectedAnswer, 
        handleNextQuestion 
    } = useContext(QuizContext); // 

    const [currentQuestion, setCurrentQuestion] = useState(null);

    // Sử dụng useEffect để cập nhật câu hỏi hiển thị khi chỉ số index thay đổi
    useEffect(() => {
        if (questions && questions[currentQuestionIndex]) {
            setCurrentQuestion(questions[currentQuestionIndex]); // 
        }
    }, [questions, currentQuestionIndex]); // 

    if (!currentQuestion) return <div>Loading question...</div>;

    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '600px' }}>
            {/* Tiêu đề màu đỏ đun đặc trưng theo UI mẫu */}
            <h1 style={{ color: '#c92a3e', fontSize: '36px', margin: '0 0 10px 0' }}>
                Question {currentQuestionIndex + 1}
            </h1>
            <p style={{ fontSize: '20px', marginBottom: '20px', color: '#333' }}>
                {currentQuestion.question} {/* [cite: 50] */}
            </p>

            {/* Danh sách các lựa chọn dạng Radio input */}
            <div style={{ border: '1px solid #e0e0e0', borderRadius: '8px', overflow: 'hidden', marginBottom: '20px' }}>
                {currentQuestion.answers.map((answer, index) => (
                    <label 
                        key={index} 
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            padding: '15px',
                            fontSize: '18px',
                            borderBottom: index < currentQuestion.answers.length - 1 ? '1px solid #e0e0e0' : 'none',
                            cursor: 'pointer',
                            backgroundColor: '#fff'
                        }}
                    >
                        <input
                            type="radio"
                            name="quiz-answer"
                            value={answer}
                            checked={selectedAnswer === answer}
                            onChange={(e) => setSelectedAnswer(e.target.value)}
                            style={{ marginRight: '10px', width: '18px', height: '18px', accentColor: '#0066cc' }}
                        />
                        <span>{answer}</span> {/* [cite: 50] */}
                    </label>
                ))}
            </div>

            {/* Nút Next màu đỏ góc bo tròn */}
            <button
                onClick={handleNextQuestion}
                disabled={!selectedAnswer} // Chỉ cho phép bấm khi đã chọn đáp án
                style={{
                    backgroundColor: selectedAnswer ? '#c92a3e' : '#e0e0e0',
                    color: 'white',
                    border: 'none',
                    padding: '12px 30px',
                    fontSize: '18px',
                    borderRadius: '6px',
                    cursor: selectedAnswer ? 'pointer' : 'not-allowed',
                    transition: 'background 0.2s'
                }}
            >
                Next
            </button>
        </div>
    );
};

export default QuestionDisplay;