import express from 'express';
import cors from 'cors';
import studentRoutes from "./routes/student.routes.js";
import marksRoutes from "./routes/marks.routes.js";
import courseRoutes from "./routes/course.routes.js";
const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send("Welcome to the Student Management System API")
})

app.use("/api/students", studentRoutes);
app.use("/api/marks", marksRoutes);
app.use("/api/courses", courseRoutes);


export default app;