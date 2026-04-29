import { useState } from 'react';
import Header from './components/Header';
import StudentTable from './components/StudentTable';
import AddStudentForm from './components/AddStudentForm';

const initialStudents = [
  { id: 1, name: 'Aarav Sharma', score: 82 },
  { id: 2, name: 'Priya Mehta', score: 37 },
  { id: 3, name: 'Rohan Verma', score: 65 },
  { id: 4, name: 'Sneha Patel', score: 91 },
  { id: 5, name: 'Karan Singh', score: 28 },
];

function App() {
  const [students, setStudents] = useState(initialStudents);
  const [nextId, setNextId] = useState(initialStudents.length + 1);

  const handleUpdateScore = (id, newScore) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, score: newScore } : s))
    );
  };

  const handleAddStudent = (name, score) => {
    setStudents((prev) => [...prev, { id: nextId, name, score }]);
    setNextId((prev) => prev + 1);
  };

  const totalStudents = students.length;
  const passCount = students.filter((s) => s.score >= 40).length;
  const failCount = totalStudents - passCount;
  const avgScore =
    totalStudents > 0
      ? Math.round(students.reduce((sum, s) => sum + s.score, 0) / totalStudents)
      : 0;

  return (
    <div className="app-wrapper">
      <Header />

      <div className="stats-bar">
        <div className="stat-card total">
          <div className="stat-num">{totalStudents}</div>
          <div className="stat-label">Total Students</div>
        </div>
        <div className="stat-card pass">
          <div className="stat-num">{passCount}</div>
          <div className="stat-label">Passed</div>
        </div>
        <div className="stat-card fail">
          <div className="stat-num">{failCount}</div>
          <div className="stat-label">Failed</div>
        </div>
        <div className="stat-card avg">
          <div className="stat-num">{avgScore}</div>
          <div className="stat-label">Avg Score</div>
        </div>
      </div>

      <StudentTable students={students} onUpdateScore={handleUpdateScore} />
      <AddStudentForm onAddStudent={handleAddStudent} />
    </div>
  );
}

export default App;
