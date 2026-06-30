import { useState, useEffect } from "react";

function MarksForm({ onSubmit, initialData, onCancel, students, courses }) {
  const [formData, setFormData] = useState({
    student_id: "",
    course_id: "",
    marks: "",
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        student_id: initialData.student_id || "",
        course_id: initialData.course_id || "",
        marks: initialData.marks !== undefined ? initialData.marks : "",
      });
    } else {
      setFormData({
        student_id: "",
        course_id: "",
        marks: "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      student_id: parseInt(formData.student_id, 10),
      course_id: parseInt(formData.course_id, 10),
      marks: parseInt(formData.marks, 10),
    });

    if (!initialData) {
      setFormData({
        student_id: "",
        course_id: "",
        marks: "",
      });
    }
  };

  return (
    <div className="form-container">
      <h2>{initialData ? "Update Student Marks" : "Assign Student Marks"}</h2>
      <form onSubmit={handleSubmit} className="student-form">
        
        <div className="form-group">
          <label htmlFor="student_id">Select Student</label>
          <select
            id="student_id"
            name="student_id"
            value={formData.student_id}
            onChange={handleChange}
            required
            disabled={!!initialData}
          >
            <option value="" disabled>Choose Student</option>
            {students.map((student) => (
              <option key={student.id} value={student.id}>
                {student.name} ({student.email})
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="course_id">Select Course</label>
          <select
            id="course_id"
            name="course_id"
            value={formData.course_id}
            onChange={handleChange}
            required
            disabled={!!initialData}
          >
            <option value="" disabled>Choose Course</option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="marks">Marks Obtained (0 - 100)</label>
          <input
            type="number"
            id="marks"
            name="marks"
            min="0"
            max="100"
            placeholder="e.g. 85"
            value={formData.marks}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            {initialData ? "Save Marks" : "Assign Marks"}
          </button>
          {initialData && (
            <button type="button" onClick={onCancel} className="btn-secondary">
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default MarksForm;
