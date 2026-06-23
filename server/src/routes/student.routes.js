import { createStudent, getAllStudents, getStudentById, deleteStudent, updateStudent } from "../controllers/student.controller.js";
import { Router } from "express";

const router = Router();


router.get("/get", getAllStudents);
router.get("/get/:id", getStudentById);
router.post("/create", createStudent);
router.delete("/delete/:id", deleteStudent);
router.put("/update/:id", updateStudent);

export default router;