import dotenv from 'dotenv';
import app from "./src/app.js";
import  connection from "./src/config/db.js";

dotenv.config();

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await connection.query("SELECT 1")
        console.log("Database connected successfully");

        app.listen(PORT, ()=> {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Database connection failed", error);
        console.error(error.message);
    }
    
}

startServer();