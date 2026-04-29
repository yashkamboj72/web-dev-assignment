import { useState } from 'react';

function AddStudentForm({ onAddStudent }) {
  const [name, setName] = useState('');
  const [score, setScore] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const parsedScore = parseInt(score, 10);

    if (!trimmedName) return alert('Please enter a student name.');
    if (isNaN(parsedScore) || parsedScore < 0 || parsedScore > 100)
      return alert('Please enter a valid score between 0 and 100.');

    onAddStudent(trimmedName, parsedScore);
    setName('');
    setScore('');
  };

  return (
    <section className="form-section">
      <h2>Add New Student</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="student-name">Student Name</label>
            <input
              id="student-name"
              type="text"
              className="form-input"
              placeholder="e.g. Aarav Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="student-score">Score (0 – 100)</label>
            <input
              id="student-score"
              type="number"
              className="form-input"
              placeholder="e.g. 78"
              min={0}
              max={100}
              value={score}
              onChange={(e) => setScore(e.target.value)}
            />
          </div>
          <button type="submit" className="submit-btn">
            + Add Student
          </button>
        </div>
      </form>
    </section>
  );
}

export default AddStudentForm;
