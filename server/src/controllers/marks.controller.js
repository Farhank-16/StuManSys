import Marks from "../models/marks.model.js";

const MarksController = {
    async create(req, res) {
        try {
            const { student_id, course_id, marks } = req.body;

            if (student_id === undefined || course_id === undefined || marks === undefined) {
                return res.status(400).json({
                    success: false,
                    message: "student_id, course_id, and marks are required"
                });
            }

            const parsedMarks = parseInt(marks, 10);
            if (isNaN(parsedMarks) || parsedMarks < 0 || parsedMarks > 100) {
                return res.status(400).json({
                    success: false,
                    message: "Marks must be a number between 0 and 100"
                });
            }

            const result = await Marks.create({ student_id, course_id, marks: parsedMarks });
            res.status(201).json({
                success: true,
                message: "Marks registered successfully",
                insertId: result.insertId
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: "Internal server error",
                error: error.message
            });
        }
    },

    async getAll(req, res) {
        try {
            const marks = await Marks.getAll();
            res.status(200).json({
                success: true,
                message: "Marks entries fetched successfully",
                data: marks
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: "Internal server error",
                error: error.message
            });
        }
    },

    async getById(req, res) {
        try {
            const mark = await Marks.getById(req.params.id);
            if (!mark) {
                return res.status(404).json({
                    success: false,
                    message: "Marks entry not found"
                });
            }
            res.status(200).json({
                success: true,
                message: "Marks entry fetched successfully",
                data: mark
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: "Internal server error",
                error: error.message
            });
        }
    },

    async delete(req, res) {
        try {
            await Marks.delete(req.params.id);
            res.status(200).json({
                success: true,
                message: "Marks entry deleted successfully"
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: "Internal server error",
                error: error.message
            });
        }
    },

    async update(req, res) {
        try {
            const { student_id, course_id, marks } = req.body;

            if (student_id === undefined || course_id === undefined || marks === undefined) {
                return res.status(400).json({
                    success: false,
                    message: "student_id, course_id, and marks are required"
                });
            }

            const parsedMarks = parseInt(marks, 10);
            if (isNaN(parsedMarks) || parsedMarks < 0 || parsedMarks > 100) {
                return res.status(400).json({
                    success: false,
                    message: "Marks must be a number between 0 and 100"
                });
            }

            await Marks.update(req.params.id, { student_id, course_id, marks: parsedMarks });
            res.status(200).json({
                success: true,
                message: "Marks entry updated successfully"
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: "Internal server error",
                error: error.message
            });
        }
    }
};

export default MarksController;