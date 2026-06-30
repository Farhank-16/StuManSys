import Course from "../models/course.model.js";

const CourseController = {
    async getAll(req, res) {
        try {
            const courses = await Course.getAll();
            res.status(200).json({
                success: true,
                message: "Courses retrieved successfully",
                data: courses
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
};

export default CourseController;
