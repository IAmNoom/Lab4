// src/Lab4/QuizComponent.js
import React, { useContext, useState } from 'react';
import { QuizContext, QuizProvider } from './QuizContext';
import QuestionDisplay from './QuestionDisplay';
import QuizCompleted from './QuizCompleted';

const QuizContent = () => {
    const { isCompleted, addQuestion } = useContext(QuizContext);

    // State nội bộ để quản lý việc nhập câu hỏi mới của người dùng
    const [inputQuestion, setInputQuestion] = useState(''); // [cite: 45]
    const [inputAnswers, setInputAnswers] = useState(['', '', '']); // 3 phương án [cite: 45]
    const [inputCorrect, setInputCorrect] = useState(''); // [cite: 45]

    const handleFormSubmit = (e) => {
        e.preventDefault();
        if (!inputQuestion || !inputCorrect || inputAnswers.some(ans => !ans)) {
            alert('Vui lòng điền đầy đủ thông tin câu hỏi!');
            return;
        }

        // Tạo cấu trúc Object câu hỏi mới
        const newQuiz = {
            question: inputQuestion,
            answers: [...inputAnswers],
            correctAnswer: inputCorrect
        };

        addQuestion(newQuiz); // Cập nhật vào Context State [cite: 47]
        
        // Reset form sau khi thêm thành công
        setInputQuestion('');
        setInputAnswers(['', '', '']);
        setInputCorrect('');
        alert('Đã thêm câu hỏi tự chọn thành công vào bộ đề!');
    };

    return (
        <div style={{ padding: '20px' }}>
            {/* KHU VỰC THÊM CÂU HỎI MỚI (User Input Functionality) */}
            <div style={{ marginBottom: '40px', padding: '20px', border: '1px dashed #999', borderRadius: '8px', maxWidth: '600px', backgroundColor: '#fdfdfd' }}>
                <h3 style={{ marginTop: 0, color: '#333' }}>Tùy biến câu hỏi của bạn</h3>
                <form onSubmit={handleFormSubmit}>
                    <div style={{ marginBottom: '10px' }}>
                        <label>Nội dung câu hỏi: </label>
                        <input 
                            type="text" 
                            value={inputQuestion} 
                            onChange={(e) => setInputQuestion(e.target.value)} 
                            style={{ width: '100%', padding: '6px', marginTop: '4px' }}
                        />
                    </div>
                    {inputAnswers.map((ans, i) => (
                        <div style={{ marginBottom: '10px' }} key={i}>
                            <label>Tùy chọn {i + 1}: </label>
                            <input 
                                type="text" 
                                value={ans} 
                                onChange={(e) => {
                                    const updated = [...inputAnswers];
                                    updated[i] = e.target.value;
                                    setInputAnswers(updated); // [cite: 46, 47]
                                }}
                                style={{ width: '100%', padding: '6px', marginTop: '4px' }}
                            />
                        </div>
                    ))}
                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ fontWeight: 'bold', color: 'green' }}>Đáp án chính xác (Phải trùng khớp với 1 trong các tùy chọn trên): </label>
                        <input 
                            type="text" 
                            value={inputCorrect} 
                            onChange={(e) => setInputCorrect(e.target.value)} // [cite: 46, 47]
                            style={{ width: '100%', padding: '6px', marginTop: '4px', borderColor: 'green' }}
                        />
                    </div>
                    <button type="submit" style={{ padding: '8px 15px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                        Thêm vào danh sách câu hỏi
                    </button>
                </form>
            </div>

            <hr style={{ border: '0.5px solid #eee', maxWidth: '600px', margin: '20px 0' }} />

            {/* KHU VỰC HIỂN THỊ BÀI TRẮC NGHIỆM */}
            {isCompleted ? <QuizCompleted /> : <QuestionDisplay />}
        </div>
    );
};

// Bọc Component bằng Provider để truyền dữ liệu đi xuống xuyên suốt các nhánh con
const QuizComponent = () => {
    return (
        <QuizProvider>
            <QuizContent />
        </QuizProvider>
    );
};

export default QuizComponent;