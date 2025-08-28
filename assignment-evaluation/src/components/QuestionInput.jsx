
import { useState, useEffect } from 'react';
import '../styles/QuestionInput.css';

function QuestionInput({ questionIndex, totalQuestions, onSubmit, prevData }) {
  const [question, setQuestion] = useState(prevData?.question || '');
  const [correctAnswer, setCorrectAnswer] = useState(prevData?.correctAnswer || '');
  const [studentAnswer, setStudentAnswer] = useState(prevData?.studentAnswer || '');
  const [marks, setMarks] = useState(prevData?.marks || 0);
  const [feedback, setFeedback] = useState(prevData?.feedback || '');
  const [file, setFile] = useState(null);

  // ✅ Helper: Generate qualitative feedback with motivational text
  const getFeedbackLabel = (score) => {
    if (score >= 8) {
      return "Good 👍 – Excellent work! Keep it up! You are the best.";
    } else if (score >= 5) {
      return "Moderate ⚠️ – You're doing okay. Put some effort to push more!";
    } else {
      return "Bad 👎 – Don't give up! Keep trying and you may improve your student's score!";
    }
  };

  const evaluateAnswer = async () => {
    try {
      const response = await fetch('https://api-inference.huggingface.co/models/sentence-transformers/all-MiniLM-L6-v2', {
        method: 'POST',
        headers: {
          'Authorization': 'Bearer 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',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          inputs: {
            source_sentence: correctAnswer,
            sentences: [studentAnswer],
          },
        }),
      });

      const result = await response.json();

      if (result && result[0]) {
        const similarity = result[0];
        const score = Math.round(similarity * 10); // Scale to 0-10
        setMarks(score);
        const feedbackLabel = getFeedbackLabel(score);
        setFeedback(feedbackLabel);
      } else {
        throw new Error('API error');
      }
    } catch (error) {
      console.error('Hugging Face API error:', error);
      // Fallback to random scoring
      const randomScore = Math.floor(Math.random() * 11);
      setMarks(randomScore);
      const feedbackLabel = getFeedbackLabel(randomScore);
      setFeedback(`Evaluation failed. Random score assigned.\n${feedbackLabel}`);
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    setStudentAnswer(`Extracted text from ${selectedFile?.name || 'file'}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (correctAnswer && studentAnswer) {
      onSubmit(questionIndex, { question, correctAnswer, studentAnswer, marks, feedback });
    } else {
      alert('Please fill both correct and student answers');
    }
  };

  useEffect(() => {
    if (correctAnswer && studentAnswer) {
      evaluateAnswer();
    }
  }, [correctAnswer, studentAnswer]);

  return (
    <div className="question-input-container">
      <h2>Question {questionIndex} of {totalQuestions}</h2>

      <div className="question-text">
        <label><strong>Question:</strong></label>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Enter the question here"
          required
          rows={3}
          style={{ width: '100%', marginBottom: '1rem' }}
        />
      </div>

      <form onSubmit={handleSubmit}>
        <div className="question-grid">
          <div>
            <label>Correct Answer:</label>
            <textarea
              value={correctAnswer}
              onChange={(e) => setCorrectAnswer(e.target.value)}
              required
            />
          </div>
          <div>
            <label>Student Answer:</label>
            <textarea
              value={studentAnswer}
              onChange={(e) => setStudentAnswer(e.target.value)}
              placeholder="Type answer or upload file"
            />
            <input
              type="file"
              accept=".txt,.pdf,.doc,.docx"
              onChange={handleFileChange}
            />
          </div>
        </div>

        <div className="evaluation">
          <p>Marks: {marks}/10</p>
          <p>Feedback: {feedback}</p>
        </div>

        <button type="submit">Next</button>
      </form>
    </div>
  );
}

export default QuestionInput;



// import { useState, useEffect } from 'react';
// import '../styles/QuestionInput.css';

// function QuestionInput({ questionIndex, totalQuestions, onSubmit, prevData }) {
//   // New state for question text
//   const [question, setQuestion] = useState(prevData?.question || '');

//   const [correctAnswer, setCorrectAnswer] = useState(prevData?.correctAnswer || '');
//   const [studentAnswer, setStudentAnswer] = useState(prevData?.studentAnswer || '');
//   const [marks, setMarks] = useState(prevData?.marks || 0);
//   const [feedback, setFeedback] = useState(prevData?.feedback || '');
//   const [file, setFile] = useState(null);

//   const evaluateAnswer = async () => {
//     try {
//       const response = await fetch('https://api-inference.huggingface.co/models/sentence-transformers/all-MiniLM-L6-v2', {
//         method: 'POST',
//         headers: {
//           'Authorization': 'Bearer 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',
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           inputs: {
//             source_sentence: correctAnswer,
//             sentences: [studentAnswer],
//           },
//         }),
//       });
//       const result = await response.json();
//       if (result && result[0]) {
//         const similarity = result[0];
//         const score = Math.round(similarity * 10); // Scale to 0-10
//         setMarks(score);
//         setFeedback(`Similarity score: ${score}/10`);
//       } else {
//         throw new Error('API error');
//       }
//     } catch (error) {
//       console.error('Hugging Face API error:', error);
//       // Fallback to random scoring
//       const randomScore = Math.floor(Math.random() * 11);
//       setMarks(randomScore);
//       setFeedback('Evaluation failed, random score assigned');
//     }
//   };

//   const handleFileChange = (e) => {
//     const selectedFile = e.target.files[0];
//     setFile(selectedFile);
//     // Simulate text extraction (since no real OCR is implemented)
//     setStudentAnswer(`Extracted text from ${selectedFile?.name || 'file'}`);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (correctAnswer && studentAnswer) {
//       onSubmit(questionIndex, { question, correctAnswer, studentAnswer, marks, feedback });
//     } else {
//       alert('Please fill both correct and student answers');
//     }
//   };

//   useEffect(() => {
//     if (correctAnswer && studentAnswer) {
//       evaluateAnswer();
//     }
//   }, [correctAnswer, studentAnswer]);

//   return (
//     <div className="question-input-container">
//       <h2>Question {questionIndex} of {totalQuestions}</h2>

//       {/* Show the question above the answers */}
//       <div className="question-text">
//         <label><strong>Question:</strong></label>
//         <textarea
//           value={question}
//           onChange={(e) => setQuestion(e.target.value)}
//           placeholder="Enter the question here"
//           required
//           rows={3}
//           style={{ width: '100%', marginBottom: '1rem' }}
//         />
//       </div>

//       <form onSubmit={handleSubmit}>
//         <div className="question-grid">
//           <div>
//             <label>Correct Answer:</label>
//             <textarea
//               value={correctAnswer}
//               onChange={(e) => setCorrectAnswer(e.target.value)}
//               required
//             />
//           </div>
//           <div>
//             <label>Student Answer:</label>
//             <textarea
//               value={studentAnswer}
//               onChange={(e) => setStudentAnswer(e.target.value)}
//               placeholder="Type answer or upload file"
//             />
//             <input
//               type="file"
//               accept=".txt,.pdf,.doc,.docx"
//               onChange={handleFileChange}
//             />
//           </div>
//         </div>
//         <div className="evaluation">
//           <p>Marks: {marks}/10</p>
//           <p>Feedback: {feedback}</p>
//         </div>
//         <button type="submit">Next</button>
//       </form>
//     </div>
//   );
// }

// export default QuestionInput;




// import { useState, useEffect } from 'react';
// import '../styles/QuestionInput.css';

// function QuestionInput({ questionIndex, totalQuestions, onSubmit, prevData }) {
//   const [correctAnswer, setCorrectAnswer] = useState(prevData?.correctAnswer || '');
//   const [studentAnswer, setStudentAnswer] = useState(prevData?.studentAnswer || '');
//   const [marks, setMarks] = useState(prevData?.marks || 0);
//   const [feedback, setFeedback] = useState(prevData?.feedback || '');
//   const [file, setFile] = useState(null);

//   const evaluateAnswer = async () => {
//     try {
//       const response = await fetch('https://api-inference.huggingface.co/models/sentence-transformers/all-MiniLM-L6-v2', {
//         method: 'POST',
//         headers: {
//           'Authorization': 'Bearer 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',
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           inputs: {
//             source_sentence: correctAnswer,
//             sentences: [studentAnswer],
//           },
//         }),
//       });
//       const result = await response.json();
//       if (result && result[0]) {
//         const similarity = result[0];
//         const score = Math.round(similarity * 10); // Scale to 0-10
//         setMarks(score);
//         setFeedback(`Similarity score: ${score}/10`);
//       } else {
//         throw new Error('API error');
//       }
//     } catch (error) {
//       console.error('Hugging Face API error:', error);
//       // Fallback to random scoring
//       const randomScore = Math.floor(Math.random() * 11);
//       setMarks(randomScore);
//       setFeedback('Evaluation failed, random score assigned');
//     }
//   };

//   const handleFileChange = (e) => {
//     const selectedFile = e.target.files[0];
//     setFile(selectedFile);
//     // Simulate text extraction (since no real OCR is implemented)
//     setStudentAnswer(`Extracted text from ${selectedFile?.name || 'file'}`);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (correctAnswer && studentAnswer) {
//       onSubmit(questionIndex, { correctAnswer, studentAnswer, marks, feedback });
//     } else {
//       alert('Please fill both correct and student answers');
//     }
//   };

//   useEffect(() => {
//     if (correctAnswer && studentAnswer) {
//       evaluateAnswer();
//     }
//   }, [correctAnswer, studentAnswer]);

//   return (
//     <div className="question-input-container">
//       <h2>Question {questionIndex} of {totalQuestions}</h2>
//       <form onSubmit={handleSubmit}>
//         <div className="question-grid">
//           <div>
//             <label>Correct Answer:</label>
//             <textarea
//               value={correctAnswer}
//               onChange={(e) => setCorrectAnswer(e.target.value)}
//               required
//             />
//           </div>
//           <div>
//             <label>Student Answer:</label>
//             <textarea
//               value={studentAnswer}
//               onChange={(e) => setStudentAnswer(e.target.value)}
//               placeholder="Type answer or upload file"
//             />
//             <input
//               type="file"
//               accept=".txt,.pdf,.doc,.docx"
//               onChange={handleFileChange}
//             />
//           </div>
//         </div>
//         <div className="evaluation">
//           <p>Marks: {marks}/10</p>
//           <p>Feedback: {feedback}</p>
//         </div>
//         <button type="submit">Next</button>
//       </form>
//     </div>
//   );
// }

// export default QuestionInput;
















// import { useState, useEffect } from 'react';
// import '../styles/QuestionInput.css';

// function QuestionInput({ questionIndex, totalQuestions, onSubmit, prevData }) {
//   const [question, setQuestion] = useState(prevData?.question || ''); // New state for question
//   const [correctAnswer, setCorrectAnswer] = useState(prevData?.correctAnswer || '');
//   const [studentAnswer, setStudentAnswer] = useState(prevData?.studentAnswer || '');
//   const [marks, setMarks] = useState(prevData?.marks || 0);
//   const [feedback, setFeedback] = useState(prevData?.feedback || '');
//   const [file, setFile] = useState(null);

//   const evaluateAnswer = async () => {
//     try {
//       const response = await fetch('https://api-inference.huggingface.co/models/sentence-transformers/all-MiniLM-L6-v2', {
//         method: 'POST',
//         headers: {
//           'Authorization': 'Bearer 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',
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           inputs: {
//             source_sentence: correctAnswer,
//             sentences: [studentAnswer],
//           },
//         }),
//       });
//       const result = await response.json();
//       if (result && result[0]) {
//         const similarity = result[0];
//         const score = Math.round(similarity * 10); // Scale to 0-10
//         setMarks(score);
//         setFeedback(`Similarity score: ${score}/10`);
//       } else {
//         throw new Error('API error');
//       }
//     } catch (error) {
//       console.error('Hugging Face API error:', error);
//       // Fallback to random scoring
//       const randomScore = Math.floor(Math.random() * 11);
//       setMarks(randomScore);
//       setFeedback('Evaluation failed, random score assigned');
//     }
//   };

//   const handleFileChange = (e) => {
//     const selectedFile = e.target.files[0];
//     setFile(selectedFile);
//     // Simulate text extraction (since no real OCR is implemented)
//     setStudentAnswer(`Extracted text from ${selectedFile?.name || 'file'}`);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (question && correctAnswer && studentAnswer) { // Updated validation
//       onSubmit(questionIndex, { question, correctAnswer, studentAnswer, marks, feedback });
//     } else {
//       alert('Please fill the question, correct answer, and student answer');
//     }
//   };

//   useEffect(() => {
//     if (correctAnswer && studentAnswer) {
//       evaluateAnswer();
//     }
//   }, [correctAnswer, studentAnswer]);

//   return (
//     <div className="question-input-container">
//       <h2>Question {questionIndex} of {totalQuestions}</h2>
//       <form onSubmit={handleSubmit}>
//         <div className="question-grid">
//           <div>
//             <label>Question:</label>
//             <textarea
//               value={question}
//               onChange={(e) => setQuestion(e.target.value)}
//               placeholder="Enter the question"
//               required
//             />
//           </div>
//           <div>
//             <label>Correct Answer:</label>
//             <textarea
//               value={correctAnswer}
//               onChange={(e) => setCorrectAnswer(e.target.value)}
//               required
//             />
//           </div>
//           <div>
//             <label>Student Answer:</label>
//             <textarea
//               value={studentAnswer}
//               onChange={(e) => setStudentAnswer(e.target.value)}
//               placeholder="Type answer or upload file"
//             />
//             <input
//               type="file"
//               accept=".txt,.pdf,.doc,.docx"
//               onChange={handleFileChange}
//             />
//           </div>
//         </div>
//         <div className="evaluation">
//           <p>Marks: {marks}/10</p>
//           <p>Feedback: {feedback}</p>
//         </div>
//         <button type="submit">Next</button>
//       </form>
//     </div>
//   );
// }

// export default QuestionInput;