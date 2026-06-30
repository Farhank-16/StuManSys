import axios from 'axios';

const API = axios.create({
    baseURL: "http://localhost:3000/api/courses",
});

export const fetchCourses = () => API.get("/get");
