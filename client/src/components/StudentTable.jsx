import React from 'react';

function StudentTable({ students, onEdit, onDelete }) {
  return (
    <div className="table-container">
      <div className="table-header-row">
        <h2>Enrolled Students</h2>
        <span className="badge-count">{students.length} Total</span>
      </div>
      
      {students.length === 0 ? (
        <div className="empty-state">
          <p>No student records found. Register a new student above to get started.</p>
        </div>
      ) : (
        <div className="responsive-table">
          <table className="student-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Gender</th>
                <th>Course</th>
                <th>Phone</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>#{student.id}</td>
                  <td className="font-medium">{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.gender}</td>
                  <td>{student.course}</td>
                  <td>{student.phone}</td>
                  <td>
                    <span className={`status-badge ${student.status}`}>
                      {student.status}
                    </span>
                  </td>
                  <td className="actions-cell">
                    <button
                      onClick={() => onEdit(student)}
                      className="btn-action edit"
                      title="Edit Student"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(student.id)}
                      className="btn-action delete"
                      title="Delete Student"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default StudentTable;