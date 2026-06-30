import axios from 'axios';

const API = axios.create({
    baseURL: "http://localhost:3000/api/marks",
});

export const fetchAllMarks = () => API.get("/get");
export const fetchMarksById = (id) => API.get(`/get/${id}`);
export const createMarks = (marksData) => API.post("/create", marksData);
export const deleteMarks = (id) => API.delete(`/delete/${id}`);
export const updateMarks = (id, marksData) => API.put(`/update/${id}`, marksData);
