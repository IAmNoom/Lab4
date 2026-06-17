// src/Lab4/QuizContext.js
import React, { createContext, useState } from 'react';
import { quizData } from './QuizData';

export const QuizContext = createContext();

export const QuizProvider = ({ children }) => {
    // useState để quản lý bộ câu hỏi (bao gồm cả các câu hỏi do người dùng nhập thêm)
    const [questions, setQuestions] = useState(quizData); // [cite: 30, 45]
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState(''); // [cite: 45]
    const [score, setScore] = useState(0);
    const [isCompleted, setIsCompleted] = useState(false);

    // Thêm câu hỏi mới từ input của người dùng
    const addQuestion = (newQuestion) => {
        setQuestions([...questions, newQuestion]); // [cite: 47]
    };

    // Chuyển sang câu hỏi kế tiếp và xử lý tính điểm
    const handleNextQuestion = () => {
        const currentQuiz = questions[currentQuestionIndex];
        
        // So sánh câu trả lời được chọn với đáp án đúng
        if (selectedAnswer === currentQuiz.correctAnswer) {
            setScore(prevScore => prevScore + 1); // [cite: 53]
        }

        if (currentQuestionIndex + 1 < questions.length) {
            setCurrentQuestionIndex(prevIndex => prevIndex + 1);
            setSelectedAnswer(''); // Reset lại lựa chọn cho câu hỏi mới
        } else {
            setIsCompleted(true);
        }
    };

    // Hàm chơi lại từ đầu
    const resetQuiz = () => {
        setCurrentQuestionIndex(0);
        setSelectedAnswer('');
        setScore(0);
        setIsCompleted(false);
    };

    return (
        <QuizContext.Provider value={{
            questions,
            currentQuestionIndex,
            selectedAnswer,
            setSelectedAnswer,
            score,
            isCompleted,
            addQuestion,
            handleNextQuestion,
            resetQuiz
        }}>
            {children}
        </QuizContext.Provider>
    );
};