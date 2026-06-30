import connection from "../config/db.js";

const Marks = {
    async create(marksData) {
        const { student_id, course_id, marks } = marksData;

        const [result] = await connection.query(
            `INSERT INTO marks (student_id, course_id, marks) VALUES (?, ?, ?)`,
            [student_id, course_id, marks]
        );

        return result;
    },

    async getAll() {
        const [marks] = await connection.query(`
            SELECT 
                m.id,
                m.student_id,
                m.course_id,
                m.marks,
                m.created_at,
                m.updated_at,
                s.name AS student_name,
                s.email AS student_email,
                c.name AS course_name
            FROM marks m
            INNER JOIN students s ON m.student_id = s.id
            INNER JOIN courses c ON m.course_id = c.id
            ORDER BY m.id DESC
        `);

        return marks;
    },

    async getById(id) {
        const [mark] = await connection.query(`
            SELECT 
                m.id,
                m.student_id,
                m.course_id,
                m.marks,
                m.created_at,
                m.updated_at,
                s.name AS student_name,
                s.email AS student_email,
                c.name AS course_name
            FROM marks m
            INNER JOIN students s ON m.student_id = s.id
            INNER JOIN courses c ON m.course_id = c.id
            WHERE m.id = ?
        `, [id]);

        return mark[0] || null;
    },

    async delete(id) {
        const [result] = await connection.query(`
            DELETE FROM marks WHERE id = ?
        `, [id]);

        return result;
    },

    async update(id, marksData) {
        const { student_id, course_id, marks } = marksData;

        const [result] = await connection.query(`
            UPDATE marks
            SET 
                student_id = ?,
                course_id = ?,
                marks = ?
            WHERE id = ?
        `, [student_id, course_id, marks, id]);

        return result;
    }
};

export default Marks;