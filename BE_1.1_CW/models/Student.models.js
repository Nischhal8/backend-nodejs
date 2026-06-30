import mongoose, { mongo } from "mongoose";

const studentSchema = new mongoose.Schema({
    studentId: String,
    name: String,
    fatherName: String,
    class: String,
    emergencyContact: Number,
    studentProfileUrl: String,
    studentRegistrationNumber: String,
});

const Student = mongoose.model("Student", studentSchema);

export default Student;