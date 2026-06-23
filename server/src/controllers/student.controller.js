import Student from "../models/student.models.js";

export const createStudent = async (req, res) => {
    try {
        const {name,email,gender,course,phone,status} = req.body;

        if(!name ||!email ||!gender ||!course ||!phone ){
            return res.status(400).json({
                success:false,
                message:"All fields are required"});
        }
        const result = await Student.create({name,email,gender,course,phone});

        res.status(201).json({
            success:true,
            message:"Student created successfully",
            studentId:result.insertId
        });
        
        console.log(result);
        
        
    } catch (error) {
       res.status(500).json({
        success:false,
        message:"internal server error",
        error:error.message
       }) 
    }
};


export const getAllStudents = async (req,res)=>{
    try {
        const students = await Student.getAll();

        res.status(200).json({
            success:true,
            count:students.length,
            message:"Students fetched successfully",
            data:students
        });
    } catch (error) {
        console.error("Error fetching students", error);
        
        res.status(500).json({
            success:false,
            message:error.message,
        });
        
    }
}

export const getStudentById = async (req, res)=>{
    try {
        const {id} = req.params;

        const student = await Student.getById(id);

        if(!student){
            return res.status(404).json({
                success:false,
                message:"Student not found"
            });
        }

        res.status(200).json({
            success:true,
            message:"Student fetched successfully",
            data:student
        });
    } catch (error) {
        console.error("Error fetching student", error);
        res.status(500).json({
            success:false,
            message:error.message,
        });
        
    }
}

export const deleteStudent = async(req,res)=>{
    try {
        const {id} = req.params;

        await Student.delete(id);
        res.status(200).json({
            success:true,
            message:"Student deleted successfully"
        });

    } catch (error) {
        console.error("Error deleting student", error);
        res.status(500).json({
            success:false,
            message:error.message,
        });
    }
}

export const updateStudent = async(req,res)=>{
    try {
        const {id} = req.params;
        const {name,email,gender,course,phone,status} = req.body;

        await Student.update(id, {name,email,gender,course,phone,status});
        res.status(200).json({
            success:true,
            message:"Student updated successfully"
        });

    } catch (error) {
        console.error("Error updating student", error);
        res.status(500).json({
            success:false,
            message:error.message,
        });
    }
}