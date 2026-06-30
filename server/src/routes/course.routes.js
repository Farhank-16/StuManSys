import CourseController from "../controllers/course.controller.js";
import { Router } from "express";

const router = Router();

router.get("/get", CourseController.getAll);

export default router;
