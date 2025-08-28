import { useRef } from 'react';
import jsPDF from 'jspdf';
import '../styles/Results.css';

function Results({ formData }) {
  const reportRef = useRef();

  const generatePDF = () => {
    const doc = new jsPDF();
    doc.text(`Assignment Evaluation Results`, 10, 10);
    doc.text(`Batch: ${formData.batch}`, 10, 20);
    doc.text(`Student: ${formData.student}`, 10, 30);
    doc.text(`Assignment: ${formData.assignment}`, 10, 40);
    let y = 50;
    formData.questions.forEach((q, i) => {
      doc.text(`Question ${i + 1}:`, 10, y);
      doc.text(`Correct Answer: ${q.correctAnswer}`, 10, y + 10);
      doc.text(`Student Answer: ${q.studentAnswer}`, 10, y + 20);
      doc.text(`Marks: ${q.marks}/10`, 10, y + 30);
      doc.text(`Feedback: ${q.feedback}`, 10, y + 40);
      y += 50;
    });
    const totalMarks = formData.questions.reduce((sum, q) => sum + q.marks, 0);
    doc.text(`Total Marks: ${totalMarks}/${formData.numQuestions * 10}`, 10, y);
    doc.save(`evaluation_${formData.batch}_${formData.student}.pdf`);
  };

  const totalMarks = formData.questions.reduce((sum, q) => sum + q.marks, 0);

  return (
    <div className="results-container" ref={reportRef}>
      <h2>Evaluation Results</h2>
      <p>Batch: {formData.batch}</p>
      <p>Student: {formData.student}</p>
      <p>Assignment: {formData.assignment}</p>
      {formData.questions.map((q, i) => (
        <div key={i} className="question-result">
          <h3>Question {i + 1}</h3>
          <p>Correct Answer: {q.correctAnswer}</p>
          <p>Student Answer: {q.studentAnswer}</p>
          <p>Marks: {q.marks}/10</p>
          <p>Feedback: {q.feedback}</p>
        </div>
      ))}
      <h3>Total Marks: {totalMarks}/{formData.numQuestions * 10}</h3>
      <button onClick={generatePDF}>Download PDF</button>
    </div>
  );
}

export default Results;