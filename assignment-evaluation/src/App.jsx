import { Routes, Route, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Login from './components/Login.jsx';
import BatchSelection from './components/BatchSelection.jsx';
import QuestionInput from './components/QuestionInput.jsx';
import Results from './components/Results.jsx';
import './styles/App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [formData, setFormData] = useState({
    batch: '',
    student: '',
    assignment: '',
    numQuestions: 0,
    questions: [],
  });
  const navigate = useNavigate();

  const handleLogin = () => {
    setIsAuthenticated(true);
    navigate('/batch-selection');
  };

  const handleBatchSubmit = (data) => {
    setFormData({ ...formData, ...data, questions: Array(data.numQuestions).fill(null).map(() => ({
      correctAnswer: '',
      studentAnswer: '',
      marks: 0,
      feedback: '',
    })) });
    navigate('/question/1');
  };

  const handleQuestionSubmit = (questionIndex, questionData) => {
    const updatedQuestions = [...formData.questions];
    updatedQuestions[questionIndex - 1] = questionData;
    setFormData({ ...formData, questions: updatedQuestions });
    if (questionIndex < formData.numQuestions) {
      navigate(`/question/${questionIndex + 1}`);
    } else {
      navigate('/results');
    }
  };

  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Login onLogin={handleLogin} />} />
        <Route path="/batch-selection" element={isAuthenticated ? <BatchSelection onSubmit={handleBatchSubmit} /> : <Login onLogin={handleLogin} />} />
        {Array.from({ length: formData.numQuestions }, (_, i) => i + 1).map((i) => (
          <Route
            key={i}
            path={`/question/${i}`}
            element={
              isAuthenticated ? (
                <QuestionInput
                  questionIndex={i}
                  totalQuestions={formData.numQuestions}
                  onSubmit={handleQuestionSubmit}
                  prevData={formData.questions[i - 1]}
                />
              ) : (
                <Login onLogin={handleLogin} />
              )
            }
          />
        ))}
        <Route path="/results" element={isAuthenticated ? <Results formData={formData} /> : <Login onLogin={handleLogin} />} />
      </Routes>
    </div>
  );
}

export default App;

// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
