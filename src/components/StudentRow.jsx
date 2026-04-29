import { useState } from 'react';

function StudentRow({ student, onUpdateScore }) {
  const [inputScore, setInputScore] = useState(student.score);

  const handleUpdate = () => {
    const parsed = parseInt(inputScore, 10);
    if (!isNaN(parsed) && parsed >= 0 && parsed <= 100) {
      onUpdateScore(student.id, parsed);
    }
  };

  const isPassing = student.score >= 40;

  return (
    <tr>
      <td className="student-name">{student.name}</td>
      <td>
        <div className="score-cell">
          <input
            type="number"
            className="score-input"
            value={inputScore}
            min={0}
            max={100}
            onChange={(e) => setInputScore(e.target.value)}
          />
          <button className="update-btn" onClick={handleUpdate}>
            Update
          </button>
        </div>
      </td>
      <td>{student.score} / 100</td>
      <td>
        <span className={`status-badge ${isPassing ? 'pass' : 'fail'}`}>
          {isPassing ? 'Pass' : 'Fail'}
        </span>
      </td>
    </tr>
  );
}

export default StudentRow;
