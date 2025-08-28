import { useState } from 'react';
import '../styles/BatchSelection.css';

function BatchSelection({ onSubmit }) {
  const [batch, setBatch] = useState('');
  const [student, setStudent] = useState('');
  const [assignment, setAssignment] = useState('');
  const [numQuestions, setNumQuestions] = useState('');

  const batches = ['E20', 'E21', 'E22', 'E23', 'E24'];
  const students = Array.from({ length: 195 }, (_, i) => String(i + 1).padStart(3, '0'));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (batch && student && assignment && numQuestions > 0) {
      onSubmit({ batch, student, assignment, numQuestions: parseInt(numQuestions) });
    } else {
      alert('Please fill all fields and ensure number of questions is greater than 0');
    }
  };

  return (
    <div className="batch-selection-container">
      <h2>Batch & Assignment Selection</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Batch:</label>
          <select value={batch} onChange={(e) => setBatch(e.target.value)} required>
            <option value="">Select Batch</option>
            {batches.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>
        <div>
          <label>Student ID:</label>
          <select value={student} onChange={(e) => setStudent(e.target.value)} required>
            <option value="">Select Student</option>
            {students.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label>Assignment Number:</label>
          <input
            type="number"
            value={assignment}
            onChange={(e) => setAssignment(e.target.value)}
            required
            min="1"
          />
        </div>
        <div>
          <label>Number of Questions:</label>
          <input
            type="number"
            value={numQuestions}
            onChange={(e) => setNumQuestions(e.target.value)}
            required
            min="1"
          />
        </div>
        <button type="submit">Proceed</button>
      </form>
    </div>
  );
}

export default BatchSelection;