import React from 'react';

function MarksTable({ marksList, onEdit, onDelete }) {
  const getMarksGrade = (marks) => {
    if (marks >= 85) return { label: 'A (Excellent)', class: 'active' };
    if (marks >= 60) return { label: 'B (Good)', class: 'active' };
    if (marks >= 40) return { label: 'C (Pass)', class: 'active' };
    return { label: 'F (Fail)', class: 'inactive' };
  };

  return (
    <div className="table-container">
      <div className="table-header-row">
        <h2>Student Marks Registry</h2>
        <span className="badge-count">{marksList.length} Entries</span>
      </div>
      
      {marksList.length === 0 ? (
        <div className="empty-state">
          <p>No marks entries registered. Use the form to assign marks to students.</p>
        </div>
      ) : (
        <div className="responsive-table">
          <table className="student-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Student Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Marks</th>
                <th>Grade Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {marksList.map((entry) => {
                const grade = getMarksGrade(entry.marks);
                return (
                  <tr key={entry.id}>
                    <td>#{entry.id}</td>
                    <td className="font-medium">{entry.student_name}</td>
                    <td>{entry.student_email}</td>
                    <td>{entry.course_name}</td>
                    <td className="font-medium">{entry.marks} / 100</td>
                    <td>
                      <span className={`status-badge ${grade.class}`}>
                        {grade.label}
                      </span>
                    </td>
                    <td className="actions-cell">
                      <button
                        onClick={() => onEdit(entry)}
                        className="btn-action edit"
                        title="Edit Marks"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => onDelete(entry.id)}
                        className="btn-action delete"
                        title="Delete Marks"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default MarksTable;
