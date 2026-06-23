import { useEffect, useState } from "react";
import {
  fetchStudents,
  createStudent,
  deleteStudent,
  updateStudent
} from "../api/studentApi";
import StudentForm from "../components/StudentForm";
import StudentTable from "../components/StudentTable";

function Home() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [message, setMessage] = useState(null);

  // Load all students
  const loadStudents = async () => {
    try {
      const res = await fetchStudents();
      if (res.data && res.data.success) {
        setStudents(res.data.data);
      }
    } catch (error) {
      showFeedback("Error loading students. Please try again.", "error");
      console.error("Error fetching students:", error);
    }
  };

  // Helper to show temporary feedback message
  const showFeedback = (text, type = "success") => {
    setMessage({ text, type });
    setTimeout(() => {
      setMessage(null);
    }, 4000);
  };

  useEffect(() => {
    loadStudents();
  }, []);

  // Handle Form Submit (Both Create and Update)
  const handleFormSubmit = async (formData) => {
    try {
      if (editingStudent) {
        // Update existing student
        const res = await updateStudent(editingStudent.id, formData);
        if (res.data && res.data.success) {
          showFeedback("Student updated successfully!");
          setEditingStudent(null);
          loadStudents();
        }
      } else {
        // Create new student
        const res = await createStudent(formData);
        if (res.data && res.data.success) {
          showFeedback("Student registered successfully!");
          loadStudents();
        }
      }
    } catch (error) {
      const errMsg = error.response?.data?.message || "An error occurred. Please try again.";
      showFeedback(errMsg, "error");
      console.error("Submit error:", error);
    }
  };

  // Handle Select for Edit
  const handleEditSelect = (student) => {
    setEditingStudent(student);
    // Scroll smoothly to form
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Handle Cancel Edit
  const handleCancelEdit = () => {
    setEditingStudent(null);
  };

  // Handle Delete Student
  const handleDeleteStudent = async (id) => {
    if (window.confirm("Are you sure you want to delete this student record?")) {
      try {
        const res = await deleteStudent(id);
        if (res.data && res.data.success) {
          showFeedback("Student deleted successfully!");
          // If we deleted the student currently being edited, cancel edit mode
          if (editingStudent && editingStudent.id === id) {
            setEditingStudent(null);
          }
          loadStudents();
        }
      } catch (error) {
        showFeedback("Failed to delete student.", "error");
        console.error("Delete error:", error);
      }
    }
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Student Management Portal</h1>
        <p className="subtitle">Manage registrations, courses, and statuses in real-time.</p>
      </header>

      {/* Stats Cards Section */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon total">👥</div>
          <div className="stat-info">
            <span className="stat-label">Total Enrolled</span>
            <span className="stat-value">{students.length}</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon active">🟢</div>
          <div className="stat-info">
            <span className="stat-label">Active Students</span>
            <span className="stat-value">
              {students.filter((s) => s.status === "ACTIVE").length}
            </span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon inactive">🔴</div>
          <div className="stat-info">
            <span className="stat-label">Inactive Students</span>
            <span className="stat-value">
              {students.filter((s) => s.status === "INACTIVE").length}
            </span>
          </div>
        </div>
      </div>

      {message && (
        <div className={`feedback-alert ${message.type}`}>
          {message.text}
        </div>
      )}

      <div className="dashboard-grid">
        <StudentForm
          onSubmit={handleFormSubmit}
          initialData={editingStudent}
          onCancel={handleCancelEdit}
        />

        <StudentTable
          students={students}
          onEdit={handleEditSelect}
          onDelete={handleDeleteStudent}
        />
      </div>
    </div>
  );
}

export default Home;
