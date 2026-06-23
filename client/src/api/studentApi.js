import axios from 'axios';

const API = axios.create({
    baseURL: "http://localhost:3000/api/students",
});

export const fetchStudents = () => API.get("/get");

export const fetchStudentById = (id) => API.get(`/get/${id}`);

export const createStudent = (studentData) => API.post("/create", studentData);

export const deleteStudent = (id) => API.delete(`/delete/${id}`);

export const updateStudent = (id, studentData) => API.put(`/update/${id}`, studentData);