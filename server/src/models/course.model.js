import connection from "../config/db.js";

const Course = {
    async getAll() {
        const [courses] = await connection.query(`
            SELECT * FROM courses ORDER BY name ASC
        `);
        return courses;
    },

    async getById(id) {
        const [course] = await connection.query(`
            SELECT * FROM courses WHERE id = ?
        `, [id]);
        return course[0] || null;
    }
};

export default Course;
