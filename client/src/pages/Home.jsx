import { useEffect, useState } from "react";
import {
  fetchStudents,
  createStudent,
  deleteStudent,
  updateStudent
} from "../api/studentApi";
import {
  fetchAllMarks,
  createMarks,
  deleteMarks,
  updateMarks
} from "../api/marksApi";
import { fetchCourses } from "../api/courseApi";
import StudentForm from "../components/StudentForm";
import StudentTable from "../components/StudentTable";
import MarksForm from "../components/MarksForm";
import MarksTable from "../components/MarksTable";

function Home() {
  const [activeTab, setActiveTab] = useState("students");
  
  // Students state
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);

  // Marks & Courses state
  const [marksList, setMarksList] = useState([]);
  const [courses, setCourses] = useState([]);
  const [editingMarks, setEditingMarks] = useState(null);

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

  // Load all marks
  const loadMarks = async () => {
    try {
      const res = await fetchAllMarks();
      if (res.data && res.data.success) {
        setMarksList(res.data.data);
      }
    } catch (error) {
      showFeedback("Error loading marks. Please try again.", "error");
      console.error("Error fetching marks:", error);
    }
  };

  // Load all courses
  const loadCourses = async () => {
    try {
      const res = await fetchCourses();
      if (res.data && res.data.success) {
        setCourses(res.data.data);
      }
    } catch (error) {
      console.error("Error fetching courses:", error);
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
    loadMarks();
    loadCourses();
  }, []);

  // Handle Student Form Submit
  const handleStudentSubmit = async (formData) => {
    try {
      if (editingStudent) {
        const res = await updateStudent(editingStudent.id, formData);
        if (res.data && res.data.success) {
          showFeedback("Student updated successfully!");
          setEditingStudent(null);
          loadStudents();
          // Reload marks too since student names/emails might have updated
          loadMarks();
        }
      } else {
        const res = await createStudent(formData);
        if (res.data && res.data.success) {
          showFeedback("Student registered successfully!");
          loadStudents();
        }
      }
    } catch (error) {
      const errMsg = error.response?.data?.message || "An error occurred. Please try again.";
      showFeedback(errMsg, "error");
      console.error("Student submit error:", error);
    }
  };

  // Handle Marks Form Submit
  const handleMarksSubmit = async (formData) => {
    try {
      if (editingMarks) {
        const res = await updateMarks(editingMarks.id, formData);
        if (res.data && res.data.success) {
          showFeedback("Marks updated successfully!");
          setEditingMarks(null);
          loadMarks();
        }
      } else {
        const res = await createMarks(formData);
        if (res.data && res.data.success) {
          showFeedback("Marks assigned successfully!");
          loadMarks();
        }
      }
    } catch (error) {
      const errMsg = error.response?.data?.message || "An error occurred. Please try again.";
      showFeedback(errMsg, "error");
      console.error("Marks submit error:", error);
    }
  };

  const handleStudentEditSelect = (student) => {
    setEditingStudent(student);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleMarksEditSelect = (marksEntry) => {
    setEditingMarks(marksEntry);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleStudentDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this student record? This will also delete their academic marks.")) {
      try {
        const res = await deleteStudent(id);
        if (res.data && res.data.success) {
          showFeedback("Student deleted successfully!");
          if (editingStudent && editingStudent.id === id) {
            setEditingStudent(null);
          }
          loadStudents();
          loadMarks();
        }
      } catch (error) {
        showFeedback("Failed to delete student.", "error");
        console.error("Delete student error:", error);
      }
    }
  };

  const handleMarksDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this marks entry?")) {
      try {
        const res = await deleteMarks(id);
        if (res.data && res.data.success) {
          showFeedback("Marks entry deleted successfully!");
          if (editingMarks && editingMarks.id === id) {
            setEditingMarks(null);
          }
          loadMarks();
        }
      } catch (error) {
        showFeedback("Failed to delete marks entry.", "error");
        console.error("Delete marks error:", error);
      }
    }
  };

  // Stats calculation
  const totalStudents = students.length;
  const activeStudents = students.filter((s) => s.status === "ACTIVE").length;
  const inactiveStudents = students.filter((s) => s.status === "INACTIVE").length;

  const totalMarksEntries = marksList.length;
  const averageMarks = totalMarksEntries
    ? Math.round(marksList.reduce((sum, entry) => sum + entry.marks, 0) / totalMarksEntries)
    : 0;
  const passingStudents = marksList.filter((m) => m.marks >= 40).length;

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Student Management Portal</h1>
        <p className="subtitle">Manage registrations, courses, and academic marks in real-time.</p>
      </header>

      {/* Tab Switcher */}
      <div className="tab-navigation">
        <button
          className={`tab-btn ${activeTab === "students" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("students");
            setEditingStudent(null);
            setEditingMarks(null);
          }}
        >
          👥 Student Profiles
        </button>
        <button
          className={`tab-btn ${activeTab === "marks" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("marks");
            setEditingStudent(null);
            setEditingMarks(null);
          }}
        >
          📝 Academic Marks
        </button>
      </div>

      {/* Stats Cards Section */}
      {activeTab === "students" ? (
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon total">👥</div>
            <div className="stat-info">
              <span className="stat-label">Total Enrolled</span>
              <span className="stat-value">{totalStudents}</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon active">🟢</div>
            <div className="stat-info">
              <span className="stat-label">Active Students</span>
              <span className="stat-value">{activeStudents}</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon inactive">🔴</div>
            <div className="stat-info">
              <span className="stat-label">Inactive Students</span>
              <span className="stat-value">{inactiveStudents}</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon total">📊</div>
            <div className="stat-info">
              <span className="stat-label">Marks Entries</span>
              <span className="stat-value">{totalMarksEntries}</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon active">🎯</div>
            <div className="stat-info">
              <span className="stat-label">Average Marks</span>
              <span className="stat-value">{averageMarks} / 100</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon active">🎓</div>
            <div className="stat-info">
              <span className="stat-label">Passing Entries</span>
              <span className="stat-value">{passingStudents}</span>
            </div>
          </div>
        </div>
      )}

      {message && (
        <div className={`feedback-alert ${message.type}`}>
          {message.text}
        </div>
      )}

      <div className="dashboard-grid">
        {activeTab === "students" ? (
          <>
            <StudentForm
              onSubmit={handleStudentSubmit}
              initialData={editingStudent}
              onCancel={() => setEditingStudent(null)}
            />
            <StudentTable
              students={students}
              onEdit={handleStudentEditSelect}
              onDelete={handleStudentDelete}
            />
          </>
        ) : (
          <>
            <MarksForm
              onSubmit={handleMarksSubmit}
              initialData={editingMarks}
              onCancel={() => setEditingMarks(null)}
              students={students}
              courses={courses}
            />
            <MarksTable
              marksList={marksList}
              onEdit={handleMarksEditSelect}
              onDelete={handleMarksDelete}
            />
          </>
        )}
      </div>
    </div>
  );
}

export default Home;
