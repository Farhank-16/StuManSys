import MarksController from "../controllers/marks.controller.js";
import { Router } from "express";

const router = Router();

router.get("/get", MarksController.getAll);
router.get("/get/:id", MarksController.getById);
router.post("/create", MarksController.create);
router.delete("/delete/:id", MarksController.delete);
router.put("/update/:id", MarksController.update);

export default router;