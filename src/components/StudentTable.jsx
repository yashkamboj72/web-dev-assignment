import StudentRow from './StudentRow';

function StudentTable({ students, onUpdateScore }) {
  return (
    <div className="table-wrapper">
      <table className="scoreboard-table">
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Update Score</th>
            <th>Score</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr className="empty-row">
              <td colSpan={4}>No students yet. Add one below!</td>
            </tr>
          ) : (
            students.map((student) => (
              <StudentRow
                key={student.id}
                student={student}
                onUpdateScore={onUpdateScore}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
