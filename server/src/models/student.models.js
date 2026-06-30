import connection from "../config/db.js";

const Student = {
    async create(studentData) {
        const { name, email, gender, course, phone, status } = studentData;

        const result = await connection.query(
            `INSERT INTO students (name,email,gender,course,phone,status) VALUES (?,?,?,?,?,?)`,
            [name, email, gender, course, phone, status]
        );

        return result;
    },

    async getAll() {
        const [students] = await connection.query(`
            SELECT * FROM students ORDER BY id ASC `
        );

        return students;
    },

    async getById(id) {
        const [student] = await connection.query(`
            SELECT * FROM students WHERE id = ?
        `, [id]);

        return student;
    },

    async delete(id) {
        const result = await connection.query(`
            DELETE FROM students WHERE id = ?
        `, [id]);

        return result;
    },

    async update(id, studentData) {
        const { name, email, gender, course, phone, status } = studentData;

        const result = await connection.query(`
            UPDATE students
             SET 
             name =?,
             email =?,
             gender =?,
             course =?,
             phone =?,
             status =?
             WHERE id = ?
        `, [name, email, gender, course, phone, status, id]);

        return result;
    }
};



export default Student;